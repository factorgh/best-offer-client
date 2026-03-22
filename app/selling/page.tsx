"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { 
  DollarSign, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  TrendingUp, 
  Building 
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const SELL_POINTS = [
  {
    icon: <DollarSign className="w-12 h-12 text-primary-red" />,
    title: "Maximum Returns",
    desc: "Our vast global car buyer network ensures you get the highest possible price for your vehicle through competitive bidding."
  },
  {
    icon: <Clock className="w-12 h-12 text-primary-red" />,
    title: "Quick Process",
    desc: "Get an offer in minutes and have your vehicle picked up within 24-48 hours. No more waiting around for private buyers."
  },
  {
    icon: <ShieldCheck className="w-12 h-12 text-primary-red" />,
    title: "Hassle-Free",
    desc: "We handle all the paperwork, title transfers, and logistics, offering you a completely stress-free selling experience."
  }
];

export default function SellingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden h-[500px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
             src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1600&q=80" 
             className="w-full h-full object-cover grayscale opacity-20" 
             alt="Selling Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-xl">
             <h1 className="text-6xl font-black text-[#333333] mb-6 uppercase tracking-tighter leading-tight">
               Sell Your <span className="text-primary-red underline decoration-4 decoration-primary-red/20 underline-offset-8">Vehicle</span> Fast
             </h1>
             <p className="text-xl text-gray-500 font-bold mb-10 uppercase tracking-widest max-w-md leading-relaxed">
               Instant Offers. Free Pick-Up. 
               Hassle-Free Paperwork.
             </p>
             <button className="bg-primary-red text-white px-10 py-5 rounded-md font-black uppercase tracking-widest text-sm shadow-xl hover:brightness-110 transition-all flex items-center gap-3 group">
               Get Your Instant Offer <TrendingUp className="w-5 h-5 group-hover:translate-y-[-2px] group-hover:translate-x-[2px] transition-transform" />
             </button>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 bg-neutral-grey/10 border-y border-border-subtle">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              {SELL_POINTS.map((point, idx) => (
                <motion.div 
                  key={point.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center py-10 px-8 rounded-3xl bg-white shadow-sm border border-border-subtle hover:border-primary-red transition-all"
                >
                   <div className="mb-8">{point.icon}</div>
                   <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter mb-4">{point.title}</h3>
                   <p className="text-sm text-gray-400 font-medium leading-relaxed">{point.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Why BestOffer for Sellers */}
      <section className="py-24">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <h2 className="text-4xl font-black uppercase tracking-tighter text-[#333333] mb-8">World's Leading <span className="text-primary-red">Vehicle Remarketing</span> Network.</h2>
                 <p className="text-lg text-gray-500 font-medium mb-10 leading-relaxed">Our advanced auction technology platform provides you with access to thousands of car buyers across the globe, ensuring maximum competition for your vehicles.</p>
                 
                 <div className="space-y-6">
                    {[
                      { icon: <Building className="w-5 h-5" />, text: "Thousands of buyer groups worldwide" },
                      { icon: <MapPin className="w-5 h-5" />, text: "Pick-up services from any location nationwide" },
                      { icon: <ShieldCheck className="w-5 h-5" />, text: "Verified, secure payment within 24 hours" },
                    ].map(item => (
                      <div key={item.text} className="flex items-center gap-4 group">
                         <div className="w-10 h-10 rounded-full bg-primary-red/10 flex items-center justify-center text-primary-red group-hover:bg-primary-red group-hover:text-white transition-all">
                            {item.icon}
                         </div>
                         <span className="text-sm font-black uppercase tracking-widest text-[#333333]">{item.text}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative p-10 bg-neutral-grey rounded-3xl overflow-hidden aspect-video shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1542435503-956c469947f6?w=1000&q=80" className="w-full h-full object-cover rounded-2xl" alt="Office" />
                 <div className="absolute bottom-16 right-16 px-10 py-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl">
                    <p className="text-white text-3xl font-black mb-1">$500k+</p>
                    <p className="text-white/60 text-[9px] font-black uppercase tracking-widest">Offers Generated Today</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
