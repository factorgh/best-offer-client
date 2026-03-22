import { Auction } from "./user";

export interface Highlight {
  id: string;
  type: string;
  color: string;
}

export interface Condition {
  primaryDamage: string;
  secondaryDamage?: string;
  lossType?: string;
  runAndDrive: boolean;
  airbagStatus?: string;
  sellerNotes?: string;
  conditionRemarks?: string;
}

export interface Specifications {
  engine: string;
  transmission?: string;
  driveType: string;
  fuelType: string;
  cylinders?: string;
  exteriorColor: string;
  interiorColor?: string;
  keysAvailable: boolean;
}

export interface MediaItem {
  id: string;
  url: string;
  thumbnailUrl: string;
  category: string;
  description: string;
}

export interface Media {
  images: MediaItem[];
  videos?: {
    id: string;
    url: string;
    thumbnailUrl: string;
    type: string;
    duration: number;
  }[];
  has360View: boolean;
}

export interface YardHours {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface LocationDetail {
    id: string;
    branchName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
    email: string;
    yardHours: YardHours;
    pickupInstructions: string;
    loadingAssistance: boolean;
}

export interface FeeStructure {
    buyerFee: number;
    buyerFeePercentage: number;
    storageFee: number;
    storageFeePerDay: number;
    taxRate: number;
    paymentDeadline: string;
    internetFee: number;
}

export interface Documentation {
    titleType: string;
    titleState: string;
    documentationNotes: string;
    titleDeliveryMethod: string;
    exportEligible: boolean;
    specialNotes: string;
}

export interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  odometer: number;
  titleType: string;
  primaryDamage: string;
  runAndDrive: boolean;
  keysAvailable: boolean;
  fuelType: string;
  currentBid: number;
  buyNow: number | null;
  bidCount: number;
  endDate: string;
  location: string;
  state: string;
  img: string;
  isLive: boolean;
  isFeatured: boolean;
  isHot: boolean;
  lotNumber: string;
  stockNumber: string;
  vinSnippet: string;
  vin?: string;
  lane: string;
  runNumber: string;
  acv: number;
  estRepairCost: number;
  highlights: any[]; // Supports both flattened strings and rich objects
  engine: string;
  color: string;
  driveType: string;
  
  // Nested rich details for Detail Page
  auction?: Auction;
  condition?: Condition;
  specifications?: Specifications;
  media?: Media;
  locationDetail?: LocationDetail;
  fees?: FeeStructure;
  documentation?: Documentation;
}
