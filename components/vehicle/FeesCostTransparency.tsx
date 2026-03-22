"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  Calculator,
  Clock,
  Info,
  TrendingUp,
  CreditCard,
  FileText,
} from "lucide-react";
import { FeeStructure as VehicleFees } from "@/types/vehicle";
import { formatCurrency } from "@/lib/utils";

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
    const buyerFee = bidValue * (fees.buyerFeePercentage / 100);
    const internetFee = fees.internetFee || 0;
    const storageFee = fees.storageFee || 0;
    const subtotal = bidValue + buyerFee + internetFee + storageFee;
    const tax = subtotal * (fees.taxRate / 100);
    return subtotal + tax;
  };

  const totalCost = calculateTotalCost(bidAmount);
  const buyerFeeAmount = bidAmount * (fees.buyerFeePercentage / 100);
  const internetFeeAmount = fees.internetFee || 0;
  const storageFeeAmount = fees.storageFee || 0;
  const subtotal = bidAmount + buyerFeeAmount + internetFeeAmount + storageFeeAmount;
  const taxAmount = subtotal * (fees.taxRate / 100);

  const feeBreakdown = [
    {
      label: "Estimated Bid",
      amount: bidAmount,
      color: "text-blue-600",
      icon: <DollarSign className="w-4 h-4" />,
    },
    {
      label: `Buyer Fee (${fees.buyerFeePercentage}%)`,
      amount: buyerFeeAmount,
      color: "text-purple-600",
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      label: "Internet Fee",
      amount: internetFeeAmount,
      color: "text-green-600",
      icon: <CreditCard className="w-4 h-4" />,
    },
    {
      label: "Storage Fee",
      amount: storageFeeAmount,
      color: "text-orange-600",
      icon: <Clock className="w-4 h-4" />,
    },
    {
      label: `Tax (${fees.taxRate}%)`,
      amount: taxAmount,
      color: "text-red-600",
      icon: <FileText className="w-4 h-4" />,
    },
  ];

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-neutral-grey p-8 font-sans ${className}`}>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">
            Fees & Cost Transparency
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowCalculator(!showCalculator)}
            className="flex items-center space-x-2 px-4 py-2 text-[11px] font-black uppercase tracking-widest bg-[#F8F9FA] border border-neutral-grey text-[#333333] rounded transition-all shadow-sm"
          >
            <Calculator className="w-4 h-4 text-primary-red" />
            <span>{showCalculator ? "Hide" : "Show"} Calculator</span>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Fee Breakdown */}
            <div className="lg:col-span-2 space-y-3">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Itemized Breakdown</h4>
                {feeBreakdown.map((fee, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded border border-neutral-grey shadow-sm"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded border border-neutral-grey text-[#333333] shadow-sm">
                                {fee.icon}
                            </div>
                            <span className="text-[11px] font-black text-[#333333] uppercase tracking-wide">
                                {fee.label}
                            </span>
                        </div>
                        <span className={`text-sm font-black ${fee.color}`}>
                            {formatCurrency(fee.amount)}
                        </span>
                    </div>
                ))}
            </div>

            {/* Total Cost Summary */}
            <div className="space-y-6">
                <div className="p-6 bg-gradient-to-br from-primary-red to-[#C8102E] rounded text-white shadow-xl">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-80">Estimated Total Cost</h4>
                    <div className="text-4xl font-black mb-2">
                        {formatCurrency(totalCost)}
                    </div>
                    <p className="text-[10px] font-bold uppercase opacity-90 leading-relaxed">
                        Estimated fees: {formatCurrency(totalCost - bidAmount)}
                    </p>
                </div>

                <div className="p-6 bg-amber-50 rounded border border-amber-100">
                    <div className="flex items-center gap-3 mb-3">
                        <Info className="w-5 h-5 text-amber-600" />
                        <h4 className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Important</h4>
                    </div>
                    <ul className="text-[10px] font-bold text-amber-800 uppercase space-y-2 tracking-wide leading-relaxed">
                        <li>• Fees are non-refundable</li>
                        <li>• Payment deadline: {new Date(fees.paymentDeadline).toLocaleDateString()}</li>
                        <li>• Local taxes apply</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Calculator Expansion */}
        {showCalculator && (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 bg-[#F8F9FA] rounded border border-neutral-grey"
            >
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Adjustment Calculator</h4>
                <div className="max-w-md">
                    <label className="block text-[10px] font-black text-[#333333] uppercase tracking-widest mb-2">Your Potential Bid</label>
                    <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="number"
                            value={bidAmount}
                            onChange={(e) => setBidAmount(Number(e.target.value))}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-neutral-grey rounded font-black text-[#333333] focus:ring-2 focus:ring-primary-red outline-none shadow-inner"
                        />
                    </div>
                </div>
            </motion.div>
        )}
    </div>
  );
};

export default FeesCostTransparency;
