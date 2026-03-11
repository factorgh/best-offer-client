"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  Truck,
  Navigation,
  Info,
  AlertCircle,
} from "lucide-react";
import { VehicleLocation } from "@/types/vehicle";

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

  const getTodayHours = () => {
    const today = getCurrentDay();
    const hours = location.yardHours[today as keyof typeof location.yardHours];
    return hours || "Closed";
  };

  const isOpen = () => {
    const today = getCurrentDay();
    const hours = location.yardHours[today as keyof typeof location.yardHours];
    if (!hours || hours === "Closed") return false;

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, "0")}:00`;

    if (hours === "24/7") return true;

    const [open, close] = hours.split(" - ");
    return currentTime >= open && currentTime <= close;
  };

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
            Location & Logistics
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDirections(!showDirections)}
            className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span>{showDirections ? "Hide" : "Get"} Directions</span>
          </motion.button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {/* Branch Name and Address */}
          <motion.div
            variants={itemVariants}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  {location.branchName}
                </h4>
                <p className="text-gray-600 mt-1 whitespace-pre-line">
                  {location.address}
                </p>
                <div className="mt-3 flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <a
                      href={`tel:${location.phone}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {formatPhoneNumber(location.phone)}
                    </a>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <a
                      href={`mailto:${location.email}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {location.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Yard Hours */}
          <motion.div
            variants={itemVariants}
            className={`p-4 rounded-lg border ${
              isOpen()
                ? "bg-green-50 border-green-200"
                : "bg-red-50 border-red-200"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Yard Hours</h4>
              <div
                className={`flex items-center space-x-2 px-2 py-1 rounded-full text-xs font-medium ${
                  isOpen()
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    isOpen() ? "bg-green-500" : "bg-red-500"
                  }`}
                />
                <span>{isOpen() ? "Open Now" : "Closed"}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {Object.entries(location.yardHours).map(([day, hours]) => {
                const isToday = day === getCurrentDay();
                return (
                  <div
                    key={day}
                    className={`flex justify-between p-2 rounded ${
                      isToday ? "bg-white bg-opacity-60 font-medium" : ""
                    }`}
                  >
                    <span className="capitalize">{day}</span>
                    <span
                      className={isToday ? "text-blue-600" : "text-gray-600"}
                    >
                      {hours}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Pickup Instructions */}
          <motion.div
            variants={itemVariants}
            className="p-4 bg-blue-50 rounded-lg border border-blue-200"
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-blue-900">
                  Pickup Instructions
                </h4>
                <p className="text-sm text-blue-700 mt-1 whitespace-pre-wrap">
                  {location.pickupInstructions}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Special Requirements */}
          {location.loadingAssistance && (
            <motion.div
              variants={itemVariants}
              className="p-4 bg-amber-50 rounded-lg border border-amber-200"
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-amber-900">
                    Loading Assistance Available
                  </h4>
                  <p className="text-sm text-amber-700 mt-1">
                    Loading assistance is available for this location. Please
                    contact us in advance to arrange.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const address = encodeURIComponent(
                  `${location.address}, ${location.city}, ${location.state} ${location.zipCode}`,
                );
                window.open(
                  `https://www.google.com/maps/search/?api=1&query=${address}`,
                  "_blank",
                );
              }}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open(`tel:${location.phone}`, "_self")}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Branch</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open(`mailto:${location.email}`, "_self")}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email Branch</span>
            </motion.button>
          </motion.div>

          {/* Directions Panel */}
          {showDirections && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <h4 className="font-medium text-gray-900 mb-3">Getting There</h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Navigation className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      Use GPS navigation to find our location at{" "}
                      {location.branchName}.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Truck className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      Truck access available via Main Entrance. Loading dock
                      open during business hours.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Info className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      Please bring valid ID and auction confirmation. Allow
                      30-60 minutes for pickup process.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default LocationLogistics;
