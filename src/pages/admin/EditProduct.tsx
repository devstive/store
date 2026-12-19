import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Save,
  AlertCircle,
  ImagePlus,
  Video,
  X,
  Play,
  CheckCircle2,
} from "lucide-react";

import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
  useGetProductCategoriesQuery,
  useGetProductBrandsQuery,
} from "../../services/api/productApi";

import type { ProductRequest } from "../../services/api/productApi";

interface MediaItem {
  id: string;
  name: string;
  type: string;
  blob: Blob;
  preview: string;
}

interface StoredProductMedia {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  images: {
    name: string;
    type: string;
    blob: Blob;
  }[];
  video: {
    name: string;
    type: string;
    blob: Blob;
  } | null;
  savedAt: string;
}

const DB_NAME = "kiszara-local-media";
const STORE_NAME = "productMedia";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020] dark:text-white dark:[color-scheme:dark]";

const labelClass =
  "text-sm font-medium text-[#202020] dark:text-[#E5E5E5]";

const mutedClass =
  "text-sm text-gray-500 dark:text-[#A3A3A3]";

const openMediaDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Unable to open media storage."));
  });
};

const getProductMedia = async (
  productId: number,
): Promise<StoredProductMedia | undefined> => {
  const db = await openMediaDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).get(productId);

    request.onsuccess = () => {
      db.close();
      resolve(request.result as StoredProductMedia | undefined);
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
};

