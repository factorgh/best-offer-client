'use client'

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { 
  Users, 
  Globe, 
  ShieldCheck, 
  TrendingUp, 
  Zap,
  Target,
  Award,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      
      <main>
        {/* Modern Corporate Hero */}
        <section className="relative h-[640px] flex items-center overflow-hidden bg-[#0A0A0A]">
            <div className="absolute inset-0 opacity-20">
                <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
                    alt="Corporate" 
                    className="w-full h-full object-cover grayscale"
                />
            </div>
            <div className="container mx-auto px-10 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl"
                >
                    <div className="inline-flex items-center gap-4 px-4 py-2 bg-primary-red/10 border border-primary-red/20 text-primary-red text-[11px] font-black uppercase tracking-[0.4em] mb-10 rounded">
                       BEST OFFER AUCTION
                    </div>
                    <h1 className="text-7xl md:text-8xl font-black text-white uppercase tracking-tighter mb-8 leading-[0.85]">
                        Redefining the <br/>
                        <span className="text-primary-red italic">Marketplace</span>.
                    </h1>
                    <p className="text-xl text-gray-400 font-bold uppercase tracking-tight mb-12 max-w-2xl leading-relaxed">
                        We are a leading global provider of multi-channel vehicle auctions. Through state-of-the-art technology, we connect buyers and sellers across a global network.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/careers" className="bg-primary-red text-white px-14 py-5 text-[12px] font-black uppercase tracking-[0.2em] hover:brightness-110 transition-all shadow-2xl rounded">
                            Join Our Team
                        </Link>
                        <Link href="/locations" className="bg-white text-gray-900 px-14 py-5 text-[12px] font-black uppercase tracking-[0.2em] hover:bg-gray-100 transition-all rounded">
                            Our Locations
                        </Link>
                    </div>
                </motion.div>
            </div>
            <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-primary-red blur-[150px] opacity-20" />
        </section>

        {/* Mission & Vision Matrix */}
        <section className="py-32 container mx-auto px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                <div className="relative">
                    <div className="aspect-square bg-[#F8F9FA] rounded-3xl overflow-hidden border border-neutral-grey relative shadow-2xl">
                         <img 
                            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2038&auto=format&fit=crop" 
                            alt="Team Collaboration" 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                         />
                    </div>
                    <div className="absolute -bottom-10 -right-10 bg-primary-red text-white p-12 rounded-2xl shadow-2xl max-w-xs border-4 border-white">
                        <div className="text-6xl font-black italic tracking-tighter mb-2">40+</div>
                        <div className="text-[12px] font-black uppercase tracking-[0.2em] opacity-80">Years of Market Leadership</div>
                    </div>
                </div>
                <div className="space-y-12 px-6">
                    <div className="border-l-4 border-primary-red pl-8">
                       <h2 className="text-5xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-4">Our Purpose</h2>
                       <p className="text-[16px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Driven by technology. Anchored by transparency.</p>
                    </div>
                    
                    <div className="space-y-8">
                        {[
                            {
                                icon: Target,
                                title: "Pioneering Innovation",
                                desc: "We focus on digital-first solutions that bridge the gap between traditional auctioning and 21st-century technology."
                            },
                            {
                                icon: Award,
                                title: "Integrity Unmatched",
                                desc: "Every transaction is backed by rigid inspection protocols and a fee structure designed for absolute transparency."
                            },
                            {
                                icon: Users,
                                title: "Global Network",
                                desc: "Empowering buyers from over 170 countries to participate in auctions through our high-speed bidding platform."
                            }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-6 group">
                                <div className="mt-1 w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 border border-neutral-grey group-hover:bg-primary-red group-hover:text-white transition-all shadow-sm">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-black text-[#333333] uppercase tracking-tight">{item.title}</h3>
                                    <p className="text-[14px] font-bold text-gray-500 uppercase leading-relaxed tracking-wider max-w-md">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            <div className="h-px bg-neutral-grey w-full mb-32" />

            {/* Core Statistics High Density */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                {[
                    { label: "Markets Served", value: "170+", icon: Globe, desc: "Global Buyer Reach" },
                    { label: "Annual Volume", value: "3.5M+", icon: TrendingUp, desc: "Vehicles Processed" },
                    { label: "Team Members", value: "4,500+", icon: Users, desc: "Dedicated Professionals" },
                    { label: "Innovation Score", value: "Top 1%", icon: Zap, desc: "Tech Infrastructure" }
                ].map((stat, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-10 bg-[#F9FAFB] rounded-2xl border border-neutral-grey text-center group hover:bg-white hover:shadow-2xl transition-all"
                    >
                        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto mb-6 shadow-sm border border-neutral-grey group-hover:scale-110 transition-transform">
                            <stat.icon className="w-6 h-6 text-primary-red" />
                        </div>
                        <div className="text-5xl font-black text-[#333333] mb-2 tracking-tighter">{stat.value}</div>
                        <div className="text-[11px] font-black text-primary-red uppercase tracking-[0.2em] mb-1">{stat.label}</div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.desc}</div>
                    </motion.div>
                ))}
            </div>
        </section>

        {/* Global Values */}
        <section className="py-32 bg-[#1A1A1A] text-white relative overflow-hidden">
            <div className="absolute top-[-200px] left-[-200px] w-96 h-96 bg-primary-red/10 blur-[150px]" />
            <div className="container mx-auto px-10 relative z-10 text-center">
                <h2 className="text-6xl font-black uppercase tracking-tighter mb-8">Guided by <span className="text-primary-red italic">Excellence</span></h2>
                <p className="text-xl text-gray-400 font-bold uppercase tracking-tight max-w-3xl mx-auto mb-20">
                    Our platform is more than just a marketplace—it's a commitment to efficiency, innovation, and global partnership.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                    {[
                        { title: "Sustainability", desc: "Leading the industry in recycling and responsible vehicle end-of-life management." },
                        { title: "Transparency", desc: "Creating a fair and open environment where every buyer has access to verified information." },
                        { title: "Empowerment", desc: "Providing the tools and logistics necessary for our partners to scale their businesses." }
                    ].map((val, i) => (
                        <div key={i} className="p-12 border border-white/10 rounded-3xl bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all shadow-2xl">
                             <div className="text-primary-red text-[11px] font-black uppercase tracking-[0.4em] mb-6">VALUE {i+1}</div>
                             <h4 className="text-3xl font-black uppercase tracking-tighter mb-4">{val.title}</h4>
                             <p className="text-[14px] font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-8">{val.desc}</p>
                             <Link href="/auth/register" className="inline-flex items-center gap-2 text-[10px] font-black text-white hover:text-primary-red uppercase tracking-widest transition-all">
                                GET STARTED <ArrowRight className="w-4 h-4" />
                             </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
