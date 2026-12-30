import { ROOMS, findRoom } from './rooms.js';
import { checkDate, checkSlot, overlaps, toMinutes } from './time.js';

export class Bookings {
  constructor(existing = []) {
    this.items = [...existing];
    this.nextId = this.items.reduce((max, b) => Math.max(max, b.id), 0) + 1;
  }

  clashes(roomId, date, slot) {
    return this.items.filter(
      (b) =>
        b.room === roomId &&
        b.date === date &&
        overlaps(slot, { from: toMinutes(b.start), to: toMinutes(b.end) }),
    );
  }

  book({ room, date, start, end, who }) {
    findRoom(room);
    checkDate(date);
    const slot = checkSlot(start, end);
    if (!who?.trim()) throw new Error('Who is the booking for?');

    const [clash] = this.clashes(room, date, slot);
    if (clash) {
      throw new Error(`${room} is taken ${clash.start}-${clash.end} by ${clash.who}`);
    }

    const booking = { id: this.nextId++, room, date, start, end, who: who.trim() };
    this.items.push(booking);
    return booking;
  }

  /** Rooms with nothing booked in the slot, smallest first. */
  freeRooms(date, start, end, seats = 1) {
    checkDate(date);
    const slot = checkSlot(start, end);
    return ROOMS.filter((r) => r.seats >= seats && this.clashes(r.id, date, slot).length === 0).sort(
      (a, b) => a.seats - b.seats,
    );
  }

  forDay(date) {
    return this.items
      .filter((b) => b.date === date)
      .sort((a, b) => a.room.localeCompare(b.room) || a.start.localeCompare(b.start));
  }
}
