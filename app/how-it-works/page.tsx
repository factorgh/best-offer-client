"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search, TrendingUp, Clock, CheckCircle, Shield, FileText } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Browse & Research",
    description: "Search through thousands of verified salvage and auction vehicles. View detailed inspection reports, photos, and vehicle history.",
    icon: Search,
    features: ["Detailed Inspection Reports", "High-Quality Photos", "Vehicle History Reports"]
  },
  {
    number: "02", 
    title: "Place Your Bid",
    description: "Set your maximum bid and our automated system will bid for you. Get instant notifications when you're outbid.",
    icon: TrendingUp,
    features: ["Real-Time Bidding", "Instant Outbid Alerts", "Maximum Bid Protection"]
  },
  {
    number: "03",
    title: "Win & Complete",
    description: "Win the auction and complete your purchase. We handle the paperwork and coordinate pickup or delivery.",
    icon: CheckCircle,
    features: ["Secure Payment Processing", "Title Transfer Assistance", "Pickup Coordination"]
  }
];

const benefits = [
  {
    icon: Shield,
    title: "Buyer Protection",
    description: "Every purchase is protected by our comprehensive buyer protection program."
  },
  {
    icon: FileText,
    title: "Transparent Fees",
    description: "No hidden fees. See exactly what you're paying before you bid."
  },
  {
    icon: Clock,
    title: "Fast Processing",
    description: "Quick checkout and title transfer. Most vehicles ready for pickup within 3-5 business days."
  }
];

export default function HowItWorks() {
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
              <Link href="/how-it-works" className="text-amber-400 font-medium px-3 py-2 rounded-lg text-sm">
                How It Works
              </Link>
              <Link href="/about" className="text-gray-400 hover:text-white px-3 py-2 rounded-lg text-sm transition-colors">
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
            How Best Offer <span className="text-amber-400">Auction</span> Works
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Simple, transparent, and designed to help you win the vehicles you want at the best possible price.
          </motion.p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              Process
            </p>
            <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase text-white">
              3 Simple Steps to <span className="text-amber-400">Your Next Vehicle</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-8 h-0.5 bg-gradient-to-r from-amber-400/50 to-amber-400/30" />
                )}

                <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-8 backdrop-blur-sm">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-8 w-16 h-16 rounded-2xl border-2 border-amber-400/30 bg-amber-400/10 flex items-center justify-center">
                    <span className="text-2xl font-black font-display">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 mb-6">
                    <step.icon className="w-8 h-8 text-black" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-4 text-center">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 text-center leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3">
                    {step.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3 text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              Why Choose Us
            </p>
            <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase text-white mb-4">
              Built for <span className="text-amber-400">Serious Buyers</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              We're not just another auction site. We're your partner in finding the best deals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 mb-6">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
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
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(245,158,11,0.15),transparent)]" />
            
            <div className="relative">
              <h2 className="font-display font-black text-[clamp(2rem,5vw,3rem)] uppercase text-white mb-6">
                Ready to Start <span className="text-amber-400">Bidding?</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10">
                Join thousands of smart buyers who save on every purchase. No credit card required to get started.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/vehicles"
                    className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-2xl text-base shadow-xl hover:shadow-amber-500/40 transition-shadow"
                  >
                    <span>Browse Vehicles</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    href="/register"
                    className="inline-flex items-center space-x-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-2xl text-base hover:bg-white/10 transition-colors"
                  >
                    <span>Sign Up Free</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
