"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Truck,
  Navigation,
  AlertCircle,
} from "lucide-react";
import { LocationDetail as VehicleLocation } from "@/types/vehicle";

interface LocationLogisticsProps {
  location: VehicleLocation;
  className?: string;
}

const LocationLogistics: React.FC<LocationLogisticsProps> = ({
  location,
  className = "",
}) => {
  const [showDirections, setShowDirections] = useState(false);

  const formatPhoneNumber = (phone: string) => {
    const cleaned = phone.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
  };

  const getCurrentDay = () => {
    const days = [
      "sunday",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ];
    return days[new Date().getDay()];
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-neutral-grey p-8 font-sans ${className}`}>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">
            Location & Logistics
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowDirections(!showDirections)}
            className="flex items-center space-x-2 px-4 py-2 text-[11px] font-black uppercase tracking-widest bg-[#F8F9FA] border border-neutral-grey text-[#333333] rounded transition-all shadow-sm"
          >
            <Navigation className="w-4 h-4 text-primary-red" />
            <span>{showDirections ? "Hide" : "Get"} Directions</span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Branch Header */}
            <div className="p-6 bg-[#F8F9FA] rounded border border-neutral-grey shadow-sm">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded border border-neutral-grey shadow-sm text-primary-red">
                        <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-lg font-black text-[#333333] uppercase tracking-tight mb-2">
                            {location.branchName}
                        </h4>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
                            {location.address}<br />
                            {location.city}, {location.state} {location.zipCode}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-4">
                            <a href={`tel:${location.phone}`} className="flex items-center gap-2 text-[11px] font-black text-primary-red uppercase tracking-widest hover:opacity-80 transition-all">
                                <Phone className="w-4 h-4" />
                                {formatPhoneNumber(location.phone)}
                            </a>
                            <a href={`mailto:${location.email}`} className="flex items-center gap-2 text-[11px] font-black text-primary-red uppercase tracking-widest hover:opacity-80 transition-all">
                                <Mail className="w-4 h-4" />
                                EMAIL BRANCH
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Yard Hours */}
            <div className="p-6 bg-[#F8F9FA] rounded border border-neutral-grey shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Yard Operating Hours</h4>
                    <Clock className="w-4 h-4 text-primary-red" />
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {Object.entries(location.yardHours).map(([day, hours]) => {
                        const isToday = day === getCurrentDay();
                        return (
                            <div key={day} className={`flex justify-between items-center py-1 border-b border-gray-100 last:border-0 ${isToday ? 'border-primary-red' : ''}`}>
                                <span className={`text-[10px] font-black uppercase tracking-wider ${isToday ? 'text-primary-red' : 'text-gray-400'}`}>{day.slice(0, 3)}</span>
                                <span className={`text-[10px] font-bold uppercase ${isToday ? 'text-primary-red' : 'text-[#333333]'}`}>{hours}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>

        {/* Logistics Footer */}
        <div className="space-y-4">
            <div className="p-6 bg-blue-50 rounded border border-blue-100 flex items-center gap-5">
                <div className="p-3 bg-white rounded border border-blue-100 shadow-sm text-blue-600">
                    <Truck className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-[11px] font-black text-[#333333] uppercase tracking-widest mb-1">Pickup Instructions</h4>
                    <p className="text-[11px] font-bold text-blue-900 uppercase tracking-wide leading-relaxed">
                        {location.pickupInstructions}
                    </p>
                </div>
            </div>

            {location.loadingAssistance && (
                <div className="p-6 bg-amber-50 rounded border border-amber-100 flex items-center gap-5">
                    <div className="p-3 bg-white rounded border border-amber-100 shadow-sm text-amber-600">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-[11px] font-black text-[#333333] uppercase tracking-widest mb-1">Loading Assistance</h4>
                        <p className="text-[11px] font-bold text-amber-800 uppercase tracking-wide leading-relaxed">
                            Loading assistance is available at this location. Coordination in advance is recommended.
                        </p>
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};

export default LocationLogistics;
