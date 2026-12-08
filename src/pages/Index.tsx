import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import {
  CircleDashed,
  Shield,
  Heart,
  Brain,
  ChevronRight,
  Activity,
  ArrowRight,
  Anchor,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@/lib/router-compat";
import { Book, Moon, Sun, Gift } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type FunnelStage = "hero" | "survey" | "email" | "result";
type Pathway = "maternal" | "child" | null;

export default function Index() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [stage, setStage] = useState<FunnelStage>("hero");
  const [pathway, setPathway] = useState<Pathway>(null);

  const featuredProducts = [
    {
      id: 1,
      title: "The 30-Day Maternal Regulation Planner",
      price: "$47",
      icon: Heart,
      category: "Planner",
      image:
        "https://vibe.filesafe.space/1791786433923042602/assets/9022cf85-d0c9-41e0-b2e3-f7f228f62c14.jpg",
    },
    {
      id: 2,
      title: "The 30-Day Child Regulation Planner",
      price: "$47",
      icon: Brain,
      category: "Planner",
      image:
        "https://vibe.filesafe.space/1791786433923042602/assets/75310a4f-1095-49d9-b214-437bbf4d9bd4.jpg",
    },
    {
      id: 3,
      title: "The Calm Morning Method",
      price: "$27",
      icon: Sun,
      category: "Method",
      image:
        "https://vibe.filesafe.space/1791786433923042602/assets/f4c8693a-d4e6-4f3a-bbbc-b54050c6894f.jpg",
    },
    {
      id: 4,
      title: "The Calm Bedtime Method",
      price: "$27",
      icon: Moon,
      category: "Method",
      image:
        "https://vibe.filesafe.space/1791786433923042602/assets/074c55df-7fef-4bb4-a4ce-1404e23b2229.jpg",
    },
    {
      id: 5,
      title: "The Maternal Regulation Toolkit",
      price: "$19",
      icon: Shield,
      category: "Toolkit",
      image:
        "https://vibe.filesafe.space/1791786433923042602/assets/91fbbf80-8d28-4d9f-8fcc-b87092db953e.jpg",
    },
  ];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [email, setEmail] = useState("");

  const maternalQuestions = [
    {
      id: 1,
      pillar: "Pillar 1: Sensory & Environmental Load",
      question:
        "How efficiently is your brain filtering the background noise, visual clutter, and physical demands of your household right now?",
      options: [
        {
          text: "I filter comfortably; background stimulation rarely derails my focus.",
          value: 1,
        },
        {
          text: "I manage, but notice irritation creeping in when multiple inputs stack up.",
          value: 2,
        },
        {
          text: "Highly sensitive; visual clutter and loud noise leave me feeling instantly touched-out or irritable.",
          value: 3,
        },
        {
          text: "Chronically flooded; my environment keeps my body in an immediate fight-or-flight response.",
          value: 4,
        },
      ],
    },
    {
      id: 2,
      pillar: "Pillar 2: Circadian & Metabolic Rhythm",
      question: "What does the physiological foundation of your day look like?",
      options: [
        {
          text: "I wake rested, prioritize stable protein intake, and fall asleep easily.",
          value: 1,
        },
        {
          text: "Occasional sleep or digestive issues, but I generally maintain stable energy.",
          value: 2,
        },
        {
          text: "Rushed mornings, skipping meals, heavy reliance on afternoon caffeine, and fragmented sleep.",
          value: 3,
        },
        {
          text: "Severe depletion; running on empty with chronic insomnia, blood sugar crashes, or physical inflammation.",
          value: 4,
        },
      ],
    },
    {
      id: 3,
      pillar: "Pillar 3: Transitions & Task-Switching",
      question:
        "How does your body handle rapid shifts between your various daily roles (e.g., professional, domestic, maternal)?",
      options: [
        {
          text: "I transition smoothly and context-switch cleanly between tasks.",
          value: 1,
        },
        {
          text: "I manage the shifts, though I occasionally feel rushed or abrupt.",
          value: 2,
        },
        {
          text: "I feel sharp or highly reactive during pivots, frequently bringing workday tension into parenting blocks.",
          value: 3,
        },
        {
          text: "Constant friction; my system feels scattered, rushed, and unable to settle between competing demands.",
          value: 4,
        },
      ],
    },
  ];

  const childQuestions = [
    {
      id: 1,
      pillar: "Pillar 1: Sensory & Environmental Load",
      question:
        "How does your child typically respond to busy, loud, or highly stimulating spaces (stores, school, social events)?",
      options: [
        {
          text: "Generally tolerates them well; filters environmental sensory input comfortably.",
          value: 1,
        },
        {
          text: "Displays mild restlessness or fatigue but recovers well afterward.",
          value: 2,
        },
        {
          text: "Evident behavioral shifts; experiences meltdowns, withdrawal, or sudden hyperactivity.",
          value: 3,
        },
        {
          text: "Cannot function in highly active environments; requires an immediate exit route.",
          value: 4,
        },
      ],
    },
    {
      id: 2,
      pillar: "Pillar 2: Circadian & Metabolic Rhythm",
      question:
        "Describe your child's biological architecture (sleep continuity, metabolic patterns, digestive stability).",
      options: [
        {
          text: "Falls asleep easily, enjoys a varied diet, regular digestion, and stable energy.",
          value: 1,
        },
        {
          text: "Mild bedtime resistance or occasional stomach complaints, but recovers quickly.",
          value: 2,
        },
        {
          text: "Regular disruptions: bedtime battles, selective eating, or frequent gut complaints.",
          value: 3,
        },
        {
          text: "Severe dysregulation: exhausted but wired sleep states, profound food sensitivities, or chronic GI inflammation.",
          value: 4,
        },
      ],
    },
    {
      id: 3,
      pillar: "Pillar 3: Transitions & Task-Switching",
      question:
        "How does their system handle daily shifts like ending screen time, transitioning from school to home, or starting tasks?",
      options: [
        {
          text: "Navigates transitions smoothly with a single verbal cue.",
          value: 1,
        },
        {
          text: "Shows minor resistance but shifts focus comfortably with a warning.",
          value: 2,
        },
        {
          text: "Big emotional responses, absolute refusal, or executive freeze at most transition points.",
          value: 3,
        },
        {
          text: "Melts down or completely shuts down at every shift, regardless of advance preparation.",
          value: 4,
        },
      ],
    },
  ];

  const activeQuestions =
    pathway === "maternal" ? maternalQuestions : childQuestions;

  const handleStart = (selectedPathway: Pathway) => {
    setPathway(selectedPathway);
    setStage("survey");
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQuestion]: parseInt(value, 10) });
    setTimeout(() => {
      if (currentQuestion < activeQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setStage("email");
      }
    }, 400);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStage("result");
    }
  };

  // Calculate scores
  const rawScore = Object.values(answers).reduce((a, b) => a + b, 0); // Max 12 for 3 questions
  // Scale to 40 for display purposes as requested by the prompt (10-40 scale)
  const displayScore = Math.max(10, Math.round((rawScore / 12) * 40));

  let loadStatus = "Stable";
  if (displayScore >= 17 && displayScore <= 24) loadStatus = "Moderate";
  else if (displayScore >= 25 && displayScore <= 32) loadStatus = "High";
  else if (displayScore >= 33) loadStatus = "Critical";

  const isHighLoad = loadStatus === "High" || loadStatus === "Critical";

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-24 flex flex-col items-center">
        {/* Stage: Hero */}
        {stage === "hero" && (
          <div className="flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 w-full pt-8">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium leading-tight mb-8 text-primary max-w-4xl">
              Regulate the mother.
              <br />
              Regulate the child.
              <br />
              <span className="text-accent italic">
                Change generational health.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-primary/80 max-w-3xl leading-relaxed mb-16 font-light">
              Motherhood is an interconnected nervous system. When a child is
              carrying too much load, they look to your body to anchor them. But
              you cannot lend a calm you do not currently possess. Select an
              assessment below to identify where the pressure is hiding.
            </p>

            <div className="grid md:grid-cols-2 gap-6 w-full max-w-3xl">
              {/* Card A: Maternal */}
              <Card
                className="bg-card/50 border-border hover:border-accent/50 transition-all duration-300 cursor-pointer group shadow-xs hover:shadow-md"
                onClick={() => handleStart("maternal")}
              >
                <CardContent className="p-8 md:p-10 text-center flex flex-col h-full items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                    <Heart
                      className="w-6 h-6 text-primary group-hover:text-accent transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-primary mb-4">
                    Your Maternal Nervous System Score™
                  </h3>
                  <p className="text-primary/70 font-light leading-relaxed mb-8 flex-grow">
                    For the mother managing chronic exhaustion, high sensory
                    load, or constant daily task-switching.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full rounded-none border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 h-12"
                  >
                    Assess My Baseline{" "}
                    <span className="opacity-70 ml-2 text-xs">
                      (Free • 2 Min)
                    </span>
                  </Button>
                </CardContent>
              </Card>

              {/* Card B: Child */}
              <Card
                className="bg-card/50 border-border hover:border-accent/50 transition-all duration-300 cursor-pointer group shadow-xs hover:shadow-md"
                onClick={() => handleStart("child")}
              >
                <CardContent className="p-8 md:p-10 text-center flex flex-col h-full items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                    <Brain
                      className="w-6 h-6 text-primary group-hover:text-accent transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-primary mb-4">
                    Your Child's Nervous System Score™
                  </h3>
                  <p className="text-primary/70 font-light leading-relaxed mb-8 flex-grow">
                    For the parent of a neurodivergent, anxious, or chronically
                    ill child whose system is stuck in survival mode.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full rounded-none border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 h-12"
                  >
                    Assess My Child{" "}
                    <span className="opacity-70 ml-2 text-xs">
                      (Free • 2 Min)
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Deep Dive Sections (Only visible on Hero) */}
            <div className="mt-32 w-full max-w-6xl mx-auto space-y-32 text-left pb-24">
              {/* Philosophy Section */}
              <section className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                  <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
                    The nervous system is the foundation of your family's
                    reality.
                  </h2>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    We often treat the symptoms—the meltdowns, the exhaustion,
                    the sensory overload, the behavioral challenges. But these
                    are just signals. The root lies in the physiological load
                    carried by both mother and child.
                  </p>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    By addressing the underlying sensory and environmental
                    stressors, we don't just manage behavior; we rebuild the
                    capacity for calm, connection, and resilience.
                  </p>
                </div>
                <div className="order-1 md:order-2">
                  <img
                    src="https://vibe.filesafe.space/1791786433923042602/attachments/4d2f1429-d3e6-4132-80bd-bc758477dafa.jpg"
                    alt="Nervous system regulation"
                    className="w-full h-[500px] object-cover rounded-sm shadow-xl"
                  />
                </div>
              </section>

              {/* About Lindsey Section */}
              <section className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <img
                    src="https://vibe.filesafe.space/1791786433923042602/attachments/0f3c22a1-7cf3-4a55-8d82-098f48c68c33.jpg"
                    alt="Lindsey"
                    className="w-full h-[600px] object-cover rounded-sm shadow-xl object-top"
                  />
                </div>
                <div className="space-y-6">
                  <p className="text-xs tracking-widest uppercase text-accent font-medium">
                    Meet Your Guide
                  </p>
                  <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
                    Hi, I'm Lindsey.
                  </h2>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    I founded Modern Mom University™ out of a deeply personal
                    necessity. After years of navigating the complexities of
                    maternal burnout and pediatric sensory challenges, I
                    realized that traditional parenting advice was missing the
                    most critical piece: our biology.
                  </p>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    My background in nervous system regulation and functional
                    health taught me that you cannot out-parent a dysregulated
                    nervous system. You have to rebuild it.
                  </p>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    Today, I help mothers and families redesign their daily
                    architecture to drop the chronic cortisol, heal the sensory
                    overload, and finally experience the peace they deserve.
                  </p>
                </div>
              </section>

              {/* Family / Mission Section */}
              <section className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                  <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight">
                    Changing generational health, one nervous system at a time.
                  </h2>
                  <p className="text-lg text-primary/80 font-light leading-relaxed">
                    When a mother regulates her own system, she provides the
                    anchor her children need to regulate theirs. This isn't just
                    about surviving the day-to-day; it's about shifting the
                    trajectory of your family's health for generations to come.
                  </p>
                  <Button
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none h-12 px-8"
                  >
                    Take the Assessment
                  </Button>
                </div>
                <div className="order-1 md:order-2">
                  <img
                    src="https://vibe.filesafe.space/1791786433923042602/attachments/a7b4c405-8209-4a8b-af89-b0fad72d320f.jpg"
                    alt="Lindsey's Family"
                    className="w-full h-[400px] object-cover rounded-sm shadow-xl"
                  />
                </div>
              </section>

              {/* Featured Products Carousel */}
              <section className="pt-24">
                <div className="text-center mb-12">
                  <h2 className="font-serif text-3xl md:text-5xl text-primary mb-4">
                    Featured Resources
                  </h2>
                  <p className="text-lg text-primary/80 font-light">
                    Tools to rebuild your family's nervous system capacity.
                  </p>
                </div>
                <Carousel
                  opts={{ align: "start", loop: true }}
                  className="w-full"
                >
                  <CarouselContent className="-ml-4">
                    {featuredProducts.map((product) => (
                      <CarouselItem
                        key={product.id}
                        className="pl-4 md:basis-1/2 lg:basis-1/3"
                      >
                        <div className="p-1 h-full">
                          <Card
                            className="h-full bg-card/50 border-border hover:border-accent/50 transition-all duration-300 group flex flex-col shadow-xs hover:shadow-md overflow-hidden cursor-pointer"
                            onClick={() => navigate("/products")}
                          >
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
                            <CardContent className="p-6 flex flex-col flex-grow">
                              <p className="text-xs tracking-widest uppercase text-accent font-medium mb-3">
                                {product.category}
                              </p>
                              <h3 className="font-serif text-xl text-primary mb-3 leading-snug">
                                {product.title}
                              </h3>
                              <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                                <span className="font-medium text-primary">
                                  {product.price}
                                </span>
                                <span className="text-sm text-accent font-medium group-hover:underline underline-offset-4">
                                  View Details →
                                </span>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex justify-center gap-2 mt-8 hidden md:flex">
                    <CarouselPrevious className="static transform-none" />
                    <CarouselNext className="static transform-none" />
                  </div>
                </Carousel>
                <div className="text-center mt-12">
                  <Button
                    onClick={() => navigate("/products")}
                    variant="outline"
                    className="border-primary/20 hover:bg-primary hover:text-primary-foreground rounded-none h-12 px-8"
                  >
                    View Full Library
                  </Button>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* Stage: Survey */}
        {stage === "survey" && (
          <div className="w-full max-w-2xl animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="mb-12">
              <div className="flex justify-between text-xs tracking-widest uppercase text-primary/50 mb-4">
                <span>
                  {pathway === "maternal"
                    ? "Maternal Assessment"
                    : "Pediatric Assessment"}
                </span>
                <span>
                  {currentQuestion + 1} / {activeQuestions.length}
                </span>
              </div>
              <div className="h-px w-full bg-border relative">
                <div
                  className="absolute top-0 left-0 h-full bg-accent transition-all duration-700 ease-out"
                  style={{
                    width: `${((currentQuestion + 1) / activeQuestions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div
              key={currentQuestion}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <p className="text-sm tracking-widest uppercase text-accent font-medium mb-4">
                {activeQuestions[currentQuestion].pillar}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-primary mb-10 leading-snug">
                {activeQuestions[currentQuestion].question}
              </h2>

              <RadioGroup
                onValueChange={handleAnswer}
                value={answers[currentQuestion]?.toString()}
                className="space-y-4"
              >
                {activeQuestions[currentQuestion].options.map((option, idx) => (
                  <div key={idx} className="relative">
                    <RadioGroupItem
                      value={option.value.toString()}
                      id={`q${currentQuestion}-opt${idx}`}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={`q${currentQuestion}-opt${idx}`}
                      className="flex p-6 md:p-8 border border-border bg-card/50 hover:bg-card cursor-pointer transition-all duration-300 peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-accent/5 peer-data-[state=checked]:shadow-xs text-base md:text-lg text-primary/90 leading-relaxed rounded-sm"
                    >
                      {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        )}

        {/* Stage: Email */}
        {stage === "email" && (
          <div className="w-full max-w-xl text-center animate-in fade-in zoom-in-95 duration-700">
            <div className="mb-8 flex justify-center">
              <Activity className="w-12 h-12 text-accent" strokeWidth={1} />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6">
              Your Assessment is Complete.
            </h2>
            <p className="text-lg text-primary/80 mb-10 leading-relaxed font-light">
              Your dominant load pillar has been calculated. Enter your email
              below to unlock your personalized internal system profile, your
              complimentary 5-Minute Reset protocol, and your precisely matched
              architectural solution.
            </p>

            <form
              onSubmit={handleEmailSubmit}
              className="space-y-6 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 bg-card/50 border-border text-center text-lg placeholder:text-primary/40 focus-visible:ring-accent rounded-none"
              />
              <Button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none text-lg tracking-wide"
              >
                Reveal My System Score
              </Button>
            </form>
          </div>
        )}

        {/* Stage: Result */}
        {stage === "result" && (
          <div className="w-full max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {/* Score Display */}
            <div className="text-center mb-16">
              <p className="text-sm tracking-widest uppercase text-accent font-medium mb-4">
                Dominant Load Pillar: Transitions
              </p>
              <div className="inline-flex items-end justify-center gap-2 mb-6">
                <span className="font-serif text-7xl text-primary leading-none">
                  {displayScore}
                </span>
                <span className="text-xl text-primary/50 mb-2">/ 40</span>
              </div>
              <p className="text-lg text-primary/80 uppercase tracking-widest mb-10">
                Load Status:{" "}
                <span
                  className={`font-medium ${isHighLoad ? "text-destructive" : "text-accent"}`}
                >
                  {loadStatus}
                </span>
              </p>

              <div className="bg-primary text-primary-foreground p-8 md:p-10 rounded-sm shadow-xl shadow-primary/10">
                <p className="font-serif text-2xl md:text-3xl leading-snug">
                  {pathway === "maternal"
                    ? "Your nervous system isn't broken. It is simply loaded beyond its current baseline. Rebuild the capacity, and the environment settles."
                    : "This is not a behavior problem. This is a sensory and physiological load problem. Redesign the daily architecture, and the behavior automatically follows."}
                </p>
              </div>
            </div>

            {/* Matched Pathway Forward */}
            <div className="mb-16">
              <h3 className="font-serif text-3xl text-primary mb-8 text-center">
                Your Matched Pathway Forward
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Single Product Option */}
                <Card className="bg-card border-border hover:border-accent/30 transition-all duration-300 flex flex-col shadow-xs overflow-hidden">
                  <CardContent className="p-8 flex flex-col h-full items-center text-center">
                    <p className="text-xs tracking-widest uppercase text-primary/50 mb-4">
                      Core Protocol
                    </p>
                    <h4 className="font-serif text-2xl text-primary mb-4">
                      {pathway === "maternal"
                        ? isHighLoad
                          ? "30-Day Maternal Planner™"
                          : "Maternal Regulation Toolkit™"
                        : isHighLoad
                          ? "30-Day Child Planner™"
                          : "Child Regulation Toolkit™"}
                    </h4>
                    <p className="text-primary/70 font-light text-sm mb-8 flex-grow">
                      The essential starting point to address your specific load
                      profile and begin the regulation process.
                    </p>
                    <Button
                      onClick={() => {
                        const productId =
                          pathway === "maternal"
                            ? isHighLoad
                              ? 1
                              : 5
                            : isHighLoad
                              ? 2
                              : 6;
                        // We'll need access to addToCart here, which is in useCart
                        // I'll add the useCart hook to Index.tsx imports in the next step
                        navigate(
                          `/upsell?pathway=${pathway}&load=${loadStatus}&selected=${productId}`,
                        );
                      }}
                      className="w-full rounded-none bg-primary hover:bg-primary/90 text-primary-foreground h-12"
                    >
                      Select Single Protocol (
                      {pathway === "maternal"
                        ? isHighLoad
                          ? "$47"
                          : "$19"
                        : isHighLoad
                          ? "$47"
                          : "$19"}
                      )
                    </Button>
                  </CardContent>
                </Card>

                {/* Bundle Option */}
                <Card className="bg-primary text-primary-foreground border-none rounded-sm shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                    Best Value
                  </div>
                  <CardContent className="p-8 flex flex-col h-full items-center text-center">
                    <p className="text-xs tracking-widest uppercase text-primary-foreground/60 mb-4">
                      Complete Solution
                    </p>
                    <h4 className="font-serif text-2xl mb-4">
                      {pathway === "maternal"
                        ? isHighLoad
                          ? "Family Regulation Bundle"
                          : "The Calm Day Bundle"
                        : isHighLoad
                          ? "Family Regulation Bundle"
                          : "Thriving Crohn's Kid Bundle"}
                    </h4>
                    <p className="text-primary-foreground/80 font-light text-sm mb-8 flex-grow">
                      Includes your core protocol plus complementary tools to
                      synchronize your entire home environment.
                    </p>
                    <Button
                      onClick={() => {
                        const bundleId =
                          pathway === "maternal"
                            ? isHighLoad
                              ? 10
                              : 9
                            : isHighLoad
                              ? 10
                              : 11;
                        navigate(
                          `/upsell?pathway=${pathway}&load=${loadStatus}&selected=${bundleId}`,
                        );
                      }}
                      className="w-full rounded-none bg-accent hover:bg-accent/90 text-accent-foreground h-12"
                    >
                      Select Bundle & Save (
                      {pathway === "maternal"
                        ? isHighLoad
                          ? "$79"
                          : "$19"
                        : isHighLoad
                          ? "$79"
                          : "$59"}
                      )
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Cross-Pollination Hook */}
            <div
              className={`p-8 md:p-10 rounded-sm border flex flex-col md:flex-row gap-6 items-start ${pathway === "maternal" ? "bg-secondary/30 border-secondary/50" : "bg-primary/5 border-primary/10"}`}
            >
              <Anchor
                className={`w-8 h-8 shrink-0 mt-1 ${pathway === "maternal" ? "text-muted-foreground" : "text-primary"}`}
                strokeWidth={1.5}
              />
              <div>
                <h4 className="font-medium text-primary mb-3 text-lg">
                  Complete the Architecture
                </h4>
                <p className="text-primary/80 font-light leading-relaxed mb-6">
                  {pathway === "maternal"
                    ? "A child's nervous system co-regulates by borrowing the adult's template. Now that your profile is secure, map your child's dominant pressure points with the free Child's Nervous System Score™."
                    : "Your child cannot achieve a stable green zone inside a dysregulated domestic environment. Run the parallel track. Map your own maternal load to synchronize your home."}
                </p>
                <button
                  onClick={() => setStage("hero")}
                  className="text-accent font-medium hover:underline underline-offset-4 tracking-wide uppercase text-sm"
                >
                  {pathway === "maternal"
                    ? "Assess Your Child's Baseline →"
                    : "Assess Your Maternal Baseline →"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
