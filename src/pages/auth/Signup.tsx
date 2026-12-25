import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  User,
  Mail,
  Phone,
  LockKeyhole,
  Sun,
  Moon,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useRegisterMutation } from "../../services/api/authApi";

function SignupPage() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [register, { isLoading }] = useRegisterMutation();

  useEffect(() => {
    localStorage.setItem("kiszara-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^.{8,}$/;

  const entryVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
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
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    };

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (!passwordRegex.test(password)) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(newErrors);
    setServerError("");
    setSuccessMessage("");

    if (Object.values(newErrors).some(Boolean)) return;

    try {
      const result = await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || undefined,
      }).unwrap();

      setSuccessMessage(
        result.message || "Account created successfully.",
      );

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1200);
    } catch (error: unknown) {
      const apiError = error as {
        data?: { message?: string };
        message?: string;
      };

      setServerError(
        apiError?.data?.message ||
          apiError?.message ||
          "Something went wrong. Please try again.",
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
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:border-[#A66D70] hover:bg-[#A66D70] hover:text-white sm:h-11 sm:w-11 ${
            isDark
              ? "border-[#3A3A3A] bg-[#202020] text-white"
              : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020]"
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
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className="relative z-10 my-12 max-w-xl"
          >
            <motion.div
              variants={entryVariants}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#A66D70]" />

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A66D70]">
                Begin Your Journey
              </p>
            </motion.div>

            <motion.h1
              variants={entryVariants}
              className="font-serif text-6xl font-medium leading-[1.12] tracking-tight xl:text-7xl"
            >
              Style begins
              <br />
              with you.
              <br />
              <span className="italic text-[#A66D70]">
                Make it yours.
              </span>
            </motion.h1>

            <motion.p
              variants={entryVariants}
              className={`mt-7 max-w-sm text-sm leading-8 ${
                isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
              }`}
            >
              Discover timeless fashion, effortless elegance and
              collections designed to make every moment yours.
            </motion.p>
          </motion.div>
        </motion.section>

        {/* RIGHT SIDE - SIGNUP FORM */}

        <section className="relative col-span-full flex min-h-[calc(100svh-24px)] items-center justify-center px-3 py-14 sm:px-10 sm:py-12 lg:col-span-1 lg:min-h-[850px] lg:px-8 lg:py-16 xl:px-14">
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={staggerVariants}
            className="w-full max-w-lg"
          >
            {/* HEADING */}

            <motion.div
              variants={entryVariants}
              className="mb-6 sm:mb-9"
            >
              <div className="mb-3 flex items-center gap-3 sm:mb-6">
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66D70] sm:text-xs sm:tracking-[0.3em]">
                  Create Your Account
                </p>
              </div>

              <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-5xl">
                Join the{" "}
                <span className="italic text-[#A66D70]">
                  KISZRA.
                </span>
              </h2>

              <p
                className={`mt-3 text-xs leading-6 sm:mt-5 sm:text-sm sm:leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Create your account and discover a world of
                effortless elegance.
              </p>
            </motion.div>

            {/* SIGNUP FORM */}

            <motion.form
              onSubmit={handleSubmit}
              noValidate
              variants={staggerVariants}
              className="flex flex-col gap-4 sm:gap-5"
            >
              {/* FULL NAME */}

              <motion.div variants={entryVariants}>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-xs font-semibold sm:mb-3"
                >
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`h-11 w-full border pl-12 pr-4 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-3.5 ${
                      isDark
                        ? "bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } ${
                      errors.fullName
                        ? "border-red-500"
                        : isDark
                          ? "border-[#3A3A3A]"
                          : "border-[#E8E3DE]"
                    } focus:border-[#A66D70]`}
                  />
                </div>

                {errors.fullName && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.fullName}
                  </p>
                )}
              </motion.div>

              {/* EMAIL */}

              <motion.div variants={entryVariants}>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold sm:mb-3"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`h-11 w-full border pl-12 pr-4 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-3.5 ${
                      isDark
                        ? "bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } ${
                      errors.email
                        ? "border-red-500"
                        : isDark
                          ? "border-[#3A3A3A]"
                          : "border-[#E8E3DE]"
                    } focus:border-[#A66D70]`}
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </motion.div>

              {/* PHONE */}

              <motion.div variants={entryVariants}>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold sm:mb-3"
                >
                  Phone Number{" "}
                  <span className="font-normal text-[#85838A]">
                    (Optional)
                  </span>
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`h-11 w-full border pl-12 pr-4 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-3.5 ${
                      isDark
                        ? "border-[#3A3A3A] bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } focus:border-[#A66D70]`}
                  />
                </div>
              </motion.div>

              {/* PASSWORD */}

              <motion.div variants={entryVariants}>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-semibold sm:mb-3"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    strokeWidth={1.5}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A5A1A0]"
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create your password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`h-11 w-full border pl-12 pr-12 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-3.5 ${
                      isDark
                        ? "bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } ${
                      errors.password
                        ? "border-red-500"
                        : isDark
                          ? "border-[#3A3A3A]"
                          : "border-[#E8E3DE]"
                    } focus:border-[#A66D70]`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85838A] transition-colors hover:text-[#A66D70]"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </motion.div>

              {/* API MESSAGES */}

              {serverError && (
                <motion.p
                  variants={entryVariants}
                  className="text-center text-xs text-red-500 sm:text-sm"
                >
                  {serverError}
                </motion.p>
              )}

              {successMessage && (
                <motion.p
                  variants={entryVariants}
                  className="text-center text-xs text-green-600 sm:text-sm"
                >
                  {successMessage}
                </motion.p>
              )}

              {/* SIGNUP BUTTON */}

              <motion.button
                type="submit"
                disabled={isLoading || !!successMessage}
                variants={entryVariants}
                whileHover={
                  shouldReduceMotion ? undefined : { scale: 1.01 }
                }
                whileTap={
                  shouldReduceMotion ? undefined : { scale: 0.98 }
                }
                className={`group flex min-h-12 w-full items-center justify-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:!bg-[#A66D70] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-14 sm:py-4 ${
                  isDark
                    ? "bg-[#FAF8F5] text-[#202020]"
                    : "bg-[#202020] text-white"
                }`}
              >
                {isLoading ? "Creating Account..." : "Create Account"}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.form>

            {/* LOGIN LINK */}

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
                Already have an account?
              </p>

              <Link
                to="/login"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] transition-colors hover:underline"
              >
                Login to Your Account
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
}

export default SignupPage;