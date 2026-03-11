"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  Calculator,
  Clock,
  AlertCircle,
  Info,
  TrendingUp,
  CreditCard,
  FileText,
} from "lucide-react";
import { VehicleFees } from "@/types/vehicle";

interface FeesCostTransparencyProps {
  fees: VehicleFees;
  currentBid?: number;
  className?: string;
}

const FeesCostTransparency: React.FC<FeesCostTransparencyProps> = ({
  fees,
  currentBid = 0,
  className = "",
}) => {
  const [showCalculator, setShowCalculator] = useState(false);
  const [bidAmount, setBidAmount] = useState(currentBid);

  const calculateTotalCost = (bidValue: number) => {
    const buyerFee = bidValue * (fees.buyerFee / 100);
    const internetFee = fees.internetFee || 0;
    const storageFee = fees.storageFee || 0;
    const subtotal = bidValue + buyerFee + internetFee + storageFee;
    const tax = subtotal * (fees.taxRate / 100);
    return subtotal + tax;
  };

  const totalCost = calculateTotalCost(bidAmount);
  const buyerFeeAmount = bidAmount * (fees.buyerFee / 100);
  const internetFeeAmount = fees.internetFee || 0;
  const storageFeeAmount = fees.storageFee || 0;
  const subtotal =
    bidAmount + buyerFeeAmount + internetFeeAmount + storageFeeAmount;
  const taxAmount = subtotal * (fees.taxRate / 100);

  const feeBreakdown = [
    {
      label: "Winning Bid",
      amount: bidAmount,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      icon: <DollarSign className="w-4 h-4" />,
    },
    {
      label: `Buyer Fee (${fees.buyerFee}%)`,
      amount: buyerFeeAmount,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      label: "Internet Fee",
      amount: internetFeeAmount,
      color: "text-green-600",
      bgColor: "bg-green-50",
      icon: <CreditCard className="w-4 h-4" />,
    },
    {
      label: "Storage Fee",
      amount: storageFeeAmount,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      label: `Tax (${fees.taxRate}%)`,
      amount: taxAmount,
      color: "text-red-600",
      bgColor: "bg-red-50",
      icon: <FileText className="w-4 h-4" />,
    },
  ];

  const getPaymentDeadlineColor = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const daysUntilDeadline = Math.ceil(
      (deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (daysUntilDeadline <= 3) return "text-red-600 bg-red-50 border-red-200";
    if (daysUntilDeadline <= 7)
      return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-green-600 bg-green-50 border-green-200";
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
            Fees & Cost Transparency
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCalculator(!showCalculator)}
            className="flex items-center space-x-2 px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>{showCalculator ? "Hide" : "Show"} Calculator</span>
          </motion.button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {/* Payment Deadline */}
          <motion.div
            variants={itemVariants}
            className={`p-4 rounded-lg border ${getPaymentDeadlineColor(fees.paymentDeadline)}`}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">Payment Deadline</h4>
                <p className="text-sm mt-1">
                  Full payment must be received by{" "}
                  {new Date(fees.paymentDeadline).toLocaleDateString()}
                </p>
              </div>
              <AlertCircle className="w-5 h-5" />
            </div>
          </motion.div>

          {/* Fee Breakdown */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h4 className="font-medium text-gray-900">Fee Breakdown</h4>
            {feeBreakdown.map((fee, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className={`flex items-center justify-between p-3 rounded-lg border ${fee.bgColor} border-opacity-50`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white rounded-lg">{fee.icon}</div>
                  <div>
                    <span className={`font-medium ${fee.color}`}>
                      {fee.label}
                    </span>
                  </div>
                </div>
                <span className={`font-bold ${fee.color}`}>
                  ${fee.amount.toLocaleString()}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Total Cost */}
          <motion.div
            variants={itemVariants}
            className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-gray-900">Total Cost</h4>
                <p className="text-sm text-gray-600">
                  Including all fees and taxes
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  ${totalCost.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">
                  ${(totalCost - bidAmount).toLocaleString()} in fees
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cost Calculator */}
          {showCalculator && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
            >
              <h4 className="font-medium text-gray-900 mb-4">
                Cost Calculator
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Bid Amount
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="relative flex-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(Number(e.target.value))}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter bid amount"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Bid Amount:</span>
                    <span className="ml-2 font-medium">
                      ${bidAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Buyer Fee:</span>
                    <span className="ml-2 font-medium">
                      ${buyerFeeAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Internet Fee:</span>
                    <span className="ml-2 font-medium">
                      ${internetFeeAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Storage Fee:</span>
                    <span className="ml-2 font-medium">
                      ${storageFeeAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Tax:</span>
                    <span className="ml-2 font-medium">
                      ${taxAmount.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Total:</span>
                    <span className="ml-2 font-bold text-blue-600">
                      ${totalCost.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Important Information */}
          <motion.div
            variants={itemVariants}
            className="p-4 bg-amber-50 rounded-lg border border-amber-200"
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Info className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h4 className="font-medium text-amber-900">
                  Important Information
                </h4>
                <ul className="text-sm text-amber-700 mt-2 space-y-1">
                  <li>• All fees are non-refundable once the auction is won</li>
                  <li>
                    • Payment must be received by the deadline to avoid
                    penalties
                  </li>
                  <li>• Additional fees may apply for special services</li>
                  <li>• Tax rates may vary based on your location</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeesCostTransparency;
