import { useState } from 'react';
import { Building2, MapPin, Users, Calendar } from 'lucide-react';
import ControlPanel from './components/ControlPanel';
import HotelFloor from './components/HotelFloor';
import BookingSummary from './components/BookingSummary';
import BookingConfirmation from './components/BookingConfirmation';
import { useRoomBooking } from './hooks/useRoomBooking';

function App() {
  const [numRooms, setNumRooms] = useState(3);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const { 
    occupied, 
    bookedRooms, 
    totalTravelTime, 
    bookRooms, 
    generateRandomOccupancy, 
    resetAll 
  } = useRoomBooking();

  const handleBook = () => {
    bookRooms(numRooms);
    
    setTimeout(() => {
      if (bookedRooms.length > 0) {
        setShowConfirmation(true);
      }
    }, 200);
  };

  const handleCloseModal = () => {
    setShowConfirmation(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-blue-50 pb-12">
      
      <nav className="glass sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                Grand Horizon
              </h1>
              <p className="text-sm text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Reabareli, Uttar Pradesh • Luxury Resort
              </p>
            </div>
          </div>

          <div className="flex items-center gap-8 text-sm">
            <div className="flex items-center gap-6 text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>April 2026</span>
              </div>
              <div className="h-5 w-px bg-slate-300"></div>
              <div className="font-medium text-emerald-600 flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                97 Rooms Available
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 border border-slate-200 rounded-full text-blue-700 text-sm font-medium mb-4">
            <Users className="w-4 h-4" />
            Intelligent Room Booking System
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-slate-900 leading-none">
            Reserve Your Stay
          </h1>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl">
            Book up to 5 rooms with smart optimization.<br />
            Priority given to same floor • Minimum travel time guaranteed.
          </p>
        </div>

        <ControlPanel 
          numRooms={numRooms}
          setNumRooms={setNumRooms}
          onBook={handleBook}
          onRandom={generateRandomOccupancy}
          onReset={resetAll}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-3">
                <Building2 className="w-6 h-6 text-blue-600" />
                Hotel Layout
              </h2>
              <div className="text-sm flex items-center gap-6 text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 bg-red-400 rounded"></div> Occupied
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 bg-green-500 rounded"></div> Booked
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 bg-white border border-slate-300 rounded"></div> Available
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {Array.from({ length: 10 }, (_, i) => (
                <HotelFloor 
                  key={10 - i}
                  floor={10 - i}
                  occupied={occupied}
                  bookedRooms={bookedRooms}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <BookingSummary 
              bookedRooms={bookedRooms} 
              totalTravelTime={totalTravelTime} 
            />
          </div>
        </div>
      </div>

      {showConfirmation && bookedRooms.length > 0 && (
        <BookingConfirmation 
          bookedRooms={bookedRooms}
          totalTravelTime={totalTravelTime}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;