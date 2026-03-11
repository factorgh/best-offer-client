"use client";

import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Search,
  TrendingUp,
  CheckCircle,
  Shield,
  FileText,
  Clock,
  Gavel,
  Star,
  ChevronRight,
  Zap,
  Eye,
  Bell,
  CreditCard,
  Truck,
  Award,
  Users,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const STEPS = [
  {
    number: "01",
    title: "Browse & Research",
    subtitle: "Find your perfect vehicle",
    icon: Search,
    color: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.15)",
    img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&q=80",
    description:
      "Search thousands of verified salvage and auction vehicles. Every listing includes full inspection reports, high-quality photos, and complete vehicle history so you can bid with confidence.",
    features: [
      { icon: Eye, label: "HD Photo Galleries" },
      { icon: FileText, label: "Full Inspection Reports" },
      { icon: Shield, label: "Vehicle History Reports" },
    ],
  },
  {
    number: "02",
    title: "Place Your Bid",
    subtitle: "Smart bidding on your terms",
    icon: Gavel,
    color: "from-amber-400 to-orange-500",
    glow: "rgba(245,158,11,0.15)",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80",
    description:
      "Set your maximum bid once and our automated system fights for you in real time. Instant outbid alerts keep you in the game. You only pay what you need to win — never a cent more.",
    features: [
      { icon: Zap, label: "Real-Time Live Bidding" },
      { icon: Bell, label: "Instant Outbid Alerts" },
      { icon: TrendingUp, label: "Max Bid Protection" },
    ],
  },
  {
    number: "03",
    title: "Win & Drive Away",
    subtitle: "From payment to pickup in days",
    icon: CheckCircle,
    color: "from-emerald-500 to-green-400",
    glow: "rgba(16,185,129,0.15)",
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=700&q=80",
    description:
      "Win your auction and complete checkout in minutes. We coordinate title transfer, handle all paperwork, and have your vehicle ready for pickup or delivery — typically within 3–5 business days.",
    features: [
      { icon: CreditCard, label: "Secure Payment Processing" },
      { icon: FileText, label: "Title Transfer Assistance" },
      { icon: Truck, label: "Pickup & Delivery Options" },
    ],
  },
];

const BENEFITS = [
  {
    icon: Shield,
    title: "Buyer Protection",
    description:
      "Every purchase covered by our comprehensive buyer protection program. Bid with total confidence.",
    stat: "100%",
    statLabel: "Protected",
  },
  {
    icon: FileText,
    title: "Transparent Fees",
    description:
      "Zero hidden charges. Our detailed fee breakdown shows exactly what you'll pay — before you ever bid.",
    stat: "$0",
    statLabel: "Hidden Fees",
  },
  {
    icon: Clock,
    title: "Fast Processing",
    description:
      "Quick checkout and title transfer. Most vehicles ready for pickup within 3–5 business days.",
    stat: "3–5",
    statLabel: "Day Turnaround",
  },
  {
    icon: Award,
    title: "Verified Vehicles",
    description:
      "Every vehicle undergoes our rigorous inspection process before it ever appears on our platform.",
    stat: "100%",
    statLabel: "Inspected",
  },
  {
    icon: Users,
    title: "Trusted Community",
    description:
      "Join 50,000+ buyers who've found their next vehicle through Best Offer Auction.",
    stat: "50K+",
    statLabel: "Buyers",
  },
  {
    icon: Star,
    title: "Top Rated",
    description:
      "Consistently rated 4.9/5 stars across thousands of completed transactions nationwide.",
    stat: "4.9★",
    statLabel: "Avg. Rating",
  },
];

