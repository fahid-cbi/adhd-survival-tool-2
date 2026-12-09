import { useState, useEffect } from "react";
import { useNavigate, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  ShoppingCart,
  ShieldCheck,
  Lock,
  ArrowLeft,
  Loader2,
  Check,
  Sparkles,
} from "lucide-react";

import { BASE_PRODUCT, ORDER_BUMPS } from "@/components/checkout/checkout-data";
import { OrderBumpsSection } from "@/components/checkout/OrderBumpsSection";
import { OrderSummarySection } from "@/components/checkout/OrderSummarySection";
import {
  PaymentMethodSection,
  PaymentMethod,
} from "@/components/checkout/PaymentMethodSection";

export default function Checkout() {
  const navigate = useNavigate();

  // Contact info (Name, Email, Phone only — No address needed)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [baseChecked, setBaseChecked] = useState(true);
  const [selectedBumps, setSelectedBumps] = useState<Record<string, boolean>>(
    {},
  );

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleBump = (id: string) => {
    setSelectedBumps((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const selectedBumpList = ORDER_BUMPS.filter((b) => selectedBumps[b.id]);
  const subtotal =
    (baseChecked ? BASE_PRODUCT.price : 0) +
    selectedBumpList.reduce((acc, curr) => acc + curr.price, 0);

  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const orderTotal = Math.max(0, subtotal - discountAmount);

  // Sync with checkout selection in localStorage
  useEffect(() => {
    try {
      const items = [];
      if (baseChecked) {
        items.push({ priceId: BASE_PRODUCT.priceId, quantity: 1 });
      }
      selectedBumpList.forEach((bump) => {
        items.push({ priceId: bump.priceId, quantity: 1 });
      });
      localStorage.setItem(
        "vibe.checkout.selection.v1",
        JSON.stringify({ items }),
      );
    } catch {
      // ignore in SSR
    }
  }, [baseChecked, selectedBumps]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponCode.trim().toUpperCase();
    if (!clean) return;

    if (clean === "SAVE5" || clean === "MOM5") {
      setAppliedCoupon({ code: clean, discount: 5 });
      toast.success("Coupon applied: $5 off your order!");
    } else if (clean === "SAVE10" || clean === "MOM10") {
      setAppliedCoupon({ code: clean, discount: 10 });
      toast.success("Coupon applied: $10 off your order!");
    } else {
      toast.error("Invalid coupon code. Try SAVE5 or continue.");
    }
  };

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!phone.trim()) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (paymentMethod === "card") {
      if (cardNumber.replace(/\s+/g, "").length < 12) {
        toast.error("Please enter a valid card number.");
        return;
      }
      if (!cardExpiry.trim()) {
        toast.error("Please enter card expiration date (MM/YY).");
        return;
      }
      if (!cardCvc.trim()) {
        toast.error("Please enter your 3 or 4-digit CVC code.");
        return;
      }
    }

    setIsSubmitting(true);

    const itemsSummary = [
      ...(baseChecked ? [BASE_PRODUCT.title] : []),
      ...selectedBumpList.map((b) => b.title),
    ].join(", ");

    try {
      const getTrackingSessionId = () => {
        try {
          const sid = document.cookie.match(
            /(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/,
          )?.[1];
          if (sid) return sid;
        } catch {}
        return crypto.randomUUID();
      };

      const nameParts = fullName.trim().split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";

      const eventPayload = {
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "adhd-toolkit-checkout",
        formData: {
          first_name: firstName,
          last_name: lastName,
          email: email.trim(),
          phone: phone.trim(),
        },
        formLabels: {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email",
          phone: "Phone",
        },
        url: window.location.href,
        title: document.title || "Checkout",
        path: window.location.pathname,
        userAgent: navigator.userAgent,
        trackingId: "tk_de4cbd38ef664e138d3fa5ec000f5883",
        locationId: "xWSBzdJJ6NYTrKHfisEx",
        projectId: "1796765677444805946",
        sessionId: getTrackingSessionId(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
            ? "mobile"
            : "desktop",
          source: "ai_studio",
          projectId: "1796765677444805946",
          formName: "ADHD Toolkit Checkout",
        },
      };

      const body = new FormData();
      body.append("event", JSON.stringify(eventPayload));

      await fetch(
        "https://backend.leadconnectorhq.com/external-tracking/events",
        {
          method: "POST",
          headers: {
            version: "2021-07-28",
          },
          body,
        },
      ).catch(() => {});
    } catch {
      // ignore
    }

    setTimeout(() => {
      // Record purchase in session storage for receipt rendering
      try {
        const orderSummaryLines = [
          ...(baseChecked
            ? [
                {
                  productId: BASE_PRODUCT.productId,
                  priceId: BASE_PRODUCT.priceId,
                  name: BASE_PRODUCT.title,
                  image: "",
                  unitAmount: BASE_PRODUCT.price,
                  quantity: 1,
                },
              ]
            : []),
          ...selectedBumpList.map((bump) => ({
            productId: bump.productId,
            priceId: bump.priceId,
            name: bump.title,
            image: bump.image,
            unitAmount: bump.price,
            quantity: 1,
          })),
        ];

        const mockOrder = {
          orderId: `MMU-${Date.now().toString(36).toUpperCase()}`,
          currency: "USD",
          amount: orderTotal,
          lines: orderSummaryLines,
          totals: {
            subtotal,
            discount: discountAmount,
            taxes: [],
            totalDueToday: orderTotal,
            couponCode: appliedCoupon?.code,
          },
        };
        sessionStorage.setItem(
          "vibe.checkout.order-summary.v1",
          JSON.stringify(mockOrder),
        );
      } catch {
        // ignore
      }

      setIsSubmitting(false);
      toast.success("Order completed successfully! Redirecting...");
      navigate({ to: "/brain-boost-offer" });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-neutral-900 font-sans py-4 sm:py-6 px-4 sm:px-8 lg:px-12">
      {/* Top Header Link */}
      <div className="w-full mb-3 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to sales page</span>
        </Link>
        <span className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase flex items-center gap-1">
          <Lock className="w-3 h-3 text-emerald-600" />
          256-Bit SSL Encrypted
        </span>
      </div>

      {/* Main Single-Page Checkout Container */}
      <div className="w-full bg-white border border-neutral-200/90 rounded-xl shadow-xs overflow-hidden">
        {/* Header */}
        <div className="text-center pt-5 pb-4 px-4 sm:px-6 border-b border-neutral-100 bg-white">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#188bf6] tracking-tight">
            Checkout
          </h1>
          <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
            Upgrade Your Order &amp; Save!
          </p>
        </div>

        <form
          onSubmit={handleCompleteOrder}
          className="p-5 sm:p-8 lg:p-10 space-y-5"
        >
          {/* Customer Information (Name, Email, Phone ONLY - No Address needed) */}
          <section className="space-y-2.5">
            <div>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#188bf6]/40 focus:border-[#188bf6] transition-all placeholder:text-neutral-400 font-normal"
              />
            </div>
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#188bf6]/40 focus:border-[#188bf6] transition-all placeholder:text-neutral-400 font-normal"
              />
            </div>
            <div>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#188bf6]/40 focus:border-[#188bf6] transition-all placeholder:text-neutral-400 font-normal"
              />
            </div>
          </section>

          {/* PAYMENT Section Header */}
          <div className="pt-2">
            <div className="flex items-center justify-between pb-1 border-b border-neutral-200">
              <span className="text-[12px] font-bold text-neutral-800 tracking-wider uppercase">
                Payment
              </span>
            </div>

            {/* Product Table Header */}
            <div className="grid grid-cols-12 text-[11px] font-semibold text-neutral-500 pt-2.5 pb-1.5 uppercase">
              <span className="col-span-8">Item</span>
              <span className="col-span-2 text-center">Quantity</span>
              <span className="col-span-2 text-right">Price</span>
            </div>

            {/* Base Product Row */}
            <div className="grid grid-cols-12 items-center py-2.5 border-t border-b border-neutral-100 bg-neutral-50/60 rounded px-1.5">
              <div className="col-span-8 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="base-product"
                  checked={baseChecked}
                  onChange={(e) => setBaseChecked(e.target.checked)}
                  className="w-4 h-4 text-[#188bf6] rounded border-neutral-300 focus:ring-[#188bf6]"
                />
                <label
                  htmlFor="base-product"
                  className="text-xs sm:text-sm font-bold text-neutral-900 cursor-pointer select-none"
                >
                  {BASE_PRODUCT.title}
                </label>
              </div>
              <span className="col-span-2 text-center text-xs font-semibold text-neutral-700">
                1
              </span>
              <span className="col-span-2 text-right text-xs sm:text-sm font-bold text-[#188bf6]">
                ${BASE_PRODUCT.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Order Bumps Section */}
          <OrderBumpsSection
            selectedBumps={selectedBumps}
            onToggleBump={toggleBump}
          />

          {/* Coupon Code Section */}
          <div className="pt-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 h-9 px-3 text-xs bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#188bf6] placeholder:text-neutral-400"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-4 h-9 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 text-xs font-semibold rounded-md transition-colors"
              >
                Apply
              </button>
            </div>
            {appliedCoupon && (
              <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                Coupon &ldquo;{appliedCoupon.code}&rdquo; applied: -$
                {appliedCoupon.discount.toFixed(2)}
              </p>
            )}
          </div>

          {/* Order Summary Section */}
          <OrderSummarySection
            baseChecked={baseChecked}
            selectedBumpList={selectedBumpList}
            appliedCoupon={appliedCoupon}
            orderTotal={orderTotal}
          />

          {/* Payment Method Section */}
          <PaymentMethodSection
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            cardNumber={cardNumber}
            setCardNumber={setCardNumber}
            cardExpiry={cardExpiry}
            setCardExpiry={setCardExpiry}
            cardCvc={cardCvc}
            setCardCvc={setCardCvc}
          />

          {/* Complete Order Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-13 sm:h-14 bg-[#c25e24] hover:bg-[#a14515] active:bg-[#8c3a0f] text-white font-bold text-base sm:text-lg rounded-md shadow-md flex items-center justify-center gap-2.5 transition-all transform active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed tracking-wide cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Order...</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>Complete Order · ${orderTotal.toFixed(2)}</span>
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-neutral-500 font-medium mt-2.5">
              * 100% Secure &amp; Safe Payments *
            </p>
          </div>
        </form>
      </div>

      {/* Trust & Guarantees banner */}
      <div className="w-full mt-4 px-4 py-3 flex items-center justify-center gap-6 text-[11px] text-neutral-500 text-center">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Instant Download</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>From an OT &amp; ADHD Mom</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Print Tonight, Start Tomorrow</span>
        </span>
      </div>
    </div>
  );
}
