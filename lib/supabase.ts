import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types
export type ServiceType = 'outstation' | 'local' | 'airport' | 'oneway' | 'sharing' | 'event' | 'multicity' | 'luxury'
export type BookingStatus = 'pending' | 'confirmed' | 'assigned' | 'active' | 'completed' | 'cancelled'

export interface Route {
  id: string
  name: string
  from_city: string
  to_city: string
  distance_km: number
  duration_hrs: string
  base_price: number
  category: string
  icon: string
  is_featured: boolean
}

export interface Booking {
  service_type: ServiceType
  from_city: string
  to_city?: string
  pickup_address?: string
  drop_address?: string
  travel_date?: string
  travel_time?: string
  client_name: string
  client_phone: string
  client_email?: string
  booking_for_someone?: boolean
  passenger_name?: string
  passenger_phone?: string
  car_type?: string
  trip_type?: string
  num_passengers?: number
  is_female_solo?: boolean
  notes?: string
}

// Fetch featured routes
export async function getFeaturedRoutes() {
  const { data, error } = await supabase
    .from('routes')
    .select('*')
    .eq('is_active', true)
    .eq('is_featured', true)
    .order('base_price', { ascending: true })
  
  if (error) throw error
  return data as Route[]
}

// Fetch routes by category
export async function getRoutesByCategory(category: string) {
  let query = supabase
    .from('routes')
    .select('*')
    .eq('is_active', true)
    .order('base_price', { ascending: true })
    .limit(9)
  
  if (category !== 'all') {
    query = query.eq('category', category)
  } else {
    query = query.eq('is_featured', true)
  }
  
  const { data, error } = await query
  if (error) throw error
  return data as Route[]
}

// Create booking
export async function createBooking(booking: Booking) {
  const { data, error } = await supabase
    .from('bookings')
    .insert([booking])
    .select('booking_id')
    .single()
  
  if (error) throw error
  return data
}

// Save lead (incomplete booking)
export async function saveLead(lead: Partial<{
  phone: string
  email: string
  from_city: string
  to_city: string
  service_type: string
  last_step: string
}>) {
  await supabase.from('leads').insert([lead])
}

// Save chat message
export async function saveChatMessage(sessionId: string, role: 'user' | 'assistant', message: string) {
  await supabase.from('chat_messages').insert([{ session_id: sessionId, role, message }])
}