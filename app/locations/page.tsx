'use client'

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Search, 
  Navigation as NavIcon, 
  ChevronRight,
  Printer,
  Globe,
  Truck
} from 'lucide-react';
import Link from 'next/link';

const LOCATIONS = [
  {
    id: 1,
    name: "BestOffer Chicago North",
    address: "123 North Ave, Chicago, IL 60601",
    phone: "(312) 555-0100",
    email: "chicago.north@bestoffer.com",
    manager: "Michael Anderson",
    nextAuction: "Tomorrow @ 10:00 AM CST",
    hours: "Mon-Fri: 8:00 AM - 5:00 PM",
    distance: "5.2 miles",
    coordinates: { lat: 41.8781, lng: -87.6298 },
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "BestOffer Dallas Central",
    address: "456 Central Expwy, Dallas, TX 75201",
    phone: "(214) 555-0200",
    email: "dallas.central@bestoffer.com",
    manager: "Sarah Jenkins",
    nextAuction: "Wed, Oct 25 @ 9:00 AM CST",
    hours: "Mon-Fri: 8:00 AM - 4:30 PM",
    distance: "12.8 miles",
    coordinates: { lat: 32.7767, lng: -96.7970 },
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "BestOffer Miami Port",
    address: "789 Port Blvd, Miami, FL 33101",
    phone: "(305) 555-0300",
    email: "miami.port@bestoffer.com",
    manager: "Carlos Rodriguez",
    nextAuction: "Live Now",
    hours: "Mon-Fri: 7:30 AM - 5:00 PM",
    distance: "2.1 miles",
    coordinates: { lat: 25.7617, lng: -80.1918 },
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "BestOffer Phoenix Desert",
    address: "321 Desert Rd, Phoenix, AZ 85001",
    phone: "(602) 555-0400",
    email: "phoenix.desert@bestoffer.com",
    manager: "David Thompson",
    nextAuction: "Thu, Oct 26 @ 11:30 AM MST",
    hours: "Mon-Fri: 7:00 AM - 4:00 PM",
    distance: "8.5 miles",
    coordinates: { lat: 33.4484, lng: -112.0740 },
    image: "https://images.unsplash.com/photo-1541888941257-2342930263f0?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function LocationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const filteredLocations = LOCATIONS.filter(loc => 
    loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    loc.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans">
      <Navigation />
      
      <main className="container mx-auto px-10 py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl px-6 border-l-4 border-primary-red">
                <h1 className="text-5xl font-black text-[#333333] uppercase tracking-tighter mb-4 leading-none">
                    Our Global <span className="text-primary-red italic">Network</span>
                </h1>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
                    With over 200 state-of-the-art branch facilities worldwide, BestOffer provides unmatched coverage and vehicle logistics support.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-xl border border-neutral-grey shadow-xl shadow-gray-200/50">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search by Zip, City or State" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 focus:border-primary-red outline-none text-[12px] font-bold text-gray-700 transition-all rounded-lg"
                    />
                </div>
                <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`px-6 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'list' ? 'bg-white text-primary-red shadow-md' : 'text-gray-500 hover:text-primary-red'}`}
                    >
                        List View
                    </button>
                    <button 
                        onClick={() => setViewMode('map')}
                        className={`px-6 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'map' ? 'bg-white text-primary-red shadow-md' : 'text-gray-500 hover:text-primary-red'}`}
                    >
                        Map View
                    </button>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
                {filteredLocations.map((loc, index) => (
                    <motion.div
                        layout
                        key={loc.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: index * 0.05 }}
                        className="group bg-white rounded-2xl border border-neutral-grey shadow-lg overflow-hidden flex flex-col sm:flex-row hover:shadow-2xl hover:-translate-y-1 transition-all"
                    >
                        {/* Image Section */}
                        <div className="w-full sm:w-56 h-48 sm:h-auto relative overflow-hidden bg-gray-100">
                            <img 
                                src={loc.image} 
                                alt={loc.name} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:hidden" />
                            <div className="absolute top-4 left-4 sm:hidden">
                                <span className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest ${loc.nextAuction.includes('Live') ? 'bg-primary-red text-white animate-pulse' : 'bg-white text-gray-900'}`}>
                                    {loc.nextAuction}
                                </span>
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="flex-1 p-8 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter leading-none group-hover:text-primary-red transition-colors">
                                        {loc.name}
                                    </h3>
                                    <div className="hidden sm:block">
                                        <span className={`px-3 py-1 rounded border text-[9px] font-black uppercase tracking-widest ${loc.nextAuction.includes('Live') ? 'bg-red-50 text-primary-red border-primary-red animate-pulse' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                                            Next Auction: {loc.nextAuction}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 mb-6">
                                    <MapPin className="w-4 h-4 text-primary-red shrink-0" />
                                    <p className="text-[12px] font-bold text-gray-500 uppercase tracking-wide leading-relaxed">
                                        {loc.address}
                                        <span className="ml-3 text-primary-red font-black">• {loc.distance}</span>
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                    <div className="space-y-3">
                                        <p className="text-[11px] font-black text-[#333333] flex items-center gap-2 uppercase tracking-widest">
                                            <Phone className="w-3.5 h-3.5 text-gray-400" /> {loc.phone}
                                        </p>
                                        <p className="text-[11px] font-black text-[#333333] flex items-center gap-2 uppercase tracking-widest lowercase">
                                            <Mail className="w-3.5 h-3.5 text-gray-400" /> {loc.email}
                                        </p>
                                    </div>
                                    <div className="space-y-3">
                                        <p className="text-[11px] font-black text-[#333333] flex items-center gap-2 uppercase tracking-widest">
                                            <Clock className="w-3.5 h-3.5 text-gray-400" /> {loc.hours}
                                        </p>
                                        <p className="text-[11px] font-black text-primary-red flex items-center gap-2 uppercase tracking-widest">
                                            <NavIcon className="w-3.5 h-3.5" /> <span className="underline underline-offset-4 decoration-2">Get Directions</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full border-2 border-primary-red/20 overflow-hidden bg-gray-50 flex items-center justify-center">
                                         <span className="text-[10px] font-black text-primary-red">{loc.manager.split(' ').map(n=>n[0]).join('')}</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Branch Manager</p>
                                        <p className="text-[11px] font-black text-[#333333] uppercase">{loc.manager}</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-3 bg-gray-50 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-100 transition-all shadow-sm">
                                        <Printer className="w-4 h-4" />
                                    </button>
                                    <Link href={`/vehicles?location=${loc.id}`} className="flex items-center gap-2 px-6 py-3 bg-primary-red text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl shadow-red-200/50 hover:brightness-110 transition-all">
                                        View Inventory <ChevronRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            {filteredLocations.length === 0 && (
                <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <MapPin className="w-10 h-10 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest">No locations found matching your search.</h3>
                    <button 
                        onClick={() => setSearchQuery("")}
                        className="mt-6 text-primary-red font-black uppercase tracking-widest text-[11px] underline underline-offset-4"
                    >
                        Reset Filters
                    </button>
                </div>
            )}
        </div>

        {/* Global Stats Footer */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 bg-[#1A1A1A] rounded-3xl p-16 text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 p-10 opacity-5 grayscale invert">
                <Globe className="w-64 h-64" />
            </div>
            <div className="space-y-4">
                <h4 className="text-[11px] font-black text-primary-red uppercase tracking-[0.4em] mb-4">Coverage</h4>
                <div className="text-4xl font-black italic tracking-tighter">UNMATCHED COAST-TO-COAST REACH.</div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                    Over 200 sites ready to facilitate your vehicle purchase and transport.
                </p>
            </div>
            <div className="space-y-8 flex flex-col justify-center border-l-2 border-white/10 pl-12">
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                        <Truck className="w-6 h-6 text-primary-red" />
                    </div>
                    <div>
                        <div className="text-2xl font-black">24-48 HOUR</div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Standard Transport</div>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                        <NavIcon className="w-6 h-6 text-primary-red" />
                    </div>
                    <div>
                        <div className="text-2xl font-black">GPS ENABLED</div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Yard Operations</div>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center">
                <Link href="/auth/register" className="bg-white text-[#1A1A1A] px-14 py-6 text-[12px] font-black uppercase tracking-[0.2em] rounded shadow-2xl hover:brightness-110 active:scale-95 transition-all w-full text-center">
                    Become a Buyer Today
                </Link>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
