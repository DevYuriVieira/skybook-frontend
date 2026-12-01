export type CabinClass = 'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST';

export type SeatStatus = 'AVAILABLE' | 'HELD' | 'BOOKED';

export type ReservationStatus =
  | 'PENDING_PASSENGERS'
  | 'AWAITING_PAYMENT'
  | 'CONFIRMED'
  | 'EXPIRED'
  | 'CANCELLED';

export type PaymentStatus = 'PENDING' | 'SUCCEEDED' | 'FAILED' | 'REFUNDED';

export interface ApiErrorPayload {
  timestamp: string;
  status: number;
  code: string;
  message: string;
  path: string;
  fieldErrors?: Record<string, string> | null;
}

export interface PagedResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: string;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
  user: UserProfile;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
}

export interface Flight {
  id: string;
  flightNumber: string;
  airlineCode: string;
  airlineName: string;
  aircraftModel: string;
  hasResidenceSuite: boolean;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  departureUtc: string;
  arrivalUtc: string;
  durationMinutes: number;
  stops: number;
  basePrice: number;
  cabinPrice: number;
  cabinClass: CabinClass;
  currency: string;
  status: string;
  gate: string | null;
  availableSeats: number;
}

export interface FlightSearchParams {
  origin?: string;
  destination?: string;
  departureDate?: string;
  cabinClass: CabinClass;
  passengers: number;
  maxPrice?: number;
  maxDurationMinutes?: number;
  airlineCode?: string;
  maxStops?: number;
  sortBy?: 'departure_asc' | 'price_asc' | 'price_desc' | 'duration_asc';
  page?: number;
  size?: number;
}

export interface Seat {
  inventoryId: string;
  seatNumber: string;
  cabinClass: CabinClass;
  rowNumber: number;
  columnLetter: string;
  positionX: number;
  positionY: number;
  positionZ: number;
  extraFee: number;
  features: string[];
  restrictions: string[];
  status: SeatStatus;
  heldByCurrentUser: boolean;
  holdExpiresAt: string | null;
}

export interface HoldSeatsResponse {
  flightId: string;
  seatNumbers: string[];
  holdExpiresAt: string;
}

export interface PassengerInput {
  seatNumber: string;
  fullName: string;
  documentNumber: string;
  birthDate: string;
  nationality: string;
  email?: string;
}

export interface ReservationPassenger {
  id: string;
  seatNumber: string;
  cabinClass: CabinClass;
  fullName: string;
  documentNumber: string;
  birthDate: string;
  nationality: string;
  email: string | null;
}

export interface Reservation {
  id: string;
  bookingCode: string;
  flightId: string;
  cabinClass: CabinClass;
  status: ReservationStatus;
  totalAmount: number;
  currency: string;
  mealPreference?: string;
  groundPrivilege?: string;
  expiresAt: string | null;
  createdAt: string;
  passengers: ReservationPassenger[];
}

export interface Payment {
  id: string;
  reservationId: string;
  idempotencyKey: string;
  amount: number;
  currency: string;
  provider: string;
  providerReference: string | null;
  status: PaymentStatus;
  failureReason: string | null;
  sandboxMode: boolean;
  createdAt: string;
}

export interface BoardingPass {
  id: string;
  reservationId: string;
  passCode: string;
  bookingCode: string;
  passengerName: string;
  flightNumber: string;
  originCode: string;
  destinationCode: string;
  departureUtc: string;
  seatNumber: string;
  cabinClass: CabinClass;
  gate: string;
  boardingGroup: string;
  qrPayload: string;
  issuedAt: string;
}
