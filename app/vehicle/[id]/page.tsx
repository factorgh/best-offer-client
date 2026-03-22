"use client";

import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VehicleOverview from "@/components/vehicle/VehicleOverview";
import AuctionBidding from "@/components/vehicle/AuctionBidding";
import VehicleCondition from "@/components/vehicle/VehicleCondition";
import MediaGallery from "@/components/vehicle/MediaGallery";
import BidHistory from "@/components/vehicle/BidHistory";
import TechnicalSpecifications from "@/components/vehicle/TechnicalSpecifications";
import TitleDocumentation from "@/components/vehicle/TitleDocumentation";
import FeesCostTransparency from "@/components/vehicle/FeesCostTransparency";
import LocationLogistics from "@/components/vehicle/LocationLogistics";
import { Vehicle } from "@/types/vehicle";
import { User } from "@/types/user";

// Mock data - in a real app, this would come from an API
const mockVehicle: Vehicle = {
  id: "1",
  year: 2022,
  make: "Honda",
  model: "Accord EX",
  trim: "EX",
  vin: "1HGCV1F33MA123456",
  vinSnippet: "1HGCV1F33MA******",
  stockNumber: "A12345",
  lotNumber: "67890",
  odometer: 45230,
  titleType: "Clean",
  primaryDamage: "Front End Damage",
  runAndDrive: true,
  keysAvailable: true,
  fuelType: "Gasoline",
  currentBid: 12500,
  buyNow: 15000,
  bidCount: 12,
  endDate: "Mar 25, 2024",
  location: "Los Angeles, CA",
  state: "CA",
  img: "https://images.unsplash.com/photo-1542362567-b052fd13e1f2?w=800&q=80",
  isLive: true,
  isFeatured: false,
  isHot: true,
  lane: "A",
  runNumber: "123",
  acv: 22000,
  estRepairCost: 4500,
  engine: "1.5L Turbo I4",
  color: "Silver",
  driveType: "FWD",
  highlights: [
    { id: "1", type: "Run & Drive", color: "bg-green-600" },
    { id: "2", type: "Buy Now", color: "bg-blue-600" },
    { id: "3", type: "Hot Item", color: "bg-red-600" },
  ],
  auction: {
    id: "auction1",
    vehicleId: "1",
    currentBid: 12500,
    minimumBid: 13000,
    reservePrice: 15000,
    hasReserve: true,
    startTime: "2024-03-15T10:00:00Z",
    endTime: "2024-03-20T18:00:00Z",
    status: "Active",
    laneNumber: "A",
    runNumber: "123",
    createdAt: "2024-03-10T00:00:00Z",
    updatedAt: "2024-03-18T15:45:00Z",
    bids: [
      {
        id: "bid1",
        auctionId: "auction1",
        userId: "user1",
        amount: 12000,
        timestamp: "2024-03-18T14:30:00Z",
        bidderName: "John D.",
        isMaxBid: false,
        createdAt: "2024-03-18T14:30:00Z"
      },
      {
        id: "bid2",
        auctionId: "auction1",
        userId: "user2",
        amount: 12500,
        timestamp: "2024-03-18T15:45:00Z",
        bidderName: "Sarah M.",
        isMaxBid: true,
        createdAt: "2024-03-18T15:45:00Z"
      },
    ]
  },
  condition: {
    primaryDamage: "Front End",
    secondaryDamage: "Minor Scratches",
    lossType: "Collision",
    runAndDrive: true,
    airbagStatus: "Not Deployed",
    sellerNotes: "Vehicle runs and drives well. Minor cosmetic issues only.",
    conditionRemarks: "Regular maintenance performed. All systems operational.",
  },
  specifications: {
    engine: "1.5L Turbo I4",
    transmission: "CVT",
    driveType: "FWD",
    fuelType: "Gasoline",
    cylinders: "4",
    exteriorColor: "Silver",
    interiorColor: "Black",
    keysAvailable: true,
  },
  media: {
    images: [
      {
        id: "img1",
        url: "https://images.unsplash.com/photo-1542362567-b052fd13e1f2?w=800",
        thumbnailUrl: "https://images.unsplash.com/photo-1542362567-b052fd13e1f2?w=200",
        category: "Exterior",
        description: "Front exterior view",
      }
    ],
    has360View: true,
  },
  locationDetail: {
    id: "loc1",
    branchName: "Los Angeles Branch",
    address: "1234 Industrial Way",
    city: "Los Angeles",
    state: "CA",
    zipCode: "90001",
    phone: "(555) 123-4567",
    email: "la@bestofferauction.com",
    yardHours: {
      monday: "8:00 AM - 5:00 PM",
      tuesday: "8:00 AM - 5:00 PM",
      wednesday: "8:00 AM - 5:00 PM",
      thursday: "8:00 AM - 5:00 PM",
      friday: "8:00 AM - 5:00 PM",
      saturday: "9:00 AM - 2:00 PM",
      sunday: "Closed",
    },
    pickupInstructions: "Bring valid ID and payment confirmation. Loading assistance available.",
    loadingAssistance: true,
  },
  fees: {
    buyerFee: 450,
    buyerFeePercentage: 3.5,
    storageFee: 25,
    storageFeePerDay: 15,
    taxRate: 8.75,
    internetFee: 75,
    paymentDeadline: "2024-03-25T17:00:00Z"
  },
  documentation: {
    titleType: "Clean",
    titleState: "CA",
    documentationNotes: "All documents available for review.",
    titleDeliveryMethod: "Electronic",
    exportEligible: true,
    specialNotes: "No liens on title.",
  },
};

const mockUser: User = {
  id: "user123",
  email: "test@example.com",
  firstName: "Test",
  lastName: "User",
  role: "User",
  emailVerified: true,
  createdAt: "2024-01-01T00:00:00Z",
  canViewFullVin: true,
  canViewBidHistory: true,
  watchlist: ["2", "3"]
};

export default function VehicleDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const vehicle = mockVehicle; // Simulated fetch
  const user = mockUser;

  if (!vehicle) {
    notFound();
  }

  const handlePlaceBid = (amount: number) => {
    console.log("Placing bid:", amount);
  };

  const handleWatchlistToggle = () => {
    console.log("Toggling watchlist");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Vehicle Overview */}
          <VehicleOverview vehicle={vehicle} user={user} />

          {/* Media Gallery */}
          <MediaGallery vehicle={vehicle} />

          {/* Auction & Bidding */}
          <AuctionBidding
            vehicle={vehicle}
            user={user}
            onPlaceBid={handlePlaceBid}
            onWatchlistToggle={handleWatchlistToggle}
          />

          {/* Vehicle Condition */}
          <VehicleCondition vehicle={vehicle} />

          {/* Bid History */}
          <BidHistory
            bids={vehicle.auction?.bids || []}
            currentUser={user}
            isAuthenticated={true}
          />

          {/* Technical Specifications */}
          <TechnicalSpecifications specifications={vehicle.specifications!} />

          {/* Title & Documentation */}
          <TitleDocumentation documentation={vehicle.documentation!} />

          {/* Fees & Cost Transparency */}
          <FeesCostTransparency
            fees={vehicle.fees!}
            currentBid={vehicle.auction?.currentBid || 0}
          />

          {/* Location & Logistics */}
          <LocationLogistics location={vehicle.locationDetail!} />
        </div>
      </div>
      <Footer />
    </div>
  );
}
