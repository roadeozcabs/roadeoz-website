'use client'
import { useState } from 'react'
import { createBooking, saveLead } from '@/lib/supabase'

type TabType = 'outstation' | 'local' | 'airport' | 'oneway' | 'sharing'

const TABS: { key: TabType; label: string }[] = [
  { key: 'outstation', label: 'Outstation' },
  { key: 'local', label: 'Local / Hourly' },
  { key: 'airport', label: 'Airport' },
  { key: 'oneway', label: 'One Way' },
  { key: 'sharing', label: 'Sharing' },
]

interface BookingFormProps {
  onSuccess: (bookingId: string, name: string) => void
  onChatOpen: (message?: string) => void
}

export default function BookingForm({ onSuccess, onChatOpen }: BookingFormProps) {
  const [activeTab, setActiveTab] = useState<TabType>('outstation')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1) // 1=search, 2=details, 3=confirm

  // Form states
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [tripType, setTripType] = useState('round_trip')
  const [carType, setCarType] = useState('sedan')
  const [passengers, setPassengers] = useState(1)
  const [package4, setPackage4] = useState('4hr_40km')
  const [airportType, setAirportType] = useState('pickup')
  const [dropAddress, setDropAddress] = useState('')
  const [seats, setSeats] = useState(1)

  // Client details
  const [clientName, setClientName] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [bookingForSomeone, setBookingForSomeone] = useState(false)
  const [passengerName, setPassengerName] = useState('')
  const [passengerPhone, setPassengerPhone] = useState('')
  const [isFemaleSolo, setIsFemaleSolo] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleSearch = async () => {
    if (!fromCity && activeTab !== 'local') {
      alert('Please enter from city')
      return
    }
    // Save lead
    await saveLead({
      from_city: fromCity,
      to_city: toCity,
      service_type: activeTab,
      last_step: 'search'
    })
    setStep(2)
  }

  const handleConfirm = async () => {
    if (!clientName || !clientPhone) {
      alert('Please enter your name and phone number')
      return
    }
    if (clientPhone.length < 10) {
      alert('Please enter a valid 10-digit phone number')
      return
    }

    setLoading(true)
    try {
      const booking = {
        service_type: activeTab,
        from_city: fromCity || 'Delhi',
        to_city: toCity,
        travel_date: date,
        travel_time: time,
        client_name: clientName,
        client_phone: clientPhone,
        client_email: clientEmail,
        booking_for_someone: bookingForSomeone,
        passenger_name: passengerName,
        passenger_phone: passengerPhone,
        car_type: carType,
        trip_type: tripType,
        num_passengers: passengers,
        is_female_solo: isFemaleSolo,
        booking_source: 'website'
      }
      const result = await createBooking(booking)
      onSuccess(result.booking_id, clientName)
      setStep(3)
    } catch (err) {
      console.error(err)
      // Even if DB fails, open chat for manual booking
      onChatOpen(`Hi, I want to book a ${activeTab} from ${fromCity} to ${toCity}`)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setStep(1)
    setFromCity(''); setToCity(''); setDate(''); setTime('')
    setClientName(''); setClientPhone(''); setClientEmail('')
    setBookingForSomeone(false); setPassengerName(''); setPassengerPhone('')
    setIsFemaleSolo(false)
  }

  if (step === 3) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-sora text-xl font-bold text-navy mb-2">Booking Received!</h3>
        <p className="text-slate-600 text-sm mb-4">
          Our team will confirm your booking and assign a verified driver shortly.
          You'll receive confirmation on <strong>{clientPhone}</strong>.
        </p>
        <button onClick={resetForm} className="px-6 py-2 bg-sky-500 text-white rounded-xl text-sm font-semibold hover:bg-sky-600 transition-all">
          Book Another Ride
        </button>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-sky-500 px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-semibold text-sm">
                {activeTab === 'outstation' ? `${fromCity || 'Delhi'} → ${toCity}` :
                 activeTab === 'airport' ? `Airport ${airportType}` :
                 activeTab === 'sharing' ? `${fromCity} → ${toCity} (Sharing)` :
                 `${activeTab} booking`}
              </div>
              <div className="text-sky-100 text-xs mt-0.5">{date} {time}</div>
            </div>
            <button onClick={() => setStep(1)} className="text-sky-100 hover:text-white text-sm">
              ← Edit
            </button>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <h3 className="font-sora font-bold text-navy text-base">Your Details</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Full Name *</label>
              <input
                className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all"
                placeholder="Your full name"
                value={clientName}
                onChange={e => setClientName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Phone *</label>
              <input
                className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all"
                placeholder="10-digit number"
                maxLength={10}
                value={clientPhone}
                onChange={e => setClientPhone(e.target.value.replace(/\D/g, ''))}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Email (optional)</label>
            <input
              className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all"
              placeholder="For invoice & updates"
              value={clientEmail}
              onChange={e => setClientEmail(e.target.value)}
            />
          </div>

          {/* Booking for someone else */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="someone"
              checked={bookingForSomeone}
              onChange={e => setBookingForSomeone(e.target.checked)}
              className="rounded"
            />
            <label htmlFor="someone" className="text-sm text-slate-600 cursor-pointer">
              Booking for someone else (parent, relative, colleague)?
            </label>
          </div>

          {bookingForSomeone && (
            <div className="bg-sky-50 rounded-xl p-3 space-y-3">
              <p className="text-xs text-sky-700 font-medium">Passenger Details (they will also receive updates)</p>
              <div className="grid grid-cols-2 gap-3">
                <input
                  className="h-10 border border-sky-200 rounded-lg px-3 text-sm outline-none focus:border-sky-400 bg-white"
                  placeholder="Passenger name"
                  value={passengerName}
                  onChange={e => setPassengerName(e.target.value)}
                />
                <input
                  className="h-10 border border-sky-200 rounded-lg px-3 text-sm outline-none focus:border-sky-400 bg-white"
                  placeholder="Passenger phone"
                  value={passengerPhone}
                  onChange={e => setPassengerPhone(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Female solo toggle */}
          <div className="flex items-center gap-2 p-3 bg-pink-50 rounded-xl border border-pink-100">
            <input
              type="checkbox"
              id="femsolo"
              checked={isFemaleSolo}
              onChange={e => setIsFemaleSolo(e.target.checked)}
              className="rounded"
            />
            <label htmlFor="femsolo" className="text-sm text-pink-700 cursor-pointer font-medium">
              💗 Solo female traveller — enable SafeRide protection
            </label>
          </div>

          {/* Car type */}
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-2">Car Type</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'sedan', label: 'Sedan', sub: '4 seater', icon: '🚗' },
                { key: 'suv', label: 'SUV', sub: '6-7 seater', icon: '🚙' },
                { key: 'innova', label: 'Innova', sub: '7 seater', icon: '🚐' },
              ].map(car => (
                <button
                  key={car.key}
                  onClick={() => setCarType(car.key)}
                  className={`p-3 border-2 rounded-xl text-center transition-all ${
                    carType === car.key 
                      ? 'border-sky-500 bg-sky-50' 
                      : 'border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <div className="text-xl mb-1">{car.icon}</div>
                  <div className="text-xs font-bold text-navy">{car.label}</div>
                  <div className="text-xs text-slate-500">{car.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleConfirm}
            disabled={loading}
            className="w-full py-3.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold text-sm transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="32" strokeDashoffset="10"/>
                </svg>
                Confirming Booking...
              </span>
            ) : 'Confirm Booking →'}
          </button>

          <p className="text-center text-xs text-slate-400">
            Free cancellation 24hrs before trip · No advance payment needed
          </p>
        </div>
      </div>
    )
  }

  // Step 1 — Search Form
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden" id="booking">
      {/* Tabs */}
      <div className="flex bg-slate-50 border-b border-slate-200">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold tracking-wide transition-all border-b-2 ${
              activeTab === t.key
                ? 'bg-white text-sky-600 border-sky-500'
                : 'text-slate-500 border-transparent hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5">
        {/* OUTSTATION */}
        {activeTab === 'outstation' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">From City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all" placeholder="e.g. Delhi" value={fromCity} onChange={e => setFromCity(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">To City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all" placeholder="e.g. Agra, Manali" value={toCity} onChange={e => setToCity(e.target.value)}/>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Date</label>
                <input type="date" min={today} className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all" value={date} onChange={e => setDate(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Pickup Time</label>
                <input type="time" className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 transition-all" value={time} onChange={e => setTime(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Trip Type</label>
                <select className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400 bg-white" value={tripType} onChange={e => setTripType(e.target.value)}>
                  <option value="round_trip">Round Trip</option>
                  <option value="one_way">One Way</option>
                  <option value="multi_city">Multi-City</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* LOCAL */}
        {activeTab === 'local' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" placeholder="e.g. Delhi" value={fromCity} onChange={e => setFromCity(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Package</label>
                <select className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm bg-white outline-none focus:border-sky-400" value={package4} onChange={e => setPackage4(e.target.value)}>
                  <option value="4hr_40km">4 hrs / 40 km</option>
                  <option value="8hr_80km">8 hrs / 80 km</option>
                  <option value="12hr_120km">12 hrs / 120 km</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Date</label>
                <input type="date" min={today} className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={date} onChange={e => setDate(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Pickup Time</label>
                <input type="time" className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={time} onChange={e => setTime(e.target.value)}/>
              </div>
            </div>
          </div>
        )}

        {/* AIRPORT */}
        {activeTab === 'airport' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Airport</label>
                <select className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm bg-white outline-none focus:border-sky-400" value={fromCity} onChange={e => setFromCity(e.target.value)}>
                  <option value="">Select Airport</option>
                  <option value="Delhi IGI T1">Delhi IGI T1</option>
                  <option value="Delhi IGI T2">Delhi IGI T2</option>
                  <option value="Delhi IGI T3">Delhi IGI T3</option>
                  <option value="Mumbai CSIA T1">Mumbai CSIA T1</option>
                  <option value="Mumbai CSIA T2">Mumbai CSIA T2</option>
                  <option value="Bangalore Kempegowda">Bangalore Kempegowda</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Type</label>
                <select className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm bg-white outline-none focus:border-sky-400" value={airportType} onChange={e => setAirportType(e.target.value)}>
                  <option value="pickup">Pickup (Arriving)</option>
                  <option value="drop">Drop (Departing)</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">{airportType === 'pickup' ? 'Drop Address' : 'Pickup Address'}</label>
              <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" placeholder="Full address with landmark" value={dropAddress} onChange={e => setDropAddress(e.target.value)}/>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Flight Date</label>
                <input type="date" min={today} className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={date} onChange={e => setDate(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Flight Time</label>
                <input type="time" className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={time} onChange={e => setTime(e.target.value)}/>
              </div>
            </div>
          </div>
        )}

        {/* ONE WAY */}
        {activeTab === 'oneway' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">From City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" placeholder="e.g. Delhi" value={fromCity} onChange={e => setFromCity(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">To City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" placeholder="e.g. Agra" value={toCity} onChange={e => setToCity(e.target.value)}/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Date</label>
                <input type="date" min={today} className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={date} onChange={e => setDate(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Time</label>
                <input type="time" className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={time} onChange={e => setTime(e.target.value)}/>
              </div>
            </div>
          </div>
        )}

        {/* SHARING */}
        {activeTab === 'sharing' && (
          <div className="space-y-3">
            <div className="bg-sky-50 border border-sky-100 rounded-xl p-3 text-xs text-sky-700 font-medium">
              💡 Share your ride with co-passengers on the same route — save up to 40% on fare
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">From City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" placeholder="e.g. Delhi" value={fromCity} onChange={e => setFromCity(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">To City</label>
                <input className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" placeholder="e.g. Jaipur" value={toCity} onChange={e => setToCity(e.target.value)}/>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Date</label>
                <input type="date" min={today} className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:border-sky-400" value={date} onChange={e => setDate(e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Seats</label>
                <select className="w-full h-11 border border-slate-200 rounded-xl px-3 text-sm bg-white outline-none focus:border-sky-400" value={seats} onChange={e => setSeats(Number(e.target.value))}>
                  <option value={1}>1 seat</option>
                  <option value={2}>2 seats</option>
                  <option value={3}>3 seats</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleSearch}
          className="w-full mt-4 py-3.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold text-sm transition-all"
        >
          {activeTab === 'sharing' ? 'Find Available Rides →' : 'Check Availability →'}
        </button>

        <div className="flex flex-wrap gap-3 mt-3 justify-center">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
            Free cancellation 24hrs+
          </span>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-sky-700">
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
            No advance payment
          </span>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-sky-700">
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
            GST invoice
          </span>
        </div>
      </div>
    </div>
  )
}