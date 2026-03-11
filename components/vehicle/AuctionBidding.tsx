'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, TrendingUp, Users, MapPin, Heart, Gavel, DollarSign, Timer } from 'lucide-react'
import { Vehicle, User } from '@/types/vehicle'
import { formatCurrency, formatDateTime, getTimeRemaining } from '@/lib/utils'

interface AuctionBiddingProps {
  vehicle: Vehicle
  user: User
  onPlaceBid: (amount: number) => void
  onWatchlistToggle: () => void
}

export default function AuctionBidding({ 
  vehicle, 
  user, 
  onPlaceBid, 
  onWatchlistToggle 
}: AuctionBiddingProps) {
  const [timeRemaining, setTimeRemaining] = useState(() => 
    getTimeRemaining(vehicle.auction.endDate)
  )
  const [bidAmount, setBidAmount] = useState('')
  const [isWatchlisted, setIsWatchlisted] = useState(
    user.watchlist.includes(vehicle.id)
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(getTimeRemaining(vehicle.auction.endDate))
    }, 1000)

    return () => clearInterval(timer)
  }, [vehicle.auction.endDate])

  const handlePlaceBid = () => {
    const amount = parseFloat(bidAmount)
    if (amount >= vehicle.auction.minimumBid) {
      onPlaceBid(amount)
      setBidAmount('')
    }
  }

  const handleWatchlistToggle = () => {
    setIsWatchlisted(!isWatchlisted)
    onWatchlistToggle()
  }

  const nextMinimumBid = vehicle.auction.currentBid + 25

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Auction Status & Countdown */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`rounded-xl p-6 ${
          timeRemaining.isExpired 
            ? 'bg-red-50 border-2 border-red-200' 
            : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Gavel className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">
              {vehicle.auction.type} Auction
            </h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            vehicle.auction.isActive 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {vehicle.auction.isActive ? 'Active' : 'Ended'}
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="text-center mb-4">
          <div className="text-sm text-gray-600 mb-2">Time Remaining</div>
          {timeRemaining.isExpired ? (
            <div className="text-2xl font-bold text-red-600">Auction Ended</div>
          ) : (
            <div className="flex justify-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{timeRemaining.days}</div>
                <div className="text-xs text-gray-500">Days</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{timeRemaining.hours}</div>
                <div className="text-xs text-gray-500">Hours</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{timeRemaining.minutes}</div>
                <div className="text-xs text-gray-500">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{timeRemaining.seconds}</div>
                <div className="text-xs text-gray-500">Seconds</div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Timer className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Start:</span>
            <span className="font-medium">{formatDateTime(vehicle.auction.startDate)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">End:</span>
            <span className="font-medium">{formatDateTime(vehicle.auction.endDate)}</span>
          </div>
          {vehicle.auction.laneNumber && (
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">Lane/Run:</span>
              <span className="font-medium">{vehicle.auction.laneNumber}/{vehicle.auction.runNumber}</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Current Bid Information */}
      <motion.div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bidding Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-green-600 font-medium">Current Bid</span>
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-700">
                {formatCurrency(vehicle.auction.currentBid)}
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-blue-600 font-medium">Minimum Bid</span>
                <DollarSign className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-xl font-semibold text-blue-700">
                {formatCurrency(vehicle.auction.minimumBid)}
              </div>
              <div className="text-xs text-blue-600 mt-1">
                Next minimum: {formatCurrency(nextMinimumBid)}
              </div>
            </div>

            {vehicle.auction.hasReserve && (
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-sm text-yellow-800">
                    This auction has a reserve price
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Bidding Actions */}
          <div className="space-y-4">
            {vehicle.auction.isActive && !timeRemaining.isExpired && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Bid Amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                      placeholder={formatCurrency(nextMinimumBid)}
                      min={nextMinimumBid}
                      step="25"
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePlaceBid}
                  disabled={!user.isAuthenticated || parseFloat(bidAmount) < nextMinimumBid}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                    user.isAuthenticated && parseFloat(bidAmount) >= nextMinimumBid
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {user.isAuthenticated ? 'Place Bid' : 'Login to Bid'}
                </motion.button>
              </div>
            )}

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWatchlistToggle}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                  isWatchlisted
                    ? 'bg-red-100 text-red-700 hover:bg-red-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart className={`w-4 h-4 inline mr-2 ${isWatchlisted ? 'fill-current' : ''}`} />
                {isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Location Information */}
      <motion.div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Location</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="font-medium text-gray-900">{vehicle.location.branchName}</div>
            <div className="text-sm text-gray-600">{vehicle.location.address}</div>
            <div className="text-sm text-gray-600">
              {vehicle.location.city}, {vehicle.location.state} {vehicle.location.zipCode}
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <div>Phone: {vehicle.location.phone}</div>
            <div>Email: {vehicle.location.email}</div>
            <div className="mt-2">
              <span className="font-medium">Yard Hours:</span>
              <div>Mon-Fri: {vehicle.location.yardHours.monday}</div>
              <div>Saturday: {vehicle.location.yardHours.saturday}</div>
              <div>Sunday: {vehicle.location.yardHours.sunday}</div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
