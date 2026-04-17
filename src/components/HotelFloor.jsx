import { getRoomNumber, ROOMS_PER_FLOOR } from "../utils/roomUtils";

const HotelFloor = ({ floor, occupied, bookedRooms }) => {
  const maxRoom = ROOMS_PER_FLOOR[floor - 1];

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-blue-100 text-blue-700 px-5 py-1.5 rounded-full font-bold text-lg">
          Floor {floor}
        </div>
        {floor === 10 && (
          <span className="text-amber-600 text-sm font-medium">
            (Top Floor • 7 Rooms)
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {Array.from({ length: maxRoom }, (_, i) => {
          const roomNo = getRoomNumber(floor, i + 1);
          const isOccupied = occupied.has(roomNo);
          const isBooked = bookedRooms.includes(roomNo);

          return (
            <div
              key={roomNo}
              className={`room-card w-16 h-16 flex flex-col items-center justify-center text-sm font-bold rounded-2xl border-2 transition-all duration-300 ${
                isBooked
                  ? "booked bg-gradient-to-br from-green-500 to-emerald-600 text-white border-emerald-600 shadow-xl"
                  : isOccupied
                    ? "bg-red-50 text-red-700 border-red-200 hover:border-red-300"
                    : "bg-white border-slate-200 hover:border-blue-300 hover:shadow"
              }`}
            >
              <span>{roomNo}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HotelFloor;
