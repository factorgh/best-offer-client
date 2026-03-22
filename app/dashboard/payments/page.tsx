'use client'

import React from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { 
  CreditCard, 
  DollarSign, 
  Download, 
  FileText, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  History
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

const PENDING_PAYMENTS = [
    {
        id: "INV-900812",
        lot: "L-12456",
        vehicle: "2022 BMW M4 COMPETITION",
        total: 54850,
        due: "Oct 25, 2025",
        status: "Pending",
        branch: "Miami North"
    }
];

const RECENT_HISTORY = [
    { id: "INV-882011", lot: "L-11245", total: 12500, date: "Sep 15, 2025", status: "Paid" },
    { id: "INV-770210", lot: "L-44912", total: 8900, date: "Aug 22, 2025", status: "Paid" },
    { id: "INV-665123", lot: "L-90032", total: 45000, date: "Jun 12, 2025", status: "Paid" }
];

export default function PaymentsPage() {
  return (
    <DashboardShell title="Payments & Invoices">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
          {/* Main Payment Section */}
          <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-3xl border border-neutral-grey shadow-lg overflow-hidden">
                  <div className="p-10 border-b border-neutral-grey flex items-center justify-between bg-gray-50/50 group">
                      <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-2xl bg-white border border-neutral-grey flex items-center justify-center text-primary-red shadow-sm group-hover:scale-110 transition-transform">
                              <CreditCard className="w-8 h-8" />
                          </div>
                          <div>
                              <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">Outstanding Balance</h3>
                              <p className="text-[10px] font-black text-primary-red uppercase tracking-widest mt-1">Payment Required Immediately</p>
                          </div>
                      </div>
                      <div className="text-4xl font-black text-[#333333] tracking-tighter">$54,850.00</div>
                  </div>

                  <div className="p-10">
                      {PENDING_PAYMENTS.map((inv, i) => (
                          <div key={i} className="flex flex-col md:flex-row items-center gap-8 p-10 bg-[#F8F9FA] rounded-2xl border border-neutral-grey hover:bg-white hover:shadow-2xl transition-all cursor-pointer group mb-10 last:mb-0">
                               <div className="flex-1 space-y-4">
                                   <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                       <span>INV #{inv.id}</span>
                                       <div className="w-1 h-1 rounded-full bg-gray-300" />
                                       <span>LOT #{inv.lot}</span>
                                   </div>
                                   <h4 className="text-2xl font-black text-[#333333] uppercase tracking-tighter leading-none group-hover:text-primary-red transition-all">
                                       {inv.vehicle}
                                   </h4>
                                   <div className="flex items-center gap-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                       <span className="text-primary-red flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> DUE BY {inv.due}</span>
                                       <span>• {inv.branch}</span>
                                   </div>
                               </div>

                               <div className="text-right shrink-0">
                                   <div className="text-2xl font-black text-[#333333] tracking-tighter mb-4">{formatCurrency(inv.total)}</div>
                                   <button className="bg-primary-red text-white h-14 px-10 text-[11px] font-black uppercase tracking-widest rounded shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3">
                                       Process Payment <DollarSign className="w-4 h-4" />
                                   </button>
                               </div>
                          </div>
                      ))}
                      
                      {PENDING_PAYMENTS.length === 0 && (
                           <div className="py-20 text-center flex flex-col items-center">
                               <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100 mb-6">
                                   <ShieldCheck className="w-8 h-8" />
                               </div>
                               <h4 className="text-xl font-black text-[#333333] uppercase tracking-widest">NO OUTSTANDING INVOICES.</h4>
                               <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-2 max-w-sm leading-relaxed">Your account is in good standing. All recent purchases have been settled in full.</p>
                           </div>
                      )}
                  </div>
              </div>

              {/* Recent Payment History */}
              <div className="bg-white rounded-3xl border border-neutral-grey shadow-lg p-10">
                  <div className="flex items-center justify-between mb-10 border-l-4 border-primary-red pl-6">
                      <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">Recent Payment Activity</h3>
                      <button className="text-[10px] font-black text-primary-red uppercase tracking-widest underline underline-offset-4 decoration-2">Export Full History</button>
                  </div>
                  
                  <div className="space-y-4">
                      {RECENT_HISTORY.map((hist, i) => (
                          <div key={i} className="flex items-center justify-between p-6 bg-[#F8F9FA] rounded-2xl border border-neutral-grey hover:bg-white hover:shadow-xl transition-all group">
                              <div className="flex items-center gap-6">
                                  <div className="w-12 h-12 rounded-xl bg-white border border-neutral-grey flex items-center justify-center text-emerald-500 shadow-sm">
                                      <ShieldCheck className="w-5 h-5" />
                                  </div>
                                  <div>
                                      <div className="text-[10px] font-black uppercase tracking-widest text-[#333333] mb-1">PAYMENT SUCCESSFUL</div>
                                      <div className="text-[12px] font-bold text-gray-400 uppercase tracking-tight">INV #{hist.id} • {hist.date}</div>
                                  </div>
                              </div>
                              <div className="flex items-center gap-10">
                                  <div className="text-right">
                                      <div className="text-lg font-black text-[#333333] tracking-tighter leading-none">{formatCurrency(hist.total)}</div>
                                      <div className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mt-1">COMPLETED</div>
                                  </div>
                                  <button className="p-3 bg-white border border-neutral-grey text-gray-400 hover:text-primary-red rounded hover:border-primary-red transition-all">
                                      <Download className="w-4 h-4" />
                                  </button>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>

          {/* Right Sidebar - High Density Tools */}
          <div className="space-y-10">
              <div className="bg-[#0A0A0A] text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
                      <TrendingUp className="w-48 h-48" />
                  </div>
                  <div className="relative z-10">
                      <h4 className="text-[11px] font-black text-primary-red uppercase tracking-[0.4em] mb-4">Financial Dashboard</h4>
                      <div className="text-3xl font-black italic tracking-tighter mb-4 leading-tight">MANAGE YOUR BUYING POWER.</div>
                      <p className="text-[13px] font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-10">Access specialized billing records, tax documentation, and market performance analytics.</p>
                      
                      <div className="space-y-4">
                           {[
                              { label: "Tax & IRS Documents", icon: FileText },
                              { label: "Billing Preferences", icon: CreditCard },
                              { label: "Market History", icon: History }
                           ].map((tool, i) => (
                               <Link key={i} href="#" className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all group/tool shadow-xl">
                                   <div className="flex items-center gap-4">
                                       <tool.icon className="w-4.5 h-4.5 text-primary-red" />
                                       <span className="text-[10px] font-black uppercase tracking-widest text-white/90">{tool.label}</span>
                                   </div>
                                   <ChevronRight className="w-4 h-4 text-gray-600 group-hover/tool:text-white transition-colors" />
                               </Link>
                           ))}
                      </div>
                  </div>
              </div>

              <div className="p-10 bg-white border border-neutral-grey rounded-3xl shadow-lg">
                  <div className="flex items-center gap-6 mb-8 border-l-4 border-amber-500 pl-6">
                      <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                          <History className="w-7 h-7" />
                      </div>
                      <div>
                          <h4 className="text-xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-1">Payment Pending</h4>
                          <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Wire Transfer Required</p>
                      </div>
                  </div>
                  <p className="text-[13px] font-bold text-gray-500 uppercase leading-relaxed tracking-wider mb-8">Your account currently has restricted buying power due to outstanding invoices. Settle your balance to resume bidding at full capacity.</p>
                  <button className="w-full bg-[#1A1A1A] text-white h-14 px-10 text-[11px] font-black uppercase tracking-widest rounded shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3">
                      View Wire Instructions <ChevronRight className="w-4 h-4" />
                  </button>
              </div>
          </div>
      </div>
    </DashboardShell>
  );
}
