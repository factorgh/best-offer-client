'use client'

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { 
  PlayCircle, 
  Clock, 
  DollarSign, 
  Truck, 
  Zap, 
  Star, 
  ShieldCheck, 
  ArrowRight,
  Monitor 
} from 'lucide-react';
import Link from 'next/link';
console.log('HELLOW WORLD');


const AUCTION_TYPES = [
  {
    title: "Buy Now",
    description: "Skip the bidding and purchase vehicles instantly at a set price. Ideal for immediate inventory needs.",
    icon: DollarSign,
    color: "bg-blue-600",
    href: "/vehicles?filter=buy-now"
  },
  {
    title: "Virtual Lane",
    description: "Experience the excitement of live bidding from anywhere. Real-time digital auctions with live audio and video.",
    icon: Monitor,
    color: "bg-primary-red",
    href: "/auctions?type=virtual"
  },
  {
    title: "Timed Auctions",
    description: "Place your bids over a set period. The highest bidder at the end of the timer wins the vehicle.",
    icon: Clock,
    color: "bg-emerald-600",
    href: "/auctions?type=timed"
  },
  {
    title: "Dream Rides",
    description: "Exclusive auctions for high-end, luxury, and exotic vehicles. For the most discerning collectors.",
    icon: Star,
    color: "bg-purple-600",
    href: "/auctions?type=dream"
  },
  {
    title: "Rec Rides",
    description: "Specialized auctions for motorcycles, RVs, and recreational vehicles from top manufacturers.",
    icon: Zap,
    color: "bg-orange-500",
    href: "/auctions?type=rec"
  },
  {
    title: "Specialty",
    description: "Unique inventory including heavy equipment, commercial trucks, and industrial machinery.",
    icon: Truck,
    color: "bg-gray-800",
    href: "/auctions?type=specialty"
  }
];

export default function AuctionsPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-[480px] flex items-center overflow-hidden bg-[#1A1A1A]">
            <div className="absolute inset-0 opacity-40">
                <img 
                    src="https://images.unsplash.com/photo-1562141989-c5c79ac8f576?q=80&w=2070&auto=format&fit=crop" 
                    alt="Auction Center" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="container mx-auto px-10 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="max-w-2xl"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-red text-white text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                        <PlayCircle className="w-4 h-4" />
                        Live Auction Center
                    </div>
                    <h1 className="text-6xl font-black text-white uppercase tracking-tighter mb-6 leading-[0.9]">
                        The World's Most <br/>
                        <span className="text-primary-red">Advanced</span> Auction <br/>
                        Platform.
                    </h1>
                    <p className="text-xl text-gray-400 font-bold uppercase tracking-tight mb-10 max-w-lg">
                        Real-time bidding, transparent fees, and a global network of vehicles at your fingertips.
                    </p>
                    <div className="flex gap-4">
                        <Link href="/vehicles" className="bg-primary-red text-white px-10 py-4 text-[11px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-xl">
                            Browse All Lots
                        </Link>
                        <Link href="/how-it-works" className="bg-white text-[#333333] px-10 py-4 text-[11px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all shadow-xl">
                            Learn To Bid
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Ways to Bid and Buy */}
        <section className="py-24 container mx-auto px-10">
            <div className="flex items-center justify-between mb-16 px-4 border-l-4 border-primary-red">
                <div>
                   <h2 className="text-4xl font-black text-[#333333] uppercase tracking-tighter leading-none">Ways to Bid and Buy</h2>
                   <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mt-2 px-1">Multiple ways to secure your next vehicle</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {AUCTION_TYPES.map((type, index) => (
                    <motion.div
                        key={type.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group bg-white p-10 rounded-xl border border-neutral-grey shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all relative overflow-hidden"
                    >
                        <div className={`absolute top-0 right-0 w-32 h-32 ${type.color} opacity-5 -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-700`} />
                        <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-8 shadow-inner border border-neutral-grey/20 ${type.color} text-white`}>
                            <type.icon className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-black text-[#333333] mb-4 uppercase tracking-tighter">
                            {type.title}
                        </h3>
                        <p className="text-[13px] font-bold text-gray-500 uppercase leading-relaxed tracking-wide mb-8">
                            {type.description}
                        </p>
                        <Link 
                            href={type.href} 
                            className="inline-flex items-center gap-2 text-[11px] font-black text-primary-red uppercase tracking-widest group-hover:gap-4 transition-all"
                        >
                            Explore {type.title} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                ))}
            </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white border-y border-neutral-grey py-20">
            <div className="container mx-auto px-10 grid grid-cols-1 md:grid-cols-4 gap-12">
                {[
                    { label: "Daily Auctions", value: "200+", desc: "Live around the clock" },
                    { label: "Vehicle Inventory", value: "50k+", desc: "New lots added hourly" },
                    { label: "Active Buyers", value: "1M+", desc: "Global marketplace" },
                    { label: "Branch Locations", value: "200+", desc: "Strategically located" }
                ].map((stat, i) => (
                    <div key={i} className="text-center group">
                        <div className="text-5xl font-black text-[#333333] mb-2 tracking-tighter group-hover:text-primary-red transition-colors">
                            {stat.value}
                        </div>
                        <div className="text-[11px] font-black text-primary-red uppercase tracking-widest mb-1">
                            {stat.label}
                        </div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            {stat.desc}
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Trust Section */}
        <section className="py-24 bg-[#F8F9FA]">
            <div className="container mx-auto px-10">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-16 border border-neutral-grey relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-5">
                       <ShieldCheck className="w-64 h-64 text-gray-900" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h2 className="text-4xl font-black text-[#333333] uppercase tracking-tighter mb-6 leading-tight">
                                Bid with <span className="text-primary-red underline decoration-4 underline-offset-8">Complete</span> Confidence.
                            </h2>
                            <p className="text-[15px] font-bold text-gray-500 uppercase leading-relaxed tracking-wider mb-10">
                                We've revolutionized the auto auction industry with industry-leading vehicle inspections, detailed reporting, and a commitment to transparency that you won't find anywhere else.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[
                                    "Verified Condition Reports",
                                    "High-Res Multi-Angle Media",
                                    "Transparent Fee Structure",
                                    "Secure Digital Payments"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary-red/10 flex items-center justify-center">
                                            <ShieldCheck className="w-4 h-4 text-primary-red" />
                                        </div>
                                        <span className="text-[11px] font-black text-[#333333] uppercase tracking-widest">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="w-px h-64 bg-neutral-grey hidden md:block" />
                        <div className="flex flex-col items-center gap-6">
                            <div className="text-center">
                                <div className="text-6xl font-black text-[#333333] tracking-tighter">4.9/5</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-2">Buyer Rating</div>
                            </div>
                            <Link href="/auth/register" className="bg-primary-red text-white w-full py-4 px-10 text-[11px] font-black uppercase tracking-widest rounded-sm text-center shadow-xl hover:brightness-110">
                                Join the Network
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
