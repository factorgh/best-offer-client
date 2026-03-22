"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Search,
  Check,
  TrendingUp,
  MapPin,
  ChevronDown,
  Eye,
  Heart,
  ArrowRight,
  Gavel
} from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Vehicle } from "@/types/vehicle";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const VEHICLES: Vehicle[] = [
  {
    id: "1",
    year: 2022,
    make: "Honda",
    model: "Accord",
    trim: "Sport 2.0T",
    odometer: 28450,
    titleType: "Clean",
    primaryDamage: "Front End",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 14200,
    buyNow: 18500,
    bidCount: 23,
    endDate: "2h 44m",
    location: "Los Angeles",
    state: "CA",
    // Honda Accord — clean sedan shot
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "38429104",
    stockNumber: "STK-99281",
    vinSnippet: "1HGCY...",
    lane: "A",
    runNumber: "001",
    acv: 24500,
    estRepairCost: 8200,
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "2.0L Turbo I4",
    color: "Sonic Gray",
    driveType: "FWD",
  },
  {
    id: "2",
    year: 2021,
    make: "Ford",
    model: "F-150",
    trim: "XLT SuperCrew",
    odometer: 54820,
    titleType: "Salvage",
    primaryDamage: "Side Impact",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 19800,
    buyNow: null,
    bidCount: 41,
    endDate: "5h 12m",
    location: "Dallas",
    state: "TX",
    // Ford F-150 pickup truck — proper truck shot
    img: "https://images.unsplash.com/photo-1589824823540-96d51ff7eb55?w=700&q=80",
    isLive: true,
    isFeatured: false,
    isHot: true,
    lotNumber: "29304851",
    stockNumber: "STK-11203",
    vinSnippet: "1FTEW...",
    lane: "B",
    runNumber: "042",
    acv: 32000,
    estRepairCost: 11500,
    highlights: ["Run & Drive", "Hot Item"],
    engine: "3.5L EcoBoost V6",
    color: "Iconic Silver",
    driveType: "4WD",
  },
  {
    id: "4",
    year: 2022,
    make: "Tesla",
    model: "Model 3",
    trim: "Long Range AWD",
    odometer: 19300,
    titleType: "Salvage",
    primaryDamage: "Minor Dent/Scratches",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Electric",
    currentBid: 28900,
    buyNow: 35000,
    bidCount: 56,
    endDate: "3h 58m",
    location: "Los Angeles",
    state: "CA",
    // Tesla Model 3 — actual Tesla photo
    img: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "55829104",
    stockNumber: "STK-55829",
    vinSnippet: "5YJ3E...",
    lane: "A",
    runNumber: "088",
    acv: 48000,
    estRepairCost: 9000,
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "Dual Motor Electric",
    color: "Pearl White",
    driveType: "AWD",
  }
];

const HERO_SLIDES = [
  {
    title: "Discover New Gov Auctions Inventory",
    subtitle: "Find the latest Gov Auctions vehicles under the Auctions drop-down menu. Pre-register at GSAfleet.gov and upgrade for free.",
    btnText: "View Inventory",
    // Government fleet / auction lot — rows of vehicles
    img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1600&q=80",
    color: "bg-action-gold text-black",
  },
  {
    title: "Electric Vehicle Auctions Expansion",
    subtitle: "Specialized salvage and clean title EV inventory from top manufacturers. Technical inspection reports available for every lot.",
    btnText: "Explore EVs",
    // Tesla / EV charging — electric vehicle hero
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
    color: "bg-primary-red text-white",
  },
  {
    title: "Premium SUV & Luxury Inventory",
    subtitle: "Discover high-line SUVs and luxury vehicles from insurance partners nationwide. New arrivals added daily.",
    btnText: "Browse Luxury",
    // Luxury SUV side profile shot
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1600&q=80",
    color: "bg-white text-black",
  },
  {
    title: "Heavy Duty Truck & Fleet Sales",
    subtitle: "Professional grade trucks, vans, and fleet vehicles. Perfect for commercial buyers and specialized rebuilders.",
    btnText: "View Trucks",
    // Heavy duty pickup / work truck
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&q=80",
    color: "bg-action-gold text-black",
  },
  {
    title: "Classic & Specialty Car Auctions",
    subtitle: "Rare finds and restoration projects for enthusiasts. Antique, classic, and high-performance specialty vehicles.",
    btnText: "Find a Classic",
    // Classic muscle car / vintage car
    img: "https://images.unsplash.com/photo-1548103150-3aeb8ad21e97?w=1600&q=80",
    color: "bg-action-gold",
  }
];

