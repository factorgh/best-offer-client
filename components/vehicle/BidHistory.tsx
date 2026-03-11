"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User, TrendingUp, Shield, AlertCircle } from "lucide-react";
import { Bid, User as UserType } from "@/types/vehicle";

interface BidHistoryProps {
  bids: Bid[];
  currentUser?: UserType;
  isAuthenticated: boolean;
  className?: string;
}

interface BidPattern {
  type: "aggressive" | "conservative" | "strategic";
  description: string;
  color: string;
}

const BidHistory: React.FC<BidHistoryProps> = ({
  bids,
  currentUser,
  isAuthenticated,
  className = "",
}) => {
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [selectedBid, setSelectedBid] = useState<Bid | null>(null);

  const canViewFullHistory = isAuthenticated && currentUser?.canViewBidHistory;

  const analyzeBiddingPattern = (bidHistory: Bid[]): BidPattern => {
    if (bidHistory.length < 3) {
      return {
        type: "conservative",
        description: "Limited bidding history available",
        color: "text-gray-500",
      };
    }

    const recentBids = bidHistory.slice(0, 5);
    const bidIncrements = recentBids
      .slice(1)
      .map((bid, index) => bid.amount - recentBids[index].amount);

    const avgIncrement =
      bidIncrements.reduce((a, b) => a + b, 0) / bidIncrements.length;
    const maxBid = Math.max(...recentBids.map((b) => b.amount));
    const minBid = Math.min(...recentBids.map((b) => b.amount));

    if (avgIncrement > maxBid * 0.05) {
      return {
        type: "aggressive",
        description:
          "This bidder is aggressive, often bidding above minimum increments",
        color: "text-red-500",
      };
    } else if (avgIncrement < maxBid * 0.02) {
      return {
        type: "conservative",
        description:
          "This bidder is conservative, often bidding minimum amounts",
        color: "text-blue-500",
      };
    } else {
      return {
        type: "strategic",
        description:
          "This bidder shows strategic patterns with varied bid amounts",
        color: "text-purple-500",
      };
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const bidTime = new Date(timestamp);
    const diffInMinutes = Math.floor(
      (now.getTime() - bidTime.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    if (diffInMinutes < 1440)
      return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  const displayBids = canViewFullHistory ? bids : bids.slice(0, 3);

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Bid History</h3>
          <div className="flex items-center space-x-4">
            {isAuthenticated && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAnalysis(!showAnalysis)}
                className="flex items-center space-x-2 px-3 py-1 text-sm bg-purple-50 text-purple-600 rounded-md hover:bg-purple-100 transition-colors"
              >
                <TrendingUp className="w-4 h-4" />
                <span>Analysis</span>
              </motion.button>
            )}
            {!isAuthenticated && (
              <div className="flex items-center space-x-2 text-amber-600 text-sm">
                <Shield className="w-4 h-4" />
                <span>Sign in to view full history</span>
              </div>
            )}
          </div>
        </div>

        <AnimatePresence>
          {showAnalysis && isAuthenticated && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-gray-50 rounded-lg"
            >
              <h4 className="font-medium text-gray-900 mb-2">
                Bidding Pattern Analysis
              </h4>
              {bids.length > 0 ? (
                <div className="space-y-2">
                  {(() => {
                    const pattern = analyzeBiddingPattern(bids);
                    return (
                      <>
                        <div
                          className={`flex items-center space-x-2 ${pattern.color}`}
                        >
                          <TrendingUp className="w-4 h-4" />
                          <span className="capitalize font-medium">
                            {pattern.type} Bidder
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {pattern.description}
                        </p>
                      </>
                    );
                  })()}
                  <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                    <div>
                      <span className="text-gray-500">Total Bids:</span>
                      <span className="ml-2 font-medium">{bids.length}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Highest Bid:</span>
                      <span className="ml-2 font-medium">
                        ${bids[0]?.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">
                  No bidding data available for analysis
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {displayBids.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No bids placed yet</p>
                <p className="text-sm text-gray-400 mt-1">
                  Be the first to place a bid!
                </p>
              </motion.div>
            ) : (
              displayBids.map((bid, index) => (
                <motion.div
                  key={bid.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedBid(bid)}
                  className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${
                    index === 0
                      ? "bg-green-50 border-green-200"
                      : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-gray-300">
                      <User className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">
                          {canViewFullHistory
                            ? bid.bidderName
                            : `Bidder ${index + 1}`}
                        </span>
                        {bid.isMaxBid && (
                          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
                            Max Bid
                          </span>
                        )}
                        {index === 0 && (
                          <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{formatTimeAgo(bid.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      ${bid.amount.toLocaleString()}
                    </div>
                    {index > 0 && (
                      <div className="text-xs text-gray-500">
                        +$
                        {(
                          bid.amount - displayBids[index - 1].amount
                        ).toLocaleString()}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>

          {!canViewFullHistory && bids.length > 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-4 border-t border-gray-200"
            >
              <p className="text-sm text-gray-500">
                +{bids.length - 3} more bids{" "}
                <span className="text-amber-600 font-medium">
                  Sign in to view all
                </span>
              </p>
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {selectedBid && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedBid(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-lg p-6 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <h4 className="font-semibold text-gray-900 mb-4">
                  Bid Details
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Bidder:</span>
                    <span className="font-medium">
                      {canViewFullHistory
                        ? selectedBid.bidderName
                        : "Anonymous"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Amount:</span>
                    <span className="font-bold text-lg">
                      ${selectedBid.amount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time:</span>
                    <span>
                      {new Date(selectedBid.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span>
                      {selectedBid.isMaxBid ? "Maximum Bid" : "Standard Bid"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedBid(null)}
                  className="mt-6 w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BidHistory;
