export const ROOMS = [
  { id: 'fern', name: 'Fern', seats: 4, screen: false },
  { id: 'juniper', name: 'Juniper', seats: 8, screen: true },
  { id: 'rowan', name: 'Rowan', seats: 14, screen: true },
];

export function findRoom(id) {
  const room = ROOMS.find((r) => r.id === id);
  if (!room) throw new Error(`No such room: ${id}`);
  return room;
}
