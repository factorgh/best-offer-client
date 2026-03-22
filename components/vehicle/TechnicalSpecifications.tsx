"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Settings,
  Gauge,
  Fuel,
  Cpu,
  Palette,
  Key,
  Car,
} from "lucide-react";
import { Specifications as VehicleSpecifications } from "@/types/vehicle";

interface TechnicalSpecificationsProps {
  specifications: VehicleSpecifications;
  className?: string;
}

const TechnicalSpecifications: React.FC<TechnicalSpecificationsProps> = ({
  specifications,
  className = "",
}) => {
  const specItems = [
    {
      icon: Wrench,
      label: "Engine",
      value: specifications.engine,
      color: "text-blue-600",
    },
    {
      icon: Settings,
      label: "Transmission",
      value: specifications.transmission || 'N/A',
      color: "text-purple-600",
    },
    {
      icon: Car,
      label: "Drive Type",
      value: specifications.driveType,
      color: "text-green-600",
    },
    {
      icon: Fuel,
      label: "Fuel Type",
      value: specifications.fuelType,
      color: "text-orange-600",
    },
    {
      icon: Cpu,
      label: "Cylinders",
      value: specifications.cylinders || 'N/A',
      color: "text-red-600",
    },
    {
      icon: Palette,
      label: "Exterior Color",
      value: specifications.exteriorColor,
      color: "text-indigo-600",
    },
    {
      icon: Palette,
      label: "Interior Color",
      value: specifications.interiorColor || 'N/A',
      color: "text-pink-600",
    },
    {
      icon: Key,
      label: "Keys Available",
      value: specifications.keysAvailable ? "Yes" : "No",
      color: specifications.keysAvailable ? "text-green-600" : "text-red-600",
    },
  ];

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-neutral-grey p-8 font-sans ${className}`}>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">
            Technical Specifications
          </h3>
          <div className="p-2.5 bg-[#F8F9FA] rounded border border-neutral-grey">
            <Gauge className="w-5 h-5 text-primary-red" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -2 }}
                className="p-5 rounded border border-neutral-grey bg-[#F8F9FA] hover:bg-white transition-all shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-white rounded border border-neutral-grey shadow-sm">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-none">
                      {item.label}
                    </p>
                    <p className="text-[13px] font-black text-[#333333] uppercase truncate max-w-[140px]">
                      {item.value}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
    </div>
  );
};

export default TechnicalSpecifications;
