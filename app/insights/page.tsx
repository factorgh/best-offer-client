"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { 
  Calendar, 
  User, 
  ArrowRight, 
  Search, 
  ChevronRight,
  Filter
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const NEWS_CATEGORIES = ["All", "Industry Insights", "Announcements", "Events", "Market Trends", "Company News"];

const INSIGHTS = [
  {
    category: "Industry Insights",
    title: "The Rapid Rise of EV Salvage Auctions",
    desc: "How the growing frequency of electric vehicles in the salvage market is reshaping specialized auction techniques and recycler education.",
    date: "MAR 21, 2026",
    img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80"
  },
  {
    category: "Market Trends",
    title: "Predictive Analytics in Vehicle Valuation",
    desc: "Discover how AI and technical car value models are helping sellers maximize returns through data-driven auction predictions.",
    date: "MAR 19, 2026",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
  },
  {
    category: "Announcements",
    title: "Introducing BestOffer Loan Payoff® 2.0",
    desc: "Explore the new automated features of our loan payoff system that accelerate the total loss transaction process for insurance partners.",
    date: "MAR 15, 2026",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80"
  },
  {
    category: "Industry Insights",
    title: "Global Logistics in a Volatile Market",
    desc: "Navigating international vehicle transportation challenges while maintaining competitive delivery times for our global buyers.",
    date: "MAR 10, 2026",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
  },
  {
    category: "Market Trends",
    title: "The Shift to Online Salvage Auto Auctions",
    desc: "Reflecting on the digital transformation of the remarketing industry and what the future holds for traditional physical auction houses.",
    date: "MAR 05, 2026",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80"
  },
  {
    category: "Company News",
    title: "BestOffer Expansion: New Strategic Locations",
    desc: "We are excited to announce the opening of three new facility locations to better serve our buyers in the Midwest and Northeast regions.",
    date: "FEB 28, 2026",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
  }
];

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navigation />

      {/* Hero Header */}
      <section className="py-24 bg-neutral-grey/20 border-b border-border-subtle">
        <div className="container mx-auto px-6">
           <div className="max-w-3xl">
              <span className="text-xs font-black uppercase tracking-[0.3em] text-primary-red mb-4 block">Market & Industry Intelligence</span>
              <h1 className="text-6xl font-black text-[#333333] mb-8 uppercase tracking-tighter leading-tight">Insights</h1>
              <p className="text-xl text-gray-500 font-bold max-w-2xl uppercase tracking-widest leading-relaxed">
                 The latest news, market trends, and industry insights from the world of vehicle remarketing.
              </p>
           </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="sticky top-20 bg-white border-b border-border-subtle z-40">
        <div className="container mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-6">
           <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
              {NEWS_CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded ${cat === "All" ? "bg-primary-red text-white" : "text-gray-400 hover:text-primary-red"}`}
                >
                  {cat}
                </button>
              ))}
           </div>
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                 type="text" 
                 placeholder="Search Insights..." 
                 className="pl-10 pr-4 py-2.5 bg-neutral-grey/30 border-0 rounded text-[10px] font-black uppercase tracking-widest placeholder-gray-400 focus:ring-1 focus:ring-primary-red outline-none min-w-[250px]"
              />
           </div>
        </div>
      </div>

      {/* Articles Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
              {INSIGHTS.map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group flex flex-col"
                >
                   <div className="relative h-64 rounded-2xl overflow-hidden mb-8 shadow-sm">
                      <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[9px] font-black text-primary-red uppercase tracking-widest shadow-sm">
                         {item.category}
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-4 text-[9px] font-black text-gray-400 uppercase tracking-widest mb-4">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                   </div>
                   
                   <h3 className="text-xl font-black text-[#333333] mb-6 uppercase tracking-tighter group-hover:text-primary-red transition-all leading-tight flex-1">
                      {item.title}
                   </h3>
                   
                   <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 line-clamp-3">
                      {item.desc}
                   </p>
                   
                   <button className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary-red border-b-2 border-primary-red/20 group-hover:border-primary-red transition-all pb-1 min-w-fit w-max">
                      Read More <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                   </button>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
