'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, XCircle, Info, FileText, Wrench } from 'lucide-react'
import { Vehicle } from '@/types/vehicle'

interface VehicleConditionProps {
  vehicle: Vehicle
}

export default function VehicleCondition({ vehicle }: VehicleConditionProps) {
  const getDamageColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'collision':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'theft':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'flood':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'fire':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getAirbagIcon = (status: string) => {
    switch (status) {
      case 'Deployed':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'Not Deployed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      default:
        return <Info className="w-5 h-5 text-gray-600" />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Damage Overview */}
      <motion.div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-orange-600" />
          Vehicle Condition & Damage Report
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Primary & Secondary Damage */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Damage Assessment</h3>
              
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-red-800">Primary Damage</span>
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="text-lg font-semibold text-red-900">
                    {vehicle.condition.primaryDamage}
                  </div>
                </div>

                {vehicle.condition.secondaryDamage && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-orange-800">Secondary Damage</span>
                      <Info className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="text-lg font-semibold text-orange-900">
                      {vehicle.condition.secondaryDamage}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Loss Type */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Loss Type</h3>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border ${getDamageColor(vehicle.condition.lossType)}`}>
                <Wrench className="w-4 h-4" />
                <span className="font-medium">{vehicle.condition.lossType}</span>
              </div>
            </div>
          </div>

          {/* Condition Status */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Condition Status</h3>
            
            <div className="space-y-3">
              {/* Run & Drive Status */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {vehicle.condition.runAndDrive ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <div className="font-medium text-gray-900">Run & Drive</div>
                    <div className="text-sm text-gray-600">
                      {vehicle.condition.runAndDrive 
                        ? 'Vehicle starts, runs, and drives' 
                        : 'Vehicle does not run or drive properly'
                      }
                    </div>
                  </div>
                </div>
              </div>

              {/* Airbag Status */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {getAirbagIcon(vehicle.condition.airbagStatus)}
                  <div>
                    <div className="font-medium text-gray-900">Airbag Status</div>
                    <div className="text-sm text-gray-600">
                      Airbags are {vehicle.condition.airbagStatus.toLowerCase()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Odometer Status */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-medium text-gray-900">Odometer Status</div>
                    <div className="text-sm text-gray-600">
                      {vehicle.odometerStatus}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Seller Notes & Condition Remarks */}
      {(vehicle.condition.sellerNotes || vehicle.condition.conditionRemarks) && (
        <motion.div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
          
          <div className="space-y-4">
            {vehicle.condition.sellerNotes && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Seller Notes</h4>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {vehicle.condition.sellerNotes}
                  </p>
                </div>
              </div>
            )}

            {vehicle.condition.conditionRemarks && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Condition Remarks</h4>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {vehicle.condition.conditionRemarks}
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Damage Summary Cards */}
      <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h4 className="font-semibold text-red-900">Primary Damage</h4>
          </div>
          <p className="text-sm text-red-800">{vehicle.condition.primaryDamage}</p>
        </motion.div>

        {vehicle.condition.secondaryDamage && (
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-5 h-5 text-orange-600" />
              <h4 className="font-semibold text-orange-900">Secondary Damage</h4>
            </div>
            <p className="text-sm text-orange-800">{vehicle.condition.secondaryDamage}</p>
          </motion.div>
        )}

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Wrench className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-blue-900">Loss Type</h4>
          </div>
          <p className="text-sm text-blue-800">{vehicle.condition.lossType}</p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
