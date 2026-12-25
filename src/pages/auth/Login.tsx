import { Link, useNavigate } from "react-router";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  Sun,
  Moon,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { useLoginMutation } from "../../services/api/authApi";
import { useAppDispatch } from "../../hooks/redux";
import { setCredentials } from "../../store/slices/authSlice";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
      />
      <path
        fill="#EA4335"
        d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"
      />
    </svg>
  );
}

function LoginPage() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const shouldReduceMotion = useReducedMotion();

  const [login, { isLoading }] = useLoginMutation();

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
      email: "",
      password: "",
    };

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

    if (newErrors.email || newErrors.password) return;

    try {
      const result = await login({
        email: email.trim(),
        password,
      }).unwrap();

      if (!result.token || !result.data?.role) {
        throw new Error("Invalid login response from server.");
      }

      if (
        result.data.role !== "admin" &&
        result.data.role !== "customer"
      ) {
        throw new Error("This account does not have access.");
      }

      dispatch(
        setCredentials({
          user: result.data,
          token: result.token,
        }),
      );

      if (result.data.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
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
      {/* THEME PICKER */}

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
            initial={shouldReduceMotion ? false : { rotate: -90, opacity: 0 }}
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
            className="relative z-10 my-8 max-w-xl lg:my-12"
          >
            <motion.div
              variants={entryVariants}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#A66D70]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                Discover Your Style
              </p>
            </motion.div>

            <motion.h1
              variants={entryVariants}
              className="font-serif text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl"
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
              className={`mt-7 max-w-sm text-sm leading-8 ${
                isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
              }`}
            >
              Explore timeless fashion, effortless elegance and collections
              designed to make every moment yours.
            </motion.p>
          </motion.div>
        </motion.section>

        {/* RIGHT SIDE - LOGIN FORM */}

        <section className="relative col-span-full flex min-h-[calc(100svh-24px)] items-center justify-center px-4 py-14 sm:px-10 sm:py-12 lg:col-span-1 lg:min-h-[850px] lg:px-8 lg:py-16 xl:px-16">
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={staggerVariants}
            className="w-full max-w-lg"
          >
            {/* HEADING */}

            <motion.div
              variants={entryVariants}
              className="mb-6 sm:mb-10"
            >
              <div className="mb-3 flex items-center gap-3 sm:mb-6">
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A66D70] sm:text-xs sm:tracking-[0.3em]">
                  Welcome Back
                </p>
              </div>

              <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
                Login to Your{" "}
                <span className="italic text-[#A66D70]">
                  Account.
                </span>
              </h2>

              <p
                className={`mt-3 text-xs leading-6 sm:mt-5 sm:text-sm sm:leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Welcome back to KISZRA. Enter your details to access your
                account.
              </p>
            </motion.div>

            {/* LOGIN FORM */}

            <motion.form
              onSubmit={handleSubmit}
              noValidate
              variants={staggerVariants}
              className="flex flex-col gap-4 sm:gap-7"
            >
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
                    className={`h-11 w-full border py-2 pl-12 pr-4 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-4 ${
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
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`h-11 w-full border py-2 pl-12 pr-12 text-sm outline-none transition-all duration-300 sm:h-auto sm:py-4 ${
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
                      <EyeOff size={19} strokeWidth={1.7} />
                    ) : (
                      <Eye size={19} strokeWidth={1.7} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </motion.div>

              {/* FORGOT PASSWORD */}

              <motion.div
                variants={entryVariants}
                className="flex justify-end"
              >
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-[#A66D70] transition-colors hover:underline"
                >
                  Forgot Password?
                </Link>
              </motion.div>

              {/* SERVER ERROR */}

              {serverError && (
                <p className="text-center text-sm text-red-500">
                  {serverError}
                </p>
              )}

              {/* LOGIN BUTTON */}

              <motion.button
                type="submit"
                disabled={isLoading}
                variants={entryVariants}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className={`group flex min-h-12 w-full items-center justify-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:!bg-[#A66D70] hover:!text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-14 sm:py-4 ${
                  isDark
                    ? "bg-[#FAF8F5] text-[#202020]"
                    : "bg-[#202020] text-white"
                }`}
              >
                {isLoading ? "Logging in..." : "Login to Account"}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.form>

            {/* DIVIDER */}

            <motion.div
              variants={entryVariants}
              className="my-5 flex items-center gap-4 sm:my-7"
            >
              <span
                className={`h-px flex-1 ${
                  isDark ? "bg-[#3A3A3A]" : "bg-[#E8E3DE]"
                }`}
              />

              <span
                className={`text-[10px] font-medium uppercase tracking-[0.2em] ${
                  isDark ? "text-[#85838A]" : "text-[#A5A1A0]"
                }`}
              >
                Or continue with
              </span>

              <span
                className={`h-px flex-1 ${
                  isDark ? "bg-[#3A3A3A]" : "bg-[#E8E3DE]"
                }`}
              />
            </motion.div>

            {/* GOOGLE LOGIN */}

            <motion.button
              type="button"
              aria-label="Continue with Google"
              onClick={() =>
                setServerError("Google sign-in is not configured yet.")
              }
              whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              variants={entryVariants}
              className={`group flex min-h-12 w-full items-center justify-center gap-3 border px-5 py-3 text-xs font-semibold transition-all duration-300 hover:border-[#A66D70] hover:bg-[#A66D70] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] sm:min-h-14 ${
                isDark
                  ? "border-[#3A3A3A] bg-[#202020] text-white"
                  : "border-[#E8E3DE] bg-white text-[#202020]"
              }`}
            >
              <GoogleIcon />
              Continue with Google
            </motion.button>

            {/* SIGNUP LINK */}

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
                Don't have an account?
              </p>

              <Link
                to="/signup"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] transition-colors hover:underline sm:mt-3"
              >
                Create an Account
                <ArrowRight size={15} />
              </Link>
            </motion.div>

            {/* BOTTOM TEXT */}

            <motion.p
              variants={entryVariants}
              className={`mt-5 text-center text-[9px] uppercase tracking-[0.15em] sm:mt-10 sm:text-[10px] sm:tracking-[0.2em] ${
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

export default LoginPage;