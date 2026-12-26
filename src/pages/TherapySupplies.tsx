import {
  ShoppingBag,
  Heart,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";

const spotlightItems = [
  {
    name: "Science Kit",
    url: "https://amzn.to/44iDh8P",
    snippet: "Engaging hands-on learning that holds attention.",
  },
  {
    name: "Giant Magnetic Fort",
    url: "https://amzn.to/4eRiBLb",
    snippet: "Perfect for heavy work and creative building.",
  },
  {
    name: "Magnetic Tiles",
    url: "https://amzn.to/4fVUI6q",
    snippet: "Open-ended play that encourages focus.",
  },
  {
    name: "Glow in Dark Marble Run",
    url: "https://amzn.to/3QzKkqD",
    snippet: "Visual tracking and problem-solving fun.",
  },
  {
    name: "Astronaut Starter Kit",
    url: "https://amzn.to/3QzCCN3",
    snippet: "Imaginative role-play for busy minds.",
  },
  {
    name: "Flexible Magnetic Building Set",
    url: "https://amzn.to/4uRR1Ct",
    snippet: "Tactile building experience.",
  },
  {
    name: "K’NEX Model Building Set",
    url: "https://amzn.to/4oEbMjp",
    snippet: "Develops fine motor skills and patience.",
  },
  {
    name: "Wooden Marble Maze Game",
    url: "https://amzn.to/4eDDfNN",
    snippet: "Great for hand-eye coordination.",
  },
  {
    name: "Snap Circuits",
    url: "https://amzn.to/4vrwLc6",
    snippet: "Cause and effect learning with clear results.",
  },
  {
    name: "Electronic Circuit Building",
    url: "https://amzn.to/4vrwLc6",
    snippet: "Hands-on STEM activity.",
  },
  {
    name: "Social Skills & Emotional Awareness Game",
    url: "https://amzn.to/4eGn6Y2",
    snippet: "Builds emotional intelligence through play.",
  },
  {
    name: "Music Boxing Machine",
    url: "https://amzn.to/43MqdZd",
    snippet: "Excellent for releasing energy and rhythm.",
  },
];

const summerActivities = [
  {
    name: "Water and Sand Activity Table",
    url: "https://amzn.to/4fQdCLT",
    snippet: "Great for tactile exploration and outdoor sensory play.",
  },
  {
    name: "Backyard obstacles course",
    url: "https://amzn.to/4eRg0AV",
    snippet: "Builds gross motor skills and burns energy.",
  },
  {
    name: "Scavenger Hunt Game",
    url: "https://amzn.to/4fW1Rne",
    snippet: "Keeps kids moving and focused on a task.",
  },
  {
    name: "Melissa & Doug Scavenger Hunt",
    url: "https://amzn.to/4eiLEXY",
    snippet: "Structured outdoor exploration.",
  },
  {
    name: "Walkie Talkies",
    url: "https://amzn.to/4elaG8Z",
    snippet: "Encourages communication and distance play.",
  },
  {
    name: "Chasing Fireflies",
    url: "https://amzn.to/4a6y0Vw",
    snippet: "Classic evening activity for visual tracking.",
  },
  {
    name: "Bug Catcher Kit",
    url: "https://amzn.to/4ete7ZT",
    snippet: "Fosters curiosity and gentle handling.",
  },
  {
    name: "Bubble Machine",
    url: "https://amzn.to/4xzm1Kd",
    snippet: "Provides continuous visual sensory input.",
  },
  {
    name: "Water ballons",
    url: "https://amzn.to/4fVRpw2",
    snippet: "Fun tactile and proprioceptive feedback.",
  },
  {
    name: "Stepping Stones Painting Kit",
    url: "https://amzn.to/44iZaVz",
    snippet: "Calming creative activity.",
  },
  {
    name: "Inflatable Art Easel",
    url: "https://amzn.to/4xBtVT4",
    snippet: "Large motor painting outdoors.",
  },
];

const adhdSensoryFavorites = [
  {
    name: "Doorway Sensory Gym",
    url: "https://a.co/d/0c2HmBL1",
    snippet: "Perfect for deep pressure and movement input at home.",
  },
  {
    name: "Sensory Sock",
    url: "https://amzn.to/4ewzVUB",
    snippet: "Provides calming resistance and body awareness.",
  },
  {
    name: "Peanut Ball",
    url: "https://amzn.to/4aFwv0w",
    snippet: "Great for core stability and bouncing.",
  },
  {
    name: "Crash Pad",
    url: "https://amzn.to/4vQEQXw",
    snippet: "Safe landing for heavy work and sensory seeking.",
  },
  {
    name: "Balance beam",
    url: "https://amzn.to/4a4F1pO",
    snippet: "Improves balance and focus.",
  },
  {
    name: "Balance board",
    url: "https://amzn.to/4eTk7fO",
    snippet: "Excellent for vestibular input while standing.",
  },
  {
    name: "Stepping Stones",
    url: "https://amzn.to/4eRHshZ",
    snippet: "Builds coordination and motor planning.",
  },
  {
    name: "Noise Canceling headphones",
    url: "https://amzn.to/4oDprrb",
    snippet: "Essential for reducing auditory overwhelm.",
  },
  {
    name: "Mini trampoline/rebounder",
    url: "https://amzn.to/4vVPyMh",
    snippet: "Quick vestibular and proprioceptive input.",
  },
  {
    name: "Weighted vest",
    url: "https://amzn.to/44krtmy",
    snippet: "Calming deep pressure for focus.",
  },
  {
    name: "Large Tunnel",
    url: "https://amzn.to/3QolOst",
    snippet: "Great for crawling and heavy work.",
  },
  {
    name: "Weighted blanket",
    url: "https://amzn.to/4vnzUJS",
    snippet: "Supports nervous system regulation during rest.",
  },
  {
    name: "Chewelry",
    url: "https://amzn.to/4vnbro7",
    snippet: "Safe oral sensory input.",
  },
  {
    name: "Visual timer",
    url: "https://amzn.to/4vnbEYr",
    snippet: "Helps with transitions and time blindness.",
  },
  {
    name: "Stretch Resistance Band",
    url: "https://amzn.to/4uKfZDC",
    snippet: "Easy heavy work for hands and arms.",
  },
];

export default function TherapySupplies() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20">
      {/* Simple Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="https://vibe.filesafe.space/1791786433923042602/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png"
              alt="Modern Mom University Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="text-xs tracking-[0.15em] uppercase text-primary font-medium hidden sm:inline-block">
              Modern Mom University
            </span>
          </Link>
          <div className="text-xs text-primary/60 font-medium tracking-wide uppercase">
            Lindsey's Favorites
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-5 h-5 text-accent" strokeWidth={1.5} />
        </div>
        <h1 className="font-serif text-4xl md:text-6xl font-medium leading-tight text-primary mb-6">
          Lindsey's Favorites
        </h1>
        <p className="text-lg text-primary/80 max-w-2xl mx-auto font-light leading-relaxed">
          Curated resources for intentional, sensory-friendly parenting.
        </p>
      </section>

      {/* Spotlight Section */}
      <section
        className="max-w-5xl mx-auto px-6 pb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000"
        style={{ animationDelay: "150ms", animationFillMode: "both" }}
      >
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 md:p-10 relative">
          <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-accent" />
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-primary">
                Screen Free Activities for ADHD Kids
              </h2>
            </div>
            <p className="text-primary/70 mb-6 md:mb-8 max-w-2xl">
              Engaging, hands-on tools designed to support focus, regulate the
              nervous system, and encourage screen-free play.
            </p>

            <div className="md:hidden flex items-center justify-end mb-3 text-xs text-primary/60 uppercase tracking-wider font-medium">
              Swipe to explore{" "}
              <ArrowRight className="w-3 h-3 ml-1 animate-pulse" />
            </div>
            <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {spotlightItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[260px] md:w-auto flex-none snap-center group bg-background border border-border/50 rounded-xl p-4 flex flex-col justify-between hover:border-accent/50 hover:shadow-xs transition-all"
                >
                  <div>
                    <h3 className="font-medium text-primary group-hover:text-accent transition-colors mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-primary/60">{item.snippet}</p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Button
                onClick={() =>
                  window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth",
                  })
                }
                className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8"
              >
                Explore More Favorites
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Grid */}
      <section
        className="max-w-5xl mx-auto px-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-1000"
        style={{ animationDelay: "300ms", animationFillMode: "both" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
          {/* Column 1 */}
          <div>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <h2 className="font-serif text-2xl text-primary">
                Screen-Free Summer Activities
              </h2>
              <div className="h-[1px] bg-border/50 flex-1" />
            </div>
            <div className="md:hidden flex items-center justify-end mb-3 text-xs text-primary/50 uppercase tracking-wider font-medium">
              Swipe <ArrowRight className="w-3 h-3 ml-1" />
            </div>
            <div className="flex overflow-x-auto md:flex-col gap-3 pb-6 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {summerActivities.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[280px] md:w-auto flex-none snap-center group flex items-center justify-between p-4 bg-card border border-border/50 rounded-xl hover:border-accent/40 hover:shadow-xs transition-all"
                >
                  <div className="pr-4">
                    <h3 className="font-medium text-primary group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-primary/60 mt-0.5">
                      {item.snippet}
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                    <ChevronRight className="w-5 h-5 text-primary/40 group-hover:text-accent" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <h2 className="font-serif text-2xl text-primary">
                ADHD & Sensory Favorites
              </h2>
              <div className="h-[1px] bg-border/50 flex-1" />
            </div>
            <div className="md:hidden flex items-center justify-end mb-3 text-xs text-primary/50 uppercase tracking-wider font-medium">
              Swipe <ArrowRight className="w-3 h-3 ml-1" />
            </div>
            <div className="flex overflow-x-auto md:flex-col gap-3 pb-6 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {adhdSensoryFavorites.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[280px] md:w-auto flex-none snap-center group flex items-center justify-between p-4 bg-card border border-border/50 rounded-xl hover:border-accent/40 hover:shadow-xs transition-all"
                >
                  <div className="pr-4">
                    <h3 className="font-medium text-primary group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-primary/60 mt-0.5">
                      {item.snippet}
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                    <ChevronRight className="w-5 h-5 text-primary/40 group-hover:text-accent" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-8">
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="https://vibe.filesafe.space/1791786433923042602/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png"
                alt="Modern Mom University Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-xs tracking-[0.15em] uppercase text-primary font-medium">
                Modern Mom University
              </span>
            </div>
            {/* The year is timezone-dependent: the server renders it in UTC and
                the visitor's device in local time, so around a year boundary the
                two disagree and React throws hydration error #418. */}
            <p className="text-xs text-primary/40" suppressHydrationWarning>
              © {new Date().getFullYear()} Modern Mom University™. All rights
              reserved.
            </p>
          </div>
          <div className="text-center space-y-4">
            <p className="text-[10px] md:text-xs text-primary/40 leading-relaxed max-w-3xl mx-auto">
              Modern Mom University LLC and Lindsey Thomas, OTR/L provide
              content for educational purposes only. Nothing on this site
              constitutes medical advice or occupational therapy services, and
              no occupational therapist-client relationship is formed through
              use of this site. Consult a qualified healthcare provider for
              concerns regarding your child’s health or development.
            </p>
            <div className="text-xs text-primary/40 flex items-center justify-center gap-1.5 font-light">
              Created with{" "}
              <Heart className="w-3 h-3 text-accent animate-pulse" /> by{" "}
              <a
                href="https://www.createbyinfluence.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors font-medium"
              >
                Create by Influence
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
