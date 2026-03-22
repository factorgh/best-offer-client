'use client'

import React from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Target, 
  ChevronRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <DashboardShell title="Dashboard Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Quick Stats Matrix */}
          {[
              { label: "Active Bids", value: "3", icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Watchlisted", value: "12", icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50" },
              { label: "Won Auctions", value: "1", icon: ShieldCheck, color: "text-green-600", bg: "bg-green-50" }
          ].map((stat, i) => (
              <div key={i} className="p-8 bg-white rounded-3xl border border-neutral-grey shadow-lg hover:shadow-2xl transition-all group">
                  <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-inner`}>
                          <stat.icon className="w-7 h-7" />
                      </div>
                      <div className="text-4xl font-black text-[#333333] tracking-tighter group-hover:scale-110 transition-transform">{stat.value}</div>
                  </div>
                  <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</div>
                  <div className="text-[10px] font-bold text-primary-red uppercase tracking-widest">Across 2 Branches</div>
              </div>
          ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          {/* Recent Activity Feed */}
          <div className="bg-white rounded-3xl border border-neutral-grey shadow-lg p-10">
              <div className="flex items-center justify-between mb-8 border-l-4 border-primary-red pl-6">
                  <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">Recent Performance</h3>
                  <Link href="/dashboard/bids" className="text-[10px] font-black text-primary-red uppercase tracking-widest underline underline-offset-4 decoration-2">Full History</Link>
              </div>

              <div className="space-y-6">
                  {[
                      { icon: AlertCircle, title: "OUTBID ALERT", desc: "Your bid on Lot #12456 was exceeded.", time: "12M ago", color: "text-red-600" },
                      { icon: Clock, title: "AUCTION ENDING", desc: "Lot #88921 ends in 2 hours 15 minutes.", time: "1H ago", color: "text-amber-600" },
                      { icon: TrendingUp, title: "NEW HIGHEST BID", desc: "You are currently the top bidder on Lot #9001.", time: "3H ago", color: "text-green-600" }
                  ].map((activity, i) => (
                      <div key={i} className="flex gap-6 p-6 bg-[#F8F9FA] rounded-2xl border border-neutral-grey hover:bg-white hover:shadow-xl transition-all cursor-pointer">
                          <div className={`w-12 h-12 rounded-xl bg-white border border-neutral-grey flex items-center justify-center shadow-sm ${activity.color}`}>
                              <activity.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                  <span className={`text-[10px] font-black uppercase tracking-widest ${activity.color}`}>{activity.title}</span>
                                  <span className="text-[9px] font-bold text-gray-400 uppercase">{activity.time}</span>
                              </div>
                              <p className="text-[13px] font-black text-[#333333] uppercase leading-tight tracking-tight">{activity.desc}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Quick Navigation Panel */}
          <div className="space-y-6">
                <div className="p-10 bg-[#1A1A1A] text-white rounded-3xl shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
                        <TrendingUp className="w-48 h-48" />
                    </div>
                    <div className="relative z-10">
                        <h4 className="text-[11px] font-black text-primary-red uppercase tracking-[0.4em] mb-4">Investment Strategy</h4>
                        <div className="text-4xl font-black italic tracking-tighter mb-4 leading-[0.9]">READY TO BID ON YOUR NEXT ACQUISITION?</div>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed mb-8">Access our advanced market analytics and real-time inventory tools.</p>
                        <Link href="/vehicles" className="inline-flex items-center gap-2 bg-primary-red text-white h-14 px-10 text-[11px] font-black uppercase tracking-widest hover:brightness-110 transition-all rounded shadow-xl">
                            Search Inventory <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <div className="p-10 bg-white border border-neutral-grey rounded-3xl shadow-lg">
                    <div className="flex items-center gap-6 mb-8 border-l-4 border-emerald-500 pl-6">
                        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Clock className="w-7 h-7" />
                        </div>
                        <div>
                            <h4 className="text-xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-1">Ready for Pick Up</h4>
                            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Lot #45521 in Miami North</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 p-5 bg-[#F8F9FA] rounded-2xl border border-neutral-grey">
                        <div className="flex items-center gap-4">
                            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Gate Pass</span>
                            <span className="text-[13px] font-black text-[#333333] uppercase">TX-900812-B</span>
                        </div>
                        <button className="text-[10px] font-black text-primary-red uppercase tracking-widest underline underline-offset-4">Download PDF</button>
                    </div>
                </div>
          </div>
      </div>
    </DashboardShell>
  );
}
