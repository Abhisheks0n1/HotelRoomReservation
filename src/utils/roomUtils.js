export const TOTAL_FLOORS = 10;
export const ROOMS_PER_FLOOR = [10,10,10,10,10,10,10,10,10,7];

export const getRoomNumber = (floor, roomIndex) => {
  if (floor === 10) return 1000 + roomIndex;
  return floor * 100 + roomIndex;
};

export const calculateTravelTime = (roomA, roomB) => {
  const floorA = Math.floor(roomA / 100) || 10;
  const floorB = Math.floor(roomB / 100) || 10;
  const roomNumA = roomA % 100 || roomA - 1000;
  const roomNumB = roomB % 100 || roomB - 1000;

  const verticalTime = Math.abs(floorA - floorB) * 2;
  const horizontalTime = Math.abs(roomNumA - roomNumB) * 1;

  return verticalTime + horizontalTime;
};


export const calculateTotalTravelTime = (rooms) => {
  if (rooms.length <= 1) return 0;
  let total = 0;
  for (let i = 0; i < rooms.length - 1; i++) {
    total += calculateTravelTime(rooms[i], rooms[i + 1]);
  }
  return total;
};