const FAQS = [
  {
    q: "Do I need to register to bid?",
    a: "Yes — registration is free and takes under 2 minutes. You'll need a valid ID and payment method on file before placing your first bid.",
  },
  {
    q: "What does 'Run & Drive' mean?",
    a: "It means the vehicle started, ran, and drove under its own power at the time of inspection. It is not a guarantee of mechanical condition.",
  },
  {
    q: "How does the buyer's fee work?",
    a: "A buyer's fee is added to the winning bid. The exact amount is always shown before you bid — no surprises at checkout.",
  },
  {
    q: "Can I inspect a vehicle before bidding?",
    a: "Yes. Most locations allow in-person yard inspections during business hours. You can also request additional photos from our team.",
  },
  {
    q: "How long do I have to pay after winning?",
    a: "Payment is due within 3 business days of winning. Failure to pay may result in account suspension and rebidding fees.",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.details
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group border border-white/10 rounded-2xl bg-[#12121a] overflow-hidden"
    >
      <summary className="flex items-center justify-between px-6 py-5 cursor-pointer list-none select-none hover:bg-white/3 transition-colors">
        <span className="font-display font-bold text-base text-white uppercase tracking-wide">
          {q}
        </span>
        <ChevronRight className="w-4 h-4 text-amber-400 transition-transform duration-300 group-open:rotate-90 flex-shrink-0 ml-4" />
      </summary>
      <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
        {a}
      </div>
    </motion.details>
  );
}

// ─── Step Section ─────────────────────────────────────────────────────────────
function StepSection({
  step,
  index,
}: {
  step: (typeof STEPS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className="relative py-20 overflow-hidden">
      {/* Subtle section glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at ${isEven ? "70%" : "30%"} 50%, ${step.glow}, transparent)`,
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-20 items-center`}
        >
          {/* Image side */}
          <FadeIn delay={0.1} className="w-full lg:w-1/2">
            <div className="relative">
              {/* Step number watermark */}
              <div
                className={`absolute -top-8 ${isEven ? "-left-4" : "-right-4"} font-display font-black text-[8rem] leading-none text-white/[0.03] select-none pointer-events-none z-0`}
              >
                {step.number}
              </div>

              {/* Image card */}
              <motion.div style={{ y: imgY }} className="relative z-10">
                <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-72 lg:h-96 object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent`}
                  />

                  {/* Step badge on image */}
                  <div
                    className={`absolute top-5 ${isEven ? "left-5" : "right-5"} flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 border border-white/15 backdrop-blur-sm`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}
                    >
                      <step.icon className="w-3.5 h-3.5 text-black" />
                    </div>
                    <span className="font-display font-bold text-sm text-white">
                      Step {step.number}
                    </span>
                  </div>
                </div>

                {/* Feature pills below image */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {step.features.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 text-xs font-medium"
                    >
                      <Icon className="w-3 h-3 text-amber-400" />
                      {label}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </FadeIn>

          {/* Text side */}
          <FadeUp delay={0.2} className="w-full lg:w-1/2">
            <div className={isEven ? "" : "lg:text-right"}>
              {/* Step label */}
              <div
                className={`flex items-center gap-3 mb-5 ${!isEven ? "lg:justify-end" : ""}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                >
                  <step.icon className="w-5 h-5 text-black" />
                </div>
                <span className="font-display font-bold text-sm uppercase tracking-[0.2em] text-amber-400">
                  Step {step.number}
                </span>
              </div>

              <p className="text-gray-500 text-sm uppercase tracking-[0.15em] font-medium mb-2">
                {step.subtitle}
              </p>
              <h2 className="font-display font-black text-[clamp(2.2rem,5vw,3.5rem)] uppercase text-white leading-none mb-6">
                {step.title}
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-lg">
                {step.description}
              </p>

              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-block"
              >
                <Link
                  href="/vehicles"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r ${step.color} text-black font-bold text-sm shadow-lg`}
                >
                  {index === 0
                    ? "Browse Vehicles"
                    : index === 1
                      ? "Start Bidding"
                      : "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Divider between steps */}
      {index < STEPS.length - 1 && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-amber-400/30 to-transparent" />
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HowItWorks() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=DM+Sans:wght@300;400;500&display=swap');
        .font-display { font-family: 'Barlow Condensed', sans-serif; }
        body { font-family: 'DM Sans', sans-serif; background: #0a0a0f; }
        ::selection { background: #f59e0b33; color: #fbbf24; }
        ::-webkit-scrollbar { width: 5px; background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #f59e0b44; border-radius: 3px; }
        details > summary::-webkit-details-marker { display: none; }
        .hover\\:bg-white\\/3:hover { background: rgba(255,255,255,0.03); }
      `}</style>

      <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
        {/* ── NAV ─────────────────────────────────────────────────── */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 py-3.5">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-black" />
                </div>
                <span className="font-display font-bold text-xl tracking-wide">
                  BEST OFFER <span className="text-amber-400">AUCTION</span>
                </span>
              </Link>
              <nav className="hidden md:flex gap-1">
                <Link
                  href="/vehicles"
                  className="px-4 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
                >
                  Browse Vehicles
                </Link>
                <Link
                  href="/how-it-works"
                  className="px-4 py-2 text-amber-400 font-semibold text-sm bg-amber-400/10 rounded-lg"
                >
                  How It Works
                </Link>
                <Link
                  href="/about"
                  className="px-4 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
                >
                  About
                </Link>
              </nav>
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-amber-500/20"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* ── HERO ────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative min-h-[65vh] flex items-center justify-center overflow-hidden"
        >
          {/* Background image */}
          <motion.div
            style={{ y: heroBgY }}
            className="absolute inset-0 scale-110"
          >
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80"
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-[#0a0a0f]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/60 via-transparent to-[#0a0a0f]/60" />

          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400 text-xs font-bold uppercase tracking-widest mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Simple. Transparent. Powerful.
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display font-black text-[clamp(3rem,9vw,7rem)] uppercase leading-[0.9] text-white mb-6"
            >
              How It
              <br />
              <span className="bg-gradient-to-r from-amber-400 via-orange-300 to-amber-400 bg-clip-text text-transparent">
                Works
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-gray-300 text-lg max-w-xl mx-auto leading-relaxed mb-10"
            >
              Designed to help you win the vehicles you want at the best
              possible price — in 3 simple steps.
            </motion.p>

            {/* Step quick-jump pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 justify-center"
            >
              {STEPS.map((s, i) => (
                <a
                  key={s.number}
                  href={`#step-${i + 1}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white text-sm font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm"
                >
                  <span
                    className={`w-5 h-5 rounded-full bg-gradient-to-br ${s.color} flex items-center justify-center text-[9px] font-black text-black`}
                  >
                    {s.number}
                  </span>
                  {s.title}
                </a>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ── STEP SECTIONS ───────────────────────────────────────── */}
        <div className="border-t border-white/5">
          {STEPS.map((step, i) => (
            <div key={step.number} id={`step-${i + 1}`}>
              <StepSection step={step} index={i} />
            </div>
          ))}
        </div>

        {/* ── PROGRESS TIMELINE (visual summary) ──────────────────── */}
        <section className="py-20 px-6 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <FadeUp>
              <div className="text-center mb-14">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">
                  At a Glance
                </p>
                <h2 className="font-display font-black text-[clamp(2rem,5vw,3.5rem)] uppercase text-white">
                  Your Journey <span className="text-amber-400">Timeline</span>
                </h2>
              </div>
            </FadeUp>

            {/* Timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-amber-400/50 via-amber-400/20 to-transparent hidden sm:block" />

              <div className="space-y-6">
                {[
                  {
                    time: "Day 1",
                    label: "Register & Browse",
                    desc: "Create your free account and start searching thousands of verified vehicles.",
                    icon: Search,
                    color: "from-blue-500 to-cyan-500",
                  },
                  {
                    time: "Day 1–3",
                    label: "Research & Inspect",
                    desc: "Review inspection reports, photos, and vehicle history. Request additional info from our team.",
                    icon: Eye,
                    color: "from-violet-500 to-purple-500",
                  },
                  {
                    time: "Auction Day",
                    label: "Place Your Max Bid",
                    desc: "Set your maximum bid. Our system bids automatically and alerts you in real time.",
                    icon: Gavel,
                    color: "from-amber-400 to-orange-500",
                  },
                  {
                    time: "Win Day",
                    label: "Complete Checkout",
                    desc: "Receive your win confirmation and complete secure payment online in minutes.",
                    icon: CreditCard,
                    color: "from-green-500 to-emerald-400",
                  },
                  {
                    time: "Day 3–5",
                    label: "Title Transfer",
                    desc: "We handle all paperwork. Your title is transferred electronically or via mail.",
                    icon: FileText,
                    color: "from-teal-500 to-cyan-400",
                  },
                  {
                    time: "Day 5+",
                    label: "Pickup or Delivery",
                    desc: "Coordinate pickup at our yard or arrange transport to your location.",
                    icon: Truck,
                    color: "from-rose-500 to-pink-400",
                  },
                ].map(({ time, label, desc, icon: Icon, color }, i) => (
                  <FadeUp key={label} delay={i * 0.08}>
                    <div className="flex gap-6 items-start">
                      {/* Node */}
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <div
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg z-10 relative`}
                        >
                          <Icon className="w-7 h-7 text-black" />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="flex-1 pb-2">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                            {time}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-white uppercase mb-1">
                          {label}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── BENEFITS GRID ───────────────────────────────────────── */}
        <section className="py-20 px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <FadeUp>
              <div className="text-center mb-14">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">
                  Why Choose Us
                </p>
                <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase text-white">
                  Built for{" "}
                  <span className="text-amber-400">Serious Buyers</span>
                </h2>
                <p className="text-gray-400 text-base max-w-xl mx-auto mt-3">
                  We're not just another auction site — we're your partner in
                  finding the best deals.
                </p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BENEFITS.map((b, i) => (
                <FadeUp key={b.title} delay={i * 0.07}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="group relative p-7 rounded-2xl border border-white/10 bg-[#12121a] overflow-hidden"
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(245,158,11,0.08),transparent)] transition-opacity duration-500" />

                    <div className="flex items-start justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                        <b.icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="text-right">
                        <p className="font-display font-black text-2xl text-amber-400 leading-none">
                          {b.stat}
                        </p>
                        <p className="text-[10px] text-gray-600 uppercase tracking-widest">
                          {b.statLabel}
                        </p>
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-lg text-white uppercase mb-2">
                      {b.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {b.description}
                    </p>

                    {/* Bottom accent line */}
                    <motion.div
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <section className="py-20 px-6 border-t border-white/5">
          <div className="max-w-3xl mx-auto">
            <FadeUp>
              <div className="text-center mb-12">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-3">
                  FAQ
                </p>
                <h2 className="font-display font-black text-[clamp(2rem,5vw,3.5rem)] uppercase text-white">
                  Common <span className="text-amber-400">Questions</span>
                </h2>
              </div>
            </FadeUp>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────────── */}
        <section className="py-20 px-6 border-t border-white/5">
          <div className="max-w-5xl mx-auto">
            <FadeUp>
              <div className="relative rounded-3xl overflow-hidden border border-amber-400/20 min-h-[320px] flex items-center">
                {/* Background image */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&q=80"
                    alt="Auction CTA"
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/90 to-[#0a0a0f]/50" />
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_30%_50%,rgba(245,158,11,0.12),transparent)]" />

                <div className="relative z-10 p-10 md:p-16 max-w-xl">
                  <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">
                    Ready?
                  </p>
                  <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4.5rem)] uppercase text-white leading-tight mb-5">
                    Start Bidding <br />
                    <span className="text-amber-400">Today — Free</span>
                  </h2>
                  <p className="text-gray-400 text-base mb-8 leading-relaxed max-w-md">
                    Join 50,000+ smart buyers. No credit card required to
                    register. Thousands of live auctions waiting for you.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href="/register"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-2xl text-base shadow-2xl shadow-amber-500/30"
                      >
                        <Gavel className="w-4 h-4" />
                        Create Free Account
                      </Link>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href="/vehicles"
                        className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-2xl text-base hover:bg-white/5 transition-colors"
                      >
                        Browse Vehicles
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────── */}
        <footer className="border-t border-white/10 py-10 px-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-black" />
              </div>
              <span className="font-display font-bold text-base">
                BEST OFFER <span className="text-amber-400">AUCTION</span>
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              &copy; 2025 Best Offer Auction. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-gray-500">
              <Link
                href="/terms"
                className="hover:text-amber-400 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="hover:text-amber-400 transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/contact"
                className="hover:text-amber-400 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
