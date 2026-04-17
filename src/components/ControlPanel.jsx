import { Users, RefreshCw, Trash2 } from 'lucide-react';

const ControlPanel = ({ numRooms, setNumRooms, onBook, onRandom, onReset }) => {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">
      <div className="flex flex-wrap items-end gap-8">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-3 tracking-wide">
            NUMBER OF ROOMS TO BOOK (MAX 5)
          </label>
          <input
            type="number"
            min="1"
            max="5"
            value={numRooms}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setNumRooms(Math.max(1, Math.min(5, val || 1)));
            }}
            className="w-full px-6 py-4 text-4xl font-bold border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none transition-all text-center"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={onBook}
            className="px-10 py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-lg rounded-2xl flex items-center gap-3 transition-all duration-200 shadow-lg shadow-blue-200 hover:shadow-xl active:scale-95"
          >
            <Users className="w-6 h-6" />
            BOOK ROOMS
          </button>

          <button
            onClick={onRandom}
            className="px-8 py-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold rounded-2xl flex items-center gap-3 transition-all duration-200"
          >
            <RefreshCw className="w-5 h-5" />
            Random Occupancy
          </button>

          <button
            onClick={onReset}
            className="px-8 py-4 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold rounded-2xl flex items-center gap-3 transition-all duration-200"
          >
            <Trash2 className="w-5 h-5" />
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;