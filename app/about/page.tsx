"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, Users, Shield, Award, CheckCircle, ArrowRight } from "lucide-react";

const stats = [
  { number: "10K+", label: "Active Buyers", description: "Trusted members bidding daily" },
  { number: "$2.5M+", label: "Buyer Savings", description: "Total amount saved by our buyers" },
  { number: "98%", label: "Satisfaction Rate", description: "Happy customers nationwide" },
  { number: "50+", label: "States Served", description: "Coverage across the USA" }
];

const values = [
  {
    icon: Shield,
    title: "Transparency First",
    description: "We believe in complete transparency. No hidden fees, no surprise charges, and full disclosure on every vehicle."
  },
  {
    icon: Users,
    title: "Buyer Focused",
    description: "Everything we do is designed to help buyers make informed decisions and get the best possible deals."
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Every vehicle is thoroughly inspected and verified. We only work with reputable sellers and auction houses."
  },
  {
    icon: CheckCircle,
    title: "Support Driven",
    description: "Our dedicated support team is here to help you through every step of the buying process."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-black" />
              </div>
              <span className="font-display font-bold text-xl tracking-wide text-white">
                BEST OFFER <span className="text-amber-400">AUCTION</span>
              </span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/vehicles" className="text-gray-400 hover:text-white px-3 py-2 rounded-lg text-sm transition-colors">
                Browse Vehicles
              </Link>
              <Link href="/how-it-works" className="text-gray-400 hover:text-white px-3 py-2 rounded-lg text-sm transition-colors">
                How It Works
              </Link>
              <Link href="/about" className="text-amber-400 font-medium px-3 py-2 rounded-lg text-sm">
                About
              </Link>
            </nav>
            <Link
              href="/register"
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-5 py-2 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-amber-500/30 transition-shadow"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display font-black text-[clamp(3rem,8vw,5rem)] uppercase leading-tight mb-6"
          >
            About Best Offer <span className="text-amber-400">Auction</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed mb-12"
          >
            We're revolutionizing the salvage and auction vehicle market by putting buyers first. 
            Our platform combines cutting-edge technology with old-fashioned customer service.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              By The Numbers
            </p>
            <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase text-white mb-4">
              Trusted by <span className="text-amber-400">Thousands</span> of Buyers
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="text-3xl font-black text-amber-400 mb-2 font-display">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
                <p className="text-gray-500 text-xs mt-2">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              Our Values
            </p>
            <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase text-white mb-4">
              Built on <span className="text-amber-400">Trust</span> and <span className="text-amber-400">Transparency</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              These aren't just buzzwords - they're the foundation of everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 mb-6">
                  <value.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-12"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(245,158,11,0.08),transparent)]" />
            
            <div className="relative">
              <h2 className="font-display font-black text-[clamp(2rem,5vw,3rem)] uppercase text-white mb-6">
                Our <span className="text-amber-400">Story</span>
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  Best Offer Auction was founded by a team of automotive enthusiasts and technology experts who saw a problem in the salvage vehicle market. Too often, buyers were left in the dark about fees, vehicle conditions, and the true value of their purchases.
                </p>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  We set out to change that. By combining cutting-edge technology with a commitment to transparency, we created a platform where buyers could bid with confidence, knowing exactly what they were getting and exactly what they were paying.
                </p>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Today, we're proud to serve thousands of buyers across all 50 states, helping them find incredible deals on quality vehicles while maintaining the highest standards of service and integrity.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden border border-amber-400/20 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-12"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(245,158,11,0.15),transparent)]" />
            
            <div className="relative">
              <h2 className="font-display font-black text-[clamp(2rem,5vw,3rem)] uppercase text-white mb-6">
                Join the <span className="text-amber-400">Future</span> of Auto Auctions
              </h2>
              <p className="text-gray-400 text-lg mb-10">
                Experience the difference that thousands of buyers already trust. Sign up free and start bidding today.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/register"
                  className="inline-flex items-center space-x-2 px-10 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-2xl text-base shadow-xl hover:shadow-amber-500/40 transition-shadow"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
