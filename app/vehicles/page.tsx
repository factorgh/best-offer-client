"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Grid, List, Clock, TrendingUp, Shield, ChevronDown } from "lucide-react";
import Link from "next/link";
import { Vehicle } from "@/types/vehicle";

// Mock data - in a real app, this would come from API
const mockVehicles: Vehicle[] = [
  {
    id: "1",
    year: 2022,
    make: "Honda",
    model: "Accord EX",
    vin: "1HGCV1F33MA123456",
    stockNumber: "A12345",
    lotNumber: "67890",
    odometer: 45230,
    odometerStatus: "Actual",
    titleType: "Clean",
    titleState: "CA",
    highlights: [
      { id: "1", type: "Run & Drive", color: "bg-green-600" },
      { id: "2", type: "Buy Now", color: "bg-blue-600" },
      { id: "3", type: "Hot Item", color: "bg-red-600" },
    ],
    auction: {
      id: "auction1",
      type: "Timed",
      startDate: "2024-03-15T10:00:00Z",
      endDate: "2024-03-20T18:00:00Z",
      currentBid: 12500,
      minimumBid: 13000,
      reservePrice: 15000,
      hasReserve: true,
      laneNumber: "A",
      runNumber: "123",
      bidHistory: [
        {
          id: "bid1",
          amount: 12000,
          timestamp: "2024-03-18T14:30:00Z",
          bidderId: "user1",
          bidderName: "John D.",
          isMaxBid: false,
        },
        {
          id: "bid2",
          amount: 12500,
          timestamp: "2024-03-18T15:45:00Z",
          bidderId: "user2",
          bidderName: "Sarah M.",
          isMaxBid: true,
        },
      ],
      isActive: true,
    },
    condition: {
      primaryDamage: "Front End Damage",
      secondaryDamage: "Minor Scratches",
      lossType: "Collision",
      runAndDrive: true,
      airbagStatus: "Not Deployed",
      sellerNotes: "Vehicle runs and drives well. Minor cosmetic issues only.",
      conditionRemarks: "Regular maintenance performed. All systems operational.",
    },
    specifications: {
      engine: "1.5L Turbo I4",
      transmission: "CVT",
      driveType: "FWD",
      fuelType: "Gasoline",
      cylinders: "4",
      exteriorColor: "Silver",
      interiorColor: "Black",
      keysAvailable: true,
    },
    media: {
      images: [
        {
          id: "img1",
          url: "https://via.placeholder.com/800x600/1e40af/ffffff?text=Exterior+Front",
          thumbnailUrl: "https://via.placeholder.com/200x150/1e40af/ffffff?text=Front",
          category: "Exterior",
          description: "Front exterior view",
        },
        {
          id: "img2",
          url: "https://via.placeholder.com/800x600/1e40af/ffffff?text=Interior+Dashboard",
          thumbnailUrl: "https://via.placeholder.com/200x150/1e40af/ffffff?text=Dashboard",
          category: "Interior",
          description: "Dashboard and controls",
        },
      ],
      videos: [],
      has360View: true,
    },
    location: {
      id: "loc1",
      branchName: "Los Angeles Branch",
      address: "1234 Industrial Way",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90001",
      phone: "(555) 123-4567",
      email: "la@bestofferauction.com",
      yardHours: {
        monday: "8:00 AM - 5:00 PM",
        tuesday: "8:00 AM - 5:00 PM",
        wednesday: "8:00 AM - 5:00 PM",
        thursday: "8:00 AM - 5:00 PM",
        friday: "8:00 AM - 5:00 PM",
        saturday: "9:00 AM - 2:00 PM",
        sunday: "Closed",
      },
      pickupInstructions: "Bring valid ID and payment confirmation. Loading assistance available.",
      loadingAssistance: true,
    },
    fees: {
      buyerFee: 450,
      buyerFeePercentage: 3.5,
      storageFee: 25,
      storageFeePerDay: 15,
      taxRate: 8.75,
      paymentDeadline: "2024-03-25T17:00:00Z",
      internetFee: 75,
    },
    documentation: {
      titleType: "Clean",
      titleState: "CA",
      documentationNotes: "All documents available for review.",
      titleDeliveryMethod: "Electronic",
      exportEligible: true,
      specialNotes: "No liens on title.",
    },
  },
  // Add more mock vehicles as needed
];

const makes = ["All Makes", "Honda", "Toyota", "Ford", "Chevrolet", "BMW", "Mercedes", "Audi"];
const years = ["All Years", "2024", "2023", "2022", "2021", "2020"];
const vehicleTypes = ["All Types", "Sedan", "SUV", "Truck", "Motorcycle", "Luxury"];
const conditions = ["All Conditions", "Clean Title", "Salvage", "Rebuilt", "Parts Only"];

