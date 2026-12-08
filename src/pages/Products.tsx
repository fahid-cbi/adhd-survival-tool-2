import { Book, Brain, Heart, Moon, Sun, Shield, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";

const products = [
  {
    id: 1,
    title: "The 30-Day Maternal Regulation Planner™",
    description:
      "A real OT-built rebuild of your daily life. Day by day. For the stressed mom with no spare time. Regulate the mother. Regulate the home.",
    price: "$47",
    icon: Heart,
    category: "Planner",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
  },
  {
    id: 2,
    title: "The 30-Day Child Regulation Planner™",
    description:
      "A real OT-built rebuild of your child’s daily life. Parent-led. Day by day. For the kid whose nervous system needs more.",
    price: "$47",
    icon: Brain,
    category: "Planner",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/75310a4f-1095-49d9-b214-437bbf4d9bd4.jpg",
  },
  {
    id: 3,
    title: "The Calm Morning Method",
    description:
      "An OT’s 8-Step Nervous System Reset from Bed to Bus. For the mom who is tired of yelling, rushing, and white-knuckling through the morning.",
    price: "$12",
    icon: Sun,
    category: "Method",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/f4c8693a-d4e6-4f3a-bbbc-b54050c6894f.jpg",
  },
  {
    id: 4,
    title: "The Calm Bedtime Method",
    description:
      "An OT’s 8-Step Nervous System Reset from Pickup to Bed. For the mom whose evenings end in meltdowns and whose nights end without sleep.",
    price: "$12",
    icon: Moon,
    category: "Method",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/074c55df-7fef-4bb4-a4ce-1404e23b2229.jpg",
  },
  {
    id: 5,
    title: "The Maternal Regulation Toolkit™",
    description:
      "Twelve real OT-grounded tools, organized by the 5 Pillars of FNSI™. Built for the cracks of your real day.",
    price: "$19",
    icon: Shield,
    category: "Toolkit",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/91fbbf80-8d28-4d9f-8fcc-b87092db953e.jpg",
  },
  {
    id: 6,
    title: "The Child Regulation Toolkit™",
    description:
      "Twelve parent-led OT tools to regulate your child’s nervous system, organized by the 5 Pillars of FNSI™. Clinical tools in warm clothing.",
    price: "$19",
    icon: Book,
    category: "Toolkit",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/7f11c1dc-815a-4b08-9c66-2a9e16217785.jpg",
  },
  {
    id: 7,
    title: "When Your Child Has Crohn’s",
    description:
      "An Emotional Regulation Toolkit for Moms. For the mother tiptoeing around her child’s emotions because she is terrified of triggering a flare.",
    price: "$29",
    icon: Heart,
    category: "Toolkit",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/93ffa164-0ff9-4ca6-91ab-0db106f970f6.jpg",
  },
  {
    id: 8,
    title: "The 5-Minute Mom Reset + The 5-Minute Kid Reset",
    description:
      "Two real OT-grounded protocols for the moments your nervous system is wired and you have five minutes.",
    price: "Free",
    icon: Gift,
    category: "Free Resource",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
  },
  {
    id: 9,
    title: "The Calm Day Method Bundle",
    description:
      "Includes The Calm Bedtime Method + The Calm Morning Method (Saves $5).",
    price: "$19",
    icon: Sun,
    category: "Bundle",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/f4c8693a-d4e6-4f3a-bbbc-b54050c6894f.jpg",
  },
  {
    id: 10,
    title: "The Family Regulation Bundle",
    description:
      "Includes The 30-Day Child Regulation Planner™ + The 30-Day Maternal Regulation Planner™ (Saves $15).",
    price: "$79",
    icon: Heart,
    category: "Bundle",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
  },
  {
    id: 11,
    title: "Thriving Crohn's Kid Bundle",
    description:
      "Includes When Your Child Has Crohn’s + The Child Regulation Toolkit™ (Saves $9).",
    price: "$59",
    icon: Shield,
    category: "Bundle",
    image:
      "https://vibe.filesafe.space/1791786433923042602/assets/7f11c1dc-815a-4b08-9c66-2a9e16217785.jpg",
  },
];

export default function Products() {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (product: (typeof products)[0]) => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.title} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20 pb-24">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 pt-16 md:pt-24 pb-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="font-serif text-4xl md:text-6xl text-primary mb-6">
          The Resource Library
        </h1>
        <p className="text-lg text-primary/70 max-w-2xl mx-auto font-light leading-relaxed">
          Evidence-based tools, planners, and methods to rebuild your family's
          nervous system capacity. Designed to be implemented in the margins of
          motherhood.
        </p>
      </div>

      {/* Featured Carousel */}
      <div className="max-w-6xl mx-auto px-6 mb-24 md:mb-32 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl md:text-3xl text-primary">
            Featured Pathways
          </h2>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {products.slice(0, 4).map((product) => (
              <CarouselItem
                key={product.id}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <Card className="h-full bg-card/50 border-border hover:border-accent/50 transition-all duration-300 group flex flex-col shadow-xs hover:shadow-md overflow-hidden">
                    <div className="w-full aspect-[4/5] relative overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute top-4 left-4">
                        <div className="w-10 h-10 rounded-full bg-background/90 backdrop-blur-md flex items-center justify-center shadow-xs">
                          <product.icon
                            className="w-5 h-5 text-primary"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6 md:p-8 flex flex-col flex-grow">
                      <p className="text-xs tracking-widest uppercase text-accent font-medium mb-3">
                        {product.category}
                      </p>
                      <h3 className="font-serif text-xl md:text-2xl text-primary mb-3 leading-snug">
                        {product.title}
                      </h3>
                      <p className="text-primary/70 font-light text-sm leading-relaxed mb-8 flex-grow">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                        <span className="font-medium text-primary">
                          {product.price}
                        </span>
                        <Button
                          variant="outline"
                          className="rounded-none border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                          onClick={() => handleAddToCart(product)}
                        >
                          {product.price === "Free"
                            ? "Download Now"
                            : "Add to Cart"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-6 hidden md:flex">
            <CarouselPrevious className="static transform-none" />
            <CarouselNext className="static transform-none" />
          </div>
        </Carousel>
      </div>

      {/* Full Catalog Grid */}
      <div className="max-w-6xl mx-auto px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
        <h2 className="font-serif text-2xl md:text-3xl text-primary mb-10">
          Complete Catalog
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="bg-card/30 border-border hover:bg-card/80 transition-all duration-300 flex flex-col group shadow-xs hover:shadow-md overflow-hidden"
            >
              <div className="w-full aspect-[4/5] relative overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4">
                  <div className="w-8 h-8 rounded-full bg-background/90 backdrop-blur-md flex items-center justify-center shadow-xs">
                    <product.icon
                      className="w-4 h-4 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>
              <CardContent className="p-6 flex flex-col h-full">
                <p className="text-xs tracking-widest uppercase text-primary/50 mb-2 group-hover:text-accent/70 transition-colors">
                  {product.category}
                </p>
                <h3 className="font-serif text-lg text-primary mb-3">
                  {product.title}
                </h3>
                <p className="text-primary/60 font-light text-sm leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4">
                  <span className="font-medium text-primary">
                    {product.price}
                  </span>
                  <Button
                    variant="ghost"
                    className="text-accent hover:text-accent hover:bg-accent/10 px-4"
                    onClick={() => handleAddToCart(product)}
                  >
                    {product.price === "Free" ? "Download" : "Add to Cart"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-primary/5 border border-primary/10 p-6 rounded-sm max-w-4xl mx-auto">
          <p className="text-xs text-primary/60 leading-relaxed text-justify">
            <strong>Disclaimer:</strong> Educational and informational purposes
            only. Not medical advice, occupational therapy services, diagnosis,
            or treatment. Purchase does not establish an occupational
            therapist-client relationship with Lindsey Thomas, OTR/L or Modern
            Mom University LLC. Always consult your physician or qualified
            healthcare provider regarding your child’s health, development, or
            behavior. By purchasing, you acknowledge and accept these terms.
          </p>
        </div>
      </div>
    </div>
  );
}