// Corporate section images — purpose-matched
const CORPORATE_CARDS = [
  {
    title: "Wide Inventory",
    // Large dealer lot with many vehicles
    img: "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?w=800&q=80",
  },
  {
    title: "Safe & Secure",
    // Car key / security / paperwork concept
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
  },
  {
    title: "Global Logistics",
    // Car carrier / transport logistics
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
];

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function VehicleCard({ v, index }: { v: Vehicle; index: number }) {
  const [saved, setSaved] = useState(false);
  return (
    <FadeUp delay={Math.min(index * 0.05, 0.3)}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="group relative rounded-lg border border-border-subtle bg-card overflow-hidden hover:border-primary-red/30 transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div className="relative h-48 overflow-hidden bg-neutral-grey">
          <img
            src={v.img}
            alt={`${v.year} ${v.make} ${v.model}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {v.isLive && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/90 text-primary-red text-[9px] font-black uppercase tracking-wider shadow-sm border border-primary-red/10">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-red animate-pulse" />
                Live Now
              </span>
            )}
            {v.isHot && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary-red text-white text-[9px] font-black uppercase tracking-wider shadow-sm">
                🔥 Hot
              </span>
            )}
          </div>
          <button
            onClick={() => setSaved(!saved)}
            className="absolute top-2 right-2 p-1.5 rounded bg-white/80 hover:bg-white text-gray-500 hover:text-primary-red transition-all shadow-sm"
          >
            <Heart className={`w-3.5 h-3.5 ${saved ? "fill-primary-red text-primary-red" : ""}`} />
          </button>
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-black text-sm uppercase tracking-tight text-foreground line-clamp-1">
              {v.year} {v.make} {v.model}
            </h3>
            <span className="text-[10px] font-bold text-gray-400 font-mono">#{v.stockNumber.split('-')[1]}</span>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase mb-3 tracking-tighter">{v.trim}</p>

          <div className="grid grid-cols-2 gap-x-3 gap-y-2 mb-4 text-[10px]">
            <div className="flex flex-col">
              <span className="text-gray-400 font-bold uppercase tracking-tighter">Odometer</span>
              <span className="font-black text-foreground">{v.odometer.toLocaleString()} mi</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-400 font-bold uppercase tracking-tighter">Damage</span>
              <span className="font-black text-primary-red">{v.primaryDamage}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Current Bid</p>
              <p className="text-xl font-black text-foreground leading-none">${v.currentBid.toLocaleString()}</p>
            </div>
            <button className="bg-action-gold text-black px-4 py-2 rounded font-black text-[11px] uppercase tracking-wider hover:brightness-95 transition-all shadow-sm">
              View Lot
            </button>
          </div>
        </div>
      </motion.div>
    </FadeUp>
  );
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sellingTab, setSellingTab] = useState(false);

  return (
    <div className="min-h-screen bg-white text-foreground selection:bg-primary-red/20 font-sans flex flex-col">
      <Navigation />

      {/* Hero Slider Section */}
      <section className="relative overflow-hidden min-h-[500px] lg:h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[currentSlide].img}
              className="w-full h-full object-cover object-center"
              alt={HERO_SLIDES[currentSlide].title}
            />
            <div className="absolute inset-0 bg-black/40" />
          </motion.div>
        </AnimatePresence>

        <div className="container mx-auto px-6 relative h-full z-10 flex flex-col justify-center">
          <div className="max-w-2xl bg-white/5 backdrop-blur-sm p-6 lg:p-8 rounded border border-white/10">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 tracking-tight drop-shadow-lg uppercase italic">
              {HERO_SLIDES[currentSlide].title}
            </h1>
            <p className="text-base sm:text-xl text-white/90 mb-10 font-bold max-w-xl leading-relaxed drop-shadow-md">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/vehicles"
                className={`inline-flex items-center gap-3 ${HERO_SLIDES[currentSlide].color} px-10 py-5 rounded font-black text-sm uppercase tracking-widest hover:brightness-105 transition-all shadow-xl group`}
              >
                {HERO_SLIDES[currentSlide].btnText}
                <TrendingUp className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Slider Navigation Arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/10 hover:bg-white text-white hover:text-black rounded transition-all backdrop-blur-sm shadow-xl"
          >
            <ChevronDown className="w-8 h-8 rotate-90" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/10 hover:bg-white text-white hover:text-black rounded transition-all backdrop-blur-sm shadow-xl"
          >
            <ChevronDown className="w-8 h-8 -rotate-90" />
          </button>

          {/* Bottom Tabs */}
          <div className="absolute bottom-0 left-0 right-0 lg:left-6 lg:right-6 flex flex-col sm:flex-row">
            <button
              onClick={() => setSellingTab(false)}
              className={`flex-1 px-6 lg:px-12 py-4 lg:py-6 text-[9px] lg:text-[10px] font-black uppercase tracking-widest transition-all border-t-4 sm:border-t-0 sm:border-r ${!sellingTab ? "bg-white text-primary-red border-primary-red" : "bg-neutral-grey/20 text-white border-transparent hover:bg-white/10"}`}
            >
              Buying from Best Offer
            </button>
            <button
              onClick={() => setSellingTab(true)}
              className={`flex-1 px-6 lg:px-12 py-4 lg:py-6 text-[9px] lg:text-[10px] font-black uppercase tracking-widest transition-all border-t-4 sm:border-t-0 ${sellingTab ? "bg-white text-primary-red border-primary-red" : "bg-neutral-grey/20 text-white border-transparent hover:bg-white/10"}`}
            >
              Selling with Best Offer
            </button>
          </div>
        </div>
      </section>

      {/* Trending Inventory */}
      <section className="bg-white py-20 border-b border-border-subtle">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-foreground">
              Trending <span className="text-primary-red">Inventory</span>
            </h2>
            <Link href="/vehicles" className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-primary-red transition-colors flex items-center gap-2">View All Makes <TrendingUp className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-10 gap-x-6">
            {[
              "Acura", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet",
              "Chrysler", "Dodge", "Ford", "GMC", "Honda", "Hyundai",
              "Jeep", "KIA", "Lexus", "Mercedes-Benz", "Nissan", "Toyota"
            ].map(make => (
              <Link key={make} href={`/vehicles?make=${make}`} className="group flex flex-col items-center p-6 rounded-xl hover:bg-neutral-grey/20 transition-all border-2 border-transparent hover:border-primary-red/10">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-primary-red text-center">{make}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Buy Now Section */}
      <section className="py-20 bg-neutral-grey/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-foreground">
              Upcoming <span className="text-primary-red">Buy Now</span>
            </h2>
            <Link href="/vehicles?buyNow=all" className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-primary-red transition-colors">See All Buy Now →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {VEHICLES.slice(0, 3).map((v, i) => (
              <VehicleCard key={v.id} v={v} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Section */}
      <section className="py-24 bg-white border-t border-border-subtle">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-foreground mb-8">
              Buying with Best Offer Auction: <span className="text-primary-red">Online Auto Auctions</span>
            </h2>
            <p className="text-gray-500 font-bold text-lg leading-relaxed uppercase tracking-wide">
              We are driving a new automotive experience with our online salvage car auctions. Built on technology and backed by expertise.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {CORPORATE_CARDS.map(item => (
              <div key={item.title} className="group cursor-pointer">
                <div className="relative h-72 rounded-2xl overflow-hidden mb-6 shadow-xl border-4 border-white group-hover:border-primary-red transition-all duration-500">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:opacity-0" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-widest text-center text-foreground group-hover:text-primary-red transition-colors">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}