export default function VehiclesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMake, setSelectedMake] = useState("All Makes");
  const [selectedYear, setSelectedYear] = useState("All Years");
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedCondition, setSelectedCondition] = useState("All Conditions");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredVehicles = mockVehicles.filter(vehicle => {
    const matchesSearch = vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMake = selectedMake === "All Makes" || vehicle.make === selectedMake;
    const matchesYear = selectedYear === "All Years" || vehicle.year.toString() === selectedYear;
    const matchesType = selectedType === "All Types" || 
                         (selectedType === "Sedan" && vehicle.model.toLowerCase().includes("sedan")) ||
                         (selectedType === "SUV" && vehicle.model.toLowerCase().includes("suv")) ||
                         selectedType === "All Types";
    const matchesCondition = selectedCondition === "All Conditions" || vehicle.titleType === selectedCondition;
    
    return matchesSearch && matchesMake && matchesYear && matchesType && matchesCondition;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-black" />
              </div>
              <span className="font-display font-bold text-xl tracking-wide text-white">
                BEST OFFER <span className="text-amber-400">AUCTION</span>
              </span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/vehicles" className="text-amber-400 font-medium px-3 py-2 rounded-lg text-sm">
                Browse Vehicles
              </Link>
              <Link href="/how-it-works" className="text-gray-400 hover:text-white px-3 py-2 rounded-lg text-sm transition-colors">
                How It Works
              </Link>
              <Link href="/about" className="text-gray-400 hover:text-white px-3 py-2 rounded-lg text-sm transition-colors">
                About
              </Link>
            </nav>
            <Link
              href="/register"
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-5 py-2 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-amber-500/30 transition-shadow"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-display font-black text-[clamp(3rem,8vw,5rem)] uppercase leading-tight mb-6">
              Browse <span className="text-amber-400">Premium Vehicles</span>
            </h1>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed mb-8">
              Discover thousands of verified salvage and auction vehicles with transparent pricing and detailed inspection reports.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search by make, model, or VIN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400/50 focus:bg-white/15 transition-all"
              />
            </div>
          </motion.div>

          {/* Filters Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-white/20 rounded-xl text-white hover:bg-white/10 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "grid" ? "bg-amber-400/20 text-amber-400" : "text-gray-500 hover:text-white"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list" ? "bg-amber-400/20 text-amber-400" : "text-gray-500 hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-8 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Make</label>
                  <select
                    value={selectedMake}
                    onChange={(e) => setSelectedMake(e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                  >
                    {makes.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Year</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                  >
                    {years.map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                  >
                    {vehicleTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Condition</label>
                  <select
                    value={selectedCondition}
                    onChange={(e) => setSelectedCondition(e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-400/50"
                  >
                    {conditions.map(condition => (
                      <option key={condition} value={condition}>{condition}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display font-black text-2xl uppercase text-white">
              {filteredVehicles.length} Vehicles Found
            </h2>
            <div className="text-gray-500 text-sm">
              Showing {filteredVehicles.length} of {mockVehicles.length} vehicles
            </div>
          </div>

          {filteredVehicles.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="text-gray-500 text-xl mb-4">No vehicles found</div>
              <p className="text-gray-600">
                Try adjusting your search criteria or browse all available vehicles.
              </p>
            </motion.div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
              {filteredVehicles.map((vehicle, index) => (
                <motion.div
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <Link href={`/vehicle/${vehicle.id}`}>
                    <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden hover:border-amber-400/30 transition-all duration-300">
                      {/* Vehicle Image */}
                      <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 mb-4">
                        <img
                          src={vehicle.media.images[0]?.thumbnailUrl || "/placeholder-vehicle.jpg"}
                          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        {/* Status Badge */}
                        {vehicle.auction.isActive && (
                          <div className="absolute top-4 left-4 px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
                            LIVE
                          </div>
                        )}
                      </div>

                      {/* Vehicle Info */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-display font-bold text-lg text-white mb-1">
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </h3>
                            <p className="text-gray-500 text-sm">
                              {vehicle.stockNumber} • {vehicle.lotNumber}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-black text-amber-400 font-display">
                              ${vehicle.auction.currentBid.toLocaleString()}
                            </div>
                            <p className="text-gray-600 text-xs">Current Bid</p>
                          </div>
                        </div>

                        {/* Highlights */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {vehicle.highlights.slice(0, 2).map(highlight => (
                            <span
                              key={highlight.id}
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${highlight.color}`}
                            >
                              {highlight.type}
                            </span>
                          ))}
                        </div>

                        {/* Key Details */}
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                          <div>
                            <span className="block text-gray-600">Odometer:</span>
                            {vehicle.odometer.toLocaleString()} mi
                          </div>
                          <div>
                            <span className="block text-gray-600">Title:</span>
                            {vehicle.titleType}
                          </div>
                          <div>
                            <span className="block text-gray-600">Location:</span>
                            {vehicle.location.city}, {vehicle.location.state}
                          </div>
                          <div>
                            <span className="block text-gray-600">Ends:</span>
                            {new Date(vehicle.auction.endDate).toLocaleDateString()}
                          </div>
                        </div>

                        {/* View Details Button */}
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="pt-4"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-gray-600 text-sm">
                              <Clock className="w-4 h-4" />
                              <span>{vehicle.auction.bidHistory.length} bids</span>
                            </div>
                            <button className="bg-amber-400 hover:bg-amber-500 text-black px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                              View Details
                            </button>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