const saveProductMedia = async (
  record: StoredProductMedia,
): Promise<void> => {
  const db = await openMediaDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).put(record);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null && "data" in error) {
    const data = error.data;

    if (
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
    ) {
      return data.message;
    }
  }

  return "Something went wrong. Please try again.";
};

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const productId = Number(id);
  const validId = Number.isInteger(productId) && productId > 0;

  const {
    data,
    isLoading: isProductLoading,
    isError,
    refetch,
  } = useGetProductByIdQuery(productId, {
    skip: !validId,
  });

  const [updateProduct, { isLoading: isUpdating }] =
    useUpdateProductMutation();

  const { data: categoriesData } = useGetProductCategoriesQuery();
  const { data: brandsData } = useGetProductBrandsQuery();

  const [form, setForm] = useState<ProductRequest>({
    name: "",
    description: "",
    price: 0,
    salePrice: null,
    categoryId: null,
    brandId: null,
    sku: "",
    status: "active",
    isFeatured: false,
  });

  const [images, setImages] = useState<MediaItem[]>([]);
  const [video, setVideo] = useState<MediaItem | null>(null);
  const [error, setError] = useState("");
  const [mediaSaved, setMediaSaved] = useState(false);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [mediaChanged, setMediaChanged] = useState(false);
  const [hasLocalMediaRecord, setHasLocalMediaRecord] = useState(false);

  const previewUrls = useRef(new Set<string>());

  const createPreview = (blob: Blob) => {
    const preview = URL.createObjectURL(blob);
    previewUrls.current.add(preview);
    return preview;
  };

  const removePreview = (preview: string) => {
    URL.revokeObjectURL(preview);
    previewUrls.current.delete(preview);
  };

  useEffect(() => {
    return () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.current.clear();
    };
  }, []);

  useEffect(() => {
    if (!data?.data) return;

    const product = data.data;

    setForm({
      name: product.name ?? "",
      description: product.description ?? "",
      price: Number(product.price),
      salePrice: product.salePrice ?? null,
      categoryId: product.categoryId ?? null,
      brandId: product.brandId ?? null,
      sku: product.sku ?? "",
      status: product.status,
      isFeatured: product.isFeatured,
    });
  }, [data]);

  useEffect(() => {
    if (!validId || !data?.data) return;

    let cancelled = false;

    const loadMedia = async () => {
      setMediaLoaded(false);

      try {
        const record = await getProductMedia(productId);

        if (cancelled) return;

        setHasLocalMediaRecord(Boolean(record));

        if (record) {
          const savedImages: MediaItem[] = record.images.map((image) => ({
            id: crypto.randomUUID(),
            name: image.name,
            type: image.type,
            blob: image.blob,
            preview: createPreview(image.blob),
          }));

          const savedVideo = record.video
            ? {
                id: crypto.randomUUID(),
                name: record.video.name,
                type: record.video.type,
                blob: record.video.blob,
                preview: createPreview(record.video.blob),
              }
            : null;

          setImages(savedImages);
          setVideo(savedVideo);
        } else {
          setImages([]);
          setVideo(null);
        }

        setMediaChanged(false);
      } catch {
        if (!cancelled) {
          setError("Unable to load locally saved product media.");
        }
      } finally {
        if (!cancelled) {
          setMediaLoaded(true);
        }
      }
    };

    loadMedia();

    return () => {
      cancelled = true;
    };
  }, [productId, validId, data?.data]);

  const updateField = <K extends keyof ProductRequest>(
    field: K,
    value: ProductRequest[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    const validFiles = files.filter(
      (file) =>
        file.type.startsWith("image/") &&
        file.size <= 10 * 1024 * 1024,
    );

    if (validFiles.length !== files.length) {
      setError(
        "Some images were rejected. Images must be valid and smaller than 10 MB each.",
      );
    } else {
      setError("");
    }

    const newImages: MediaItem[] = validFiles.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type,
      blob: file,
      preview: createPreview(file),
    }));

    setImages((prev) => [...prev, ...newImages]);
    setMediaChanged(true);
    setMediaSaved(false);

    event.target.value = "";
  };

  const handleVideoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      event.target.value = "";
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      setError("Video size must not exceed 100 MB.");
      event.target.value = "";
      return;
    }

    if (video) {
      removePreview(video.preview);
    }

    setVideo({
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type,
      blob: file,
      preview: createPreview(file),
    });

    setError("");
    setMediaChanged(true);
    setMediaSaved(false);

    event.target.value = "";
  };

  const removeImage = (imageId: string) => {
    setImages((prev) => {
      const selected = prev.find((image) => image.id === imageId);

      if (selected) {
        removePreview(selected.preview);
      }

      return prev.filter((image) => image.id !== imageId);
    });

    setMediaChanged(true);
    setMediaSaved(false);
  };

  const removeVideo = () => {
    if (video) {
      removePreview(video.preview);
    }

    setVideo(null);
    setMediaChanged(true);
    setMediaSaved(false);
  };

  const saveMediaLocally = async () => {
    const record: StoredProductMedia = {
      id: productId,
      productId,
      productName: form.name.trim(),
      sku: form.sku?.trim() || "",
      images: images.map((image) => ({
        name: image.name,
        type: image.type,
        blob: image.blob,
      })),
      video: video
        ? {
            name: video.name,
            type: video.type,
            blob: video.blob,
          }
        : null,
      savedAt: new Date().toISOString(),
    };

    await saveProductMedia(record);
    setHasLocalMediaRecord(true);
    setMediaSaved(true);
    setMediaChanged(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMediaSaved(false);

    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }

    if (!Number.isFinite(form.price) || form.price <= 0) {
      setError("Please enter a valid product price.");
      return;
    }

    if (
      form.salePrice !== null &&
      form.salePrice !== undefined &&
      form.salePrice > 0 &&
      form.salePrice >= form.price
    ) {
      setError("Sale price must be lower than the regular price.");
      return;
    }

    if (!mediaLoaded) {
      setError("Please wait until product media has finished loading.");
      return;
    }

    try {
      await updateProduct({
        id: productId,
        body: {
          ...form,
          name: form.name.trim(),
          sku: form.sku?.trim() || undefined,
          description: form.description?.trim() || undefined,
          salePrice: form.salePrice || null,
        },
      }).unwrap();

      if (mediaChanged || hasLocalMediaRecord) {
        await saveMediaLocally();
      }

      window.alert(
        mediaChanged || hasLocalMediaRecord
          ? "Product updated successfully. Local images and video have been saved in this browser."
          : "Product updated successfully.",
      );

      navigate("/admin/products");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (!validId) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8 text-center dark:border-red-900 dark:bg-[#262626]">
        <AlertCircle className="mx-auto mb-3 text-red-500" size={30} />
        <p className="font-medium">Invalid product ID.</p>
        <button
          onClick={() => navigate("/admin/products")}
          className="mt-4 rounded-xl bg-[#A66D70] px-5 py-3 text-sm text-white"
        >
          Back to Products
        </button>
      </div>
    );
  }

  if (isProductLoading) {
    return (
      <div className="py-20 text-center text-sm text-gray-500">
        Loading product details...
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center dark:border-[#383838] dark:bg-[#262626]">
        <AlertCircle className="mx-auto mb-3 text-red-500" size={30} />

        <p className="text-sm text-red-500">
          Unable to load product details.
        </p>

        <div className="mt-5 flex justify-center gap-3">
          <button
            onClick={() => refetch()}
            className="rounded-xl bg-[#A66D70] px-5 py-3 text-sm text-white"
          >
            Try Again
          </button>

          <button
            onClick={() => navigate("/admin/products")}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm dark:border-[#383838]"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => navigate("/admin/products")}
          className="rounded-xl border border-gray-200 p-2 text-[#202020] hover:bg-gray-100 dark:border-[#383838] dark:text-white dark:hover:bg-[#333333]"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-[#202020] dark:text-white">
            Edit Product
          </h1>

          <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
            Update product information and media.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="grid gap-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-[#383838] dark:bg-[#262626] md:grid-cols-2">
          <h2 className="font-semibold text-[#202020] dark:text-white md:col-span-2">
            Basic Information
          </h2>

          <label className="space-y-2">
            <span className={labelClass}>Product Name *</span>
            <input
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className={inputClass}
              placeholder="Enter product name"
            />
          </label>

          <label className="space-y-2">
            <span className={labelClass}>SKU</span>
            <input
              value={form.sku || ""}
              onChange={(e) => updateField("sku", e.target.value)}
              className={inputClass}
              placeholder="Enter SKU"
            />
          </label>

          <label className="space-y-2">
            <span className={labelClass}>Category</span>
            <select
              value={form.categoryId ?? ""}
              onChange={(e) =>
                updateField(
                  "categoryId",
                  e.target.value ? Number(e.target.value) : null,
                )
              }
              className={inputClass}
            >
              <option value="">Select category</option>
              {(categoriesData?.data ?? []).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className={labelClass}>Brand</span>
            <select
              value={form.brandId ?? ""}
              onChange={(e) =>
                updateField(
                  "brandId",
                  e.target.value ? Number(e.target.value) : null,
                )
              }
              className={inputClass}
            >
              <option value="">Select brand</option>
              {(brandsData?.data ?? []).map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className={labelClass}>Description</span>
            <textarea
              rows={4}
              value={form.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
              className={inputClass}
              placeholder="Write product description..."
            />
          </label>
        </section>

        <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-[#383838] dark:bg-[#262626]">
          <div>
            <h2 className="font-semibold text-[#202020] dark:text-white">
              Product Images & Video
            </h2>
            <p className={`mt-1 ${mutedClass}`}>
              Manage product images and video. Changes are saved locally in
              this browser until backend media upload is available.
            </p>
          </div>

          {!mediaLoaded ? (
            <p className={mutedClass}>Loading saved product media...</p>
          ) : (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#202020] dark:text-white">
                    Product Images
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-[#A3A3A3]">
                    {images.length} images
                  </span>
                </div>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-[#A66D70] hover:bg-[#F7F6F4] dark:border-[#555555] dark:hover:bg-[#303030]">
                  <ImagePlus size={32} className="mb-3 text-[#A66D70]" />
                  <span className="text-sm font-medium text-[#202020] dark:text-white">
                    Click to add images
                  </span>
                  <span className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
                    PNG, JPG, WEBP · Maximum 10 MB per image
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

                {images.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                    {images.map((image) => (
                      <div
                        key={image.id}
                        className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-[#383838]"
                      >
                        <img
                          src={image.preview}
                          alt={image.name}
                          className="h-36 w-full object-cover"
                        />

                        <button
                          type="button"
                          onClick={() => removeImage(image.id)}
                          className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-600 shadow hover:bg-red-50"
                          title="Remove image"
                        >
                          <X size={16} />
                        </button>

                        <p className="truncate p-2 text-xs text-gray-600 dark:text-[#A3A3A3]">
                          {image.name}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className={mutedClass}>
                    No locally saved images for this product.
                  </p>
                )}
              </div>

              <div className="space-y-3 border-t border-gray-100 pt-5 dark:border-[#383838]">
                <h3 className="text-sm font-semibold text-[#202020] dark:text-white">
                  Product Video
                </h3>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-[#A66D70] hover:bg-[#F7F6F4] dark:border-[#555555] dark:hover:bg-[#303030]">
                  <Video size={32} className="mb-3 text-[#A66D70]" />
                  <span className="text-sm font-medium text-[#202020] dark:text-white">
                    Click to upload or replace product video
                  </span>
                  <span className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
                    MP4, WEBM, MOV · Maximum 100 MB
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </label>

                {video ? (
                  <div className="rounded-xl border border-gray-200 p-3 dark:border-[#383838]">
                    <video
                      src={video.preview}
                      controls
                      className="max-h-72 w-full rounded-lg bg-black"
                    />

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2 text-sm text-gray-600 dark:text-[#A3A3A3]">
                        <Play size={16} className="shrink-0" />
                        <span className="truncate">{video.name}</span>
                      </div>

                      <button
                        type="button"
                        onClick={removeVideo}
                        className="flex shrink-0 items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <X size={15} />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className={mutedClass}>
                    No locally saved video for this product.
                  </p>
                )}
              </div>
            </>
          )}

          {mediaSaved && (
            <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700 dark:bg-green-950/40 dark:text-green-300">
              <CheckCircle2 size={18} />
              Media saved successfully in this browser.
            </div>
          )}
        </section>

        <section className="grid gap-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-[#383838] dark:bg-[#262626] md:grid-cols-2">
          <h2 className="font-semibold text-[#202020] dark:text-white md:col-span-2">
            Pricing & Status
          </h2>

          <label className="space-y-2">
            <span className={labelClass}>Regular Price (PKR) *</span>
            <input
              required
              min="0.01"
              step="0.01"
              type="number"
              value={form.price || ""}
              onChange={(e) =>
                updateField("price", Number(e.target.value))
              }
              className={inputClass}
            />
          </label>

          <label className="space-y-2">
            <span className={labelClass}>Sale Price (PKR)</span>
            <input
              min="0"
              step="0.01"
              type="number"
              value={form.salePrice ?? ""}
              onChange={(e) =>
                updateField(
                  "salePrice",
                  e.target.value ? Number(e.target.value) : null,
                )
              }
              className={inputClass}
            />
          </label>

          <label className="space-y-2">
            <span className={labelClass}>Status</span>
            <select
              value={form.status}
              onChange={(e) =>
                updateField(
                  "status",
                  e.target.value as ProductRequest["status"],
                )
              }
              className={inputClass}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="draft">Draft</option>
            </select>
          </label>

          <label className="flex items-center gap-3 self-end pb-3">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) =>
                updateField("isFeatured", e.target.checked)
              }
              className="h-4 w-4 accent-[#A66D70]"
            />
            <span className={labelClass}>Featured Product</span>
          </label>
        </section>

        {error && (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-[#202020] hover:bg-gray-100 dark:border-[#383838] dark:text-white dark:hover:bg-[#333333]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isUpdating || !mediaLoaded}
            className="flex items-center gap-2 rounded-xl bg-[#A66D70] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            <Save size={17} />
            {isUpdating ? "Updating..." : "Update Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProduct;