import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export type ServiceType = 'outstation' | 'local' | 'airport' | 'oneway' | 'sharing' | 'event' | 'multicity' | 'luxury'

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

export interface BookingInput {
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
  booking_source?: string
}

export async function getFeaturedRoutes(): Promise<Route[]> {
  try {
    const { data, error } = await supabase
      .from('routes')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('base_price', { ascending: true })
    if (error) throw error
    return data || []
  } catch {
    return []
  }
}

export async function getRoutesByCategory(category: string): Promise<Route[]> {
  try {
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
    return data || []
  } catch {
    return []
  }
}

export async function createBooking(booking: BookingInput): Promise<{ booking_id: string }> {
  const { data, error } = await supabase
    .from('bookings')
    .insert([{ ...booking, booking_source: 'website' }])
    .select('booking_id')
    .single()
  if (error) throw error
  return data
}

export async function saveLead(lead: {
  phone?: string
  email?: string
  from_city?: string
  to_city?: string
  service_type?: string
  last_step?: string
}): Promise<void> {
  try {
    await supabase.from('leads').insert([lead])
  } catch {
    // silent fail
  }
}

export async function saveChatMessage(
  sessionId: string,
  role: 'user' | 'assistant',
  message: string
): Promise<void> {
  try {
    await supabase.from('chat_messages').insert([{ session_id: sessionId, role, message }])
  } catch {
    // silent fail
  }
}