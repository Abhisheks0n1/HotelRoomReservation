import { useState } from 'react';
import { CheckCircle, X, User, Mail, Phone, Clock } from 'lucide-react';

const BookingConfirmation = ({ bookedRooms, totalTravelTime, onClose }) => {
  const [guestInfo, setGuestInfo] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '2026-04-20',
    checkOut: '2026-04-25'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!guestInfo.name.trim() || !guestInfo.email.trim()) {
      alert("Please enter your Name and Email");
      return;
    }
    setTimeout(() => {
      alert(`🎉 Booking Confirmed Successfully!\n\nGuest: ${guestInfo.name}\nRooms: ${bookedRooms.join(', ')}\nTotal Travel Time: ${totalTravelTime} minutes`);
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4">
      <div className="glass w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-7 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <CheckCircle className="w-9 h-9" />
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Booking Confirmed!</h3>
              <p className="text-emerald-100 text-sm">Grand Horizon Hotel • Varanasi</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          <div className="mb-8">
            <p className="text-slate-500 text-sm font-medium mb-3">YOUR SELECTED ROOMS</p>
            <div className="flex flex-wrap gap-3">
              {bookedRooms.map((room) => (
                <div 
                  key={room}
                  className="bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-2xl font-mono text-xl font-bold text-emerald-700"
                >
                  {room}
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
              <Clock className="w-4 h-4" />
              Estimated travel time between rooms: 
              <span className="font-semibold text-emerald-700">{totalTravelTime} minutes</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                <User className="w-4 h-4" /> Full Name *
              </label>
              <input
                type="text"
                required
                value={guestInfo.name}
                onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                className="w-full px-5 py-3.5 border border-slate-300 rounded-2xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                  <Mail className="w-4 h-4" /> Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={guestInfo.email}
                  onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                  className="w-full px-5 py-3.5 border border-slate-300 rounded-2xl focus:outline-none focus:border-emerald-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                  <Phone className="w-4 h-4" /> Phone Number
                </label>
                <input
                  type="tel"
                  value={guestInfo.phone}
                  onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                  className="w-full px-5 py-3.5 border border-slate-300 rounded-2xl focus:outline-none focus:border-emerald-500"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-lg rounded-2xl transition-all active:scale-[0.985] shadow-lg"
              >
                Confirm Booking & Generate Receipt
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;