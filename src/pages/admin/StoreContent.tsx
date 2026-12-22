
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";

import {
  Image,
  FileText,
  Layout,
  Save,
  Eye,
  Upload,
  X,
  RotateCcw,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

interface StoreContentData {
  heroTitle: string;
  heroSubtitle: string;
  announcement: string;
  bannerImage: string;
}

// interface ApiResponse {
//   success: boolean;
//   message: string;
//   data: StoreContentData;
// }

const defaultContent: StoreContentData = {
  heroTitle: "Discover Your Style",
  heroSubtitle: "Explore our latest collection.",
  announcement: "Welcome to KISZARA",
  bannerImage: "",
};

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "/api/v1"
).replace(/\/+$/, "");

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020] dark:text-white";

const sectionClass =
  "rounded-xl border border-gray-200 bg-white p-6 dark:border-[#383838] dark:bg-[#171717]";

const getToken = () => {
  return sessionStorage.getItem("kiszara-token");
};

const getErrorMessage = (data: unknown): string => {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
  ) {
    return data.message;
  }

  return "Something went wrong. Please try again.";
};

export default function StoreContent() {
  const [content, setContent] =
    useState<StoreContentData>(defaultContent);

  const [savedContent, setSavedContent] =
    useState<StoreContentData>(defaultContent);

  const [bannerFile, setBannerFile] = useState<File | null>(null);

  const [bannerPreview, setBannerPreview] = useState("");

  const [removeBanner, setRemoveBanner] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const previewUrlRef = useRef<string | null>(null);

  // Release temporary image preview
  const clearPreviewUrl = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearPreviewUrl();
    };
  }, []);

  // GET: Load existing store content
  const fetchStoreContent = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/store-content`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "ngrok-skip-browser-warning": "true",
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(getErrorMessage(result));
      }

      const data: StoreContentData = {
        ...defaultContent,
        ...result.data,
      };

      setContent(data);
      setSavedContent(data);
      setBannerPreview(data.bannerImage || "");
      setBannerFile(null);
      setRemoveBanner(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load store content.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchStoreContent();
  }, []);

  // Update text fields
  const updateContent = <K extends keyof StoreContentData>(
    field: K,
    value: StoreContentData[K],
  ) => {
    setContent((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSuccess("");
  };

  // Upload banner image
  const handleBannerUpload = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Banner image must not exceed 5 MB.");
      event.target.value = "";
      return;
    }

    clearPreviewUrl();

    const preview = URL.createObjectURL(file);

    previewUrlRef.current = preview;

    setBannerFile(file);
    setBannerPreview(preview);
    setRemoveBanner(false);

    setError("");
    setSuccess("");

    event.target.value = "";
  };

  // Remove banner
  const handleRemoveBanner = () => {
    clearPreviewUrl();

    setBannerFile(null);
    setBannerPreview("");
    setRemoveBanner(true);

    updateContent("bannerImage", "");
  };

  // PUT: Save changes
  const handleSave = async () => {
    if (!content.heroTitle.trim()) {
      setError("Hero title is required.");
      return;
    }

    if (!content.announcement.trim()) {
      setError("Announcement text is required.");
      return;
    }

    setIsSaving(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();

      formData.append("heroTitle", content.heroTitle.trim());
      formData.append("heroSubtitle", content.heroSubtitle.trim());
      formData.append("announcement", content.announcement.trim());

      if (bannerFile) {
        formData.append("bannerImage", bannerFile);
      }

      formData.append("removeBanner", String(removeBanner));

      const token = getToken();

      const response = await fetch(
        `${API_BASE_URL}/admin/store-content`,
        {
          method: "PUT",
          headers: {
            Accept: "application/json",
            "ngrok-skip-browser-warning": "true",
            ...(token
              ? { Authorization: `Bearer ${token}` }
              : {}),
          },
          body: formData,
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(getErrorMessage(result));
      }

      const updatedData: StoreContentData = {
        ...content,
        ...result.data,
      };

      setContent(updatedData);
      setSavedContent(updatedData);
      setBannerPreview(updatedData.bannerImage || "");
      setBannerFile(null);
      setRemoveBanner(false);

      clearPreviewUrl();

      setSuccess("Store content updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save store content.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Restore last saved content (not default content)
  const handleReset = () => {
    clearPreviewUrl();

    setContent(savedContent);
    setBannerPreview(savedContent.bannerImage || "");
    setBannerFile(null);
    setRemoveBanner(false);

    setError("");
    setSuccess("");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3 text-[#A66D70]">
        <LoaderCircle size={24} className="animate-spin" />
        <span className="text-sm">Loading store content...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#202020] dark:text-white">
          Store Content
        </h1>

        <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
          Manage your storefront content and homepage sections.
        </p>
      </div>

      {/* Hero Section */}
      <section className={sectionClass}>
        <div className="mb-5 flex items-center gap-3">
          <Layout className="text-[#A66D70]" />

          <h2 className="text-lg font-semibold text-[#202020] dark:text-white">
            Homepage Hero Section
          </h2>
        </div>

        <div className="space-y-4">

          <div>
            <label className="mb-2 block text-sm font-medium text-[#202020] dark:text-[#E5E5E5]">
              Hero Title
            </label>

            <input
              value={content.heroTitle}
              onChange={(e) =>
                updateContent("heroTitle", e.target.value)
              }
              maxLength={100}
              className={inputClass}
              placeholder="Enter hero title"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#202020] dark:text-[#E5E5E5]">
              Hero Subtitle
            </label>

            <textarea
              rows={3}
              value={content.heroSubtitle}
              onChange={(e) =>
                updateContent("heroSubtitle", e.target.value)
              }
              maxLength={250}
              className={inputClass}
              placeholder="Enter hero subtitle"
            />
          </div>

        </div>
      </section>

      {/* Banner Image */}
      <section className={sectionClass}>
        <div className="mb-5 flex items-center gap-3">
          <Image className="text-[#A66D70]" />

          <h2 className="text-lg font-semibold text-[#202020] dark:text-white">
            Banner Image
          </h2>
        </div>

        {bannerPreview ? (
          <div className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-[#383838]">

            <img
              src={bannerPreview}
              alt="Store banner"
              className="h-64 w-full object-cover"
            />

            <button
              type="button"
              onClick={handleRemoveBanner}
              className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-sm text-red-600 shadow"
            >
              <X size={16} />
              Remove
            </button>

          </div>
        ) : (
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-10 text-center transition hover:border-[#A66D70] hover:bg-[#F7F6F4] dark:border-[#444444] dark:hover:bg-[#252525]">

            <Upload
              size={32}
              className="mb-3 text-[#A66D70]"
            />

            <p className="text-sm font-medium text-[#202020] dark:text-white">
              Click to upload banner image
            </p>

            <p className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
              JPG, PNG, WEBP · Maximum 5 MB
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleBannerUpload}
              className="hidden"
            />

          </label>
        )}
      </section>

      {/* Announcement */}
      <section className={sectionClass}>
        <div className="mb-5 flex items-center gap-3">
          <FileText className="text-[#A66D70]" />

          <h2 className="text-lg font-semibold text-[#202020] dark:text-white">
            Announcement Bar
          </h2>
        </div>

        <input
          value={content.announcement}
          onChange={(e) =>
            updateContent("announcement", e.target.value)
          }
          maxLength={150}
          className={inputClass}
          placeholder="Enter announcement text"
        />
      </section>

      {/* Live Preview */}
      <section className={sectionClass}>
        <div className="mb-4 flex items-center gap-2">
          <Eye className="text-[#A66D70]" />

          <h2 className="text-lg font-semibold text-[#202020] dark:text-white">
            Storefront Preview
          </h2>
        </div>

        <div className="overflow-hidden rounded-xl">

          <div
            className="relative flex min-h-[280px] items-center justify-center bg-cover bg-center px-5 py-12 text-center text-white"
            style={{
              backgroundImage: bannerPreview
                ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("${bannerPreview}")`
                : "linear-gradient(135deg, #202020, #514044)",
            }}
          >

            <div className="relative z-10 max-w-xl">
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D9A5A8]">
                KISZARA
              </p>

              <h3 className="text-3xl font-semibold sm:text-4xl">
                {content.heroTitle || "Your Hero Title"}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm text-gray-200">
                {content.heroSubtitle || "Your hero subtitle"}
              </p>
            </div>

          </div>

          <div className="bg-[#A66D70] px-4 py-3 text-center text-sm text-white">
            {content.announcement || "Your announcement"}
          </div>

        </div>
      </section>

      {/* Messages */}
      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-sm text-green-700 dark:bg-green-950/30 dark:text-green-300">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap justify-end gap-3">

        <button
          type="button"
          onClick={handleReset}
          disabled={isSaving}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-[#202020] hover:bg-gray-50 disabled:opacity-50 dark:border-[#383838] dark:text-white dark:hover:bg-[#292929]"
        >
          <RotateCcw size={16} />
          Discard Changes
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 rounded-lg bg-[#A66D70] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#925B5E] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}

          {isSaving ? "Saving..." : "Save Changes"}
        </button>

      </div>

    </div>
  );
}
