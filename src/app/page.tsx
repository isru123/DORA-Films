"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Button,
} from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, CheckCircle2, Sparkles, Zap } from "lucide-react";
import Link from "next/link";

// ── Dummy / placeholder data ── replace with real content
const features = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Lightning Fast",
    description: "Process thousands of requests per second with zero downtime.",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "AI-Powered",
    description: "Smart automation that learns and improves over time.",
  },
  {
    icon: <CheckCircle2 className="h-6 w-6" />,
    title: "100% Secure",
    description: "Enterprise-grade encryption and compliance out of the box.",
  },
  // You can add 1–3 more here
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at TechFlow",
    avatar: "/avatars/sarah.jpg", // ← replace with real paths
    content:
      "This tool cut our content creation time by 80%. Game changer for our marketing team.",
  },
  {
    name: "Marcus Reed",
    role: "Founder, ScaleUp",
    avatar: "/avatars/marcus.jpg",
    content:
      "The best ROI we've seen from any SaaS tool this year. Worth every penny.",
  },
  {
    name: "Aisha Patel",
    role: "Growth Lead",
    avatar: "/avatars/aisha.jpg",
    content:
      "Intuitive, powerful, and the support team is incredibly responsive.",
  },
];

const faqs = [
  {
    question: "Is there a free trial?",
    answer: "Yes — 14 days, no credit card required. Full access to all features.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely. No contracts, cancel from your dashboard in one click.",
  },
  {
    question: "Do I need technical skills?",
    answer: "No. Everything is designed to be used without coding knowledge.",
  },
  // add more as needed
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<string | undefined>("item-1");

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* ── 1. Sticky Navbar ── */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-backdrop-filter:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Sparkles className="h-6 w-6 text-primary" />
            YourProduct
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
              Testimonials
            </Link>
            <Link href="#faq" className="text-sm font-medium hover:text-primary transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* ── 2. Hero ── */}
        <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-linear-to-br from-background via-background to-primary/5" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container px-4 md:px-6 text-center max-w-5xl mx-auto"
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Turn{" "}
              <span className="bg-linear-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                10 minutes a day
              </span>
              <br />
              into serious monthly income
            </h1>

            <p className="mt-6 text-xl text-muted-foreground md:text-2xl max-w-3xl mx-auto animate-fade-in [animation-delay:200ms]">
              AI-powered content creation & automation — used by 12,000+ creators and businesses.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center items-center animate-slide-up [animation-delay:400ms]">
              <Button size="lg" className="h-14 px-10 text-lg rounded-xl" asChild>
                <Link href="/signup">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-xl">
                Watch Demo (2 min)
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground animate-fade-in [animation-delay:600ms]">
              No credit card • 14-day trial • Cancel anytime
            </p>
          </motion.div>
        </section>

        {/* ── 3. Trust / Logos ── */}
        <section className="border-y bg-muted/40 py-12">
          <div className="container">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-sm text-muted-foreground mb-8"
            >
              Trusted by teams at
            </motion.p>

            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 grayscale opacity-80">
              {/* Replace with real <Image> components later */}
              <div className="h-8 w-28 bg-muted rounded" />
              <div className="h-8 w-28 bg-muted rounded" />
              <div className="h-8 w-28 bg-muted rounded" />
              <div className="h-8 w-28 bg-muted rounded" />
              <div className="h-8 w-28 bg-muted rounded" />
            </div>
          </div>
        </section>

        {/* ── 4. Features ── */}
        <section id="features" className="py-24 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl animate-slide-up">
                Solve real problems, faster
              </h2>
              <p className="mt-4 text-lg text-muted-foreground animate-fade-in [animation-delay:200ms]">
                Everything you need to create, publish and monetize — without the hassle.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Card className="h-full border-border/50 hover:border-primary/30 hover:scale-[1.02] transition-all duration-300">
                    <CardHeader>
                      <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        {feature.icon}
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Demo / Video Placeholder ── */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8 animate-slide-up">
              See it in action
            </h2>
            <div className="max-w-5xl mx-auto aspect-video bg-muted rounded-xl overflow-hidden border animate-fade-in [animation-delay:200ms]">
              <div className="flex items-center justify-center h-full text-muted-foreground">
                [ Embed YouTube / Vimeo / self-hosted video here ]
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. Testimonials ── */}
        <section id="testimonials" className="py-24 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl animate-slide-up">
                Loved by thousands
              </h2>
              <p className="mt-4 text-lg text-muted-foreground animate-fade-in [animation-delay:200ms]">
                Join creators and businesses seeing real results every day.
              </p>
            </div>

            <Carousel
              opts={{ align: "start", loop: true }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {testimonials.map((t, i) => (
                  <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3 pl-4">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="h-full border-border/50 hover:border-primary/30 transition-all duration-300">
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-4 mb-4">
                            <Avatar>
                              <AvatarImage src={t.avatar} alt={t.name} />
                              <AvatarFallback>{t.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{t.name}</p>
                              <p className="text-sm text-muted-foreground">{t.role}</p>
                            </div>
                          </div>
                          <p className="text-muted-foreground">“{t.content}”</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-2 mt-8">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </Carousel>
          </div>
        </section>

        {/* ── 7. Stats ── */}
        <section className="py-24 border-y bg-muted/20">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "12,400+", label: "Active Users" },
                { value: "4.9/5", label: "Rating" },
                { value: "87%", label: "Time Saved" },
                { value: "24/7", label: "Support" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="text-4xl md:text-5xl font-bold bg-linear-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 8. FAQ ── */}
        <section id="faq" className="py-24">
          <div className="container px-4 md:px-6 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl mb-12 animate-slide-up">
              Got questions?
            </h2>

            <Accordion type="single" collapsible value={openFaq} onValueChange={setOpenFaq}>
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i + 1}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ── 9. Final Big CTA ── */}
        <section className="py-32 bg-linear-to-br from-primary/5 via-background to-purple-500/5">
          <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Ready to 10× your output?
              </h2>
              <p className="mt-6 text-xl text-muted-foreground">
                Start today — no credit card needed. Limited spots at launch pricing.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">
                <Button size="lg" className="h-16 px-12 text-xl rounded-xl" asChild>
                  <Link href="/signup">
                    Claim Your Free Trial <ArrowRight className="ml-3 h-6 w-6" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-16 px-12 text-xl rounded-xl">
                  See Pricing
                </Button>
              </div>

              <p className="mt-8 text-sm text-muted-foreground">
                Join 12,000+ creators already automating their workflow
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ── 10. Footer ── */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container px-4 md:px-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} YourProduct. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}