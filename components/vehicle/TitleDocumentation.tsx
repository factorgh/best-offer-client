"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Shield,
  Globe,
  Truck,
  AlertCircle,
  CheckCircle,
  Info,
  Download,
  Eye,
} from "lucide-react";
import { VehicleDocumentation } from "@/types/vehicle";

interface TitleDocumentationProps {
  documentation: VehicleDocumentation;
  className?: string;
}

const TitleDocumentation: React.FC<TitleDocumentationProps> = ({
  documentation,
  className = "",
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const titleTypeColors: Record<string, string> = {
    Clean: "bg-green-100 text-green-800 border-green-200",
    Salvage: "bg-red-100 text-red-800 border-red-200",
    Rebuilt: "bg-orange-100 text-orange-800 border-orange-200",
    Flood: "bg-blue-100 text-blue-800 border-blue-200",
    Theft: "bg-purple-100 text-purple-800 border-purple-200",
  };

  const getTitleIcon = (titleType: string) => {
    switch (titleType.toLowerCase()) {
      case "clean":
        return <CheckCircle className="w-4 h-4" />;
      case "salvage":
      case "rebuilt":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const deliveryMethods = [
    {
      id: "pickup",
      label: "Pickup at Branch",
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: "shipping",
      label: "Shipping Available",
      icon: <Truck className="w-4 h-4" />,
    },
    {
      id: "digital",
      label: "Digital Transfer",
      icon: <Globe className="w-4 h-4" />,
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
            Title & Documentation
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>{showDetails ? "Hide" : "Show"} Details</span>
          </motion.button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {/* Title Type and State */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-500">
                  Title Type
                </span>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${
                    titleTypeColors[documentation.titleType] ||
                    "bg-gray-100 text-gray-800 border-gray-200"
                  }`}
                >
                  {getTitleIcon(documentation.titleType)}
                  <span>{documentation.titleType}</span>
                </motion.div>
              </div>
              <p className="text-lg font-bold text-gray-900">
                {documentation.titleType}
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-500">
                  Title State
                </span>
                <Shield className="w-4 h-4 text-gray-400" />
              </div>
              <p className="text-lg font-bold text-gray-900">
                {documentation.titleState}
              </p>
            </div>
          </motion.div>

          {/* Export Eligibility */}
          <motion.div
            variants={itemVariants}
            className={`p-4 rounded-lg border ${
              documentation.exportEligible
                ? "bg-green-50 border-green-200"
                : "bg-red-50 border-red-200"
            }`}
          >
            <div className="flex items-center space-x-3">
              <div
                className={`p-2 rounded-lg ${
                  documentation.exportEligible ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <Globe
                  className={`w-5 h-5 ${
                    documentation.exportEligible
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">
                  Export Eligibility
                </h4>
                <p
                  className={`text-sm ${
                    documentation.exportEligible
                      ? "text-green-700"
                      : "text-red-700"
                  }`}
                >
                  {documentation.exportEligible
                    ? "This vehicle is eligible for export to international markets"
                    : "This vehicle has restrictions on international export"}
                </p>
              </div>
              {documentation.exportEligible && (
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="p-2 bg-green-100 rounded-full"
                >
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Title Delivery Method */}
          <motion.div
            variants={itemVariants}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <h4 className="font-medium text-gray-900 mb-3">
              Title Delivery Method
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {deliveryMethods.map((method) => (
                <motion.div
                  key={method.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    documentation.titleDeliveryMethod === method.id
                      ? "bg-blue-50 border-blue-200"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div
                      className={`p-1 rounded ${
                        documentation.titleDeliveryMethod === method.id
                          ? "bg-blue-100 text-blue-600"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {method.icon}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        documentation.titleDeliveryMethod === method.id
                          ? "text-blue-900"
                          : "text-gray-700"
                      }`}
                    >
                      {method.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Documentation Notes */}
          {documentation.documentationNotes && (
            <motion.div
              variants={itemVariants}
              className="p-4 bg-blue-50 rounded-lg border border-blue-200"
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900">
                    Documentation Notes
                  </h4>
                  <p className="text-sm text-blue-700 mt-1 whitespace-pre-wrap">
                    {documentation.documentationNotes}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Special Notes */}
          {documentation.specialNotes && (
            <motion.div
              variants={itemVariants}
              className="p-4 bg-amber-50 rounded-lg border border-amber-200"
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-amber-900">Special Notes</h4>
                  <p className="text-sm text-amber-700 mt-1 whitespace-pre-wrap">
                    {documentation.specialNotes}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Title Report</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Request Documentation</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Expandable Details */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 pt-6 border-t border-gray-200"
            >
              <h4 className="font-medium text-gray-900 mb-4">
                Detailed Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Title Type:</span>
                  <span className="ml-2 font-medium">
                    {documentation.titleType}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Title State:</span>
                  <span className="ml-2 font-medium">
                    {documentation.titleState}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Export Eligible:</span>
                  <span className="ml-2 font-medium">
                    {documentation.exportEligible ? "Yes" : "No"}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Delivery Method:</span>
                  <span className="ml-2 font-medium capitalize">
                    {documentation.titleDeliveryMethod}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TitleDocumentation;
