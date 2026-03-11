"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Vehicle } from "@/types/vehicle";
import {
  Gavel,
  TrendingUp,
  Clock,
  Users,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";

interface BidPlacementProps {
  vehicle: Vehicle;
  currentBid: number;
  minimumBid: number;
  timeRemaining?: string;
  onBidPlaced?: (amount: number) => void;
}

export default function BidPlacement({
  vehicle,
  currentBid,
  minimumBid,
  timeRemaining,
  onBidPlaced,
}: BidPlacementProps) {
  const { state } = useAuth();
  const [bidAmount, setBidAmount] = useState<string>("");
  const [isPlacingBid, setIsPlacingBid] = useState(false);
  const [bidError, setBidError] = useState<string>("");
  const [showBidConfirm, setShowBidConfirm] = useState(false);

  const handleBidAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numbers and decimal point
    if (/^\d*\.?\d{0,2}$/.test(value) || value === "") {
      setBidAmount(value);
      setBidError("");
    }
  };

  const validateBidAmount = (): boolean => {
    const amount = parseFloat(bidAmount);

    if (!amount || amount <= 0) {
      setBidError("Please enter a valid bid amount");
      return false;
    }

    if (amount < minimumBid) {
      setBidError(`Minimum bid is $${minimumBid.toLocaleString()}`);
      return false;
    }

    if (amount > 1000000) {
      setBidError("Maximum bid amount is $1,000,000");
      return false;
    }

    setBidError("");
    return true;
  };

  const handleQuickBid = (multiplier: number) => {
    const newAmount = Math.max(currentBid * multiplier, minimumBid);
    setBidAmount(newAmount.toFixed(2));
    setBidError("");
  };

  const handlePlaceBid = async () => {
    if (!state.isAuthenticated) {
      setBidError("Please log in to place a bid");
      return;
    }

    if (!validateBidAmount()) {
      return;
    }

    const amount = parseFloat(bidAmount);

    // Show confirmation for high bids
    if (amount > currentBid * 1.5) {
      setShowBidConfirm(true);
      return;
    }

    setIsPlacingBid(true);
    setBidError("");

    try {
      // This would call the API to place the bid
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call

      if (onBidPlaced) {
        onBidPlaced(amount);
      }

      setBidAmount("");
      setShowBidConfirm(false);
    } catch (error) {
      setBidError("Failed to place bid. Please try again.");
    } finally {
      setIsPlacingBid(false);
    }
  };

  const confirmBid = async () => {
    const amount = parseFloat(bidAmount);
    setIsPlacingBid(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API call

      if (onBidPlaced) {
        onBidPlaced(amount);
      }

      setBidAmount("");
      setShowBidConfirm(false);
    } catch (error) {
      setBidError("Failed to place bid. Please try again.");
    } finally {
      setIsPlacingBid(false);
    }
  };

  const bidIncrement = Math.max(minimumBid * 0.05, 25); // 5% or $25 minimum

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Place Your Bid</h3>
        {timeRemaining && (
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-red-500" />
            <span className="text-red-600 font-medium">{timeRemaining}</span>
          </div>
        )}
      </div>

      {/* Current Bid Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <Gavel className="w-4 h-4" />
            <span>Current Bid</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            ${currentBid.toLocaleString()}
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm text-blue-600 mb-1">
            <TrendingUp className="w-4 h-4" />
            <span>Minimum Bid</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">
            ${minimumBid.toLocaleString()}
          </p>
        </div>

        <div className="bg-amber-50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm text-amber-600 mb-1">
            <Users className="w-4 h-4" />
            <span>Total Bids</span>
          </div>
          <p className="text-2xl font-bold text-amber-900">
            {vehicle.auction?.bidHistory?.length || 0}
          </p>
        </div>
      </div>

      {/* Bid Input */}
      <div className="space-y-4">
        <div>
          <label
            htmlFor="bidAmount"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Your Bid Amount ($)
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-2xl font-bold">
              $
            </div>
            <input
              id="bidAmount"
              type="text"
              value={bidAmount}
              onChange={handleBidAmountChange}
              placeholder="Enter bid amount"
              className={`w-full pl-8 pr-4 py-4 text-2xl font-bold border-2 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none ${
                bidError ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
              disabled={isPlacingBid}
            />
          </div>
          {bidError && (
            <div className="mt-2 flex items-center gap-2 text-sm text-red-600">
              <AlertCircle className="w-4 h-4" />
              <span>{bidError}</span>
            </div>
          )}
        </div>

        {/* Quick Bid Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => handleQuickBid(1.1)}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            disabled={isPlacingBid}
          >
            +10%
          </button>
          <button
            type="button"
            onClick={() => handleQuickBid(1.25)}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            disabled={isPlacingBid}
          >
            +25%
          </button>
          <button
            type="button"
            onClick={() =>
              setBidAmount(
                Math.max(currentBid + bidIncrement, minimumBid).toFixed(2),
              )
            }
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            disabled={isPlacingBid}
          >
            +${bidIncrement.toFixed(0)}
          </button>
          <button
            type="button"
            onClick={() => handleQuickBid(2)}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
            disabled={isPlacingBid}
          >
            +100%
          </button>
        </div>

        {/* Place Bid Button */}
        <button
          onClick={handlePlaceBid}
          disabled={isPlacingBid || !bidAmount || parseFloat(bidAmount) <= 0}
          className="w-full bg-amber-400 text-gray-900 py-4 px-6 rounded-lg font-bold text-lg hover:bg-amber-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {isPlacingBid ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Placing Bid...
            </>
          ) : (
            <>
              <Gavel className="w-5 h-5" />
              Place Bid
            </>
          )}
        </button>
      </div>

      {/* Bid Confirmation Modal */}
      {showBidConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-amber-500" />
              <h3 className="text-lg font-semibold text-gray-900">
                Confirm High Bid
              </h3>
            </div>

            <p className="text-gray-600 mb-6">
              You're placing a bid of{" "}
              <span className="font-bold text-gray-900">
                ${parseFloat(bidAmount).toLocaleString()}
              </span>
              , which is significantly higher than the current bid of{" "}
              <span className="font-bold text-gray-900">
                ${currentBid.toLocaleString()}
              </span>
              .
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowBidConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmBid}
                disabled={isPlacingBid}
                className="flex-1 bg-amber-400 text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-amber-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isPlacingBid ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Confirming...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Confirm Bid
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Prompt */}
      {!state.isAuthenticated && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-900">
                Login Required
              </p>
              <p className="text-sm text-blue-700">
                You must be logged in to place bids on vehicles.
              </p>
            </div>
          </div>
          <button
            onClick={() => (window.location.href = "/auth")}
            className="mt-3 w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Sign In to Bid
          </button>
        </div>
      )}
    </div>
  );
}
