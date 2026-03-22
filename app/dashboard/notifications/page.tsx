'use client'

import React from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { 
  Bell, 
  AlertCircle, 
  Clock, 
  TrendingUp, 
  Gavel, 
  Heart,
  Settings,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

const NOTIFICATIONS = [
    {
        id: "NT-001",
        title: "LOT OUTBID",
        message: "You have been outbid on 2022 TOYOTA CAMRY SE ($14,500). New high bid is $14,750.",
        type: "Outbid",
        time: "12m ago",
        isRead: false,
        icon: AlertCircle,
        color: "text-red-600",
        bg: "bg-red-50",
        href: "/dashboard/bids"
    },
    {
        id: "NT-002",
        title: "PAYMENT SUCCESSFUL",
        message: "Your payment of $12,500 for Lot #L-11245 has been processed successfully.",
        type: "Payment",
        time: "1h ago",
        isRead: true,
        icon: ShieldCheck,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        href: "/dashboard/payments"
    },
    {
        id: "NT-003",
        title: "WATCHLIST UPDATE",
        message: "2021 PORSCHE 911 CARRERA on your watchlist will be auctioned Today at 2:00 PM CST.",
        type: "Watchlist",
        time: "2h ago",
        isRead: false,
        icon: Heart,
        color: "text-purple-600",
        bg: "bg-purple-50",
        href: "/dashboard/watchlist"
    },
    {
        id: "NT-004",
        title: "AUCTION STARTED",
        message: "Virtual Lane Auction in Miami North branch has started with 45 vehicles featured.",
        type: "Auction",
        time: "3h ago",
        isRead: true,
        icon: Gavel,
        color: "text-blue-600",
        bg: "bg-blue-50",
        href: "/auctions"
    }
];

export default function NotificationsPage() {
  return (
    <DashboardShell title="Notifications Center">
      <div className="bg-white rounded-3xl border border-neutral-grey shadow-lg overflow-hidden">
          <div className="p-10 border-b border-neutral-grey flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-neutral-grey flex items-center justify-center text-primary-red shadow-sm">
                      <Bell className="w-8 h-8" />
                  </div>
                  <div>
                      <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">Your Alerts</h3>
                      <p className="text-[10px] font-black text-primary-red uppercase tracking-widest mt-1">Real-time Auction Activity</p>
                  </div>
              </div>
              <div className="flex gap-4">
                  <button className="text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-primary-red transition-all">Mark All Read</button>
                  <Link href="/dashboard/preferences" className="p-3 bg-white border border-neutral-grey rounded-xl text-gray-400 hover:text-primary-red hover:border-primary-red transition-all">
                      <Settings className="w-4 h-4" />
                  </Link>
              </div>
          </div>

          <div className="p-10 space-y-6">
              {NOTIFICATIONS.map((notif, i) => (
                  <Link 
                    key={notif.id} 
                    href={notif.href}
                    className={`flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden ${notif.isRead ? 'bg-[#F8F9FA] border-neutral-grey hover:bg-white hover:shadow-xl' : 'bg-white border-primary-red/10 shadow-lg hover:shadow-2xl'}`}
                  >
                        {!notif.isRead && (
                             <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-primary-red" />
                        )}
                        
                        <div className={`w-14 h-14 rounded-2xl shrink-0 flex items-center justify-center shadow-sm border border-neutral-grey/20 ${notif.bg} ${notif.color}`}>
                            <notif.icon className="w-6 h-6" />
                        </div>

                        <div className="flex-1 space-y-2">
                             <div className="flex items-center justify-between">
                                 <span className={`text-[11px] font-black uppercase tracking-widest ${notif.color}`}>{notif.title}</span>
                                 <span className="text-[10px] font-bold text-gray-400 uppercase">{notif.time}</span>
                             </div>
                             <h4 className="text-lg font-black text-[#333333] uppercase tracking-tighter leading-none group-hover:text-primary-red transition-all">
                                 {notif.message}
                             </h4>
                        </div>

                        <div className="shrink-0 flex items-center gap-4">
                             <div className="hidden md:block">
                                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-primary-red transition-all" />
                             </div>
                        </div>
                  </Link>
              ))}

              {NOTIFICATIONS.length === 0 && (
                  <div className="py-20 text-center flex flex-col items-center">
                       <div className="w-16 h-16 rounded-full bg-gray-50 text-gray-300 flex items-center justify-center border border-gray-100 mb-6">
                           <Bell className="w-8 h-8" />
                       </div>
                       <h4 className="text-xl font-black text-gray-400 uppercase tracking-widest leading-none">NO NOTIFICATIONS.</h4>
                       <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-2 max-w-sm leading-relaxed px-4 text-center">Your notification center is clear. Check back regularly for updates on your active bids and watchlist.</p>
                  </div>
              )}
          </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="p-10 bg-[#1A1A1A] text-white rounded-3xl shadow-2xl group flex items-start gap-8 border border-white/10 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-32 h-32" />
                 </div>
                 <div className="w-14 h-14 rounded-2xl bg-primary-red flex items-center justify-center shadow-xl shrink-0">
                    <TrendingUp className="w-6 h-6" />
                 </div>
                 <div className="relative z-10">
                    <h5 className="text-lg font-black uppercase tracking-tighter mb-2 leading-none">Personalized Market Alerts</h5>
                    <p className="text-[13px] font-bold text-gray-400 uppercase leading-relaxed tracking-wider mb-6">Receive specialized notifications tailored to your branch preferences and bid history.</p>
                    <Link href="/dashboard/preferences" className="text-[10px] font-black text-primary-red uppercase tracking-widest underline underline-offset-4 decoration-2">GO TO PREFERENCES</Link>
                 </div>
            </div>

            <div className="p-10 bg-white border border-neutral-grey rounded-3xl shadow-lg flex items-start gap-8 group">
                 <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm shrink-0 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Gavel className="w-6 h-6" />
                 </div>
                 <div>
                    <h5 className="text-lg font-black text-[#333333] uppercase tracking-tighter mb-2 leading-none">Ready to Bid?</h5>
                    <p className="text-[13px] font-bold text-gray-500 uppercase leading-relaxed tracking-wider mb-6">Access our live auction network 24/7 with the most advanced bidding technology in the industry.</p>
                    <Link href="/auctions" className="text-[10px] font-black text-primary-red uppercase tracking-widest underline underline-offset-4 decoration-2">EXPLORE CALENDAR</Link>
                 </div>
            </div>
      </div>
    </DashboardShell>
  );
}
