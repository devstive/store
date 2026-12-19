
import { useState } from "react";
import {
  Image,
  FileText,
  Layout,
  Save,
  Eye,
} from "lucide-react";

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-[#202020] outline-none focus:border-[#A66D70] dark:border-[#383838] dark:bg-[#202020] dark:text-white";

const sectionClass =
  "rounded-xl border border-gray-200 bg-white p-6 dark:border-[#383838] dark:bg-[#171717]";

export default function StoreContent() {
  const [heroTitle, setHeroTitle] = useState("Discover Your Style");
  const [heroSubtitle, setHeroSubtitle] = useState(
    "Explore our latest collection.",
  );
  const [announcement, setAnnouncement] = useState(
    "Welcome to KISZARA",
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#202020] dark:text-white">
          Store Content
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
          Manage your storefront content and homepage sections.
        </p>
      </div>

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
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#202020] dark:text-[#E5E5E5]">
              Hero Subtitle
            </label>
            <textarea
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-5 flex items-center gap-3">
          <Image className="text-[#A66D70]" />
          <h2 className="text-lg font-semibold text-[#202020] dark:text-white">
            Banner Image
          </h2>
        </div>

        <div className="rounded-lg border-2 border-dashed border-gray-300 p-8 text-center dark:border-[#444444]">
          <Image size={32} className="mx-auto mb-3 text-gray-400" />
          <p className="text-sm font-medium text-[#202020] dark:text-white">
            Banner image upload
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
            Image upload requires backend storage support.
          </p>
          <button
            type="button"
            disabled
            className="mt-4 cursor-not-allowed rounded-lg bg-gray-200 px-4 py-2 text-sm text-gray-500 dark:bg-[#333333] dark:text-gray-400"
          >
            Upload Unavailable
          </button>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-5 flex items-center gap-3">
          <FileText className="text-[#A66D70]" />
          <h2 className="text-lg font-semibold text-[#202020] dark:text-white">
            Announcement Bar
          </h2>
        </div>

        <input
          value={announcement}
          onChange={(e) => setAnnouncement(e.target.value)}
          className={inputClass}
        />
      </section>

      <section className={sectionClass}>
        <h2 className="mb-4 text-lg font-semibold text-[#202020] dark:text-white">
          Content Preview
        </h2>

        <div className="rounded-lg bg-[#202020] px-6 py-12 text-center text-white">
          <p className="mb-3 text-xs uppercase tracking-widest text-[#A66D70]">
            KISZARA
          </p>
          <h3 className="text-3xl font-semibold">{heroTitle}</h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-300">
            {heroSubtitle}
          </p>
        </div>

        <div className="mt-3 bg-[#A66D70] px-4 py-3 text-center text-sm text-white">
          {announcement}
        </div>
      </section>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-[#202020] hover:bg-gray-50 dark:border-[#383838] dark:text-white dark:hover:bg-[#292929]"
        >
          <Eye size={16} />
          Reset
        </button>

        <button
          type="button"
          disabled
          title="Backend content management API is not available"
          className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-300 px-5 py-3 text-sm font-medium text-gray-600 dark:bg-[#383838] dark:text-gray-400"
        >
          <Save size={16} />
          Save Unavailable
        </button>
      </div>
    </div>
  );
}
