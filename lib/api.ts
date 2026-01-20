import { create } from 'zustand'

// Define types for the auth store
export interface User {
  id: string
  firstName: string
  lastName: string
  name?: string
  email: string
  role: string
}

export interface Station {
  id: string
  stationCode: string
  stationName?: string
  name: string
}

interface AuthStore {
  user: User | null
  stations: Station[]
  setUser: (user: User | null) => void
  setStations: (stations: Station[]) => void
}

// Create zustand store for auth
export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  stations: [],
  setUser: (user) => set({ user }),
  setStations: (stations) => set({ stations }),
}))

// Get stations function
export function getStations(): Station[] {
  // TODO: Implement actual stations fetching logic
  return useAuthStore.getState().stations
}

// Logout function
export async function logout() {
  // TODO: Implement actual logout logic
  console.log('Logging out...')
  // Clear auth store
  useAuthStore.setState({ user: null, stations: [] })
}
