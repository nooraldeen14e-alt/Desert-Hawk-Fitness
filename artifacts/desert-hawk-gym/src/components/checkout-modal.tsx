import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Loader2 } from "lucide-react";

interface CheckoutModalProps {
  planName: string;
  planPrice: string;
  priceId: string;
  onClose: () => void;
}

export default function CheckoutModal({ planName, planPrice, priceId, onClose }: CheckoutModalProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, email }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Could not connect to payment service. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
      <div className="bg-[#111] border border-border w-full max-w-md p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-3xl font-display uppercase text-white mb-1">{planName}</h2>
        <p className="text-primary font-display text-2xl mb-6">{planPrice} AED</p>

        <form onSubmit={handleCheckout} className="space-y-4">
          <div>
            <label className="text-gray-400 font-sans text-sm block mb-2 uppercase tracking-widest">
              Email Address
            </label>
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-black border-border rounded-none text-white placeholder:text-gray-600 focus:border-primary h-12"
              required
            />
          </div>

          {error && <p className="text-red-500 font-sans text-sm">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-black hover:bg-primary/90 uppercase font-bold tracking-widest py-6 rounded-none text-base mt-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" /> Redirecting...
              </span>
            ) : (
              "Proceed to Payment"
            )}
          </Button>

          <p className="text-gray-600 font-sans text-xs text-center">
            Secure payment powered by Stripe. Your card details are never stored on our servers.
          </p>
        </form>
      </div>
    </div>
  );
}
