"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Search,
  Filter,
  Grid,
  List,
  Clock,
  TrendingUp,
  MapPin,
  Gauge,
  Fuel,
  Key,
  X,
  Gavel,
  ArrowUpDown,
  SlidersHorizontal,
  RotateCcw,
  Eye,
  Heart,
} from "lucide-react";
import Link from "next/link";
import Navigation from "@/components/Navigation";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  odometer: number;
  titleType: "Clean" | "Salvage" | "Rebuilt" | "Parts Only";
  primaryDamage: string;
  runAndDrive: boolean;
  keysAvailable: boolean;
  fuelType: string;
  currentBid: number;
  buyNow: number | null;
  bidCount: number;
  endDate: string;
  location: string;
  state: string;
  img: string;
  isLive: boolean;
  isFeatured: boolean;
  isHot: boolean;
  lotNumber: string;
  highlights: string[];
  engine: string;
  color: string;
  driveType: string;
}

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
    img: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "A-12345",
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
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80",
    isLive: true,
    isFeatured: false,
    isHot: true,
    lotNumber: "B-67890",
    highlights: ["Run & Drive", "Hot Item"],
    engine: "3.5L EcoBoost V6",
    color: "Iconic Silver",
    driveType: "4WD",
  },
  {
    id: "3",
    year: 2020,
    make: "BMW",
    model: "5 Series",
    trim: "540i xDrive",
    odometer: 38120,
    titleType: "Salvage",
    primaryDamage: "Rear End",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 22500,
    buyNow: 29900,
    bidCount: 18,
    endDate: "1d 3h",
    location: "Chicago",
    state: "IL",
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: false,
    lotNumber: "C-24680",
    highlights: ["Run & Drive", "Buy Now"],
    engine: "3.0L Turbo I6",
    color: "Mineral Grey",
    driveType: "AWD",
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
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "D-13579",
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "Dual Motor Electric",
    color: "Pearl White",
    driveType: "AWD",
  },
  {
    id: "5",
    year: 2019,
    make: "Toyota",
    model: "Camry",
    trim: "XSE V6",
    odometer: 67540,
    titleType: "Clean",
    primaryDamage: "Water/Flood",
    runAndDrive: false,
    keysAvailable: false,
    fuelType: "Gasoline",
    currentBid: 9400,
    buyNow: null,
    bidCount: 12,
    endDate: "6h 22m",
    location: "Miami",
    state: "FL",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700&q=80",
    isLive: true,
    isFeatured: false,
    isHot: false,
    lotNumber: "E-97531",
    highlights: ["Enhanced Vehicle"],
    engine: "3.5L V6",
    color: "Midnight Black",
    driveType: "FWD",
  },
  {
    id: "6",
    year: 2021,
    make: "Chevrolet",
    model: "Silverado",
    trim: "1500 LTZ",
    odometer: 42780,
    titleType: "Salvage",
    primaryDamage: "Front End",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 24600,
    buyNow: 30000,
    bidCount: 29,
    endDate: "2d 1h",
    location: "Houston",
    state: "TX",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700&q=80",
    isLive: true,
    isFeatured: false,
    isHot: false,
    lotNumber: "F-86420",
    highlights: ["Run & Drive", "Buy Now"],
    engine: "5.3L V8",
    color: "Summit White",
    driveType: "4WD",
  },
  {
    id: "7",
    year: 2023,
    make: "Mercedes",
    model: "C-Class",
    trim: "C300 4MATIC",
    odometer: 8900,
    titleType: "Salvage",
    primaryDamage: "Side Impact",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 34500,
    buyNow: 44000,
    bidCount: 67,
    endDate: "4h 15m",
    location: "New York",
    state: "NY",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "G-11223",
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "2.0L Turbo I4",
    color: "Obsidian Black",
    driveType: "AWD",
  },
  {
    id: "8",
    year: 2020,
    make: "Audi",
    model: "Q5",
    trim: "Premium Plus 45",
    odometer: 31450,
    titleType: "Rebuilt",
    primaryDamage: "Hail",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 21800,
    buyNow: null,
    bidCount: 15,
    endDate: "1d 8h",
    location: "Seattle",
    state: "WA",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=700&q=80",
    isLive: false,
    isFeatured: false,
    isHot: false,
    lotNumber: "H-44556",
    highlights: ["Run & Drive"],
    engine: "2.0L Turbo I4",
    color: "Glacier White",
    driveType: "AWD",
  },
  {
    id: "9",
    year: 2021,
    make: "Dodge",
    model: "Charger",
    trim: "Scat Pack 392",
    odometer: 22100,
    titleType: "Salvage",
    primaryDamage: "Rear End",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 32000,
    buyNow: 39500,
    bidCount: 44,
    endDate: "7h 30m",
    location: "Phoenix",
    state: "AZ",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=700&q=80",
    isLive: true,
    isFeatured: false,
    isHot: true,
    lotNumber: "I-77889",
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "6.4L HEMI V8",
    color: "TorRed",
    driveType: "RWD",
  },
  {
    id: "10",
    year: 2022,
    make: "Jeep",
    model: "Grand Cherokee",
    trim: "Overland 4xe",
    odometer: 15670,
    titleType: "Salvage",
    primaryDamage: "Front End",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Hybrid",
    currentBid: 41200,
    buyNow: 52000,
    bidCount: 33,
    endDate: "2h 05m",
    location: "Denver",
    state: "CO",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "J-00112",
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "2.0L Turbo PHEV",
    color: "Diamond Black",
    driveType: "4WD",
  },
  {
    id: "11",
    year: 2019,
    make: "Porsche",
    model: "Cayenne",
    trim: "S Coupe",
    odometer: 44300,
    titleType: "Salvage",
    primaryDamage: "Rollover",
    runAndDrive: false,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 38700,
    buyNow: null,
    bidCount: 21,
    endDate: "3d 2h",
    location: "Atlanta",
    state: "GA",
    img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=700&q=80",
    isLive: false,
    isFeatured: false,
    isHot: false,
    lotNumber: "K-33445",
    highlights: ["Parts Only"],
    engine: "2.9L Biturbo V6",
    color: "Carrara White",
    driveType: "AWD",
  },
  {
    id: "12",
    year: 2023,
    make: "RAM",
    model: "1500",
    trim: "TRX 6.2L",
    odometer: 6200,
    titleType: "Salvage",
    primaryDamage: "Side Impact",
    runAndDrive: true,
    keysAvailable: true,
    fuelType: "Gasoline",
    currentBid: 58000,
    buyNow: 72000,
    bidCount: 89,
    endDate: "1h 20m",
    location: "Nashville",
    state: "TN",
    img: "https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=700&q=80",
    isLive: true,
    isFeatured: true,
    isHot: true,
    lotNumber: "L-55678",
    highlights: ["Run & Drive", "Hot Item", "Buy Now"],
    engine: "6.2L Supercharged V8",
    color: "Billet Silver",
    driveType: "4WD",
  },
];

