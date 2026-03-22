'use client'

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Gavel, 
  Heart, 
  CreditCard, 
  Bell, 
  Settings,
  Car,
  Clock,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { usePathname } from 'next/navigation';

const DASHBOARD_NAV = [
    { name: "Overview", href: "/dashboard", icon: BarChart3 },
    { name: "My Bids", href: "/dashboard/bids", icon: Gavel },
    { name: "Watchlist", href: "/dashboard/watchlist", icon: Heart },
    { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
    { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
    { name: "Preferences", href: "/dashboard/preferences", icon: Settings },
];

export default function DashboardShell({ children, title }: { children: React.ReactNode, title: string }) {
  const { state } = useAuth();
  const pathname = usePathname();

  if (!state.isAuthenticated) {
    return (
        <div className="min-h-screen bg-[#F8F9FA] font-sans">
            <Navigation />
            <div className="container mx-auto px-10 py-32 text-center">
                <div className="max-w-md mx-auto bg-white p-12 rounded-3xl border border-neutral-grey shadow-2xl">
                    <div className="w-20 h-20 bg-primary-red/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Gavel className="w-10 h-10 text-primary-red" />
                    </div>
                    <h2 className="text-3xl font-black text-[#333333] uppercase tracking-tighter mb-4 leading-none">Access Restricted</h2>
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-10 leading-relaxed">
                        Please log in to your BestOffer account to access your auction center and dashboard.
                    </p>
                    <Link href="/auth/login" className="block w-full bg-primary-red text-white py-5 text-[11px] font-black uppercase tracking-[0.2em] rounded shadow-xl hover:brightness-110 transition-all">
                        Log In Now
                    </Link>
                </div>
            </div>
            <Footer />
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans flex flex-col">
      <Navigation />
      
      <div className="flex-1 flex container mx-auto px-10 py-12 gap-10">
          {/* Sidebar */}
          <aside className="w-80 shrink-0">
              <div className="bg-white rounded-3xl border border-neutral-grey shadow-xl overflow-hidden sticky top-32">
                  <div className="p-8 bg-gradient-to-br from-primary-red to-[#C8102E] text-white">
                      <div className="flex items-center gap-4 mb-6">
                          <div className="w-14 h-14 rounded-full border-2 border-white/20 overflow-hidden bg-white/10 flex items-center justify-center font-black text-xl">
                              {state.user?.firstName?.[0]}{state.user?.lastName?.[0]}
                          </div>
                          <div>
                              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">Authenticated Account</div>
                              <div className="text-lg font-black uppercase tracking-tight truncate max-w-[140px] leading-tight">
                                  {state.user?.firstName} {state.user?.lastName}
                              </div>
                          </div>
                      </div>
                      <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded overflow-hidden">
                          <div className="p-4 bg-white/5 text-center">
                              <div className="text-xl font-black italic tracking-tighter leading-none">Active</div>
                              <div className="text-[8px] font-black uppercase tracking-widest mt-1 opacity-70">Member Status</div>
                          </div>
                          <div className="p-4 bg-white/5 text-center">
                              <div className="text-xl font-black italic tracking-tighter leading-none">Level 2</div>
                              <div className="text-[8px] font-black uppercase tracking-widest mt-1 opacity-70">Buyer Tier</div>
                          </div>
                      </div>
                  </div>
                  
                  <nav className="p-4 space-y-2">
                      {DASHBOARD_NAV.map(item => (
                          <Link 
                            key={item.href} 
                            href={item.href}
                            className={`flex items-center gap-4 px-6 py-4 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${pathname === item.href ? 'bg-primary-red/5 text-primary-red border border-primary-red/10' : 'text-gray-500 hover:bg-gray-50 hover:text-primary-red'}`}
                          >
                            <item.icon className={`w-5 h-5 ${pathname === item.href ? 'text-primary-red' : 'text-gray-400'}`} />
                            {item.name}
                            {pathname === item.href && (
                                <motion.div layoutId="dashnav" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-red" />
                            )}
                          </Link>
                      ))}
                  </nav>
                  
                  <div className="p-8 border-t border-neutral-grey bg-gray-50">
                      <div className="p-5 bg-white rounded-xl border border-neutral-grey shadow-sm">
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Support Hot-Line</div>
                          <div className="text-sm font-black text-[#333333] mb-1">1-800-BEST-OFFER</div>
                          <Link href="/support" className="text-[10px] font-bold text-primary-red uppercase underline underline-offset-4">Open Support Ticket</Link>
                      </div>
                  </div>
              </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
              <div className="mb-10 flex items-end justify-between border-b-2 border-primary-red pb-8">
                  <div>
                      <div className="text-[11px] font-black text-primary-red uppercase tracking-[0.4em] mb-2">Auction Center</div>
                      <h1 className="text-5xl font-black text-[#333333] uppercase tracking-tighter leading-none">{title}</h1>
                  </div>
                  <div className="flex gap-4">
                      <div className="text-right px-6 border-r border-neutral-grey">
                          <div className="text-2xl font-black italic tracking-tighter leading-none text-[#333333]">03</div>
                          <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Active Bids</div>
                      </div>
                      <div className="text-right px-6">
                          <div className="text-2xl font-black italic tracking-tighter leading-none text-[#333333]">12</div>
                          <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">Watchlist</div>
                      </div>
                  </div>
              </div>
              
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                {children}
              </div>
          </main>
      </div>

      <Footer />
    </div>
  );
}
