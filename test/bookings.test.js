import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Bookings } from '../src/bookings.js';

const slot = (start, end, extra = {}) => ({
  room: 'fern',
  date: '2027-01-11',
  who: 'Sam Okafor',
  start,
  end,
  ...extra,
});

describe('Bookings', () => {
  it('rejects an overlapping booking', () => {
    const bookings = new Bookings();
    bookings.book(slot('10:00', '11:00'));
    assert.throws(() => bookings.book(slot('10:45', '11:30')), /is taken/);
  });

  it('allows back to back bookings', () => {
    const bookings = new Bookings();
    bookings.book(slot('10:00', '11:00'));
    assert.equal(bookings.book(slot('11:00', '12:00')).id, 2);
  });

  it('allows the same time in another room', () => {
    const bookings = new Bookings();
    bookings.book(slot('10:00', '11:00'));
    assert.ok(bookings.book(slot('10:00', '11:00', { room: 'rowan' })));
  });

  it('rejects times outside opening hours', () => {
    assert.throws(() => new Bookings().book(slot('07:00', '08:30')), /open/);
  });

  it('suggests free rooms that are big enough', () => {
    const bookings = new Bookings();
    bookings.book(slot('10:00', '11:00', { room: 'juniper' }));
    const free = bookings.freeRooms('2027-01-11', '10:30', '11:30', 6);
    assert.deepEqual(free.map((r) => r.id), ['rowan']);
  });

  it('lists a day in room then time order', () => {
    const bookings = new Bookings();
    bookings.book(slot('14:00', '15:00'));
    bookings.book(slot('09:00', '10:00'));
    assert.deepEqual(bookings.forDay('2027-01-11').map((b) => b.start), ['09:00', '14:00']);
  });
});
