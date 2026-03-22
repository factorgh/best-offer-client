'use client'

import React from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { 
  Target, 
  ArrowUpRight, 
  Clock, 
  MapPin, 
  AlertCircle,
  TrendingUp,
  Gavel
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

const MY_BIDS = [
    {
        id: "L-90081",
        vehicle: "2022 TOYOTA CAMRY SE",
        branch: "Miami North",
        myBid: 14500,
        highBid: 14500,
        status: "Leading",
        endTime: "2H 15M",
        image: "https://images.unsplash.com/photo-1621008031599-56363d308064?q=80&w=2074&auto=format&fit=crop"
    },
    {
        id: "L-11245",
        vehicle: "2021 FORD F-150 LARIAT",
        branch: "Chicago Central",
        myBid: 32000,
        highBid: 32500,
        status: "Outbid",
        endTime: "45M",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "L-77021",
        vehicle: "2023 TESLA MODEL 3",
        branch: "Phoenix West",
        myBid: 28900,
        highBid: 31000,
        status: "Outbid",
        endTime: "Ended",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2071&auto=format&fit=crop"
    }
];

export default function BidsPage() {
  return (
    <DashboardShell title="My Active Bids">
      <div className="space-y-6">
          {MY_BIDS.map((bid, i) => (
              <div 
                key={bid.id} 
                className="bg-white rounded-3xl border border-neutral-grey shadow-lg overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all group"
              >
                  {/* Image Section */}
                  <div className="w-full md:w-64 h-48 md:h-auto relative bg-gray-100 shrink-0">
                      <img 
                        src={bid.image} 
                        alt={bid.vehicle} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                      <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded text-[9px] font-black uppercase tracking-widest text-[#333333] border border-neutral-grey shadow-sm">
                              LOT #{bid.id}
                          </span>
                      </div>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 p-8 flex flex-col justify-between">
                      <div className="flex items-start justify-between mb-6">
                          <div>
                              <h3 className="text-2xl font-black text-[#333333] uppercase tracking-tighter mb-2 group-hover:text-primary-red transition-all">
                                  {bid.vehicle}
                              </h3>
                              <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                  <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {bid.branch}</div>
                                  <div className="w-1 h-1 rounded-full bg-gray-300" />
                                  <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {bid.endTime} REMAINING</div>
                              </div>
                          </div>
                          <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm ${bid.status === 'Leading' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                             {bid.status}
                          </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                          <div className="p-5 bg-[#F8F9FA] rounded-2xl border border-neutral-grey shadow-inner">
                               <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Your Max Bid</div>
                               <div className="text-xl font-black text-[#333333] tracking-tighter">{formatCurrency(bid.myBid)}</div>
                          </div>
                          <div className="p-5 bg-[#F8F9FA] rounded-2xl border border-neutral-grey shadow-inner border-l-primary-red border-l-4">
                               <div className="text-[10px] font-black text-primary-red uppercase tracking-widest mb-1">Current High</div>
                               <div className="text-xl font-black text-primary-red tracking-tighter">{formatCurrency(bid.highBid)}</div>
                          </div>
                          <div className="p-5 hidden sm:flex flex-col justify-center">
                               <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bid Velocity</div>
                               <div className="flex items-center gap-2">
                                   <TrendingUp className="w-4 h-4 text-emerald-500" />
                                   <span className="text-sm font-black text-[#333333] uppercase">Rising</span>
                               </div>
                          </div>
                          <div className="flex items-center justify-end">
                              <Link 
                                href={`/vehicle/${bid.id.split('-')[1]}`}
                                className="h-14 w-full sm:w-auto px-10 bg-primary-red text-white text-[11px] font-black uppercase tracking-widest rounded shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3"
                              >
                                  {bid.status === 'Outbid' ? 'Increase Bid' : 'View Lot'} <ArrowUpRight className="w-4 h-4" />
                              </Link>
                          </div>
                      </div>
                  </div>
              </div>
          ))}

          {MY_BIDS.length === 0 && (
              <div className="py-32 text-center bg-white rounded-3xl border-2 border-dashed border-neutral-grey">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                      <Gavel className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-black text-[#333333] uppercase tracking-widest mb-4">No Active Bids Found.</h3>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-10">Start bidding on vehicles to see your active sessions here.</p>
                  <Link href="/vehicles" className="inline-flex items-center gap-3 bg-primary-red text-white h-14 px-14 text-[11px] font-black uppercase tracking-widest rounded shadow-2xl hover:brightness-110 transition-all">
                      Browse Inventory <TrendingUp className="w-4 h-4" />
                  </Link>
              </div>
          )}
      </div>

      <div className="mt-16 p-10 bg-amber-50 rounded-3xl border border-amber-200 flex items-start gap-8">
          <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-sm text-amber-600 shrink-0 border border-amber-200">
              <AlertCircle className="w-7 h-7" />
          </div>
          <div>
              <h4 className="text-xl font-black text-amber-900 uppercase tracking-tighter mb-2">Auction Security Reminder</h4>
              <p className="text-sm font-bold text-amber-800 uppercase leading-relaxed tracking-wider max-w-3xl">
                  Always verify the lot information and branch locations before placing large bids. Bids are legally binding commitments. If you are outbid in the final minutes, ensure your internet connection is stable for real-time adjustments.
              </p>
          </div>
      </div>
    </DashboardShell>
  );
}
