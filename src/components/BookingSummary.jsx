import { Clock, CheckCircle } from 'lucide-react';

const BookingSummary = ({ bookedRooms, totalTravelTime }) => {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
        <CheckCircle className="w-7 h-7 text-green-600" />
        Booking Summary
      </h2>

      {bookedRooms.length > 0 ? (
        <>
          <div className="space-y-4 mb-10">
            {bookedRooms.map((room, index) => (
              <div
                key={room}
                className="flex items-center justify-between bg-green-50 border border-green-100 px-6 py-5 rounded-2xl"
              >
                <div>
                  <span className="text-3xl font-mono font-bold text-green-700">Room {room}</span>
                </div>
                <div className="text-right">
                  {index === 0 && (
                    <span className="inline-block px-4 py-1 text-xs font-medium bg-green-200 text-green-700 rounded-full">
                      Starting Room
                    </span>
                  )}
                  {index === bookedRooms.length - 1 && index !== 0 && (
                    <span className="inline-block px-4 py-1 text-xs font-medium bg-green-200 text-green-700 rounded-full">
                      Ending Room
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8">
            <div className="flex items-center gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className="text-blue-600 font-medium text-sm tracking-widest">ESTIMATED TOTAL TRAVEL TIME</p>
                <p className="text-5xl font-bold text-blue-700 mt-1">{totalTravelTime} <span className="text-2xl">min</span></p>
              </div>
            </div>
            <p className="text-blue-600/70 text-sm mt-4">
              Time calculated between first and last booked room (Stairs/Lift + Walking)
            </p>
          </div>

          <div className="mt-6 text-xs text-gray-500 text-center">
            Rooms are booked optimally as per rules: Same floor priority → Minimum travel time
          </div>
        </>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <p className="font-medium">No rooms booked yet</p>
          <p className="text-sm mt-2">Select number of rooms and click "BOOK ROOMS"</p>
        </div>
      )}
    </div>
  );
};

export default BookingSummary;