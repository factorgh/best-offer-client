import { notFound } from "next/navigation";
import VehicleOverview from "@/components/vehicle/VehicleOverview";
import AuctionBidding from "@/components/vehicle/AuctionBidding";
import VehicleCondition from "@/components/vehicle/VehicleCondition";
import MediaGallery from "@/components/vehicle/MediaGallery";
import BidHistory from "@/components/vehicle/BidHistory";
import TechnicalSpecifications from "@/components/vehicle/TechnicalSpecifications";
import TitleDocumentation from "@/components/vehicle/TitleDocumentation";
import FeesCostTransparency from "@/components/vehicle/FeesCostTransparency";
import LocationLogistics from "@/components/vehicle/LocationLogistics";
import { Vehicle, User } from "@/types/vehicle";

// Mock data - in a real app, this would come from an API
const mockVehicle: Vehicle = {
  id: "1",
  year: 2022,
  make: "Honda",
  model: "Accord EX",
  vin: "1HGCV1F33MA123456",
  stockNumber: "A12345",
  lotNumber: "67890",
  odometer: 45230,
  odometerStatus: "Actual",
  titleType: "Clean",
  titleState: "CA",
  highlights: [
    { id: "1", type: "Run & Drive", color: "bg-green-600" },
    { id: "2", type: "Buy Now", color: "bg-blue-600" },
    { id: "3", type: "Hot Item", color: "bg-red-600" },
  ],
  auction: {
    id: "auction1",
    type: "Timed",
    startDate: "2024-03-15T10:00:00Z",
    endDate: "2024-03-20T18:00:00Z",
    currentBid: 12500,
    minimumBid: 13000,
    reservePrice: 15000,
    hasReserve: true,
    laneNumber: "A",
    runNumber: "123",
    bidHistory: [
      {
        id: "bid1",
        amount: 12000,
        timestamp: "2024-03-18T14:30:00Z",
        bidderId: "user1",
        bidderName: "John D.",
        isMaxBid: false,
      },
      {
        id: "bid2",
        amount: 12500,
        timestamp: "2024-03-18T15:45:00Z",
        bidderId: "user2",
        bidderName: "Sarah M.",
        isMaxBid: true,
      },
    ],
    isActive: true,
  },
  condition: {
    primaryDamage: "Front End Damage",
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
        url: "https://via.placeholder.com/800x600/1e40af/ffffff?text=Exterior+Front",
        thumbnailUrl:
          "https://via.placeholder.com/200x150/1e40af/ffffff?text=Front",
        category: "Exterior",
        description: "Front exterior view",
      },
      {
        id: "img2",
        url: "https://via.placeholder.com/800x600/1e40af/ffffff?text=Interior+Dashboard",
        thumbnailUrl:
          "https://via.placeholder.com/200x150/1e40af/ffffff?text=Dashboard",
        category: "Interior",
        description: "Dashboard and controls",
      },
      {
        id: "img3",
        url: "https://via.placeholder.com/800x600/1e40af/ffffff?text=Damage+Close-up",
        thumbnailUrl:
          "https://via.placeholder.com/200x150/1e40af/ffffff?text=Damage",
        category: "Damage",
        description: "Close-up of front damage",
      },
      {
        id: "img4",
        url: "https://via.placeholder.com/800x600/1e40af/ffffff?text=Engine+Bay",
        thumbnailUrl:
          "https://via.placeholder.com/200x150/1e40af/ffffff?text=Engine",
        category: "Engine",
        description: "Engine compartment",
      },
    ],
    videos: [
      {
        id: "vid1",
        url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        thumbnailUrl:
          "https://via.placeholder.com/200x150/000000/ffffff?text=Engine+Start",
        type: "Engine Start",
        duration: 45,
      },
    ],
    has360View: true,
  },
  location: {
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
    pickupInstructions:
      "Bring valid ID and payment confirmation. Loading assistance available.",
    loadingAssistance: true,
  },
  fees: {
    buyerFee: 450,
    buyerFeePercentage: 3.5,
    storageFee: 25,
    storageFeePerDay: 15,
    taxRate: 8.75,
    paymentDeadline: "2024-03-25T17:00:00Z",
    internetFee: 75,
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
  name: "Test User",
  email: "test@example.com",
  isAuthenticated: true,
  canViewFullVin: true,
  canViewBidHistory: true,
  watchlist: ["2", "3"],
};

async function getVehicle(id: string): Promise<Vehicle | null> {
  // In a real app, this would fetch from your API
  return id === "1" ? mockVehicle : null;
}

async function getUser(): Promise<User> {
  // In a real app, this would fetch from your auth system
  return mockUser;
}

export default async function VehicleDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const vehicle = await getVehicle(params.id);
  const user = await getUser();

  if (!vehicle) {
    notFound();
  }

  const handlePlaceBid = (amount: number) => {
    console.log("Placing bid:", amount);
    // In a real app, this would call your API
  };

  const handleWatchlistToggle = () => {
    console.log("Toggling watchlist");
    // In a real app, this would call your API
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8">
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
            bids={vehicle.auction.bidHistory}
            currentUser={user}
            isAuthenticated={!!user}
          />

          {/* Technical Specifications */}
          <TechnicalSpecifications specifications={vehicle.specifications} />

          {/* Title & Documentation */}
          <TitleDocumentation documentation={vehicle.documentation} />

          {/* Fees & Cost Transparency */}
          <FeesCostTransparency
            fees={vehicle.fees}
            currentBid={vehicle.auction.currentBid}
          />

          {/* Location & Logistics */}
          <LocationLogistics location={vehicle.location} />
        </div>
      </div>
    </div>
  );
}
