export type UserRole = 'admin' | 'driver' | 'passenger' | 'support'
export type AccountStatus = 'active' | 'suspended' | 'pending' | 'banned'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  status: AccountStatus
  avatarUrl?: string
  createdAt: string
  lastActiveAt: string
}

export interface Driver extends User {
  role: 'driver'
  licenseNumber: string
  vehicleModel: string
  vehiclePlate: string
  rating: number
  totalTrips: number
  isOnline: boolean
  verificationStatus: 'verified' | 'pending' | 'rejected'
}

export interface Passenger extends User {
  role: 'passenger'
  rating: number
  totalTrips: number
}

export type RideStatus =
  | 'requested'
  | 'matched'
  | 'driver_en_route'
  | 'in_progress'
  | 'completed'
  | 'cancelled'

export interface Ride {
  id: string
  reference: string
  passengerId: string
  passengerName: string
  driverId?: string
  driverName?: string
  pickup: string
  dropoff: string
  distanceKm: number
  fare: number
  currency: string
  status: RideStatus
  scheduledAt?: string
  startedAt?: string
  completedAt?: string
  createdAt: string
}

export interface LiveTrip {
  rideId: string
  reference: string
  driverName: string
  passengerName: string
  pickup: string
  dropoff: string
  progressPercent: number
  etaMinutes: number
  lat: number
  lng: number
}

export type PaymentStatus = 'paid' | 'pending' | 'refunded' | 'failed'

export interface Payment {
  id: string
  rideReference: string
  amount: number
  currency: string
  method: 'card' | 'wallet' | 'cash'
  status: PaymentStatus
  createdAt: string
}

export interface DashboardStats {
  totalUsers: number
  activeDrivers: number
  ridesToday: number
  revenueToday: number
  ridesInProgress: number
  pendingVerifications: number
}
