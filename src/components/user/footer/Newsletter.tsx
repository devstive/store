import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSubscribeNewsletterMutation } from "../../../services/api/newsletterApi";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [subscribeNewsletter, { isLoading }] =
    useSubscribeNewsletterMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await subscribeNewsletter({
        email: email.trim(),
      }).unwrap();

      setMessage(response.message || "Successfully subscribed!");
      setEmail("");
    } catch (err: any) {
      setError(
        err?.data?.message || "Subscription failed. Please try again."
      );
    }
  };

  return (
    <>
      <h3 className="mb-4 text-sm font-semibold tracking-widest">
        JOIN OUR NEWSLETTER
      </h3>

      <p className="mb-6 text-sm leading-7 text-[#C7C2BE]">
        Subscribe to receive updates about new arrivals,
        collections and exclusive offers.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex w-full items-center border-b border-[#A66D70] pb-3"
      >
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          aria-label="Email address"
          autoComplete="email"
          required
          disabled={isLoading}
          className="min-w-0 flex-1 bg-transparent text-sm text-[#FAF8F5] outline-none placeholder:text-[#85838A]"
        />

        <button
          type="submit"
          aria-label="Subscribe to newsletter"
          disabled={isLoading}
          className="shrink-0 text-[#FAF8F5] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70] disabled:opacity-50"
        >
          {isLoading ? "..." : <ArrowUpRight size={20} />}
        </button>
      </form>

      {message && (
        <p className="mt-3 text-xs text-green-400">{message}</p>
      )}

      {error && (
        <p className="mt-3 text-xs text-red-400">{error}</p>
      )}

      <p className="mt-4 text-xs leading-6 text-[#85838A]">
        By subscribing, you agree to receive updates from KISZARA.
      </p>
    </>
  );
}

export default Newsletter;