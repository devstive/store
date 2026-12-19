import { useEffect, useRef, useState, type FormEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import {
  ArrowRight,
  Sun,
  Moon,
  Sparkles,
  Mail,
} from "lucide-react";

import { useVerifyOtpMutation } from "../../services/api/authApi";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  useEffect(() => {
    localStorage.setItem("kiszara-theme", isDark ? "dark" : "light");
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

        {/* RIGHT SIDE - VERIFY OTP FORM */}

        <section className="relative flex min-h-[700px] items-center justify-center px-7 py-24 sm:px-10 lg:min-h-[850px] lg:px-14 lg:py-16 xl:px-16">

          <div className="w-full max-w-lg">

            {/* HEADING */}

            <div className="mb-10">
              <div className="mb-6 flex items-center gap-3">
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                  Account Verification
                </p>
              </div>

              <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Verify Your{" "}
                <span className="italic text-[#A66D70]">
                  Email.
                </span>
              </h2>

              <p
                className={`mt-5 text-sm leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                We've sent a verification code to your registered email
                address. Enter the 6-digit code below to continue.
              </p>
            </div>

            {/* EMAIL ADDRESS */}

            {email && (
              <div
                className={`mb-8 flex items-center gap-3 border p-4 ${
                  isDark
                    ? "border-[#3A3A3A] bg-[#202020]"
                    : "border-[#E8E3DE] bg-white"
                }`}
              >
                <Mail size={18} className="shrink-0 text-[#A66D70]" />

                <p className="break-all text-sm font-medium">
                  {email}
                </p>
              </div>
            )}

            {/* VERIFY OTP FORM */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-7"
            >
              <div>
                <label className="mb-4 block text-xs font-semibold">
                  Verification Code
                </label>

                <div className="flex justify-between gap-2 sm:gap-4">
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
                      className={`h-12 w-full min-w-0 border text-center text-xl font-semibold outline-none transition-all duration-300 sm:h-16 ${
                        isDark
                          ? "border-[#3A3A3A] bg-[#202020] text-white"
                          : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020]"
                      } focus:border-[#A66D70] focus:ring-1 focus:ring-[#A66D70]`}
                    />
                  ))}
                </div>
              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <p className="text-center text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* VERIFY BUTTON */}

              <button
                type="submit"
                disabled={isLoading}
                className={`group flex min-h-14 w-full items-center justify-center gap-3 px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60 ${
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
              </button>
            </form>

            {/* BACK TO FORGOT PASSWORD */}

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
                Didn't receive the code?
              </p>

              <Link
                to="/forgot-password"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] transition-colors hover:underline"
              >
                Try Again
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

export default VerifyOtp;