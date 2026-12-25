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
import { motion, useReducedMotion } from "framer-motion";

import { useResetPasswordMutation } from "../../services/api/authApi";

const entryVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const resetToken = location.state?.resetToken || "";

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszra-theme") === "dark",
  );

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  useEffect(() => {
    localStorage.setItem("kiszra-theme", isDark ? "dark" : "light");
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
      className={`relative flex min-h-screen min-h-[100svh] items-center justify-center px-3 py-3 transition-colors duration-300 sm:px-6 sm:py-6 lg:px-10 ${
        isDark
          ? "bg-[#202020] text-white"
          : "bg-[#FAF8F5] text-[#202020]"
      }`}
    >
      {/* THEME TOGGLE */}

      <div className="fixed right-4 top-4 z-50 lg:absolute lg:right-8 lg:top-8 xl:right-12 xl:top-12">
        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          aria-label={
            isDark ? "Switch to light mode" : "Switch to dark mode"
          }
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11 ${
            isDark
              ? "border-[#3A3A3A] bg-[#171717] text-white hover:bg-[#A66D70]"
              : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] hover:bg-[#A66D70] hover:text-white"
          }`}
        >
          <motion.span
            key={isDark ? "sun" : "moon"}
            initial={
              shouldReduceMotion
                ? false
                : { rotate: -90, opacity: 0 }
            }
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </motion.span>
        </button>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT SIDE - BRANDING */}

        <motion.section
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={entryVariants}
          className="relative hidden min-h-[850px] flex-col justify-between overflow-hidden px-10 py-40 lg:flex lg:px-14 xl:px-16"
        >
          <motion.div
            variants={staggerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 my-12 max-w-xl"
          >
            <motion.div
              variants={entryVariants}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#A66D70]" />

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A66D70]">
                Discover Your Style
              </p>
            </motion.div>

            <motion.h1
              variants={entryVariants}
              className="font-serif text-6xl font-medium leading-[1.12] tracking-tight xl:text-7xl"
            >
              Elegance is
              <br />
              an attitude.
              <br />
              <span className="italic text-[#A66D70]">
                Make it yours.
              </span>
            </motion.h1>

            <motion.p
              variants={entryVariants}
              className={`mt-7 hidden max-w-sm text-sm leading-8 sm:block ${
                isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
              }`}
            >
              Explore timeless fashion, effortless elegance and collections
              designed to make every moment yours.
            </motion.p>
          </motion.div>
        </motion.section>

        {/* RIGHT SIDE - RESET PASSWORD FORM */}

        <section className="relative col-span-full flex min-h-[calc(100svh-24px)] items-center justify-center px-3 py-14 sm:px-10 sm:py-12 lg:col-span-1 lg:min-h-[850px] lg:px-8 lg:py-16 xl:px-14">
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={staggerVariants}
            className="w-full max-w-lg"
          >
            {/* HEADING */}

            <motion.div
              variants={staggerVariants}
              className="mb-6 sm:mb-9"
            >
              <motion.div
                variants={entryVariants}
                className="mb-3 flex items-center gap-3 sm:mb-6"
              >
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66D70] sm:text-xs sm:tracking-[0.3em]">
                  Secure Your Account
                </p>
              </motion.div>

              <motion.h2
                variants={entryVariants}
                className="font-serif text-3xl font-medium tracking-tight sm:text-5xl"
              >
                Reset Your{" "}
                <span className="italic text-[#A66D70]">
                  Password.
                </span>
              </motion.h2>

              <motion.p
                variants={entryVariants}
                className={`mt-3 text-xs leading-6 sm:mt-5 sm:text-sm sm:leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Create a new secure password for your KISZRA account.
                Make sure your password is at least 8 characters long.
              </motion.p>
            </motion.div>

            {/* RESET PASSWORD FORM */}

            <motion.form
              onSubmit={handleSubmit}
              noValidate
              variants={staggerVariants}
              className="flex flex-col gap-4 sm:gap-5"
            >
              {/* NEW PASSWORD */}

              <motion.div variants={entryVariants}>
                <label
                  htmlFor="newPassword"
                  className="mb-2 block text-xs font-semibold sm:mb-3"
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
                    className={`h-11 w-full border pl-12 pr-12 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-3.5 ${
                      isDark
                        ? "border-[#3A3A3A] bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } focus:border-[#A66D70]`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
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
              </motion.div>

              {/* CONFIRM PASSWORD */}

              <motion.div variants={entryVariants}>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-xs font-semibold sm:mb-3"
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
                    className={`h-11 w-full border pl-12 pr-12 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-3.5 ${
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
              </motion.div>

              {/* ERROR MESSAGE */}

              {error && (
                <motion.p
                  variants={entryVariants}
                  className="text-center text-xs text-red-500 sm:text-sm"
                >
                  {error}
                </motion.p>
              )}

              {/* SUCCESS MESSAGE */}

              {success && (
                <motion.p
                  variants={entryVariants}
                  className="text-center text-xs text-green-500 sm:text-sm"
                >
                  {success}
                </motion.p>
              )}

              {/* RESET BUTTON */}

              <motion.button
                type="submit"
                disabled={isLoading || !!success}
                variants={entryVariants}
                whileHover={
                  shouldReduceMotion ? undefined : { scale: 1.01 }
                }
                whileTap={
                  shouldReduceMotion ? undefined : { scale: 0.98 }
                }
                className={`group flex min-h-12 w-full items-center justify-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-14 sm:py-4 ${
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
              </motion.button>
            </motion.form>

            {/* BACK TO LOGIN */}

            <motion.div
              variants={entryVariants}
              className={`mt-6 border-t pt-5 text-center sm:mt-8 sm:pt-7 ${
                isDark ? "border-[#3A3A3A]" : "border-[#E8E3DE]"
              }`}
            >
              <p
                className={`text-xs sm:text-sm ${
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
            </motion.div>

            {/* FOOTER */}

            <motion.p
              variants={entryVariants}
              className={`mt-5 text-center text-[9px] uppercase tracking-[0.15em] sm:mt-8 sm:text-[10px] sm:tracking-[0.2em] ${
                isDark ? "text-[#85838A]" : "text-[#A5A1A0]"
              }`}
            >
              Welcome to KISZRA — Discover your style.
            </motion.p>
          </motion.div>
        </section>
      </div>
    </main>
  );
};

export default ResetPassword;