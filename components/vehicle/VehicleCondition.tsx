'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle, XCircle, Info, FileText, Wrench } from 'lucide-react'
import { Vehicle } from '@/types/vehicle'

interface VehicleConditionProps {
  vehicle: Vehicle
}

export default function VehicleCondition({ vehicle }: VehicleConditionProps) {
  const condition = vehicle.condition;

  const getDamageColor = (type?: string) => {
    if (!type) return 'bg-gray-100 text-gray-800 border-gray-200';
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

  const getAirbagIcon = (status?: string) => {
    switch (status) {
      case 'Deployed':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'Not Deployed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      default:
        return <Info className="w-5 h-5 text-gray-600" />
    }
  }

  if (!condition) {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 font-sans">
            <h2 className="text-xl font-black text-[#333333] mb-4 uppercase tracking-tight">Condition Report</h2>
            <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">No detailed condition report available for this lot.</p>
        </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 font-sans"
    >
      {/* Damage Overview */}
      <motion.div className="bg-white rounded-xl shadow-lg p-8 border border-neutral-grey">
        <h2 className="text-xl font-black text-[#333333] mb-8 flex items-center gap-3 uppercase tracking-tighter">
          <AlertTriangle className="w-6 h-6 text-primary-red" />
          Vehicle Condition & Damage Report
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Damage Assessment</h3>
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-100 rounded p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black text-red-800 uppercase tracking-widest">Primary Damage</span>
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="text-xl font-black text-red-900 uppercase tracking-tight">
                    {condition.primaryDamage}
                  </div>
                </div>

                {condition.secondaryDamage && (
                  <div className="bg-orange-50 border border-orange-100 rounded p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black text-orange-800 uppercase tracking-widest">Secondary Damage</span>
                      <Info className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="text-xl font-black text-orange-900 uppercase tracking-tight">
                      {condition.secondaryDamage}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Loss Type</h3>
              <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded border ${getDamageColor(condition.lossType)} text-[11px] font-black uppercase tracking-widest`}>
                <Wrench className="w-4 h-4" />
                <span>{condition.lossType || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Operational Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-5 bg-[#F8F9FA] rounded border border-neutral-grey">
                <div className="flex items-center gap-4">
                  {condition.runAndDrive ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                  <div>
                    <div className="text-xs font-black text-[#333333] uppercase tracking-wider">Run & Drive</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase mt-1">
                      {condition.runAndDrive ? 'Starts, runs, and drives' : 'Does not run or drive'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-5 bg-[#F8F9FA] rounded border border-neutral-grey">
                <div className="flex items-center gap-4">
                  {getAirbagIcon(condition.airbagStatus)}
                  <div>
                    <div className="text-xs font-black text-[#333333] uppercase tracking-wider">Airbag Status</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase mt-1">
                      {condition.airbagStatus || 'Status Unknown'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Info Sections */}
      {(condition.sellerNotes || condition.conditionRemarks) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {condition.sellerNotes && (
                 <motion.div className="bg-white rounded-xl shadow-lg p-8 border border-neutral-grey">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Seller Notes</h3>
                    <div className="bg-blue-50 border border-blue-100 rounded p-6">
                        <p className="text-[11px] text-blue-900 font-bold uppercase leading-relaxed tracking-wide">
                            {condition.sellerNotes}
                        </p>
                    </div>
                </motion.div>
            )}
            {condition.conditionRemarks && (
                 <motion.div className="bg-white rounded-xl shadow-lg p-8 border border-neutral-grey">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Condition Remarks</h3>
                    <div className="bg-yellow-50 border border-yellow-100 rounded p-6">
                        <p className="text-[11px] text-yellow-900 font-bold uppercase leading-relaxed tracking-wide">
                            {condition.conditionRemarks}
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
      )}
    </motion.div>
  )
}
