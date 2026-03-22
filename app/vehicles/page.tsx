"use client";

import { useState } from "react";
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronRight, 
  Grid, 
  List, 
  Camera, 
  HelpCircle,
  Clock,
  MapPin,
  TrendingUp,
  RotateCcw,
  SlidersHorizontal,
  Check,
  Heart
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Vehicle } from "@/types/vehicle";

// ─── Constants ────────────────────────────────────────────────────────────────
const FILTER_PILLS = [
  "Hurricane Vehicles", "Clear Title", "Run & Drive", "Salvage Title", "Auction Today",
  "Auction Tomorrow", "Timed Auctions", "Gov Auctions", "Available to Public", 
  "Rental Vehicles", "Dream Rides", "Electric Vehicles", "High Value", "Classic"
];

const VEHICLE_MOCK: Vehicle[] = [
  {
    id: "1",
    year: 2026,
    make: "ARCTIC CAT",
    model: "ZR 8000",
    trim: "Base",
    odometer: 1,
    titleType: "Clean",
    primaryDamage: "Collision",
    runAndDrive: false,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 0,
    buyNow: null,
    bidCount: 0,
    endDate: "Tue Mar 24, 11am CDT",
    location: "Rice, MN",
    state: "MN",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
    isLive: false,
    isFeatured: false,
    isHot: false,
    lotNumber: "44519986",
    stockNumber: "STK-44519",
    vinSnippet: "4UF1S2JH6TT******",
    lane: "B",
    runNumber: "001",
    acv: 22478,
    estRepairCost: 0,
    highlights: ["Inoperable Digital Dash", "Stationary"],
    engine: "800cc",
    color: "Black",
    driveType: "Belt",
  },
  {
    id: "2",
    year: 2026,
    make: "HISENT",
    model: "E BIKE",
    trim: "Base",
    odometer: 1,
    titleType: "Salvage",
    primaryDamage: "Collision",
    runAndDrive: false,
    keysAvailable: true,
    fuelType: "Electric",
    currentBid: 0,
    buyNow: null,
    bidCount: 0,
    endDate: "Tue Mar 24, 11am CDT",
    location: "Lake City, GA",
    state: "GA",
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500&q=80",
    isLive: false,
    isFeatured: false,
    isHot: false,
    lotNumber: "44413655",
    stockNumber: "STK-44413",
    vinSnippet: "370622405******",
    lane: "A",
    runNumber: "025",
    acv: 14052,
    estRepairCost: 0,
    highlights: ["Not Required/Exempt"],
    engine: "Electric",
    color: "White",
    driveType: "Hub",
  }
];

// ─── Components ───────────────────────────────────────────────────────────────

function ImagePopUp({ src, x, y, visible }: { src: string; x: number; y: number; visible: boolean }) {
  if (!visible) return null;
  return (
    <div 
      className="hidden lg:block fixed z-[999] pointer-events-none shadow-2xl rounded-lg overflow-hidden border-2 border-white bg-white animate-in zoom-in-95 duration-200"
      style={{ 
        left: x + 20, 
        top: y - 100,
        width: '400px',
        aspectRatio: '16/9'
      }}
    >
      <img src={src} alt="Preview" className="w-full h-full object-cover" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-red" />
    </div>
  );
}

function FilterAccordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [isOpen, setIsOpen] = useState(open);
  return (
    <div className="border-b border-neutral-grey">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 group"
      >
        <span className="text-[10px] font-black uppercase tracking-widest text-[#333333] group-hover:text-primary-red transition-all">{title}</span>
        {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-primary-red" /> : <ChevronRight className="w-3.5 h-3.5 text-gray-300" />}
      </button>
      {isOpen && <div className="pb-6 animate-in fade-in slide-in-from-top-1 duration-200">{children}</div>}
    </div>
  );
}