const MAKES = [
  "All Makes",
  "Honda",
  "Ford",
  "BMW",
  "Tesla",
  "Toyota",
  "Chevrolet",
  "Mercedes",
  "Audi",
  "Dodge",
  "Jeep",
  "Porsche",
  "RAM",
];
const YEARS = ["All Years", "2023", "2022", "2021", "2020", "2019"];
const DAMAGE_TYPES = [
  "All Damage",
  "Front End",
  "Rear End",
  "Side Impact",
  "Hail",
  "Water/Flood",
  "Rollover",
  "Minor Dent/Scratches",
];
const TITLE_TYPES = ["All Titles", "Clean", "Salvage", "Rebuilt", "Parts Only"];
const FUEL_TYPES = ["All Fuels", "Gasoline", "Electric", "Hybrid"];
const SORT_OPTIONS = [
  "Ending Soon",
  "Highest Bid",
  "Lowest Bid",
  "Most Bids",
  "Newest",
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const TITLE_COLORS: Record<string, string> = {
  Clean: "bg-green-500/20 text-green-400 border-green-500/30",
  Salvage: "bg-red-500/20 text-red-400 border-red-500/30",
  Rebuilt: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Parts Only": "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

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
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Vehicle Card (Grid) ──────────────────────────────────────────────────────
function VehicleCard({ v, index }: { v: Vehicle; index: number }) {
  const [saved, setSaved] = useState(false);
  return (
    <FadeUp delay={Math.min(index * 0.06, 0.4)}>
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className="group relative rounded-2xl border border-white/10 bg-[#12121a] overflow-hidden hover:border-amber-400/25 transition-colors duration-300"
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={v.img}
            alt={`${v.year} ${v.make} ${v.model}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-transparent to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {v.isLive && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 border border-green-500/40 text-green-400 text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                LIVE
              </span>
            )}
            {v.isHot && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/80 text-white text-[10px] font-bold uppercase backdrop-blur-sm">
                🔥 HOT
              </span>
            )}
          </div>

          {/* Save button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setSaved(!saved);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 border border-white/10 backdrop-blur-sm hover:border-amber-400/50 transition-colors"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${saved ? "fill-amber-400 text-amber-400" : "text-gray-400"}`}
            />
          </button>

          {/* Timer */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-sm">
            <Clock className="w-3 h-3 text-amber-400" />
            <span className="text-[11px] text-white font-semibold">
              {v.endDate}
            </span>
          </div>

          {/* Location */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-gray-400" />
            <span className="text-[11px] text-gray-300">
              {v.location}, {v.state}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title + lot */}
          <div className="flex items-start justify-between mb-1">
            <h3 className="font-display font-bold text-[1.1rem] text-white uppercase leading-tight flex-1 pr-2">
              {v.year} {v.make} {v.model}
            </h3>
            <span className="text-[10px] text-gray-600 font-mono whitespace-nowrap mt-0.5">
              #{v.lotNumber}
            </span>
          </div>
          <p className="text-gray-500 text-xs mb-3">{v.trim}</p>

          {/* Tags row */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span
              className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${TITLE_COLORS[v.titleType]}`}
            >
              {v.titleType}
            </span>
            <span className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-[10px] font-semibold">
              {v.primaryDamage}
            </span>
            {v.runAndDrive && (
              <span className="px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold">
                R&D
              </span>
            )}
          </div>

          {/* Specs row */}
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <Gauge className="w-3 h-3" />
              {v.odometer.toLocaleString()} mi
            </span>
            <span className="flex items-center gap-1">
              <Fuel className="w-3 h-3" />
              {v.fuelType}
            </span>
            {v.keysAvailable && (
              <span className="flex items-center gap-1">
                <Key className="w-3 h-3 text-amber-400" />
                Key ✓
              </span>
            )}
          </div>

          {/* Bid row */}
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[9px] text-gray-600 uppercase tracking-widest mb-0.5">
                Current Bid
              </p>
              <p className="text-2xl font-black font-display text-amber-400 leading-none">
                ${v.currentBid.toLocaleString()}
              </p>
              <p className="text-[10px] text-gray-600 mt-0.5">
                {v.bidCount} bids
              </p>
            </div>
            {v.buyNow && (
              <div className="text-right">
                <p className="text-[9px] text-gray-600 uppercase tracking-widest mb-0.5">
                  Buy Now
                </p>
                <p className="text-sm font-bold text-gray-300">
                  ${v.buyNow.toLocaleString()}
                </p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-shadow"
            >
              <Gavel className="w-3.5 h-3.5" />
              Place Bid
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="px-3 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-colors"
            >
              <Eye className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </FadeUp>
  );
}

// ─── Vehicle Row (List) ───────────────────────────────────────────────────────
function VehicleRow({ v, index }: { v: Vehicle; index: number }) {
  return (
    <FadeUp delay={Math.min(index * 0.04, 0.3)}>
      <motion.div
        whileHover={{ x: 3 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="group flex gap-5 p-4 rounded-2xl border border-white/10 bg-[#12121a] hover:border-amber-400/20 transition-colors duration-300"
      >
        {/* Image */}
        <div className="relative w-48 h-32 flex-shrink-0 rounded-xl overflow-hidden">
          <img
            src={v.img}
            alt={`${v.year} ${v.make} ${v.model}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#12121a]/30" />
          {v.isLive && (
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 border border-green-500/40 text-green-400 text-[9px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              LIVE
            </div>
          )}
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-white uppercase">
                {v.year} {v.make} {v.model}{" "}
                <span className="text-gray-500 font-normal normal-case text-sm">
                  {v.trim}
                </span>
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                <span
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${TITLE_COLORS[v.titleType]}`}
                >
                  {v.titleType}
                </span>
                <span className="px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-[10px]">
                  {v.primaryDamage}
                </span>
                {v.runAndDrive && (
                  <span className="px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold">
                    R&D ✓
                  </span>
                )}
                {v.isHot && (
                  <span className="px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-[10px] font-bold">
                    🔥 Hot
                  </span>
                )}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-[9px] text-gray-600 uppercase tracking-widest">
                Current Bid
              </p>
              <p className="text-2xl font-black font-display text-amber-400">
                ${v.currentBid.toLocaleString()}
              </p>
              <p className="text-[10px] text-gray-600">{v.bidCount} bids</p>
            </div>
          </div>

          <div className="flex items-center gap-5 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Gauge className="w-3 h-3" />
              {v.odometer.toLocaleString()} mi
            </span>
            <span className="flex items-center gap-1">
              <Fuel className="w-3 h-3" />
              {v.fuelType}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {v.location}, {v.state}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-400" />
              {v.endDate}
            </span>
            {v.keysAvailable && (
              <span className="flex items-center gap-1 text-amber-400">
                <Key className="w-3 h-3" />
                Keys
              </span>
            )}
          </div>
        </div>

        {/* Right actions */}
        <div className="flex flex-col gap-2 flex-shrink-0 justify-center">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold text-sm flex items-center gap-2 shadow-md shadow-amber-500/20"
          >
            <Gavel className="w-4 h-4" />
            Bid Now
          </motion.button>
          {v.buyNow && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-xl border border-white/15 text-gray-300 text-sm font-semibold hover:bg-white/5 transition-colors text-center"
            >
              Buy ${v.buyNow.toLocaleString()}
            </motion.button>
          )}
        </div>
      </motion.div>
    </FadeUp>
  );
}

// ─── Filter Sidebar ───────────────────────────────────────────────────────────
function FilterSidebar({
  filters,
  setFilters,
  onReset,
  count,
  total,
}: {
  filters: {
    make: string;
    year: string;
    title: string;
    damage: string;
    fuel: string;
    runAndDrive: string;
    keys: string;
    buyNow: string;
  };
  setFilters: React.Dispatch<
    React.SetStateAction<{
      make: string;
      year: string;
      title: string;
      damage: string;
      fuel: string;
      runAndDrive: string;
      keys: string;
      buyNow: string;
    }>
  >;
  onReset: () => void;
  count: number;
  total: number;
}) {
  const set = (key: string, val: string) =>
    setFilters({ ...filters, [key]: val });
  const activeCount = Object.values(filters).filter(
    (v) => !v.startsWith("All"),
  ).length;

  const FilterGroup = ({
    label,
    optKey,
    options,
  }: {
    label: string;
    optKey: string;
    options: string[];
  }) => (
    <div className="mb-5">
      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
        {label}
      </label>
      <select
        value={filters[optKey]}
        onChange={(e) => set(optKey, e.target.value)}
        className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-amber-400/50 appearance-none cursor-pointer"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#1a1a2e]">
            {o}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="w-64 flex-shrink-0">
      <div className="sticky top-24 rounded-2xl border border-white/10 bg-[#12121a] p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            <span className="font-display font-bold text-white uppercase tracking-wide text-sm">
              Filters
            </span>
            {activeCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-black">
                {activeCount}
              </span>
            )}
          </div>
          {activeCount > 0 && (
            <button
              onClick={onReset}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-amber-400 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>

        {/* Results count */}
        <div className="mb-5 p-3 rounded-xl bg-amber-400/10 border border-amber-400/20">
          <p className="text-amber-400 font-bold font-display text-xl">
            {count}
          </p>
          <p className="text-gray-400 text-xs">of {total} vehicles</p>
        </div>

        <FilterGroup label="Make" optKey="make" options={MAKES} />
        <FilterGroup label="Year" optKey="year" options={YEARS} />
        <FilterGroup label="Title Type" optKey="title" options={TITLE_TYPES} />
        <FilterGroup
          label="Primary Damage"
          optKey="damage"
          options={DAMAGE_TYPES}
        />
        <FilterGroup label="Fuel Type" optKey="fuel" options={FUEL_TYPES} />

        {/* Toggle filters */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <label className="flex items-center justify-between cursor-pointer group">
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
              Run & Drive Only
            </span>
            <div
              className={`w-9 h-5 rounded-full border transition-colors relative ${filters.runAndDrive === "yes" ? "bg-amber-400 border-amber-400" : "bg-white/10 border-white/20"}`}
              onClick={() =>
                set(
                  "runAndDrive",
                  filters.runAndDrive === "yes" ? "all" : "yes",
                )
              }
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${filters.runAndDrive === "yes" ? "translate-x-4" : "translate-x-0.5"}`}
              />
            </div>
          </label>
          <label className="flex items-center justify-between cursor-pointer group">
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
              Keys Available
            </span>
            <div
              className={`w-9 h-5 rounded-full border transition-colors relative ${filters.keys === "yes" ? "bg-amber-400 border-amber-400" : "bg-white/10 border-white/20"}`}
              onClick={() =>
                set("keys", filters.keys === "yes" ? "all" : "yes")
              }
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${filters.keys === "yes" ? "translate-x-4" : "translate-x-0.5"}`}
              />
            </div>
          </label>
          <label className="flex items-center justify-between cursor-pointer group">
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
              Buy Now Available
            </span>
            <div
              className={`w-9 h-5 rounded-full border transition-colors relative ${filters.buyNow === "yes" ? "bg-amber-400 border-amber-400" : "bg-white/10 border-white/20"}`}
              onClick={() =>
                set("buyNow", filters.buyNow === "yes" ? "all" : "yes")
              }
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${filters.buyNow === "yes" ? "translate-x-4" : "translate-x-0.5"}`}
              />
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const DEFAULT_FILTERS = {
  make: "All Makes",
  year: "All Years",
  title: "All Titles",
  damage: "All Damage",
  fuel: "All Fuels",
  runAndDrive: "all",
  keys: "all",
  buyNow: "all",
};

export default function VehiclesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("Ending Soon");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filtered = VEHICLES.filter((v) => {
    const q = searchTerm.toLowerCase();
    if (
      q &&
      !`${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase().includes(q)
    )
      return false;
    if (filters.make !== "All Makes" && v.make !== filters.make) return false;
    if (filters.year !== "All Years" && v.year.toString() !== filters.year)
      return false;
    if (filters.title !== "All Titles" && v.titleType !== filters.title)
      return false;
    if (filters.damage !== "All Damage" && v.primaryDamage !== filters.damage)
      return false;
    if (filters.fuel !== "All Fuels" && v.fuelType !== filters.fuel)
      return false;
    if (filters.runAndDrive === "yes" && !v.runAndDrive) return false;
    if (filters.keys === "yes" && !v.keysAvailable) return false;
    if (filters.buyNow === "yes" && !v.buyNow) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === "Highest Bid") return b.currentBid - a.currentBid;
    if (sortBy === "Lowest Bid") return a.currentBid - b.currentBid;
    if (sortBy === "Most Bids") return b.bidCount - a.bidCount;
    return 0; // Ending Soon — keep original order for mock
  });

  const liveCount = VEHICLES.filter((v) => v.isLive).length;
  const activeFilterCount = Object.values(filters).filter(
    (v) => !v.startsWith("All"),
  ).length;

  return (
    <>
      <Navigation />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=DM+Sans:wght@300;400;500&display=swap');
        .font-display { font-family: 'Barlow Condensed', sans-serif; }
        body { font-family: 'DM Sans', sans-serif; background: #0a0a0f; }
        ::selection { background: #f59e0b33; color: #fbbf24; }
        ::-webkit-scrollbar { width: 5px; background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #f59e0b44; border-radius: 3px; }
        select option { background: #1a1a2e; }

      `}</style>

      <div className="min-h-screen bg-[#0a0a0f] text-white">
        {/* ── NAV ──────────────────────────────────────────────────── */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl">
          <div className="max-w-[1400px] mx-auto px-6 py-3.5">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-black" />
                </div>
                <span className="font-display font-bold text-lg tracking-wide">
                  BEST OFFER <span className="text-amber-400">AUCTION</span>
                </span>
              </Link>
              <nav className="hidden md:flex gap-1">
                <Link
                  href="/vehicles"
                  className="px-4 py-2 text-amber-400 font-semibold text-sm bg-amber-400/10 rounded-lg"
                >
                  Browse Vehicles
                </Link>
                <Link
                  href="/how-it-works"
                  className="px-4 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
                >
                  How It Works
                </Link>
                <Link
                  href="/about"
                  className="px-4 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"
                >
                  About
                </Link>
              </nav>
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-amber-500/20"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* ── PAGE HERO ───────────────────────────────────────────── */}
        <div className="border-b border-white/10 bg-gradient-to-b from-[#0f0f18] to-[#0a0a0f]">
          <div className="max-w-[1400px] mx-auto px-6 py-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-gray-600 mb-5">
                <Link
                  href="/"
                  className="hover:text-gray-400 transition-colors"
                >
                  Home
                </Link>
                <span>/</span>
                <span className="text-gray-400">Browse Vehicles</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase leading-none text-white mb-2">
                    Browse <span className="text-amber-400">Vehicles</span>
                  </h1>
                  <p className="text-gray-400 text-base max-w-xl">
                    {VEHICLES.length} vehicles available ·{" "}
                    <span className="text-green-400 font-semibold">
                      {liveCount} live now
                    </span>
                  </p>
                </div>

                {/* Live stats strip */}
                <div className="flex gap-4">
                  {[
                    { label: "Ending Today", val: "8", color: "text-red-400" },
                    { label: "New Today", val: "24", color: "text-green-400" },
                    {
                      label: "Avg. Bid",
                      val: "$27.4K",
                      color: "text-amber-400",
                    },
                  ].map(({ label, val, color }) => (
                    <div
                      key={label}
                      className="text-center px-4 py-2 rounded-xl border border-white/10 bg-white/5"
                    >
                      <p className={`font-display font-black text-xl ${color}`}>
                        {val}
                      </p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── SEARCH + SORT BAR ───────────────────────────────────── */}
        <div className="border-b border-white/10 bg-[#0a0a0f]/90 backdrop-blur-sm sticky top-[57px] z-30">
          <div className="max-w-[1400px] mx-auto px-6 py-3">
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Make, model, or lot number…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-white/10 border border-white/10 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-400/40 transition-all"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className="relative hidden sm:block">
                <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="pl-9 pr-8 py-2.5 bg-white/10 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-amber-400/40 appearance-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o} className="bg-[#1a1a2e]">
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mobile filter toggle */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className={`lg:hidden flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm transition-colors ${showMobileFilters || activeFilterCount > 0 ? "border-amber-400/40 bg-amber-400/10 text-amber-400" : "border-white/10 text-gray-400 hover:text-white"}`}
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-black">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* View toggle */}
              <div className="flex rounded-xl border border-white/10 overflow-hidden ml-auto">
                {(["grid", "list"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`p-2.5 transition-colors ${viewMode === mode ? "bg-amber-400/20 text-amber-400" : "text-gray-500 hover:text-white bg-white/5"}`}
                  >
                    {mode === "grid" ? (
                      <Grid className="w-4 h-4" />
                    ) : (
                      <List className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── MAIN CONTENT ────────────────────────────────────────── */}
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          <div className="flex gap-7">
            {/* Sidebar — desktop */}
            <div className="hidden lg:block">
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                onReset={() => setFilters({ ...DEFAULT_FILTERS })}
                count={filtered.length}
                total={VEHICLES.length}
              />
            </div>

            {/* Mobile filter panel */}
            <AnimatePresence>
              {showMobileFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden w-full mb-6 overflow-hidden"
                >
                  <FilterSidebar
                    filters={filters}
                    setFilters={setFilters}
                    onReset={() => setFilters({ ...DEFAULT_FILTERS })}
                    count={filtered.length}
                    total={VEHICLES.length}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Results header */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-400 text-sm">
                  <span className="font-bold text-white font-display text-lg">
                    {filtered.length}
                  </span>
                  <span className="ml-1">vehicles found</span>
                  {searchTerm && (
                    <span className="text-gray-500">
                      {" "}
                      for "<span className="text-amber-400">{searchTerm}</span>"
                    </span>
                  )}
                </p>
                {activeFilterCount > 0 && (
                  <button
                    onClick={() => setFilters({ ...DEFAULT_FILTERS })}
                    className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-amber-400 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Clear all filters
                  </button>
                )}
              </div>

              {/* Active filter chips */}
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {Object.entries(filters).map(([key, val]) => {
                    if (val.startsWith("All") || val === "all") return null;
                    const labelMap: Record<string, string> = {
                      runAndDrive: "Run & Drive",
                      keys: "Keys Avail.",
                      buyNow: "Buy Now Available",
                    };
                    const label = labelMap[key] ?? val;
                    return (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-400 text-xs font-semibold"
                      >
                        {label}
                        <button
                          onClick={() => {
                            const resetValues: Record<string, string> = {
                              make: "All Makes",
                              year: "All Years",
                              title: "All Titles",
                              damage: "All Damage",
                              fuel: "All Fuels",
                              runAndDrive: "all",
                              keys: "all",
                              buyNow: "all",
                            };
                            setFilters({
                              ...filters,
                              [key]: resetValues[key] ?? "all",
                            });
                          }}
                        >
                          {" "}
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              {/* Grid / List */}
              {filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-24 rounded-2xl border border-white/10 bg-white/5"
                >
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="font-display font-bold text-2xl text-white uppercase mb-2">
                    No Vehicles Found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Try adjusting your search or clearing filters.
                  </p>
                  <button
                    onClick={() => {
                      setFilters({ ...DEFAULT_FILTERS });
                      setSearchTerm("");
                    }}
                    className="px-6 py-3 rounded-xl bg-amber-400/20 border border-amber-400/30 text-amber-400 font-semibold text-sm hover:bg-amber-400/30 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </motion.div>
              ) : viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map((v, i) => (
                    <VehicleCard key={v.id} v={v} index={i} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((v, i) => (
                    <VehicleRow key={v.id} v={v} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
