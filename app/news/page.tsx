'use client'

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Search, 
  Mail, 
  MessageSquare, 
  PhoneCall, 
  Clock, 
  MapPin, 
  ChevronRight,
  TrendingDown,
  TrendingUp,
  History,
  Info
} from 'lucide-react';
import Link from 'next/link';

const SECTIONS = [
    { title: "INVESTORS", icon: TrendingUp, href: "/investors", desc: "Access financial reports and shareholder information." },
    { title: "LATEST NEWS", icon: Info, href: "/news", desc: "Market updates, company announcements, and press releases." },
    { title: "CONTACT US", icon: PhoneCall, href: "/contact", desc: "Speak with our dedicated support and auction specialists." }
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      
      <main className="container mx-auto px-10 py-32">
          <div className="max-w-4xl border-l-[12px] border-primary-red pl-16 py-10 mb-20 bg-gray-50/50 rounded-r-3xl border-y border-r border-neutral-grey shadow-xl shadow-gray-200/50">
              <div className="text-primary-red text-[11px] font-black uppercase tracking-[0.5em] mb-4">CORPORATE RESOURCE CENTER</div>
              <h1 className="text-7xl font-black text-[#333333] uppercase tracking-tighter leading-[0.85] mb-8">LATEST <br/> <span className="text-primary-red italic">MARKET</span> NEWS.</h1>
              <p className="text-xl font-bold text-gray-500 uppercase tracking-widest max-w-2xl leading-relaxed">
                  Real-time updates from the global auction network. Access our official press releases, inventory trends, and industry insights.
              </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {SECTIONS.map((sec, i) => (
                  <Link 
                    key={i} 
                    href={sec.href}
                    className="p-12 bg-white rounded-3xl border border-neutral-grey shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all group flex flex-col justify-between"
                  >
                        <div>
                             <div className="w-16 h-16 rounded-2xl bg-gray-50 text-gray-400 group-hover:bg-primary-red group-hover:text-white flex items-center justify-center mb-10 transition-all shadow-sm">
                                 <sec.icon className="w-8 h-8" />
                             </div>
                             <h4 className="text-3xl font-black text-[#333333] uppercase tracking-tighter mb-4 group-hover:text-primary-red transition-all">{sec.title}</h4>
                             <p className="text-[14px] font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-8">{sec.desc}</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] font-black text-primary-red uppercase tracking-widest group-hover:gap-5 transition-all">
                             ENTER SECTION <ChevronRight className="w-4 h-4" />
                        </div>
                  </Link>
              ))}
          </div>

          <div className="mt-32 p-16 bg-[#0A0A0A] text-white rounded-3xl flex flex-col items-center text-center relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
                    <History className="w-96 h-96" />
                </div>
                <div className="relative z-10 max-w-2xl">
                    <h5 className="text-4xl font-black uppercase tracking-tighter mb-8 leading-tight italic underline decoration-8 underline-offset-8 decoration-primary-red">SUBSCRIBE TO UPDATES.</h5>
                    <p className="text-sm font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-12">Get the latest auction reports and market trends delivered directly to your inbox through our specialized news engine.</p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <input className="h-16 px-10 bg-white/5 border border-white/20 text-white text-[12px] font-black uppercase tracking-widest rounded shadow-xl w-full sm:w-96" placeholder="EMAIL ADDRESS" />
                        <button className="h-16 px-14 bg-primary-red text-white text-[12px] font-black uppercase tracking-widest hover:brightness-110 transition-all rounded shadow-xl">
                            SUBSCRIBE NOW
                        </button>
                    </div>
                </div>
          </div>
      </main>

      <Footer />
    </div>
  );
}
