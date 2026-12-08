import { useState } from "react";
import {
  Heart,
  Brain,
  Shield,
  Activity,
  ArrowRight,
  Clock,
  Wrench,
  BookOpen,
  Sunrise,
  Moon,
  Sparkles,
  ShoppingBag,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router-compat";
import { Input } from "@/components/ui/input";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Waitlist Signup Form",
      formData: {
        email,
      },
      formLabels: {
        email: "Email Address",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "tk_de4cbd38ef664e138d3fa5ec000f5883",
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

    setSubmitted(true);
    setTimeout(() => setShowModal(false), 2500);
  };

  const tools = [
    {
      icon: Clock,
      title: "The First 5 Minutes",
      subtitle: "Your child is melting down and nothing you say is helping.",
      desc: "Know what to do in those first overwhelming minutes so you can stop scrambling and help your child through the moment.",
    },
    {
      icon: Wrench,
      title: "The Behavior Response Toolkit",
      subtitle: "You keep seeing behaviors you don't know how to respond to.",
      desc: "Get practical OT tools to help you respond based on what your child may need instead of guessing or trying another random strategy.",
    },
    {
      icon: BookOpen,
      title: "The 30-Day ADHD & Sensory Workbook: Your Behavior Blueprint",
      subtitle:
        "You've tried strategies, but you still don't know what actually works for your child.",
      desc: "Follow a step-by-step 30-day process to recognize patterns, build supportive strategies into everyday life, and feel more confident about what your individual child needs.",
    },
    {
      icon: Sunrise,
      title: "The ADHD & Sensory Morning Method",
      subtitle:
        "Every morning feels like rushing, repeating yourself, arguing, and yelling just to get out the door.",
      desc: "Build a more predictable morning routine that supports your child and helps your family start the day with less chaos.",
    },
    {
      icon: Moon,
      title: "The ADHD & Sensory Bedtime Method",
      subtitle:
        "Your child is exhausted. You're exhausted. And bedtime is still a battle.",
      desc: "Create a more supportive, predictable bedtime routine for a child who has a hard time slowing down and settling.",
    },
  ];

  const bulletPoints = [
    "Better understand patterns behind your child's behavior",
    "Recognize sensory needs",
    "Know how to respond during meltdowns and overwhelming moments",
    "Support difficult transitions",
    "Create calmer, more predictable mornings and bedtimes",
    "Build supportive strategies into everyday life",
    "Feel more confident in how you support your individual child",
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/20">
      {/* Hero */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center pt-24 pb-32 animate-in fade-in duration-1000">
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <img
            src="https://storage.googleapis.com/msgsndr/xWSBzdJJ6NYTrKHfisEx/media/0110b707-9ec3-4485-a4a0-97ba3fea04a9.jpg"
            alt="Family walking in a field at sunset"
            className="w-full h-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-background/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center animate-in slide-in-from-bottom-4 duration-1000 delay-150">
          <img
            src="https://vibe.filesafe.space/1791786433923042602/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png"
            alt="Modern Mom University Logo"
            className="h-24 md:h-32 mx-auto mb-8 object-contain drop-shadow-md"
          />
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight text-primary mb-8">
            Understand your child's behavior.
            <br />
            <span className="text-accent italic">Know what to do next.</span>
          </h1>
          <p className="text-lg md:text-xl text-primary/90 max-w-2xl mx-auto font-light leading-relaxed mb-16">
            Practical, OT-grounded, evidence-informed support for parents
            raising ADHD & sensory kids.
          </p>

          {/* Email Capture */}
          <div className="max-w-md mx-auto">
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                id="notify-form"
                className="flex flex-col sm:flex-row gap-3"
              >
                <Input
                  type="email"
                  placeholder="Your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-13 bg-card/50 border-border text-base placeholder:text-primary/40 focus-visible:ring-accent rounded-none flex-1"
                />
                <Button
                  type="submit"
                  className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide shrink-0"
                >
                  Join the Waitlist
                </Button>
              </form>
            ) : (
              <div className="animate-in fade-in zoom-in-95 duration-500 bg-primary/5 border border-primary/10 p-6 rounded-sm text-center">
                <Activity
                  className="w-8 h-8 text-accent mx-auto mb-3"
                  strokeWidth={1.5}
                />
                <p className="font-serif text-xl text-primary mb-1">
                  You're on the list.
                </p>
                <p className="text-primary/70 font-light text-sm">
                  We'll reach out the moment we launch.
                </p>
              </div>
            )}
            <p className="text-xs text-primary/40 mt-4 drop-shadow-sm">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* What's Coming Pillars */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
            What You'll Find Here
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-primary">
            Practical support for you and your child.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: ShoppingBag,
              title: "Lindsey's Amazon Store",
              desc: "A curated collection of therapy tools, sensory supports, and nervous system regulation products I use and recommend.",
              link: "https://a.co/d/04g3jzqY",
              external: true,
              highlight: true,
            },
            {
              icon: Brain,
              title: "Pediatric Assessments",
              desc: "Your child isn't being difficult. The Child Nervous System Score™ shows you exactly where their system is breaking down.",
            },
            {
              icon: Heart,
              title: "Maternal Assessments",
              desc: "Something is wrong and you can't explain it. The Maternal Nervous System Score™ shows you exactly where your system is breaking down.",
            },
            {
              icon: Shield,
              title: "Products",
              desc: "OT-built planners, toolkits, and products designed to be implemented in real motherhood — not ideal conditions.",
            },
          ].map(
            ({ icon: Icon, title, desc, link, external, highlight }: any) => {
              const CardContent = (
                <>
                  <div className="w-11 h-11 rounded-full bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                    <Icon
                      className="w-5 h-5 text-primary group-hover:text-accent transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-serif text-xl text-primary mb-3">
                    {title}
                  </h3>
                  <p className="text-primary/70 font-light text-sm leading-relaxed mb-4">
                    {desc}
                  </p>
                  {link && (
                    <div className="mt-auto pt-4 flex items-center gap-2 text-accent text-sm font-medium">
                      Shop the Store <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </>
              );

              const className = `flex flex-col h-full bg-card/40 border p-8 rounded-sm group transition-all duration-300 ${
                highlight
                  ? "border-accent/40 bg-accent/5 hover:bg-accent/10 shadow-xs"
                  : "border-border/50 hover:border-accent/40 hover:bg-card/70"
              }`;

              return link ? (
                external ? (
                  <a
                    href={link}
                    key={title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {CardContent}
                  </a>
                ) : (
                  <Link to={link} key={title} className={className}>
                    {CardContent}
                  </Link>
                )
              ) : (
                <div key={title} className={className}>
                  {CardContent}
                </div>
              );
            },
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* About Lindsey */}
      <section className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img
            src="https://vibe.filesafe.space/1791786433923042602/attachments/9a27ab8c-d0df-4f2f-ba07-f15fdf49d528.jpg"
            alt="Lindsey, founder of Modern Mom University"
            className="w-full h-[580px] object-cover rounded-sm shadow-xl object-top"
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
            I'm an occupational therapist and a mom raising two very different
            boys with ADHD and sensory needs.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            One of my boys tends to need less sensory input and more quiet. The
            other seeks movement, noise, touch, and input all day long. What
            helped one could completely overwhelm the other.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            Even with my OT background, I found myself asking the same questions
            so many parents ask: Why is my child doing this? What do they need?
            How can I help?
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            I created Modern Mom University to help parents answer those
            questions.
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center py-8">
        <Button
          onClick={() => setShowModal(true)}
          className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 tracking-wide text-sm uppercase"
        >
          Join the Waitlist
        </Button>
      </div>

      {/* You see the behavior */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-8">
          You see the behavior.
          <br />
          <span className="text-accent italic">
            But what is it telling you?
          </span>
        </h2>
        <div className="space-y-4 mb-10 text-left max-w-xl mx-auto">
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            The meltdown over something that seems tiny. The child who crashes,
            climbs, bumps into people, or never stops moving. The child who
            shuts down when things get too loud.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            The impossible transition. The after-school meltdown. The chaotic
            morning. The bedtime battle.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            Sometimes children can't tell us what they're feeling or what their
            body needs. We see the behavior.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            Modern Mom University helps you recognize patterns in what you're
            seeing, better understand what your child may need, and learn
            practical ways to support them.
          </p>
          <p className="text-lg text-primary/80 font-light leading-relaxed">
            Because when you understand more about why, you can feel more
            confident about what to do.
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center py-8">
        <Button
          onClick={() => setShowModal(true)}
          className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 tracking-wide text-sm uppercase"
        >
          Join the Waitlist
        </Button>
      </div>

      {/* From "I don't know" to "I know how to help" */}
      <section className="bg-primary/5 py-24">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-2xl md:text-4xl text-primary leading-tight mb-8 text-center">
            From "I don't know what to do" to "I know how to help."
          </h2>
          <p className="text-lg text-primary/80 font-light leading-relaxed mb-10 text-center">
            Modern Mom University gives you practical tools to help you:
          </p>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-2xl mx-auto mb-10">
            {bulletPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <Sparkles
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <p className="text-base text-primary/80 font-light leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-lg text-primary font-serif italic">
            Less guessing. More understanding. More confidence in how to help.
          </p>
        </div>
      </section>

      {/* Start here / Decode Your Child's Behavior */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
          Start here.
        </p>
        <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-6">
          Decode Your Child's Behavior
        </h2>
        <p className="text-lg text-primary/80 font-light leading-relaxed mb-10 max-w-xl mx-auto">
          You're seeing the behavior. You just don't know what it means or where
          to start. Take the free 12-question assessment to identify patterns,
          see where your child may need more support, and get a clearer place to
          begin.
        </p>
        <Button
          type="button"
          onClick={() => setShowModal(true)}
          className="h-13 bg-accent hover:bg-accent/90 text-accent-foreground rounded-none px-10 tracking-wide text-base"
        >
          Join the Quiz Waitlist
        </Button>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* Practical support for the moments you don't know what to do */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-6">
            Practical support for the moments
            <br />
            you don't know what to do.
          </h2>
          <p className="text-lg text-primary/80 font-light leading-relaxed max-w-xl mx-auto">
            You understand your child needs support. Now you need to know how to
            help.
          </p>
        </div>
        <div className="grid gap-6">
          {tools.map((tool, i) => {
            const ToolIcon = tool.icon;
            return (
              <div
                key={i}
                className="flex flex-col sm:flex-row gap-6 bg-card/40 border border-border/50 hover:border-accent/40 hover:bg-card/70 p-8 rounded-sm transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center shrink-0 transition-colors">
                  <ToolIcon
                    className="w-6 h-6 text-primary group-hover:text-accent transition-colors"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-xl text-primary mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-accent font-medium mb-3 italic">
                    {tool.subtitle}
                  </p>
                  <p className="text-primary/70 font-light leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* And don't forget about yourself */}
      <section className="bg-primary/5 py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-8">
              And don't forget about yourself.
            </h2>
            <p className="text-lg text-primary/80 font-light leading-relaxed mb-6 max-w-xl mx-auto">
              When you spend your days trying to understand and meet everyone
              else's needs, your own capacity can disappear quickly.
            </p>
            <p className="text-lg text-primary/80 font-light leading-relaxed max-w-xl mx-auto">
              Modern Mom University includes support for you too, so you can
              better understand what's wearing you down and have practical tools
              for the moments when you're the one at your limit.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-6 bg-card/40 border border-border/50 hover:border-accent/40 hover:bg-card/70 p-8 rounded-sm transition-all duration-300 group">
              <div className="w-14 h-14 rounded-full bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center shrink-0 transition-colors">
                <Heart
                  className="w-6 h-6 text-primary group-hover:text-accent transition-colors"
                  strokeWidth={1.5}
                />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-xl text-primary mb-2">
                  The Maternal Nervous System Score™
                </h3>
                <p className="text-sm text-accent font-medium mb-3 italic">
                  Something is wrong and you can't explain it.
                </p>
                <p className="text-primary/70 font-light leading-relaxed">
                  Identify exactly where your own nervous system is breaking
                  down, so you can start rebuilding your capacity.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 bg-card/40 border border-border/50 hover:border-accent/40 hover:bg-card/70 p-8 rounded-sm transition-all duration-300 group">
              <div className="w-14 h-14 rounded-full bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center shrink-0 transition-colors">
                <Shield
                  className="w-6 h-6 text-primary group-hover:text-accent transition-colors"
                  strokeWidth={1.5}
                />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-xl text-primary mb-2">
                  The Maternal Regulation Toolkit
                </h3>
                <p className="text-sm text-accent font-medium mb-3 italic">
                  You're the one at your limit.
                </p>
                <p className="text-primary/70 font-light leading-relaxed">
                  Practical OT tools to help you recognize what's wearing you
                  down and regulate your own nervous system in the moments that
                  matter most.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center py-8">
        <Button
          onClick={() => setShowModal(true)}
          className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 tracking-wide text-sm uppercase"
        >
          Join the Waitlist
        </Button>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-border/60 max-w-5xl mx-auto" />

      {/* Understand your child. Feel confident helping them. */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-6">
          Understand your child.
          <br />
          <span className="text-accent italic">
            Feel confident helping them.
          </span>
        </h2>
        <p className="text-lg text-primary/80 font-light leading-relaxed mb-6 max-w-xl mx-auto">
          You don't need every parenting strategy. You need to better understand
          your child, what they may need, and how to support them.
        </p>
        <p className="font-serif text-2xl text-primary mb-12">
          Understand your child's behavior. Know what to do next.
        </p>
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-13 bg-card/50 border-border text-base placeholder:text-primary/40 focus-visible:ring-accent rounded-none flex-1"
            />
            <Button
              type="submit"
              className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide shrink-0"
            >
              Join the Waitlist
            </Button>
          </form>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-500 bg-primary/5 border border-primary/10 p-8 rounded-sm text-center max-w-md mx-auto">
            <Activity
              className="w-8 h-8 text-accent mx-auto mb-3"
              strokeWidth={1.5}
            />
            <p className="font-serif text-xl text-primary mb-1">
              You're on the list.
            </p>
            <p className="text-primary/70 font-light text-sm">
              We'll reach out the moment we launch.
            </p>
          </div>
        )}
        <p className="text-xs text-primary/40 mt-4">
          No spam. Unsubscribe anytime.
        </p>
      </section>

      {/* Waitlist Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative bg-background border border-border rounded-sm shadow-2xl max-w-md w-full p-10 animate-in zoom-in-95 duration-300">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-primary/40 hover:text-primary transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl text-primary mb-3 text-center">
              Join the Waitlist
            </h3>
            <p className="text-sm text-primary/70 font-light text-center mb-6">
              Be the first to know when Modern Mom University launches.
            </p>
            {!submitted ? (
              <form
                onSubmit={(e) => {
                  handleSubmit(e);
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Input
                  type="email"
                  placeholder="Your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-13 bg-card/50 border-border text-base placeholder:text-primary/40 focus-visible:ring-accent rounded-none flex-1"
                />
                <Button
                  type="submit"
                  className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide shrink-0"
                >
                  Join
                </Button>
              </form>
            ) : (
              <div className="animate-in fade-in zoom-in-95 duration-500 bg-primary/5 border border-primary/10 p-6 rounded-sm text-center">
                <Activity
                  className="w-8 h-8 text-accent mx-auto mb-3"
                  strokeWidth={1.5}
                />
                <p className="font-serif text-xl text-primary mb-1">
                  You're on the list.
                </p>
                <p className="text-primary/70 font-light text-sm">
                  We'll reach out the moment we launch.
                </p>
              </div>
            )}
            <p className="text-xs text-primary/40 mt-4 text-center">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      )}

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
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <a
                href="https://a.co/d/04g3jzqY"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary/60 hover:text-primary transition-colors uppercase tracking-widest font-medium"
              >
                Lindsey's Amazon Store
              </a>
              <p className="text-xs text-primary/40">
                © {new Date().getFullYear()} Modern Mom University™. All rights
                reserved.
              </p>
            </div>
          </div>
          <div className="text-center space-y-4">
            <p className="text-[10px] md:text-xs text-primary/40 leading-relaxed max-w-3xl mx-auto">
              Modern Mom University LLC and Lindsey Thomas, OTR/L provide
              content for educational purposes only. Nothing on this site
              constitutes medical advice or occupational therapy services, and
              no occupational therapist-client relationship is formed through
              use of this site. Consult a qualified healthcare provider for
              concerns regarding your child's health or development.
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