function VehicleRow({ v }: { v: Vehicle }) {
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0, visible: false });

  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 p-4 lg:p-6 bg-white border-b border-neutral-grey hover:bg-neutral-grey/10 transition-all group/container">
      {/* Left Column: Image & Select */}
      <div className="flex flex-col gap-3 w-full lg:w-52 shrink-0">
          <div className="flex items-center gap-3 mb-1 lg:mb-2">
            <div className="w-5 h-5 border border-gray-300 flex items-center justify-center rounded-sm hover:border-primary-red transition-colors cursor-pointer group">
               <Check className="w-3.5 h-3.5 text-transparent group-hover:text-gray-100" />
            </div>
            <Heart className="w-4 h-4 text-gray-300 hover:text-primary-red transition-colors cursor-pointer" />
          </div>
          <div 
            className="relative aspect-[4/3] bg-neutral-grey rounded border border-border-subtle overflow-hidden cursor-zoom-in"
            onMouseMove={(e) => setHoverPos({ x: e.clientX, y: e.clientY, visible: true })}
            onMouseLeave={() => setHoverPos({ ...hoverPos, visible: false })}
          >
            <img src={v.img} alt={v.model} className="w-full h-full object-cover" />
            <ImagePopUp src={v.img} x={hoverPos.x} y={hoverPos.y} visible={hoverPos.visible} />
          </div>
          <button className="w-full py-2 border border-border-subtle text-[10px] font-black uppercase tracking-widest text-gray-600 hover:bg-white transition-all rounded-sm flex items-center justify-center gap-2">
            <Camera className="w-3.5 h-3.5" />
            View All Images
          </button>
      </div>

      {/* Middle Content Columns */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* Description Section */}
          <div className="flex-1 w-full lg:max-w-[280px]">
             <Link href={`/lot/${v.lotNumber}`} className="text-sm font-black text-primary-red hover:underline uppercase block mb-3 border-b-2 border-transparent hover:border-primary-red/20 transition-all leading-tight">
                {v.year} {v.make} {v.model} {v.trim}
             </Link>
             <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                <div className="space-y-1">
                    <p>Stock #: <span className="text-[#333333] font-black">{v.lotNumber}</span></p>
                    <p>Bill of Sale</p>
                    <p>Hail</p>
                    <p>Other</p>
                    <span className="inline-block mt-2 bg-neutral-grey px-2 py-0.5 rounded text-[8px] font-black uppercase text-gray-500 border border-border-subtle">Public</span>
                </div>
                <div className="space-y-1 text-right">
                    <p className="text-[#333333] font-black">{v.odometer.toLocaleString()} mi</p>
                    <p className="text-[#333333]">Key Available</p>
                </div>
             </div>
          </div>

          {/* Condition / Technical Section */}
          <div className="flex-1 max-w-[180px]">
             <div className="space-y-1 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                <p className="text-[#333333] font-black mb-3">Condition</p>
                <div className="space-y-1.5 pt-1">
                   <p>3.6L V-6 DI DOHC...</p>
                   <p>Gasoline</p>
                   <p>6 Cyl</p>
                   <p>VIN: <span className="text-primary-red/80">{v.vinSnippet}</span></p>
                </div>
             </div>
          </div>

          {/* Sale Info Section */}
          <div className="flex-1 max-w-[200px]">
             <div className="space-y-1 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                <p className="text-[#333333] font-black mb-3">Sale Info</p>
                <div className="space-y-1.5 pt-1">
                   <Link href="#" className="text-primary-red hover:underline block underline-offset-2">Gov Auctions Zone 3</Link>
                   <div className="flex items-center gap-2 py-0.5">
                      <span className="bg-primary-red/5 text-primary-red px-2 py-0.5 rounded border border-primary-red/10 text-[8px] font-black uppercase">Offsite</span>
                      <span className="text-[#333333]">Colorado Springs, CO</span>
                   </div>
                   <p>TBD</p>
                   <p className="text-[9px]">Market: IAA United States</p>
                   <p className="text-[#333333] font-black mt-2">ACV: <span className="text-gray-400">$22,478 USD</span></p>
                </div>
             </div>
          </div>

          {/* Auction / Status Section */}
          <div className="w-full lg:w-48 flex flex-col lg:items-end shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-neutral-grey">
             <div className="text-left lg:text-right mb-4">
                <p className="text-[10px] font-black text-[#333333] uppercase leading-none mb-1">Thu Mar 19, 1pm CDT</p>
                <Link href="#" className="text-[9px] font-bold text-primary-red uppercase hover:underline">View Sale List</Link>
             </div>
             <button className="w-full py-3 bg-white border border-border-subtle text-primary-red hover:bg-primary-red hover:text-white transition-all font-black text-[11px] uppercase tracking-widest rounded shadow-sm hover:shadow-lg mb-3">
                Pre-Bid
             </button>
             <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-left lg:text-right">
                Lot #: <span className="text-[#333333]">{v.lotNumber}</span>
             </div>
          </div>
      </div>
    </div>
  );
}

