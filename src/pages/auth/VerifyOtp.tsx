import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import { Link, useNavigate, useLocation } from "react-router";
import {
  ArrowRight,
  Sun,
  Moon,
  Sparkles,
  Mail,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useVerifyOtpMutation } from "../../services/api/authApi";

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

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const email = location.state?.email || "";

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszra-theme") === "dark",
  );

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  useEffect(() => {
    localStorage.setItem("kiszra-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleChange = (value: string, index: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;

    setOtp(updatedOtp);
    setError("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const updatedOtp = [...otp];
        updatedOtp[index] = "";
        setOtp(updatedOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }

      setError("");
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedOtp = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedOtp) return;

    const updatedOtp = Array(6).fill("");

    pastedOtp.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);
    setError("");

    const nextIndex = Math.min(pastedOtp.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email address is missing. Please try again.");
      return;
    }

    const otpCode = otp.join("");

    if (!/^\d{6}$/.test(otpCode)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      const response = await verifyOtp({
        email,
        otp: otpCode,
      }).unwrap();

      navigate("/reset-password", {
        state: {
          resetToken: response.resetToken,
        },
      });
    } catch (err: unknown) {
      const apiError = err as {
        data?: { message?: string };
      };

      setError(
        apiError?.data?.message ||
          "OTP verification failed. Please try again.",
      );
    }
  };

  return (
    <main
      className={`relative flex min-h-screen min-h-[100svh] items-center justify-center overflow-x-hidden px-3 py-3 transition-colors duration-300 sm:px-6 sm:py-8 lg:px-10 lg:py-6 ${
        isDark
          ? "bg-[#202020] text-white"
          : "bg-[#FAF8F5] text-[#202020]"
      }`}
    >
      {/* THEME PICKER */}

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

      <div className="mx-auto grid w-full max-w-[1440px] overflow-hidden transition-colors duration-300 lg:grid-cols-[1.1fr_0.9fr]">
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
              className={`mt-7 hidden max-w-sm text-sm leading-8 lg:block ${
                isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
              }`}
            >
              Explore timeless fashion, effortless elegance and collections
              designed to make every moment yours.
            </motion.p>
          </motion.div>
        </motion.section>

        {/* RIGHT SIDE - VERIFY OTP FORM */}

        <section className="relative col-span-full flex min-h-[calc(100svh-24px)] items-center justify-center px-2 py-14 sm:px-8 sm:py-12 lg:col-span-1 lg:min-h-[850px] lg:px-14 lg:py-16 xl:px-16">
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={staggerVariants}
            className="w-full max-w-lg"
          >
            {/* HEADING */}

            <motion.div
              variants={staggerVariants}
              className="mb-5 sm:mb-10"
            >
              <motion.div
                variants={entryVariants}
                className="mb-3 flex items-center gap-3 sm:mb-6"
              >
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A66D70] sm:text-xs sm:tracking-[0.3em]">
                  Account Verification
                </p>
              </motion.div>

              <motion.h2
                variants={entryVariants}
                className="font-serif text-3xl font-medium tracking-tight sm:text-5xl"
              >
                Verify Your{" "}
                <span className="italic text-[#A66D70]">
                  Email.
                </span>
              </motion.h2>

              <motion.p
                variants={entryVariants}
                className={`mt-3 text-xs leading-6 sm:mt-5 sm:text-sm sm:leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                We've sent a verification code to your registered email
                address. Enter the 6-digit code below to continue.
              </motion.p>
            </motion.div>

            {/* EMAIL ADDRESS */}

            {email && (
              <motion.div
                variants={entryVariants}
                className={`mb-5 flex items-center gap-3 border p-3 sm:mb-8 sm:p-4 ${
                  isDark
                    ? "border-[#3A3A3A] bg-[#202020]"
                    : "border-[#E8E3DE] bg-white"
                }`}
              >
                <Mail size={18} className="shrink-0 text-[#A66D70]" />

                <p className="break-all text-xs font-medium sm:text-sm">
                  {email}
                </p>
              </motion.div>
            )}

            {/* VERIFY OTP FORM */}

            <motion.form
              onSubmit={handleSubmit}
              noValidate
              variants={staggerVariants}
              className="flex flex-col gap-5 sm:gap-7"
            >
              <motion.div variants={entryVariants}>
                <label className="mb-3 block text-xs font-semibold sm:mb-4">
                  Verification Code
                </label>

                <div className="flex justify-between gap-1.5 min-[360px]:gap-2 sm:gap-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(element) => {
                        inputRefs.current[index] = element;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={
                        index === 0 ? "one-time-code" : "off"
                      }
                      maxLength={1}
                      value={digit}
                      onChange={(e) =>
                        handleChange(e.target.value, index)
                      }
                      onKeyDown={(e) =>
                        handleKeyDown(e, index)
                      }
                      onPaste={handlePaste}
                      aria-label={`OTP digit ${index + 1}`}
                      className={`h-11 w-full min-w-0 border text-center text-lg font-semibold outline-none transition-all duration-300 min-[360px]:h-12 sm:h-16 sm:text-xl ${
                        isDark
                          ? "border-[#3A3A3A] bg-[#202020] text-white"
                          : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020]"
                      } focus:border-[#A66D70] focus:ring-1 focus:ring-[#A66D70]`}
                    />
                  ))}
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

              {/* VERIFY BUTTON */}

              <motion.button
                type="submit"
                disabled={isLoading}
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
                {isLoading ? "Verifying..." : "Verify OTP"}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.form>

            {/* BACK TO FORGOT PASSWORD */}

            <motion.div
              variants={entryVariants}
              className={`mt-6 border-t pt-5 text-center sm:mt-10 sm:pt-8 ${
                isDark ? "border-[#3A3A3A]" : "border-[#E8E3DE]"
              }`}
            >
              <p
                className={`text-xs sm:text-sm ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Didn't receive the code?
              </p>

              <Link
                to="/forgot-password"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] transition-colors hover:underline sm:mt-3"
              >
                Try Again
                <ArrowRight size={15} />
              </Link>
            </motion.div>

            {/* BOTTOM TEXT */}

            <motion.p
              variants={entryVariants}
              className={`mt-5 text-center text-[9px] uppercase tracking-[0.12em] sm:mt-10 sm:text-[10px] sm:tracking-[0.2em] ${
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

export default VerifyOtp;