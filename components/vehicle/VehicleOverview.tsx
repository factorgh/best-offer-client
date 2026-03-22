'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Car, Shield, Key, FileText, Eye, EyeOff } from 'lucide-react'
import { Vehicle } from '@/types/vehicle'
import { User } from '@/types/user'
import { formatVin, formatMileage } from '@/lib/utils'

interface VehicleOverviewProps {
  vehicle: Vehicle
  user: User
}

export default function VehicleOverview({ vehicle, user }: VehicleOverviewProps) {
  const [showFullVin, setShowFullVin] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  const specs = vehicle.specifications;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg p-6 mb-6 font-sans"
    >
      {/* Header with Vehicle Title */}
      <motion.div variants={itemVariants} className="mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-black text-[#333333] mb-2 uppercase tracking-tight">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
              <div className="flex items-center gap-1.5 overflow-hidden">
                <Car className="w-4 h-4 text-primary-red" />
                <span>Stock: <span className="text-[#333333]">{vehicle.stockNumber}</span></span>
              </div>
              <div className="flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-primary-red" />
                <span>Lot: <span className="text-[#333333]">{vehicle.lotNumber}</span></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-primary-red" />
                <span>{vehicle.titleType} Title</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Vehicle Highlights */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="flex flex-wrap gap-2">
          {vehicle.highlights.map((highlight: any, idx: number) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className={`px-4 py-1.5 rounded text-[10px] font-black uppercase tracking-[0.15em] text-white ${highlight.color || 'bg-gray-400'}`}
            >
              {typeof highlight === 'string' ? highlight : highlight.type}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Key Information Grid */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* VIN Display */}
          <div className="bg-[#F8F9FA] rounded border border-neutral-grey p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                VIN
              </label>
              <button
                  onClick={() => setShowFullVin(!showFullVin)}
                  className="text-gray-400 hover:text-primary-red transition-all"
                >
                  {showFullVin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="font-mono text-sm font-bold text-[#333333]">
              {showFullVin ? (vehicle.vin || vehicle.vinSnippet) : vehicle.vinSnippet}
            </div>
          </div>

          {/* Odometer */}
          <div className="bg-[#F8F9FA] rounded border border-neutral-grey p-5 shadow-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">
              Odometer
            </label>
            <div className="text-xl font-black text-[#333333]">
              {formatMileage(vehicle.odometer)}
            </div>
            <div className="text-[10px] font-bold text-primary-red uppercase mt-1">Status: Actual</div>
          </div>

          {/* Title Type */}
          <div className="bg-[#F8F9FA] rounded border border-neutral-grey p-5 shadow-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">
              Title Type
            </label>
            <div className="text-xl font-black text-[#333333]">
              {vehicle.titleType}
            </div>
            <div className="text-[10px] font-bold text-gray-400 uppercase mt-1">State: {vehicle.state}</div>
          </div>

          {/* Keys */}
          <div className="bg-[#F8F9FA] rounded border border-neutral-grey p-5 shadow-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">
              Keys Available
            </label>
            <div className="flex items-center gap-2">
              <Key className={`w-5 h-5 ${vehicle.keysAvailable ? 'text-green-600' : 'text-red-600'}`} />
              <span className={`text-xl font-black uppercase ${vehicle.keysAvailable ? 'text-green-600' : 'text-red-600'}`}>
                {vehicle.keysAvailable ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Specs Snapshot */}
      {specs && (
        <motion.div variants={itemVariants} className="mt-8 pt-6 border-t border-neutral-grey">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Core Specifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-[11px] font-bold uppercase tracking-wide">
            <div>
              <span className="text-gray-400 block mb-1">Engine</span>
              <span className="text-[#333333]">{specs.engine}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-1">Transmission</span>
              <span className="text-[#333333]">{specs.transmission || 'N/A'}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-1">Drive</span>
              <span className="text-[#333333]">{specs.driveType}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-1">Fuel Type</span>
              <span className="text-[#333333]">{specs.fuelType}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-1">Color</span>
              <span className="text-[#333333]">{specs.exteriorColor}</span>
            </div>
            <div>
              <span className="text-gray-400 block mb-1">Trim</span>
              <span className="text-[#333333]">{vehicle.trim}</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