export default function VehiclesPage() {
  const [activePills, setActivePills] = useState<string[]>(["Clear Title"]);

  const togglePill = (p: string) => {
    setActivePills(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex flex-col font-sans">
      <Navigation />

      {/* Sub-header Filter Content */}
      <div className="bg-white border-b border-neutral-grey pt-6 pb-2">
         <div className="container mx-auto px-6">
            <div className="flex items-center justify-between mb-4">
               <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-2">Featured Filters</span>
                  {FILTER_PILLS.map(p => (
                    <button 
                      key={p} 
                      onClick={() => togglePill(p)}
                      className={`px-5 py-2 whitespace-nowrap text-[10px] font-black uppercase tracking-widest border transition-all rounded ${activePills.includes(p) ? 'border-primary-red text-primary-red bg-primary-red/5' : 'border-neutral-grey text-gray-500 hover:border-gray-300'}`}
                    >
                      {p}
                    </button>
                  ))}
               </div>
               <button className="p-2 text-gray-400 flex items-center gap-2 text-[10px] font-black hover:text-primary-red transition-all">
                  <ChevronRight className="w-4 h-4" />
               </button>
            </div>
            
            <div className="flex items-center justify-end py-2">
               <button className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase hover:text-primary-red transition-all">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Page Help
               </button>
            </div>
         </div>
      </div>

      <main className="flex-1 flex flex-col lg:flex-row container mx-auto px-4 lg:px-6 py-6 lg:py-8 gap-6 lg:gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-72 shrink-0 space-y-2">
           <div className="bg-white border border-border-subtle p-6 rounded shadow-sm">
              <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-3">
                    <SlidersHorizontal className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-black uppercase tracking-widest">Filters</span>
                 </div>
                 <button className="text-[14px] text-gray-400 rotate-180 hover:text-primary-red"><ChevronRight className="w-4 h-4" /></button>
              </div>

              {/* Active Filters Panel */}
              <div className="mb-8 p-4 bg-neutral-grey rounded border border-border-subtle">
                 <div className="flex items-center gap-2 p-2 bg-white rounded border border-border-subtle mb-3">
                    <span className="text-[10px] font-bold text-gray-600 uppercase flex-1">Rec Rides</span>
                    <button className="text-gray-400 hover:text-primary-red"><RotateCcw className="w-3.5 h-3.5" /></button>
                 </div>
                 <button className="text-[10px] font-black uppercase tracking-widest text-[#333333] border-b-2 border-primary-red/20 pb-0.5 hover:border-primary-red transition-all">Clear All Filters</button>
              </div>

              {/* Filter Categories */}
              <div className="flex items-center justify-between py-4 border-b border-neutral-grey text-[10px] font-black uppercase text-gray-400">
                 <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Vehicle Filters
                 </div>
                 <span>Collapse</span>
              </div>

              <FilterAccordion title="New Inventory" open={true}>
                 <p className="text-[10px] font-bold text-gray-400 uppercase">Search by days added...</p>
              </FilterAccordion>
              
              <FilterAccordion title="Year" open={true}>
                 <div className="flex items-center gap-3">
                    <input type="text" placeholder="1900" className="w-full px-3 py-2 bg-white border border-border-subtle text-xs rounded-sm outline-none focus:border-primary-red font-bold" />
                    <span className="text-xs font-bold text-gray-400">to</span>
                    <input type="text" placeholder="2027" className="w-full px-3 py-2 bg-white border border-border-subtle text-xs rounded-sm outline-none focus:border-primary-red font-bold" />
                 </div>
                 <div className="h-0.5 bg-neutral-grey my-6 relative">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border border-primary-red rounded-full shadow-sm" />
                    <div className="absolute left-full top-1/2 -translate-y-1/2 -translate-x-full w-3 h-3 bg-white border border-primary-red rounded-full shadow-sm" />
                 </div>
                 <button className="w-full py-2.5 bg-neutral-grey text-[10px] font-black uppercase tracking-widest text-gray-500 border border-border-subtle rounded-sm hover:brightness-95 transition-all">Apply Year</button>
              </FilterAccordion>

              <FilterAccordion title="Vehicle Type" open={true}>
                 <div className="space-y-3">
                    {[
                      { name: "Automobiles", count: "189,469" },
                      { name: "Boats", count: "2" },
                      { name: "Buses", count: "70" },
                      { name: "Classics", count: "2,193" },
                      { name: "Equipment", count: "259" },
                      { name: "Fleet Vehicles", count: "3,278" }
                    ].map(type => (
                      <div key={type.name} className="flex items-center gap-3 group cursor-pointer">
                         <div className="w-4 h-4 border border-gray-300 rounded-sm hover:border-primary-red transition-all" />
                         <span className="text-[11px] font-bold text-gray-600 group-hover:text-primary-red transition-all flex-1">{type.name}</span>
                         <span className="text-[10px] text-gray-400 font-bold">({type.count})</span>
                      </div>
                    ))}
                 </div>
              </FilterAccordion>

              <FilterAccordion title="Vehicle SubType">
                 <div className="space-y-3">
                    <div className="flex items-center gap-3 group cursor-pointer text-gray-400 italic">
                       <span className="text-[10px] uppercase">No active subcategories</span>
                    </div>
                 </div>
              </FilterAccordion>

              <FilterAccordion title="Odometer" open={false}>
                 <div className="space-y-3">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-4 h-4 border border-gray-300 rounded-sm" />
                        <span className="text-[11px] font-bold text-gray-600">0 - 50,000 mi</span>
                    </div>
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-4 h-4 border border-gray-300 rounded-sm" />
                        <span className="text-[11px] font-bold text-gray-600">50,001 - 100,000 mi</span>
                    </div>
                 </div>
              </FilterAccordion>

              <FilterAccordion title="Start Code">
                 <div className="space-y-3">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-4 h-4 border border-gray-300 rounded-sm" />
                        <span className="text-[11px] font-bold text-gray-600">Starts</span>
                    </div>
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-4 h-4 border border-gray-300 rounded-sm" />
                        <span className="text-[11px] font-bold text-gray-600">Stationary</span>
                    </div>
                 </div>
              </FilterAccordion>
           </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white rounded border border-border-subtle shadow-sm overflow-hidden min-h-[500px] lg:min-h-[1000px]">
           {/* Top Stats Strip */}
           <div className="flex flex-col sm:flex-row items-center justify-between p-6 border-b border-neutral-grey bg-white">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#333333] mb-4 sm:mb-0">313 Vehicles</span>
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 w-full sm:w-auto">
                 <div className="flex items-center gap-3 w-full sm:w-auto">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Sort By</span>
                    <select className="flex-1 sm:flex-none px-4 py-2.5 border border-border-subtle rounded text-[11px] font-bold uppercase tracking-wider outline-none focus:border-primary-red min-w-[160px] sm:min-w-[200px]">
                       <option>Multiple Sorts Selected</option>
                       <option>Ending Soonest</option>
                       <option>High to Low</option>
                    </select>
                 </div>
                 <div className="flex items-center gap-3 w-full sm:w-auto">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Items per page</span>
                    <select className="flex-1 sm:flex-none px-4 py-2.5 border border-border-subtle rounded text-[11px] font-bold uppercase tracking-wider outline-none focus:border-primary-red w-full sm:w-32">
                       <option>100</option>
                       <option>50</option>
                       <option>25</option>
                    </select>
                 </div>
              </div>
           </div>

           {/* Table Header Labels - Desktop Only */}
           <div className="hidden lg:flex gap-10 px-6 py-4 bg-neutral-grey/20 border-b border-neutral-grey text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">
              <div className="w-52 flex items-center gap-3"><div className="w-4 h-4 border border-gray-300" /> Watch All</div>
              <div className="flex-1 flex gap-10">
                  <div className="flex-1 max-w-[280px]">Vehicle</div>
                  <div className="flex-1 max-w-[180px]">Condition</div>
                  <div className="flex-1 max-w-[200px]">Sale Info</div>
                  <div className="w-48 text-right">Auction/Status</div>
              </div>
           </div>

           {/* Vehicle List */}
           <div className="divide-y divide-neutral-grey">
              {VEHICLE_MOCK.map(v => <VehicleRow key={v.id} v={v} />)}
           </div>

           <div className="p-12 text-center">
              <button className="text-[10px] font-black uppercase tracking-widest text-gray-400 border border-border-subtle px-12 py-3 rounded hover:bg-neutral-grey transition-all">Load More Vehicles</button>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
