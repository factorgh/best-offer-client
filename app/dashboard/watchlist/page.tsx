'use client'

import React from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { 
  Heart, 
  MapPin, 
  Trash2,
  ChevronRight,
  Gavel,
  History,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

const WATCHLIST = [
    {
        id: "L-12456",
        vehicle: "2022 BMW M4 COMPETITION",
        branch: "Miami North",
        highBid: 52000,
        added: "Added 2 hours ago",
        status: "Auction Today",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "L-88201",
        vehicle: "2021 PORSCHE 911 CARRERA",
        branch: "Dallas Central",
        highBid: 88500,
        added: "Added Yesterday",
        status: "Timed Auction",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: "L-90032",
        vehicle: "2023 MERCEDES-BENZ GT63",
        branch: "Phoenix West",
        highBid: 115000,
        added: "Added 3 days ago",
        status: "Coming Soon",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop"
    }
];

export default function WatchlistPage() {
  return (
    <DashboardShell title="My Watchlist">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WATCHLIST.map((item, i) => (
              <div 
                key={item.id} 
                className="bg-white rounded-3xl border border-neutral-grey shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col group relative"
              >
                  {/* Image Section */}
                  <div className="aspect-video bg-gray-100 relative shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.vehicle} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded text-[9px] font-black uppercase tracking-widest text-[#333333] border border-neutral-grey shadow-sm">
                              LOT #{item.id}
                          </span>
                      </div>
                      <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full text-primary-red shadow-lg hover:scale-110 transition-all border border-neutral-grey">
                          <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                         <div className="text-[10px] font-black uppercase tracking-widest">{item.added}</div>
                         <div className={`px-3 py-1 bg-primary-red rounded text-[9px] font-black uppercase tracking-widest ${item.status === 'Auction Today' ? 'animate-pulse' : ''}`}>{item.status}</div>
                      </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 flex-1 flex flex-col justify-between">
                      <div className="mb-6">
                          <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter leading-none mb-3 group-hover:text-primary-red transition-all">
                              {item.vehicle}
                          </h3>
                          <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                               <MapPin className="w-3.5 h-3.5" /> {item.branch}
                          </div>
                      </div>

                      <div className="space-y-4">
                           <div className="p-5 bg-[#F8F9FA] rounded-2xl border border-neutral-grey shadow-inner flex items-center justify-between">
                                <div>
                                    <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Current High Bid</div>
                                    <div className="text-xl font-black text-[#333333] tracking-tighter">{formatCurrency(item.highBid)}</div>
                                </div>
                                <div className="p-3 bg-white rounded border border-neutral-grey shadow-sm">
                                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                                </div>
                           </div>
                           
                           <Link 
                            href={`/vehicle/${item.id.split('-')[1]}`}
                            className="w-full h-14 bg-primary-red text-white text-[11px] font-black uppercase tracking-widest rounded shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3"
                           >
                              Bid on this lot <ChevronRight className="w-4 h-4" />
                           </Link>
                      </div>
                  </div>
              </div>
          ))}

          {WATCHLIST.length === 0 && (
              <div className="col-span-full py-32 text-center bg-white rounded-3xl border-2 border-dashed border-neutral-grey">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                      <Heart className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-black text-[#333333] uppercase tracking-widest mb-4">Your Watchlist is Empty.</h3>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-10">Save lots to your watchlist to monitor them for future bidding.</p>
                  <Link href="/vehicles" className="inline-flex items-center gap-3 bg-primary-red text-white h-14 px-14 text-[11px] font-black uppercase tracking-widest rounded shadow-2xl hover:brightness-110 transition-all">
                      Browse Inventory <Gavel className="w-4 h-4" />
                  </Link>
              </div>
          )}
      </div>

      <div className="mt-16 bg-[#1A1A1A] text-white p-12 rounded-3xl relative overflow-hidden shadow-2xl group">
             <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
                <History className="w-48 h-48" />
             </div>
             <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
                <h4 className="text-4xl font-black uppercase tracking-tighter mb-4 italic leading-tight">TRACK EVERY <span className="text-primary-red">OPPORTUNITY</span>.</h4>
                <p className="text-sm font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-8">
                    Set up custom SMS and email alerts for your watchlisted items to never miss an outbid event or auction start.
                </p>
                <Link href="/dashboard/preferences" className="bg-white text-[#1A1A1A] h-14 px-14 text-[11px] font-black uppercase tracking-widest rounded shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center">
                    CONFIGURE ALERTS
                </Link>
             </div>
      </div>
    </DashboardShell>
  );
}
