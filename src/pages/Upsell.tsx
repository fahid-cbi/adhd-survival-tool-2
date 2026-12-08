import { useSearchParams, useNavigate } from "@/lib/router-compat";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Sparkles, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

// Product data matching Products.tsx for reference
const allProducts = [
  {
    id: 1,
    title: "The 30-Day Maternal Regulation Planner™",
    price: "$47",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
    category: "Planner",
  },
  {
    id: 2,
    title: "The 30-Day Child Regulation Planner™",
    price: "$47",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/75310a4f-1095-49d9-b214-437bbf4d9bd4.jpg",
    category: "Planner",
  },
  {
    id: 3,
    title: "The Calm Morning Method",
    price: "$12",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/f4c8693a-d4e6-4f3a-bbbc-b54050c6894f.jpg",
    category: "Method",
  },
  {
    id: 4,
    title: "The Calm Bedtime Method",
    price: "$12",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/074c55df-7fef-4bb4-a4ce-1404e23b2229.jpg",
    category: "Method",
  },
  {
    id: 5,
    title: "The Maternal Regulation Toolkit™",
    price: "$19",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/91fbbf80-8d28-4d9f-8fcc-b87092db953e.jpg",
    category: "Toolkit",
  },
  {
    id: 6,
    title: "The Child Regulation Toolkit™",
    price: "$19",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/7f11c1dc-815a-4b08-9c66-2a9e16217785.jpg",
    category: "Toolkit",
  },
  {
    id: 7,
    title: "When Your Child Has Crohn’s",
    price: "$29",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/93ffa164-0ff9-4ca6-91ab-0db106f970f6.jpg",
    category: "Toolkit",
  },
  {
    id: 8,
    title: "The 5-Minute Mom Reset + The 5-Minute Kid Reset",
    price: "Free",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
    category: "Free Resource",
  },
  {
    id: 9,
    title: "The Calm Day Method Bundle",
    price: "$19",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/f4c8693a-d4e6-4f3a-bbbc-b54050c6894f.jpg",
    category: "Bundle",
  },
  {
    id: 10,
    title: "The Family Regulation Bundle",
    price: "$79",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
    category: "Bundle",
  },
  {
    id: 11,
    title: "Thriving Crohn's Kid Bundle",
    price: "$59",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/7f11c1dc-815a-4b08-9c66-2a9e16217785.jpg",
    category: "Bundle",
  },
];

export default function Upsell() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [addedMain, setAddedMain] = useState(false);

  const pathway = searchParams.get("pathway");
  const load = searchParams.get("load");
  const selectedId = parseInt(searchParams.get("selected") || "0");

  const selectedProduct = allProducts.find((p) => p.id === selectedId);

  // Suggested Upsell logic
  let upsellProduct = allProducts.find((p) => p.id === 5); // Default to Maternal Toolkit
  if (pathway === "maternal") {
    upsellProduct = allProducts.find((p) => p.id === 6); // Suggest Child Toolkit
  } else if (pathway === "child") {
    upsellProduct = allProducts.find((p) => p.id === 5); // Suggest Maternal Toolkit
  }

  // Prevent suggesting the same product as selected
  if (upsellProduct?.id === selectedId) {
    upsellProduct = allProducts.find((p) => p.id === 8); // Suggest free reset if duplicate
  }

  useEffect(() => {
    if (selectedProduct && !addedMain) {
      addToCart(selectedProduct);
      setAddedMain(true);
    }
  }, [selectedProduct, addToCart, addedMain]);

  if (!selectedProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-6">
            <CheckCircle2 className="w-4 h-4" />
            Added to your order
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-primary mb-6">
            Wait! Before you continue...
          </h1>
          <p className="text-lg text-primary/70 font-light max-w-2xl mx-auto">
            Mothers who follow the {selectedProduct.title} often find that
            addressing the parallel regulation pathway leads to 2x faster
            results in the home environment.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Main Selected Product Summary */}
          <div className="md:col-span-4">
            <Card className="bg-muted/30 border-border opacity-70">
              <CardContent className="p-6 text-center">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full aspect-[4/5] object-cover rounded-sm mb-4"
                />
                <h3 className="font-serif text-lg text-primary mb-1">
                  {selectedProduct.title}
                </h3>
                <p className="text-accent font-medium">
                  {selectedProduct.price}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <Sparkles className="w-8 h-8 text-accent/40 hidden md:block" />
          </div>

          {/* Upsell Offer */}
          <div className="md:col-span-7">
            <Card className="border-accent bg-card shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
              <CardContent className="p-8 md:p-10">
                <p className="text-xs tracking-widest uppercase text-accent font-bold mb-4">
                  Recommended Add-On
                </p>
                <h2 className="font-serif text-3xl text-primary mb-4">
                  The Complete Family Architecture
                </h2>
                <p className="text-primary/80 font-light leading-relaxed mb-8">
                  {pathway === "maternal"
                    ? "Your child's nervous system mirrors your own. By adding the Child Regulation Toolkit™, you'll have the exact scripts and tools to anchor them while you rebuild your own capacity."
                    : "A regulated child needs a regulated environment. The Maternal Regulation Toolkit™ gives you the micro-resets you need to stay grounded when the day gets loud."}
                </p>

                <div className="flex items-center gap-6 mb-10 p-4 bg-accent/5 rounded-sm border border-accent/10">
                  <img
                    src={upsellProduct?.image}
                    alt={upsellProduct?.title}
                    className="w-20 h-24 object-cover rounded-sm shadow-xs"
                  />
                  <div>
                    <h4 className="font-serif text-xl text-primary">
                      {upsellProduct?.title}
                    </h4>
                    <p className="text-accent font-bold">
                      {upsellProduct?.price}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-primary/5 border border-primary/10 p-3 rounded-sm mb-4">
                    <p className="text-[10px] text-primary/60 leading-relaxed text-justify">
                      <strong>Disclaimer:</strong> Educational and informational
                      purposes only. Not medical advice, occupational therapy
                      services, diagnosis, or treatment. Purchase does not
                      establish an occupational therapist-client relationship
                      with Lindsey Thomas, OTR/L or Modern Mom University LLC.
                      Always consult your physician or qualified healthcare
                      provider regarding your child’s health, development, or
                      behavior. By purchasing, you acknowledge and accept these
                      terms.
                    </p>
                  </div>

                  <Button
                    onClick={() => {
                      if (upsellProduct) addToCart(upsellProduct);
                      navigate("/checkout");
                    }}
                    className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-none text-lg group"
                  >
                    Add to Order & Continue
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <Button
                    variant="ghost"
                    onClick={() => navigate("/checkout")}
                    className="w-full text-primary/50 hover:text-primary hover:bg-transparent"
                  >
                    No thanks, just continue to checkout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
            <h5 className="font-medium text-primary">Instant Digital Access</h5>
            <p className="text-sm text-primary/60 font-light">
              Get your resources immediately after checkout.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
            <h5 className="font-medium text-primary">OT-Grounded Science</h5>
            <p className="text-sm text-primary/60 font-light">
              Clinical tools designed for the cracks of real life.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
            <h5 className="font-medium text-primary">Secure Checkout</h5>
            <p className="text-sm text-primary/60 font-light">
              Your information is protected with SSL encryption.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
