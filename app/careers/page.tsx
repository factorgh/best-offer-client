'use client'

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { 
  Users, 
  Search, 
  MapPin, 
  Briefcase, 
  TrendingUp, 
  Zap,
  Globe,
  Heart,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const OPEN_ROLES = [
  {
    title: "Branch Manager",
    location: "Chicago, IL",
    type: "Full-Time",
    dept: "Operations",
    id: "ops-001"
  },
  {
    title: "Senior Full Stack Engineer",
    location: "Austin, TX (Remote)",
    type: "Full-Time",
    dept: "Technology",
    id: "tech-005"
  },
  {
    title: "Vehicle Inspector",
    location: "Miami, FL",
    type: "Full-Time",
    dept: "Quality Control",
    id: "qc-012"
  },
  {
    title: "Inside Sales Representative",
    location: "Phoenix, AZ",
    type: "Full-Time",
    dept: "Sales",
    id: "sales-088"
  }
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      
      <main>
        {/* Culture Hero */}
        <section className="relative h-[560px] flex items-center overflow-hidden bg-[#F8F9FA] border-b border-neutral-grey">
            <div className="absolute inset-0 opacity-10 grayscale pointer-events-none">
                 <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
                 <img 
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074&auto=format&fit=crop" 
                    alt="Careers Culture" 
                    className="w-full h-full object-cover"
                 />
            </div>
            
            <div className="container mx-auto px-10 relative z-20">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl"
                >
                    <div className="inline-flex items-center gap-4 px-4 py-2 bg-white border border-neutral-grey text-primary-red text-[11px] font-black uppercase tracking-[0.4em] mb-10 rounded shadow-sm">
                       CAREERS AT BEST OFFER
                    </div>
                    <h1 className="text-7xl font-black text-[#333333] uppercase tracking-tighter mb-8 leading-[0.85]">
                         Build the <br/>
                         Future of <span className="text-primary-red italic underline decoration-8 underline-offset-8">Auctions</span>.
                    </h1>
                    <p className="text-xl text-gray-500 font-bold uppercase tracking-tight mb-12 max-w-2xl leading-relaxed">
                        Join a global team of innovators, thinkers, and builders. We're on a mission to revolutionize how the world buys and sells vehicles.
                    </p>
                    <div className="flex gap-4">
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            className="bg-primary-red text-white px-14 py-5 text-[12px] font-black uppercase tracking-[0.2em] shadow-2xl rounded hover:brightness-110 active:scale-95 transition-all"
                        >
                            See Open Positions
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            className="bg-white text-gray-900 border border-neutral-grey px-14 py-5 text-[12px] font-black uppercase tracking-[0.2em] shadow-xl rounded hover:bg-gray-50 transition-all"
                        >
                            Our Culture
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-white container mx-auto px-10">
            <div className="flex flex-col md:flex-row items-end justify-between gap-12 mb-20 px-4 border-l-4 border-primary-red">
                <div className="max-w-xl">
                   <h2 className="text-4xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-4">Why Best Offer?</h2>
                   <p className="text-[13px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">We invest in our people so they can invest in our mission. Expect a culture of growth, innovation, and support.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { icon: Heart, title: "Wellness First", desc: "Comprehensive health, dental, and vision coverage for you and your family." },
                    { icon: TrendingUp, title: "Growth Mindset", desc: "Ongoing training, education reimbursement, and clear internal career paths." },
                    { icon: Globe, title: "Hybrid Work", desc: "Flexible work arrangements for a healthy work-life integration." },
                    { icon: ShieldCheck, title: "Future Focused", desc: "401(k) matching and competitive stock ownership opportunities." }
                ].map((benefit, i) => (
                    <motion.div 
                        key={i} 
                        whileHover={{ y: -5 }}
                        className="p-10 bg-[#F9FAFB] rounded-2xl border border-neutral-grey hover:bg-white hover:shadow-2xl transition-all"
                    >
                        <div className="w-12 h-12 rounded-xl bg-white border border-neutral-grey flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary-red group-hover:text-white transition-all">
                            <benefit.icon className="w-5 h-5 text-primary-red" />
                        </div>
                        <h3 className="text-xl font-black text-[#333333] uppercase tracking-tight mb-4">{benefit.title}</h3>
                        <p className="text-[14px] font-bold text-gray-500 uppercase leading-relaxed tracking-wider">{benefit.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>

        {/* Open Job Board High Density */}
        <section className="py-24 bg-[#0A0A0A] text-white">
            <div className="container mx-auto px-10">
                <div className="flex items-center justify-between mb-16 px-4 border-l-4 border-primary-red">
                   <h2 className="text-4xl font-black uppercase tracking-tighter">Current Openings</h2>
                   <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded text-xs font-bold text-gray-400 uppercase tracking-widest">
                       {OPEN_ROLES.length} OPPORTUNITIES FOUND
                   </div>
                </div>

                <div className="space-y-4">
                    {OPEN_ROLES.map((role, i) => (
                        <motion.div 
                            key={role.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-white/5 border border-white/10 p-8 rounded-xl flex flex-col md:flex-row md:items-center justify-between hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer shadow-2xl overflow-hidden relative"
                        >
                            <div className="absolute top-0 bottom-0 left-0 w-1 bg-primary-red opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="space-y-4">
                                <div className="text-2xl font-black uppercase tracking-tight group-hover:text-primary-red transition-colors">{role.title}</div>
                                <div className="flex flex-wrap gap-6">
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                        <MapPin className="w-3.5 h-3.5" /> {role.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                        <Briefcase className="w-3.5 h-3.5" /> {role.type}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                        <Users className="w-3.5 h-3.5" /> {role.dept}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 md:mt-0">
                                <button className="bg-white text-gray-900 h-14 px-10 text-[11px] font-black uppercase tracking-[0.2em] rounded group-hover:bg-primary-red group-hover:text-white transition-all shadow-xl active:scale-95">
                                    Apply Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-6">Don't see a role that fits your expertise?</p>
                    <button className="text-[11px] font-black text-primary-red uppercase tracking-[0.3em] underline underline-offset-8 decoration-2 hover:opacity-80 transition-all">
                         SEND A GENERAL APPLICATION
                    </button>
                </div>
            </div>
        </section>

        {/* Closing Cta Stats */}
        <section className="py-32 bg-white relative overflow-hidden">
             <div className="container mx-auto px-10 text-center relative z-10">
                 <div className="max-w-4xl mx-auto">
                    <h2 className="text-6xl font-black text-[#333333] uppercase tracking-tighter mb-8 leading-tight">Great People. <br/> <span className="text-primary-red italic underline decoration-8 underline-offset-8">Great Benefits.</span></h2>
                    <p className="text-xl text-gray-500 font-bold uppercase tracking-tight mb-16">
                        BestOffer is more than a workplace—it's a global community of innovators dedicated to technological excellence.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                         {[
                            { label: "Founded", value: "1982" },
                            { label: "Employees", value: "4.5k+" },
                            { label: "Offices", value: "200+" },
                            { label: "Inventions", value: "150+" }
                         ].map((item, i) => (
                             <div key={i} className="text-center">
                                 <div className="text-4xl font-black text-[#333333] tracking-tighter mb-2">{item.value}</div>
                                 <div className="text-[10px] font-black text-primary-red uppercase tracking-widest">{item.label}</div>
                             </div>
                         ))}
                    </div>
                    <Link href="/auth/register" className="inline-flex items-center gap-4 bg-primary-red text-white px-20 py-6 text-[13px] font-black uppercase tracking-[0.2em] rounded-full shadow-2xl hover:brightness-110 active:scale-95 transition-all">
                        START YOUR JOURNEY <ArrowRight className="w-5 h-5 font-black" />
                    </Link>
                 </div>
             </div>
             
             {/* Decorative Large Text Background */}
             <div className="absolute bottom-[-100px] left-[-200px] text-[350px] font-black text-gray-50 select-none z-0 pointer-events-none opacity-50 tracking-tighter leading-none italic">
                 CAREERS
             </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

const ShieldCheck = ({ className }: { className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="m12 14 4-4" />
        <path d="m3.34 7 1.2-4.12C4.74 2.13 5.37 2 6 2h12c.63 0 1.26.13 1.46.88L20.66 7" />
        <path d="M3 7v10c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V7" />
        <path d="M12 22v-5" />
        <path d="M7 22v-2" />
        <path d="M17 22v-2" />
    </svg>
);
