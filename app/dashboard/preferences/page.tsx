'use client'

import React, { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { 
  Settings, 
  Bell, 
  Smartphone, 
  Mail, 
  Globe, 
  ShieldCheck, 
  User, 
  Lock,
  Search,
  ChevronRight,
  TrendingDown,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';

const PREF_CATEGORIES = [
    { id: 'general', name: 'General Settings', icon: User },
    { id: 'security', name: 'Security & Access', icon: Lock },
    { id: 'notifications', name: 'Alert & Notifications', icon: Bell },
    { id: 'bidding', name: 'Bidding & Payments', icon: Settings },
];

export default function PreferencesPage() {
  const [activeTab, setActiveTab] = useState('notifications');

  return (
    <DashboardShell title="Account Preferences">
      <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
          {/* Internal Tab Sidebar */}
          <div className="w-full lg:w-72 shrink-0">
               <div className="bg-white rounded-3xl border border-neutral-grey shadow-lg overflow-hidden p-4 space-y-2">
                   {PREF_CATEGORIES.map(cat => (
                        <button 
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === cat.id ? 'bg-primary-red text-white shadow-xl shadow-red-200/50' : 'text-gray-500 hover:bg-gray-50 hover:text-primary-red'}`}
                        >
                            <cat.icon className="w-4.5 h-4.5 shrink-0" />
                            {cat.name}
                        </button>
                   ))}
               </div>
          </div>

          {/* Main Preference Management Area */}
          <div className="flex-1">
               <div className="bg-white rounded-3xl border border-neutral-grey shadow-xl p-12">
                   {activeTab === 'notifications' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                             <div className="flex items-center gap-6 mb-12 border-l-4 border-primary-red pl-6">
                                <div className="w-14 h-14 rounded-2xl bg-primary-red/5 text-primary-red flex items-center justify-center">
                                    <Bell className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-1">Communication Matrix</h3>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Control how we talk to you in real-time</p>
                                </div>
                             </div>

                             <div className="space-y-10">
                                 {[
                                    { title: "Bid Alerts", desc: "Outbid alerts, bid confirmation, and session updates.", icon: TrendingUp },
                                    { title: "Watchlist Updates", desc: "Lot status changes, auction starts, and lot ending soon events.", icon: Search },
                                    { title: "Account & Billing", desc: "Invoices, payment confirmations, and security alerts.", icon: ShieldCheck }
                                 ].map((pref, i) => (
                                     <div key={i} className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-neutral-grey last:border-0 last:pb-0">
                                         <div className="flex-1 flex gap-6">
                                             <div className="w-12 h-12 rounded-xl bg-gray-50 border border-neutral-grey flex items-center justify-center text-gray-400 shrink-0">
                                                 <pref.icon className="w-5 h-5" />
                                             </div>
                                             <div>
                                                 <h4 className="text-xl font-black text-[#333333] uppercase tracking-tight mb-2 leading-none">{pref.title}</h4>
                                                 <p className="text-[13px] font-bold text-gray-400 uppercase leading-relaxed tracking-wider max-w-md">{pref.desc}</p>
                                             </div>
                                         </div>
                                         <div className="flex gap-4">
                                             <div className="flex flex-col items-center gap-2 group cursor-pointer">
                                                 <div className="w-16 h-12 bg-white rounded-xl border-2 border-primary-red flex items-center justify-center text-primary-red shadow-xl shadow-red-200/50 group-hover:scale-105 transition-all">
                                                     <Smartphone className="w-6 h-6" />
                                                 </div>
                                                 <span className="text-[9px] font-black text-primary-red uppercase tracking-widest">SMS ACTIVATED</span>
                                             </div>
                                             <div className="flex flex-col items-center gap-2 group cursor-pointer opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                                                 <div className="w-16 h-12 bg-gray-50 rounded-xl border-2 border-neutral-grey flex items-center justify-center text-gray-400 group-hover:border-primary-red group-hover:text-primary-red group-hover:bg-white transition-all">
                                                     <Mail className="w-6 h-6" />
                                                 </div>
                                                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest group-hover:text-primary-red">EMAIL DEACTIVATED</span>
                                             </div>
                                         </div>
                                     </div>
                                 ))}
                             </div>
                        </motion.div>
                   )}

                   {activeTab === 'general' && (
                        <div className="py-20 text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center border-2 border-dashed border-neutral-grey mb-6">
                                <User className="w-10 h-10 text-gray-300" />
                            </div>
                            <h4 className="text-xl font-black text-gray-400 uppercase tracking-widest">PROFILE MANAGEMENT ARCHIVE</h4>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-4 max-w-sm px-6 leading-relaxed">Contact your branch representative or system administrator to modify core account credentials.</p>
                        </div>
                   )}

                   {activeTab === 'security' && (
                        <div className="py-20 text-center flex flex-col items-center">
                            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center border-2 border-emerald-100 mb-6">
                                <ShieldCheck className="w-10 h-10 text-emerald-500" />
                            </div>
                            <h4 className="text-xl font-black text-emerald-600 uppercase tracking-widest leading-none italic mb-4">SECURITY LOCKDOWN ACTIVE</h4>
                            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed max-w-sm px-8">Your account is currently protected by 256-bit encryption. Modification of security tokens requires a physical identification review for Level 2 buyers.</p>
                        </div>
                   )}
               </div>
          </div>
      </div>

      <div className="mt-20 p-12 bg-[#0A0A0A] rounded-3xl text-white relative overflow-hidden group border border-white/10 shadow-2xl">
          <div className="absolute top-0 left-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
              <Globe className="w-48 h-48" />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1 space-y-6">
                  <h5 className="text-4xl font-black uppercase tracking-tighter leading-none italic">Need Personalized Support for your Business?</h5>
                  <p className="text-[14px] font-bold text-gray-400 uppercase leading-relaxed tracking-wider max-w-xl">Our Strategic Advisory team is available for Level 2 and Level 3 buyers to coordinate complex acquisitions and specialized logistics through high-density preference management.</p>
              </div>
              <div className="shrink-0">
                  <button className="bg-primary-red text-white h-16 px-16 text-[12px] font-black uppercase tracking-[0.2em] rounded shadow-2xl hover:brightness-110 active:scale-95 transition-all flex items-center gap-4">
                      CONNECT WITH ADVISOR <ChevronRight className="w-5 h-5" />
                  </button>
              </div>
          </div>
      </div>
    </DashboardShell>
  );
}
