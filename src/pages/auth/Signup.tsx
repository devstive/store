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

import { useRegisterMutation } from "../../services/api/authApi";

function SignupPage() {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("kiszara-theme") === "dark",
  );

  const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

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

  const [register, { isLoading }] = useRegisterMutation();

  useEffect(() => {
    localStorage.setItem("kiszara-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^.{8,}$/;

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

    // if (!confirmPassword) {
    //   newErrors.confirmPassword = "Please confirm your password.";
    // } else if (password !== confirmPassword) {
    //   newErrors.confirmPassword = "Passwords do not match.";
    // }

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
      className={`flex min-h-screen items-center justify-center px-4 py-6 transition-colors duration-300 sm:px-6 lg:px-10 ${
        isDark
          ? "bg-[#171717] text-white"
          : "bg-[#FAF8F5] text-[#202020]"
      }`}
    >
      <div className="grid w-full max-w-[1440px] overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">

        {/* LEFT SIDE - BRANDING */}

        <section className="relative flex min-h-[650px] flex-col justify-between overflow-hidden px-7 py-8 sm:px-10 sm:py-10 lg:min-h-[850px] lg:px-14 lg:py-40 xl:px-16">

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
                Begin Your Journey
              </p>
            </div>

            <h1 className="font-serif text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl">
              Style begins
              <br />
              with you.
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
              Discover timeless fashion, effortless elegance and
              collections designed to make every moment yours.
            </p>
          </div>
        </section>

        {/* RIGHT SIDE - SIGNUP FORM */}

        <section className="relative flex min-h-[800px] items-center justify-center px-7 py-16 sm:px-10 lg:min-h-[850px] lg:px-14 lg:py-16 xl:px-16">

          <div className="w-full max-w-lg">

            {/* HEADING */}

            <div className="mb-9">
              <div className="mb-6 flex items-center gap-3">
                <Sparkles size={17} className="text-[#A66D70]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A66D70] sm:text-xs">
                  Create Your Account
                </p>
              </div>

              <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Join the{" "}
                <span className="italic text-[#A66D70]">
                  KISZARA.
                </span>
              </h2>

              <p
                className={`mt-5 text-sm leading-7 ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Create your account and discover a world of
                effortless elegance.
              </p>
            </div>

            {/* SIGNUP FORM */}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5"
            >

              {/* FULL NAME */}

              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-xs font-semibold"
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
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full border py-3.5 pl-12 pr-4 text-sm outline-none transition-all ${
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
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold"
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
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full border py-3.5 pl-12 pr-4 text-sm outline-none transition-all ${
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
              </div>

              {/* PHONE */}

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold"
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
                    type="tel"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full border py-3.5 pl-12 pr-4 text-sm outline-none transition-all ${
                      isDark
                        ? "border-[#3A3A3A] bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "border-[#E8E3DE] bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } focus:border-[#A66D70]`}
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-semibold"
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
                    type={showPassword ? "text" : "password"}
                    placeholder="Create your password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full border py-3.5 pl-12 pr-12 text-sm outline-none transition-all ${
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85838A] hover:text-[#A66D70]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* CONFIRM PASSWORD */}

              {/* <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-xs font-semibold"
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
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full border py-3.5 pl-12 pr-12 text-sm outline-none transition-all ${
                      isDark
                        ? "bg-[#171717] text-white placeholder:text-[#85838A]"
                        : "bg-[#FAF8F5] text-[#202020] placeholder:text-[#A5A1A0]"
                    } ${
                      errors.confirmPassword
                        ? "border-red-500"
                        : isDark
                          ? "border-[#3A3A3A]"
                          : "border-[#E8E3DE]"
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85838A] hover:text-[#A66D70]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.confirmPassword}
                  </p>
                )}
              </div> */}

              {/* API MESSAGES */}

              {serverError && (
                <p className="text-center text-sm text-red-500">
                  {serverError}
                </p>
              )}

              {successMessage && (
                <p className="text-center text-sm text-green-600">
                  {successMessage}
                </p>
              )}

              {/* SIGNUP BUTTON */}

              <button
                type="submit"
                disabled={isLoading}
                className={`group flex min-h-14 w-full items-center justify-center gap-3 px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
                  isDark
                    ? "bg-[#FAF8F5] text-[#202020] hover:bg-[#A66D70] hover:text-white"
                    : "bg-[#202020] text-white hover:bg-[#A66D70]"
                }`}
              >
                {isLoading ? "Creating Account..." : "Create Account"}

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* LOGIN LINK */}

            <div
              className={`mt-8 border-t pt-7 text-center ${
                isDark ? "border-[#3A3A3A]" : "border-[#E8E3DE]"
              }`}
            >
              <p
                className={`text-sm ${
                  isDark ? "text-[#B5B5B5]" : "text-[#85838A]"
                }`}
              >
                Already have an account?
              </p>

              <Link
                to="/login"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#A66D70] hover:underline"
              >
                Login to Your Account
                <ArrowRight size={15} />
              </Link>
            </div>

            <p
              className={`mt-8 text-center text-[10px] uppercase tracking-[0.2em] ${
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
}

export default SignupPage;