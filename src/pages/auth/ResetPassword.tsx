import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import {
  ArrowRight,
  Sun,
  Moon,
  Sparkles,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";

import { useResetPasswordMutation } from "../../services/api/authApi";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const resetToken = location.state?.resetToken || "";

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  useEffect(() => {
    localStorage.setItem("kiszara-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!resetToken) {
      setError("Reset token is missing. Please verify OTP again.");
      return;
    }

    if (!newPassword.trim()) {
      setError("New password is required.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (!confirmPassword) {
      setError("Please confirm your password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await resetPassword({
        resetToken,
        newPassword,
      }).unwrap();

      setSuccess(response.message || "Password reset successfully.");

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1500);
    } catch (err: unknown) {
      const apiError = err as {
        data?: { message?: string };
      };

      setError(
        apiError?.data?.message ||
          "Password reset failed. Please try again.",
      );
    }
  };

  return (
    <main
      className={`flex min-h-screen items-center justify-center px-4 py-6 transition-colors duration-300 sm:px-6 lg:px-10 ${
        isDark
          ? "bg-[#171717] text-white"
          : "bg-[#FAF8F5] text-[#202020]"
      }`}
    >
      <div className="grid w-full max-w-[1440px] overflow-hidden transition-colors duration-300 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT SIDE - BRANDING */}

        <section className="relative flex min-h-[650px] flex-col justify-between overflow-hidden px-7 py-8 sm:px-10 sm:py-10 lg:min-h-[850px] lg:px-14 lg:py-40 xl:px-16">
          {/* THEME PICKER */}

          <div className="absolute right-7 top-7 sm:right-10 sm:top-10 lg:right-12 lg:top-12">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                isDark
                  ? "border-[#3A3A3A] bg-[#171717] text-white hover:bg-[#A66D70]"
                  : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] hover:bg-[#A66D70] hover:text-white"
              }`}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>

          <div className="relative z-10 my-8 max-w-xl lg:my-12">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#A66D70]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                Discover Your Style
              </p>
            </div>

            <h1 className="font-serif text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl">
              Elegance is
              <br />
              an attitude.
              <br />
              <span className="italic text-[#A66D70]">
                Make it yours.
              </span>
            </h1>

            <p
              className={`mt-7 max-w-sm text-sm leading-8 ${
                isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
              }`}
            >
              Explore timeless fashion, effortless elegance and collections
              designed to make every moment yours.
            </p>
          </div>
        </section>

        {/* RIGHT SIDE - RESET PASSWORD FORM */}

        <section className="relative flex min-h-[700px] items-center justify-center px-7 py-24 sm:px-10 lg:min-h-[850px] lg:px-14 lg:py-16 xl:px-16">
          <div className="w-full max-w-lg">
            {/* HEADING */}

            <div className="mb-10">
              <div className="mb-6 flex items-center gap-3">
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                  Secure Your Account
                </p>
              </div>

              <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Reset Your{" "}
                <span className="italic text-[#A66D70]">
                  Password.
                </span>
              </h2>

              <p
                className={`mt-5 text-sm leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Create a new secure password for your KISZARA account.
                Make sure your password is at least 8 characters long.
              </p>
            </div>

            {/* RESET PASSWORD FORM */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-7"
            >
              {/* NEW PASSWORD */}

              <div>
                <label
                  htmlFor="newPassword"
                  className="mb-3 block text-xs font-semibold"
                >
                  New Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="newPassword"
                    name="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={`w-full border py-4 pl-12 pr-12 text-sm outline-none transition-all duration-300 ${
                      isDark
                        ? "border-[#3A3A3A] bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } focus:border-[#A66D70]`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword((prev) => !prev)
                    }
                    aria-label={
                      showNewPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A5A1A0] transition-colors hover:text-[#A66D70]"
                  >
                    {showNewPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-3 block text-xs font-semibold"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full border py-4 pl-12 pr-12 text-sm outline-none transition-all duration-300 ${
                      isDark
                        ? "border-[#3A3A3A] bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } focus:border-[#A66D70]`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A5A1A0] transition-colors hover:text-[#A66D70]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <p className="text-center text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}

              {success && (
                <p className="text-center text-sm text-green-500">
                  {success}
                </p>
              )}

              {/* RESET BUTTON */}

              <button
                type="submit"
                disabled={isLoading || !!success}
                className={`group flex min-h-14 w-full items-center justify-center gap-3 px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60 ${
                  isDark
                    ? "bg-[#FAF8F5] text-[#202020] hover:bg-[#A66D70] hover:text-white"
                    : "bg-[#202020] text-white hover:bg-[#A66D70]"
                }`}
              >
                {isLoading ? "Resetting..." : "Reset Password"}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* BACK TO LOGIN */}

            <div
              className={`mt-10 border-t pt-8 text-center ${
                isDark ? "border-[#3A3A3A]" : "border-[#E8E3DE]"
              }`}
            >
              <p
                className={`text-sm ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Remember your password?
              </p>

              <Link
                to="/login"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] transition-colors hover:underline"
              >
                Back to Login
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* BOTTOM TEXT */}

            <p
              className={`mt-10 text-center text-[10px] uppercase tracking-[0.2em] ${
                isDark ? "text-[#85838A]" : "text-[#A5A1A0]"
              }`}
            >
              Welcome to KISZARA — Discover your style.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ResetPassword;