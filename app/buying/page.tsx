"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { 
  ClipboardCheck, 
  Search, 
  Gavel, 
  CreditCard, 
  Truck, 
  ArrowRight 
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const STEPS = [
  {
    icon: <ClipboardCheck className="w-10 h-10 text-primary-red" />,
    title: "1. Register",
    desc: "Create a BestOffer account. Upgrading to a Registered Buyer account gives you full bidding and buying privileges.",
    btn: "Start Registration",
    link: "/auth/register"
  },
  {
    icon: <Search className="w-10 h-10 text-primary-red" />,
    title: "2. Search",
    desc: "Search our vast inventory of thousands of vehicles. Use our advanced search filters to find exactly what you need.",
    btn: "Browse Inventory",
    link: "/vehicles"
  },
  {
    icon: <Gavel className="w-10 h-10 text-primary-red" />,
    title: "3. Bid",
    desc: "Participate in daily live online auctions or use our Buy Now option for immediate purchase. Experience the thrill of the auction.",
    btn: "Auction Schedule",
    link: "/auctions/live"
  },
  {
    icon: <CreditCard className="w-10 h-10 text-primary-red" />,
    title: "4. Pay",
    desc: "Pay for your vehicles easily through various secure payment options. We ensure a smooth and safe transaction process.",
    btn: "Payment Options",
    link: "/resources"
  },
  {
    icon: <Truck className="w-10 h-10 text-primary-red" />,
    title: "5. Transport",
    desc: "Our convenient transportation services ensure your vehicle is delivered right to your doorstep, nationwide.",
    btn: "Order Shipping",
    link: "/transport"
  }
];

export default function BuyingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-neutral-grey/20 py-24 border-b border-border-subtle">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-black text-[#333333] mb-6 uppercase tracking-tighter">
            Buying with <span className="text-primary-red">BestOffer</span>
          </h1>
          <p className="text-xl text-gray-500 font-bold max-w-2xl mx-auto uppercase tracking-wide leading-relaxed mb-4">
            How It Works: Five Reliable Steps.
          </p>
           <p className="text-sm text-gray-400 font-medium leading-relaxed max-w-3xl mx-auto">
            From registration to delivery, our streamlined process makes buying vehicles simpler than ever before. 
          </p>
        </div>
      </section>

      {/* Steps Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-12">
            {STEPS.map((step, idx) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="mb-6 p-6 rounded-3xl bg-neutral-grey/30 group-hover:bg-primary-red/5 transition-all duration-300">
                  {step.icon}
                </div>
                <h3 className="text-lg font-black text-[#333333] uppercase tracking-widest mb-4 group-hover:text-primary-red transition-colors">{step.title}</h3>
                <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 flex-1">
                  {step.desc}
                </p>
                <Link 
                  href={step.link}
                  className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary-red border-b-2 border-transparent hover:border-primary-red transition-all pb-1"
                >
                  {step.btn} <ArrowRight className="w-3 h-3" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Buying Resources Section (AI Density) */}
      <section className="py-24 bg-[#333333] text-white overflow-hidden relative">
         <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
               <div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 max-w-md">Experience the <span className="text-action-gold">Auction Thrill</span> Like Never Before.</h2>
                  <p className="text-lg text-gray-400 font-medium mb-12">Our multi-platform bidding technology brings the world's largest used car inventory directly to your device.</p>
                  <div className="grid grid-cols-2 gap-8 mb-12">
                     <div>
                        <span className="text-3xl font-black block mb-2">200+</span>
                        <span className="text-xs font-black uppercase tracking-widest text-gray-500">Live Locations</span>
                     </div>
                     <div>
                        <span className="text-3xl font-black block mb-2">Thousands</span>
                        <span className="text-xs font-black uppercase tracking-widest text-gray-500">Weekly Inventory</span>
                     </div>
                  </div>
                  <button className="bg-action-gold text-black px-12 py-5 rounded-md font-black uppercase tracking-widest text-sm shadow-xl hover:brightness-105 transition-all">Start Your Search</button>
               </div>
               <div className="relative">
                  <div className="aspect-video bg-neutral-grey/10 rounded-2xl border border-white/10 flex items-center justify-center p-12">
                     <Gavel className="w-32 h-32 text-white/5 animate-pulse" />
                     <div className="absolute inset-x-8 bottom-8 p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-action-gold mb-2">Did you know?</p>
                        <p className="text-sm font-medium">Over 85% of our inventory is purchased via our advanced digital bidding platforms daily.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
