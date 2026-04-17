import { useState } from 'react';
import { getRoomNumber, ROOMS_PER_FLOOR, TOTAL_FLOORS, calculateTotalTravelTime, calculateTravelTime } from '../utils/roomUtils';

export const useRoomBooking = () => {
  const [occupied, setOccupied] = useState(new Set());
  const [bookedRooms, setBookedRooms] = useState([]);
  const [totalTravelTime, setTotalTravelTime] = useState(0);

  const generateRandomOccupancy = () => {
    const newOccupied = new Set();
    const totalRooms = ROOMS_PER_FLOOR.reduce((sum, count) => sum + count, 0);
    const occupiedCount = Math.floor(Math.random() * (totalRooms - 30)) + 20;

    while (newOccupied.size < occupiedCount) {
      const floor = Math.floor(Math.random() * TOTAL_FLOORS) + 1;
      const maxRoom = ROOMS_PER_FLOOR[floor - 1];
      const roomIndex = Math.floor(Math.random() * maxRoom) + 1;
      newOccupied.add(getRoomNumber(floor, roomIndex));
    }
    setOccupied(newOccupied);
    setBookedRooms([]);
    setTotalTravelTime(0);
  };

  const resetAll = () => {
    setOccupied(new Set());
    setBookedRooms([]);
    setTotalTravelTime(0);
  };

  const bookRooms = (numRooms) => {
    if (numRooms < 1 || numRooms > 5) return;

    const availableRooms = [];

    for (let floor = 1; floor <= TOTAL_FLOORS; floor++) {
      const maxRoom = ROOMS_PER_FLOOR[floor - 1];
      for (let r = 1; r <= maxRoom; r++) {
        const roomNo = getRoomNumber(floor, r);
        if (!occupied.has(roomNo)) {
          availableRooms.push({ roomNo, floor, roomIndex: r });
        }
      }
    }

    if (availableRooms.length < numRooms) {
      alert(`Only ${availableRooms.length} rooms available!`);
      return;
    }

    let selected = [];
    let bestTime = Infinity;

    for (let floor = 1; floor <= TOTAL_FLOORS; floor++) {
      const floorRooms = availableRooms
        .filter(r => r.floor === floor)
        .sort((a, b) => a.roomIndex - b.roomIndex);

      if (floorRooms.length >= numRooms) {
        const candidate = floorRooms.slice(0, numRooms).map(r => r.roomNo);
        const time = calculateTotalTravelTime(candidate);
        if (time < bestTime) {
          bestTime = time;
          selected = candidate;
        }
      }
    }

    if (selected.length === 0) {
      const candidate = availableRooms
        .sort((a, b) => a.floor - b.floor || a.roomIndex - b.roomIndex)
        .slice(0, numRooms)
        .map(r => r.roomNo);
      selected = candidate;
      bestTime = calculateTotalTravelTime(selected);
    }

    setBookedRooms(selected.sort((a, b) => a - b));
    setTotalTravelTime(bestTime);
  };

  return {
    occupied,
    bookedRooms,
    totalTravelTime,
    bookRooms,
    generateRandomOccupancy,
    resetAll,
  };
};