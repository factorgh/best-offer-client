export interface Vehicle {
  id: string
  year: number
  make: string
  model: string
  vin: string
  stockNumber: string
  lotNumber: string
  odometer: number
  odometerStatus: 'Actual' | 'Not Actual' | 'Exceeds Limits'
  titleType: string
  titleState: string
  highlights: VehicleHighlight[]
  auction: Auction
  condition: VehicleCondition
  specifications: VehicleSpecifications
  media: VehicleMedia
  location: VehicleLocation
  fees: VehicleFees
  documentation: VehicleDocumentation
}

export interface VehicleHighlight {
  id: string
  type: 'Run & Drive' | 'Buy Now' | 'No Reserve' | 'Hot Item' | 'New Arrivals'
  color: string
}

export interface Auction {
  id: string
  type: 'Live' | 'Timed' | 'Buy Now'
  startDate: string
  endDate: string
  currentBid: number
  minimumBid: number
  reservePrice?: number
  hasReserve: boolean
  laneNumber?: string
  runNumber?: string
  bidHistory: Bid[]
  isActive: boolean
}

export interface Bid {
  id: string
  amount: number
  timestamp: string
  bidderId: string
  bidderName: string
  isMaxBid: boolean
}

export interface VehicleCondition {
  primaryDamage: string
  secondaryDamage?: string
  lossType: 'Collision' | 'Theft' | 'Flood' | 'Fire' | 'Other'
  runAndDrive: boolean
  airbagStatus: 'Deployed' | 'Not Deployed' | 'Unknown'
  sellerNotes?: string
  conditionRemarks?: string
}

export interface VehicleSpecifications {
  engine: string
  transmission: string
  driveType: 'FWD' | 'RWD' | 'AWD' | '4WD'
  fuelType: string
  cylinders: string
  exteriorColor: string
  interiorColor: string
  keysAvailable: boolean
}

export interface VehicleMedia {
  images: VehicleImage[]
  videos: VehicleVideo[]
  has360View: boolean
}

export interface VehicleImage {
  id: string
  url: string
  thumbnailUrl: string
  category: 'Exterior' | 'Interior' | 'Damage' | 'Engine' | 'Dashboard'
  description?: string
}

export interface VehicleVideo {
  id: string
  url: string
  thumbnailUrl: string
  type: 'Engine Start' | 'Walk Around' | 'Test Drive'
  duration?: number
}

export interface VehicleLocation {
  id: string
  branchName: string
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  email: string
  yardHours: YardHours
  pickupInstructions?: string
  loadingAssistance: boolean
}

export interface YardHours {
  monday: string
  tuesday: string
  wednesday: string
  thursday: string
  friday: string
  saturday: string
  sunday: string
}

export interface VehicleFees {
  buyerFee: number
  buyerFeePercentage: number
  storageFee: number
  storageFeePerDay: number
  taxRate: number
  paymentDeadline: string
  internetFee: number
}

export interface VehicleDocumentation {
  titleType: string
  titleState: string
  documentationNotes?: string
  titleDeliveryMethod: string
  exportEligible: boolean
  specialNotes?: string
}

export interface User {
  id: string
  name: string
  email: string
  isAuthenticated: boolean
  canViewFullVin: boolean
  canViewBidHistory: boolean
  watchlist: string[]
}

export interface MarketAnalytics {
  marketValueEstimate: {
    low: number
    high: number
    average: number
  }
  repairCostEstimate: {
    min: number
    max: number
    average: number
  }
  comparableSales: ComparableSale[]
  riskScore: number
  vinHistory?: VinHistory
}

export interface ComparableSale {
  id: string
  year: number
  make: string
  model: string
  salePrice: number
  saleDate: string
  location: string
  condition: string
}

export interface VinHistory {
  accidents: number
  owners: number
  titleHistory: string[]
  serviceRecords: number
}
