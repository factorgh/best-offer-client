import { Vehicle } from "./vehicle";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'User' | 'Admin' | 'Moderator';
  emailVerified: boolean;
  phoneNumber?: string;
  avatarUrl?: string;
  createdAt: string;
  lastLoginAt?: string;
  // Auth view permissions
  canViewFullVin?: boolean;
  canViewBidHistory?: boolean;
  watchlist?: string[]; 
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
  refreshToken?: string;
  expiresAt?: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  avatarUrl?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'BidPlaced' | 'Outbid' | 'AuctionEnding' | 'AuctionWon' | 'AuctionLost' | 'PaymentRequired' | 'General';
  isRead: boolean;
  createdAt: string;
  readAt?: string;
  relatedEntityId?: string;
}

export interface WatchlistItem {
  id: string;
  vehicleId: string;
  addedAt: string;
  vehicle?: Vehicle;
}

export interface Bid {
  id: string;
  auctionId: string;
  userId: string;
  amount: number;
  timestamp: string;
  isMaxBid: boolean;
  createdAt: string;
  user?: User;
  bidderName?: string;
}

export interface Auction {
  id: string;
  vehicleId: string;
  currentBid: number;
  minimumBid?: number;
  reservePrice?: number;
  hasReserve?: boolean;
  startTime: string;
  endTime: string;
  status: 'Active' | 'Ended' | 'Cancelled';
  winnerId?: string;
  createdAt: string;
  updatedAt: string;
  vehicle?: Vehicle;
  bids?: Bid[];
  laneNumber?: string;
  runNumber?: string;
}
