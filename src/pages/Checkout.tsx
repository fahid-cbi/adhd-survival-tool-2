import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate, Link } from "@/lib/router-compat";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Checkout Form",
      formData: {
        first_name: formData.get("firstName") as string,
        last_name: formData.get("lastName") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        "contact.cart_items": items
          .map((i) => `${i.quantity}x ${i.title}`)
          .join(", "),
        "contact.cart_total": totalPrice.toFixed(2),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email",
        phone: "Phone",
        "contact.cart_items": "Cart Items",
        "contact.cart_total": "Cart Total",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "TRACKING_ID_PLACEHOLDER", // Will be replaced by system
      locationId: "xWSBzdJJ6NYTrKHfisEx",
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      },
    };

    fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: "2021-07-28",
      },
      body: JSON.stringify(trackingPayload),
    }).catch(() => {});

    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      toast({
        title: "Order Confirmed!",
        description: "Your resources are on their way to your inbox.",
      });
      navigate("/");
    }, 1500);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-24 px-6 flex flex-col items-center justify-center text-center">
        <h1 className="font-serif text-4xl text-primary mb-4">
          Your cart is empty
        </h1>
        <p className="text-primary/70 mb-8 max-w-md">
          Looks like you haven't added any resources to your cart yet.
        </p>
        <Button
          onClick={() => navigate("/products")}
          className="bg-primary text-primary-foreground"
        >
          Browse Resources
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/products"
          className="inline-flex items-center text-sm font-medium text-primary/60 hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Resources
        </Link>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl text-primary mb-2">
                Checkout
              </h1>
              <p className="text-primary/70 font-light">
                Complete your details to access your resources.
              </p>
            </div>

            <form
              id="checkout-form"
              onSubmit={handleCheckout}
              className="space-y-8"
            >
              <Card className="bg-card/50 border-border shadow-xs">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <h2 className="font-serif text-2xl text-primary border-b border-border/50 pb-4">
                    Contact Information
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-primary">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-primary">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        required
                        className="bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-primary">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="bg-background border-border"
                    />
                    <p className="text-xs text-primary/50">
                      Your resources will be sent to this email.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-primary">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="bg-background border-border"
                    />
                  </div>
                </CardContent>
              </Card>

              {totalPrice > 0 && (
                <Card className="bg-card/50 border-border shadow-xs">
                  <CardContent className="p-6 md:p-8 space-y-6">
                    <h2 className="font-serif text-2xl text-primary border-b border-border/50 pb-4">
                      Payment Details
                    </h2>
                    <p className="text-sm text-primary/60">
                      Secure payment processing will be enabled here.
                    </p>
                    {/* Placeholder for Stripe/payment element */}
                    <div className="h-32 border-2 border-dashed border-border rounded-sm flex items-center justify-center text-primary/40 bg-background/50">
                      Payment Element Placeholder
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Hidden inputs to capture cart contents for CRM */}
              <input
                type="hidden"
                name="contact.cart_items"
                value={items.map((i) => `${i.quantity}x ${i.title}`).join(", ")}
              />
              <input
                type="hidden"
                name="contact.cart_total"
                value={totalPrice.toFixed(2)}
              />

              <div className="space-y-4">
                <div className="bg-primary/5 border border-primary/10 p-4 rounded-sm">
                  <p className="text-[10px] text-primary/60 leading-relaxed text-justify">
                    <strong>Disclaimer:</strong> Educational and informational
                    purposes only. Not medical advice, occupational therapy
                    services, diagnosis, or treatment. Purchase does not
                    establish an occupational therapist-client relationship with
                    Lindsey Thomas, OTR/L or Modern Mom University LLC. Always
                    consult your physician or qualified healthcare provider
                    regarding your child’s health, development, or behavior. By
                    purchasing, you acknowledge and accept these terms.
                  </p>
                </div>

                <Button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : totalPrice > 0 ? (
                    `Pay $${totalPrice.toFixed(2)}`
                  ) : (
                    "Complete Order"
                  )}
                </Button>

                <div className="flex items-center justify-center text-sm text-primary/50 gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Secure SSL Encrypted Checkout</span>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Card className="bg-card border-border shadow-md">
                <CardContent className="p-6 md:p-8">
                  <h2 className="font-serif text-2xl text-primary mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="h-16 w-12 bg-muted rounded-sm overflow-hidden shrink-0 relative">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-primary text-sm line-clamp-2">
                            {item.title}
                          </h4>
                          <p className="text-primary/60 text-xs mt-1">
                            {item.category}
                          </p>
                        </div>
                        <div className="font-medium text-primary text-sm text-right">
                          {item.price === "Free"
                            ? "Free"
                            : `$${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}`}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4 space-y-3">
                    <div className="flex justify-between text-primary/70 text-sm">
                      <span>Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-primary/70 text-sm">
                      <span>Taxes</span>
                      <span>Calculated next step</span>
                    </div>
                    <div className="border-t border-border/50 pt-3 flex justify-between items-center">
                      <span className="font-medium text-primary text-lg">
                        Total
                      </span>
                      <span className="font-serif text-2xl text-primary">
                        <span className="text-sm text-primary/60 font-sans mr-1">
                          USD
                        </span>
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
