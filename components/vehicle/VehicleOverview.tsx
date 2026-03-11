'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Car, Shield, Key, FileText, Eye, EyeOff } from 'lucide-react'
import { Vehicle, User } from '@/types/vehicle'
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-lg p-6 mb-6"
    >
      {/* Header with Vehicle Title */}
      <motion.div variants={itemVariants} className="mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Car className="w-4 h-4" />
                <span>Stock: {vehicle.stockNumber}</span>
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                <span>Lot: {vehicle.lotNumber}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                <span>{vehicle.titleType} Title</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Vehicle Highlights */}
      <motion.div variants={itemVariants} className="mb-6">
        <div className="flex flex-wrap gap-2">
          {vehicle.highlights.map((highlight) => (
            <motion.div
              key={highlight.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${highlight.color}`}
            >
              {highlight.type}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Key Information Grid */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* VIN Display */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                VIN
              </label>
              {user.isAuthenticated && (
                <button
                  onClick={() => setShowFullVin(!showFullVin)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showFullVin ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
            <div className="font-mono text-sm font-medium text-gray-900">
              {user.isAuthenticated ? (
                formatVin(vehicle.vin, showFullVin)
              ) : (
                <span className="text-gray-400">Login to view VIN</span>
              )}
            </div>
          </div>

          {/* Odometer */}
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block mb-2">
              Odometer
            </label>
            <div className="text-lg font-semibold text-gray-900">
              {formatMileage(vehicle.odometer)}
            </div>
            <div className="text-xs text-gray-500">{vehicle.odometerStatus}</div>
          </div>

          {/* Title Type */}
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block mb-2">
              Title Type
            </label>
            <div className="text-lg font-semibold text-gray-900">
              {vehicle.titleType}
            </div>
            <div className="text-xs text-gray-500">{vehicle.titleState}</div>
          </div>

          {/* Keys */}
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider block mb-2">
              Keys Available
            </label>
            <div className="flex items-center gap-2">
              <Key className={`w-5 h-5 ${vehicle.specifications.keysAvailable ? 'text-green-600' : 'text-red-600'}`} />
              <span className={`text-lg font-semibold ${vehicle.specifications.keysAvailable ? 'text-green-600' : 'text-red-600'}`}>
                {vehicle.specifications.keysAvailable ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Key Vehicle Specs Snapshot */}
      <motion.div variants={itemVariants} className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Specs</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Engine:</span>
            <span className="ml-2 font-medium">{vehicle.specifications.engine}</span>
          </div>
          <div>
            <span className="text-gray-500">Trans:</span>
            <span className="ml-2 font-medium">{vehicle.specifications.transmission}</span>
          </div>
          <div>
            <span className="text-gray-500">Drive:</span>
            <span className="ml-2 font-medium">{vehicle.specifications.driveType}</span>
          </div>
          <div>
            <span className="text-gray-500">Fuel:</span>
            <span className="ml-2 font-medium">{vehicle.specifications.fuelType}</span>
          </div>
          <div>
            <span className="text-gray-500">Ext. Color:</span>
            <span className="ml-2 font-medium">{vehicle.specifications.exteriorColor}</span>
          </div>
          <div>
            <span className="text-gray-500">Int. Color:</span>
            <span className="ml-2 font-medium">{vehicle.specifications.interiorColor}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
