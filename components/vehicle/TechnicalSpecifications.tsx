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
  Zap,
} from "lucide-react";
import { VehicleSpecifications } from "@/types/vehicle";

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
      value: specifications.transmission,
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
      value: specifications.cylinders,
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
      value: specifications.interiorColor,
      color: "text-pink-600",
    },
    {
      icon: Key,
      label: "Keys Available",
      value: specifications.keysAvailable ? "Yes" : "No",
      color: specifications.keysAvailable ? "text-green-600" : "text-red-600",
      highlight: specifications.keysAvailable,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Technical Specifications
          </h3>
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="p-2 bg-gray-100 rounded-full"
          >
            <Gauge className="w-5 h-5 text-gray-600" />
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {specItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-lg border transition-all ${
                  item.highlight
                    ? "bg-green-50 border-green-200"
                    : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`p-2 rounded-lg ${item.highlight ? "bg-green-100" : "bg-white"}`}
                  >
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {item.label}
                    </p>
                    <p className="text-sm text-gray-600 break-words">
                      {item.value}
                    </p>
                  </div>
                  {item.highlight && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="p-1 bg-green-100 rounded-full"
                    >
                      <Zap className="w-3 h-3 text-green-600" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200"
        >
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Wrench className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">
                Performance Insights
              </h4>
              <p className="text-sm text-blue-700 mt-1">
                This {specifications.driveType.toLowerCase()} vehicle with{" "}
                {specifications.engine}
                offers a balance of performance and efficiency. The{" "}
                {specifications.transmission} transmission provides smooth
                shifting and optimal power delivery.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 grid grid-cols-2 gap-4"
        >
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Fuel Efficiency
            </p>
            <p className="text-lg font-bold text-gray-900 mt-1">Estimated</p>
            <p className="text-sm text-gray-600">
              {specifications.fuelType === "Hybrid"
                ? "Excellent"
                : specifications.fuelType === "Electric"
                  ? "Outstanding"
                  : "Good"}
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              Maintenance
            </p>
            <p className="text-lg font-bold text-gray-900 mt-1">
              {specifications.cylinders === "4"
                ? "Low"
                : specifications.cylinders === "6"
                  ? "Moderate"
                  : "Higher"}
            </p>
            <p className="text-sm text-gray-600">Expected cost</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TechnicalSpecifications;
