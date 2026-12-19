import { useState } from "react";
import { Plus, Trash2, RefreshCw, Shapes } from "lucide-react";
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
} from "../../services/api/categoryApi";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020] dark:text-white dark:placeholder:text-[#777777]";

const Categories = () => {
  const { data, isLoading, isError, refetch } = useGetCategoriesQuery();

  const [createCategory, { isLoading: isCreating }] =
    useCreateCategoryMutation();

  const [deleteCategory, { isLoading: isDeleting }] =
    useDeleteCategoryMutation();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const categories = data?.data ?? [];

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    try {
      await createCategory({
        name: name.trim(),
        description: description.trim() || undefined,
      }).unwrap();

      setName("");
      setDescription("");
    } catch (err) {
      const apiError = err as { data?: { message?: string } };
      setError(apiError.data?.message || "Failed to create category.");
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmed) return;

    setError("");

    try {
      await deleteCategory(id).unwrap();
    } catch (err) {
      const apiError = err as { data?: { message?: string } };
      setError(apiError.data?.message || "Failed to delete category.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#202020] dark:text-white">
          Categories
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
          Manage your store product categories.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-[#383838] dark:bg-[#262626] md:grid-cols-[1fr_2fr_auto]"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Category name"
          className={inputClass}
        />

        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          className={inputClass}
        />

        <button
          type="submit"
          disabled={isCreating}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#A66D70] px-5 py-3 font-medium text-white disabled:opacity-60"
        >
          <Plus size={18} />
          {isCreating ? "Adding..." : "Add Category"}
        </button>
      </form>

      {error && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#383838] dark:bg-[#262626]">
        <div className="flex items-center justify-between border-b border-gray-100 p-5 dark:border-[#383838]">
          <h2 className="font-semibold text-[#202020] dark:text-white">
            All Categories ({categories.length})
          </h2>

          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-lg border border-gray-200 p-2 text-[#202020] hover:bg-gray-50 dark:border-[#383838] dark:text-white dark:hover:bg-[#333333]"
            title="Refresh categories"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {isLoading ? (
          <p className="p-8 text-center text-gray-500 dark:text-[#A3A3A3]">
            Loading categories...
          </p>
        ) : isError ? (
          <p className="p-8 text-center text-red-500">
            Failed to load categories.
          </p>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center">
            <Shapes
              className="mx-auto mb-3 text-gray-400 dark:text-[#777777]"
              size={35}
            />

            <p className="font-medium text-gray-700 dark:text-white">
              No categories found
            </p>

            <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
              Add your first category to get started.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-[#383838]">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between gap-4 p-5 transition hover:bg-gray-50 dark:hover:bg-[#303030]"
              >
                <div className="min-w-0">
                  <h3 className="font-medium text-[#202020] dark:text-white">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
                    {category.description || "No description"}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => handleDelete(category.id)}
                  className="shrink-0 rounded-lg p-2 text-red-500 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950/40"
                  title="Delete category"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;