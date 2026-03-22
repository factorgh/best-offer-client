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
  Info,
  ShieldCheck
} from 'lucide-react';
import Link from 'next/link';

const DEPARTMENTS = [
    { name: "AUCTION SUPPORT", phone: "1-800-555-0199", email: "support@bestoffer.com", hours: "24/7" },
    { name: "BILLING & PAYMENTS", phone: "1-800-555-0212", email: "billing@bestoffer.com", hours: "MON-FRI 8-5 CST" },
    { name: "LOGISTICS & TRANSPORT", phone: "1-800-555-0344", email: "logistics@bestoffer.com", hours: "MON-SAT 7-6 CST" }
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      
      <main className="container mx-auto px-10 py-32">
          <div className="max-w-4xl border-l-[12px] border-primary-red pl-16 py-10 mb-20 bg-gray-50/50 rounded-r-3xl border-y border-r border-neutral-grey shadow-xl shadow-gray-200/50">
              <div className="text-primary-red text-[11px] font-black uppercase tracking-[0.5em] mb-4">CORPORATE RESOURCE CENTER</div>
              <h1 className="text-7xl font-black text-[#333333] uppercase tracking-tighter leading-[0.85] mb-8">GLOBAL <br/> <span className="text-primary-red italic">SUPPORT</span> HUB.</h1>
              <p className="text-xl font-bold text-gray-500 uppercase tracking-widest max-w-2xl leading-relaxed">
                  Our dedicated specialists are available around the clock to ensure your auction experience is seamless and professional.
              </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-32">
              {DEPARTMENTS.map((dept, i) => (
                  <div 
                    key={i} 
                    className="p-12 bg-white rounded-3xl border border-neutral-grey shadow-lg hover:shadow-2xl transition-all group flex flex-col justify-between"
                  >
                        <div>
                             <div className="text-primary-red text-[10px] font-black uppercase tracking-[0.4em] mb-4">{dept.name}</div>
                             <div className="text-3xl font-black text-[#333333] tracking-tighter mb-8">{dept.phone}</div>
                             <div className="space-y-4">
                                  <div className="flex items-center gap-3 text-[12px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-primary-red transition-all">
                                       <Mail className="w-4 h-4" /> {dept.email}
                                  </div>
                                  <div className="flex items-center gap-3 text-[12px] font-bold text-gray-400 uppercase tracking-widest">
                                       <Clock className="w-4 h-4" /> {dept.hours}
                                  </div>
                             </div>
                        </div>
                  </div>
              ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-12">
                     <div className="border-l-4 border-primary-red pl-8">
                        <h2 className="text-4xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-4">Send a Message</h2>
                        <p className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">Our team typically responds within 12 business hours.</p>
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <input className="h-14 px-6 bg-gray-50 border border-neutral-grey text-gray-900 text-[11px] font-black uppercase tracking-widest rounded shadow-inner" placeholder="FULL NAME" />
                          <input className="h-14 px-6 bg-gray-50 border border-neutral-grey text-gray-900 text-[11px] font-black uppercase tracking-widest rounded shadow-inner" placeholder="EMAIL ADDRESS" />
                          <input className="h-14 px-6 bg-gray-50 border border-neutral-grey text-gray-900 text-[11px] font-black uppercase tracking-widest rounded shadow-inner sm:col-span-2" placeholder="SUBJECT" />
                          <textarea className="h-40 p-6 bg-gray-50 border border-neutral-grey text-gray-900 text-[11px] font-black uppercase tracking-widest rounded shadow-inner sm:col-span-2" placeholder="MESSAGE"></textarea>
                          <button className="h-16 bg-primary-red text-white text-[12px] font-black uppercase tracking-[0.2em] rounded shadow-2xl hover:brightness-110 active:scale-95 transition-all">
                               SUBMIT MESSAGE
                          </button>
                     </div>
                </div>

                <div className="bg-[#1A1A1A] p-20 rounded-3xl text-white relative overflow-hidden group shadow-2xl">
                     <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
                        <ShieldCheck className="w-64 h-64" />
                     </div>
                     <div className="relative z-10 text-center flex flex-col items-center">
                          <div className="w-16 h-16 rounded-2xl bg-primary-red flex items-center justify-center shadow-xl mb-12">
                               <MessageSquare className="w-8 h-8" />
                          </div>
                          <h4 className="text-3xl font-black uppercase tracking-tighter mb-8 leading-tight italic underline decoration-8 underline-offset-8 decoration-primary-red">DIRECT BRANCH LIAISON</h4>
                          <p className="text-sm font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-12">Need to speak directly with a branch manager about a specific lot or pickup appointment?</p>
                          <Link href="/locations" className="inline-flex items-center gap-4 bg-white text-[#1A1A1A] px-16 py-6 text-[12px] font-black uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all rounded shadow-2xl">
                              FIND BRANCH CONTACTS <ChevronRight className="w-4 h-4" />
                          </Link>
                     </div>
                </div>
          </div>
      </main>

      <Footer />
    </div>
  );
}
