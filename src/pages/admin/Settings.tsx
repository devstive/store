
import { useEffect, useState } from "react";
import {
  Save,
  Store,
  Bell,
  ShieldCheck,
  Settings as SettingsIcon,
  Mail,
  Monitor,
  LockKeyhole,
  CheckCircle2,
  Moon,
  Sun,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
  Info,
} from "lucide-react";

const sectionClass =
  "scroll-mt-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-[#383838] dark:bg-[#171717]";

export default function Settings() {
  const [notifications, setNotifications] = useState(
    () => localStorage.getItem("kiszara-admin-notifications") !== "false",
  );

  const [emailAlerts, setEmailAlerts] = useState(
    () => localStorage.getItem("kiszara-email-alerts") !== "false",
  );

  const [saved, setSaved] = useState(false);

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(localStorage.getItem("kiszara-theme") === "dark");
    };

    const observer = new MutationObserver(updateTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("storage", updateTheme);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", updateTheme);
    };
  }, []);

  const handleSave = () => {
    localStorage.setItem("kiszara-admin-notifications", String(notifications));
    localStorage.setItem("kiszara-email-alerts", String(emailAlerts));

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setNotifications(true);
    setEmailAlerts(true);
    setSaved(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-gray-500 dark:text-[#A3A3A3]">
            Store Management / Settings
          </p>

          <div className="mt-2 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A66D70]/10 text-[#A66D70]">
              <SettingsIcon size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[#202020] dark:text-white">
                Settings
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-[#A3A3A3]">
                Customize your store management experience.
              </p>
            </div>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 dark:border-green-900 dark:bg-green-500/10 dark:text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Admin Panel
        </span>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <OverviewCard
          icon={<Store size={20} />}
          label="Store"
          value="KISZARA"
          description="Store configuration"
        />

        <OverviewCard
          icon={<Bell size={20} />}
          label="Notifications"
          value={notifications ? "Enabled" : "Disabled"}
          description="Admin notification preference"
        />

        <OverviewCard
          icon={isDark ? <Moon size={20} /> : <Sun size={20} />}
          label="Appearance"
          value={isDark ? "Dark Mode" : "Light Mode"}
          description="Current dashboard theme"
        />
      </div>

      {/* Settings Navigation */}
      <div className="rounded-2xl border border-gray-200 bg-white p-3 dark:border-[#383838] dark:bg-[#171717]">
        <div className="mb-2 flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
          <SlidersHorizontal size={14} />
          Settings Sections
        </div>

        <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          <SectionLink href="#store" icon={<Store size={17} />} label="Store" />
          <SectionLink
            href="#notifications"
            icon={<Bell size={17} />}
            label="Notifications"
          />
          <SectionLink
            href="#appearance"
            icon={<Monitor size={17} />}
            label="Appearance"
          />
          <SectionLink
            href="#security"
            icon={<ShieldCheck size={17} />}
            label="Security"
          />
        </div>
      </div>

      {/* Store Information */}
      <section id="store" className={sectionClass}>
        <SectionHeader
          icon={<Store size={20} />}
          title="Store Information"
          description="Basic information about your online store."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <InputField
            label="Store Name"
            value="KISZARA"
            icon={<Store size={17} />}
          />

          <InputField
            label="Store Currency"
            value="PKR"
            icon={<span className="text-sm font-semibold">Rs</span>}
          />
        </div>

        <div className="mt-5 flex items-start gap-2 rounded-xl bg-gray-50 p-3 dark:bg-[#202020]">
          <Info size={16} className="mt-0.5 shrink-0 text-[#A66D70]" />
          <p className="text-xs leading-5 text-gray-500 dark:text-[#A3A3A3]">
            Store information is currently read-only and managed through the
            application configuration.
          </p>
        </div>
      </section>

      {/* Notifications */}
      <section id="notifications" className={sectionClass}>
        <SectionHeader
          icon={<Bell size={20} />}
          title="Notification Preferences"
          description="Choose which notification preferences you want to keep enabled."
        />

        <div className="divide-y divide-gray-100 dark:divide-[#383838]">
          <SettingToggle
            icon={<Monitor size={19} />}
            title="Admin Notifications"
            description="Receive notifications inside the admin dashboard."
            checked={notifications}
            onChange={setNotifications}
          />

          <SettingToggle
            icon={<Mail size={19} />}
            title="Email Alerts"
            description="Save your preference for email notifications."
            checked={emailAlerts}
            onChange={setEmailAlerts}
          />
        </div>

        <div className="mt-4 rounded-xl border border-[#A66D70]/20 bg-[#A66D70]/5 p-3">
          <p className="text-xs leading-5 text-gray-600 dark:text-gray-300">
            These preferences are stored in this browser. Actual email delivery
            and server-side notification control require backend support.
          </p>
        </div>
      </section>

      {/* Appearance */}
      <section id="appearance" className={sectionClass}>
        <SectionHeader
          icon={<Monitor size={20} />}
          title="Appearance"
          description="View your current dashboard display preferences."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <ThemeCard
            title="Light Mode"
            active={!isDark}
            icon={<Sun size={21} />}
            description="Bright and clean dashboard appearance."
          />

          <ThemeCard
            title="Dark Mode"
            active={isDark}
            icon={<Moon size={21} />}
            description="Dark interface for comfortable viewing."
          />
        </div>

        <p className="mt-4 text-xs text-gray-400">
          Use the theme toggle in the dashboard header to change appearance.
        </p>
      </section>

      {/* Security */}
      <section id="security" className={sectionClass}>
        <SectionHeader
          icon={<ShieldCheck size={20} />}
          title="Security & Privacy"
          description="Information about your account protection."
        />

        <div className="space-y-3">
          <SecurityItem
            icon={<LockKeyhole size={19} />}
            title="Authentication"
            description="Your account access is protected through the authentication system."
            status="Managed"
          />

          <SecurityItem
            icon={<ShieldCheck size={19} />}
            title="Account Security"
            description="Password and account recovery are managed through authentication."
            status="Protected"
          />
        </div>
      </section>

      {/* Save Actions */}
      <div className=" rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lg backdrop-blur dark:border-[#383838] dark:bg-[#171717]/95">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#202020] dark:text-white">
              Settings Preferences
            </p>
            <p className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
              Save your notification preferences.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 dark:border-[#383838] dark:text-gray-300 dark:hover:bg-[#252525]"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#A66D70] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#925C60] active:scale-[0.98]"
            >
              {saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
              {saved ? "Changes Saved" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md dark:border-[#383838] dark:bg-[#171717]">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A66D70]/10 text-[#A66D70]">
          {icon}
        </div>
        <ChevronRight size={18} className="text-gray-300" />
      </div>

      <p className="mt-4 text-sm text-gray-500 dark:text-[#A3A3A3]">
        {label}
      </p>
      <p className="mt-1 text-xl font-bold text-[#202020] dark:text-white">
        {value}
      </p>
      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A66D70]/10 text-[#A66D70]">
        {icon}
      </div>

      <div>
        <h2 className="font-semibold text-[#202020] dark:text-white">
          {title}
        </h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
          {description}
        </p>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-[#202020] dark:text-[#E5E5E5]">
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>

        <input
          value={value}
          readOnly
          className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm font-medium text-[#202020] outline-none dark:border-[#383838] dark:bg-[#202020] dark:text-white"
        />
      </div>
    </div>
  );
}

function SectionLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-[#A66D70]/10 hover:text-[#A66D70] dark:text-gray-300"
    >
      <span className="flex items-center gap-3">
        <span className="text-[#A66D70]">{icon}</span>
        {label}
      </span>
      <ChevronRight size={16} />
    </a>
  );
}

function SettingToggle({
  icon,
  title,
  description,
  checked,
  onChange,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-5">
      <div className="flex items-center gap-3">
        <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-[#A66D70] dark:bg-[#252525] sm:flex">
          {icon}
        </div>

        <div>
          <p className="text-sm font-medium text-[#202020] dark:text-white">
            {title}
          </p>
          <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-[#A3A3A3]">
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#A66D70]/30 ${
          checked
            ? "border-[#A66D70] bg-[#A66D70]"
            : "border-gray-300 bg-gray-300 dark:border-[#555] dark:bg-[#555]"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow-md transition-all duration-300 ${
            checked ? "left-[23px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function ThemeCard({
  title,
  active,
  icon,
  description,
}: {
  title: string;
  active: boolean;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <div
      className={`rounded-xl border p-4 transition ${
        active
          ? "border-[#A66D70] bg-[#A66D70]/5"
          : "border-gray-200 dark:border-[#383838]"
      }`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            active
              ? "bg-[#A66D70]/10 text-[#A66D70]"
              : "bg-gray-100 text-gray-500 dark:bg-[#252525] dark:text-gray-400"
          }`}
        >
          {icon}
        </div>

        {active && (
          <span className="flex items-center gap-1 text-xs font-semibold text-[#A66D70]">
            <CheckCircle2 size={15} />
            Active
          </span>
        )}
      </div>

      <h3 className="mt-4 text-sm font-semibold text-[#202020] dark:text-white">
        {title}
      </h3>
      <p className="mt-1 text-xs text-gray-500 dark:text-[#A3A3A3]">
        {description}
      </p>
    </div>
  );
}

function SecurityItem({
  icon,
  title,
  description,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#383838]">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A66D70]/10 text-[#A66D70]">
          {icon}
        </div>

        <div>
          <p className="text-sm font-semibold text-[#202020] dark:text-white">
            {title}
          </p>
          <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-[#A3A3A3]">
            {description}
          </p>
        </div>
      </div>

      <span className="w-fit rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400">
        {status}
      </span>
    </div>
  );
}
