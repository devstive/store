
import { useMemo, useState } from "react";
import {
  Boxes,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Pencil,
  X,
  Package,
  Lock,
  AlertTriangle,
} from "lucide-react";

import {
  useGetInventoryQuery,
  useCreateInventoryMutation,
  useUpdateInventoryMutation,
  useDeleteInventoryMutation,
} from "../../services/api/inventoryApi";

import { useGetProductsQuery } from "../../services/api/productApi";

import type { InventoryRequest } from "../../services/api/inventoryApi";

const initialForm: InventoryRequest = {
  productId: 0,
  quantity: 0,
  reservedQuantity: 0,
  lowStockLimit: 5,
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020] dark:text-white dark:placeholder:text-[#777777] dark:[color-scheme:dark]";

const labelClass = "text-sm font-medium text-[#202020] dark:text-[#E5E5E5]";

const Inventory = () => {
  const { data, isLoading, isError, refetch } = useGetInventoryQuery();

  const { data: productsData } = useGetProductsQuery();

  const [createInventory, { isLoading: isCreating }] =
    useCreateInventoryMutation();

  const [updateInventory, { isLoading: isUpdating }] =
    useUpdateInventoryMutation();

  const [deleteInventory, { isLoading: isDeleting }] =
    useDeleteInventoryMutation();

  const [form, setForm] = useState<InventoryRequest>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const inventory = data?.data ?? [];
  const products = productsData?.data ?? [];

  const productMap = useMemo(
    () => new Map(products.map((product) => [product.id, product.name])),
    [products],
  );

  const filteredInventory = inventory.filter((item) => {
    const productName = productMap.get(item.productId) || "";
    const query = search.toLowerCase().trim();

    return (
      productName.toLowerCase().includes(query) ||
      String(item.productId).includes(query)
    );
  });

  const totalStock = inventory.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  const totalReserved = inventory.reduce(
    (total, item) => total + Number(item.reservedQuantity || 0),
    0,
  );

  const lowStockCount = inventory.filter(
    (item) =>
      Number(item.quantity || 0) -
        Number(item.reservedQuantity || 0) <=
      Number(item.lowStockLimit ?? 5),
  ).length;

  const updateField = (field: keyof InventoryRequest, value: number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleEdit = (item: (typeof inventory)[number]) => {
    setForm({
      productId: item.productId,
      variantId: item.variantId,
      quantity: item.quantity,
      reservedQuantity: item.reservedQuantity,
      lowStockLimit: item.lowStockLimit,
    });

    setEditingId(item.id);
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.productId) {
      setError("Please select a product.");
      return;
    }

    if (
      form.quantity < 0 ||
      Number(form.reservedQuantity || 0) < 0 ||
      Number(form.lowStockLimit ?? 0) < 0
    ) {
      setError("Stock quantities cannot be negative.");
      return;
    }

    if (Number(form.reservedQuantity || 0) > form.quantity) {
      setError("Reserved quantity cannot exceed total quantity.");
      return;
    }

    try {
      if (editingId !== null) {
        await updateInventory({
          id: editingId,
          body: form,
        }).unwrap();
      } else {
        await createInventory(form).unwrap();
      }

      resetForm();
    } catch (err) {
      const apiError = err as { data?: { message?: string } };

      setError(
        apiError.data?.message || "Failed to save inventory record.",
      );
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this inventory record?",
    );

    if (!confirmed) return;

    setError("");

    try {
      await deleteInventory(id).unwrap();
    } catch (err) {
      const apiError = err as { data?: { message?: string } };

      setError(
        apiError.data?.message || "Failed to delete inventory record.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#202020] dark:text-white">
            Inventory
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
            Monitor and manage your product stock.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-[#A66D70] px-5 py-3 text-sm font-semibold text-white"
        >
          <Plus size={18} />
          Add Stock
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
          <Boxes size={20} className="text-[#A66D70]" />
          <h2 className="mt-3 text-2xl font-bold text-[#202020] dark:text-white">
            {inventory.length}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
            Inventory Records
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
          <Package size={20} className="text-[#A66D70]" />
          <h2 className="mt-3 text-2xl font-bold text-[#202020] dark:text-white">
            {totalStock}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
            Total Stock
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
          <Lock size={20} className="text-[#A66D70]" />
          <h2 className="mt-3 text-2xl font-bold text-[#202020] dark:text-white">
            {totalReserved}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
            Reserved Stock
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#383838] dark:bg-[#262626]">
          <AlertTriangle size={20} className="text-red-500" />
          <h2 className="mt-3 text-2xl font-bold text-red-600 dark:text-red-400">
            {lowStockCount}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
            Low Stock Items
          </p>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 dark:border-[#383838] dark:bg-[#262626]"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[#202020] dark:text-white">
              {editingId !== null ? "Update Stock" : "Add Inventory"}
            </h2>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-[#A3A3A3] dark:hover:bg-[#333333]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className={labelClass}>Product *</span>

              <select
                required
                value={form.productId || ""}
                onChange={(e) =>
                  updateField("productId", Number(e.target.value))
                }
                className={inputClass}
              >
                <option value="">Select product</option>

                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-2">
              <span className={labelClass}>Quantity *</span>

              <input
                required
                type="number"
                min="0"
                value={form.quantity}
                onChange={(e) =>
                  updateField("quantity", Number(e.target.value))
                }
                className={inputClass}
              />
            </label>

            <label className="space-y-2">
              <span className={labelClass}>Reserved Quantity</span>

              <input
                type="number"
                min="0"
                value={form.reservedQuantity ?? 0}
                onChange={(e) =>
                  updateField("reservedQuantity", Number(e.target.value))
                }
                className={inputClass}
              />
            </label>

            <label className="space-y-2">
              <span className={labelClass}>Low Stock Limit</span>

              <input
                type="number"
                min="0"
                value={form.lowStockLimit ?? 5}
                onChange={(e) =>
                  updateField("lowStockLimit", Number(e.target.value))
                }
                className={inputClass}
              />
            </label>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-[#202020] hover:bg-gray-100 dark:border-[#383838] dark:text-white dark:hover:bg-[#333333]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isCreating || isUpdating}
              className="rounded-xl bg-[#A66D70] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {isCreating || isUpdating
                ? "Saving..."
                : editingId !== null
                  ? "Update Stock"
                  : "Save Stock"}
            </button>
          </div>
        </form>
      )}

      {error && !showForm && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#383838] dark:bg-[#262626]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 dark:border-[#383838]">
          <h2 className="font-semibold text-[#202020] dark:text-white">
            Stock Records ({filteredInventory.length})
          </h2>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 dark:border-[#383838]">
              <Search size={17} className="text-gray-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-40 bg-transparent py-2 text-sm text-[#202020] outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-[#777777]"
              />
            </div>

            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg border border-gray-200 p-2 text-[#202020] hover:bg-gray-50 dark:border-[#383838] dark:text-white dark:hover:bg-[#333333]"
              title="Refresh inventory"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        {isLoading ? (
          <p className="p-10 text-center text-gray-500 dark:text-[#A3A3A3]">
            Loading inventory...
          </p>
        ) : isError ? (
          <p className="p-10 text-center text-red-500">
            Failed to load inventory.
          </p>
        ) : filteredInventory.length === 0 ? (
          <div className="p-12 text-center">
            <Boxes
              className="mx-auto mb-3 text-gray-400 dark:text-[#777777]"
              size={36}
            />

            <p className="font-medium text-gray-700 dark:text-white">
              No inventory records found
            </p>

            <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
              Add stock to start managing your inventory.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 dark:bg-[#202020] dark:text-[#A3A3A3]">
                <tr>
                  <th className="px-5 py-4 font-medium">Product</th>
                  <th className="px-5 py-4 font-medium">Quantity</th>
                  <th className="px-5 py-4 font-medium">Reserved</th>
                  <th className="px-5 py-4 font-medium">Available</th>
                  <th className="px-5 py-4 font-medium">Stock Status</th>
                  <th className="px-5 py-4 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-[#383838]">
                {filteredInventory.map((item) => {
                  const available =
                    Number(item.quantity || 0) -
                    Number(item.reservedQuantity || 0);

                  const isLowStock =
                    available <= Number(item.lowStockLimit ?? 5);

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-[#303030]"
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-[#202020] dark:text-white">
                          {productMap.get(item.productId) ||
                            `Product #${item.productId}`}
                        </p>
                        <p className="mt-1 text-xs text-gray-400 dark:text-[#777777]">
                          ID: {item.productId}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-[#202020] dark:text-[#E5E5E5]">
                        {item.quantity}
                      </td>

                      <td className="px-5 py-4 text-[#202020] dark:text-[#E5E5E5]">
                        {item.reservedQuantity ?? 0}
                      </td>

                      <td className="px-5 py-4 font-semibold text-[#202020] dark:text-white">
                        {available}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            isLowStock
                              ? "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300"
                              : "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300"
                          }`}
                        >
                          {isLowStock ? "Low Stock" : "In Stock"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-[#A3A3A3] dark:hover:bg-[#404040]"
                            title="Edit stock"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            disabled={isDeleting}
                            className="rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-red-950/40"
                            title="Delete stock"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;
