import type { Room, Interval } from './rooms.js';
export type Request = {start: number; end: number; now: number};
export type BookingInput = Request & {blocked: boolean; bookings: Interval[]};
export function canBook({start, end, now, blocked, bookings}: BookingInput): boolean {
  if (![start, end, now].every(Number.isFinite)) return false;
  if (!(0 <= start && start < end && end <= 1440) || start <= now) return false;
  if (end - start > 120 || blocked) return false;
  return !bookings.some(b => start < b.end && end > b.start);
}
export function checkRoom(rooms: Room[], roomId: string, request: Request): boolean {
  const room = rooms.find(r => r.id === roomId);
  if (!room) return false;
  return canBook({...request, blocked: room.blocked, bookings: room.bookings});
}
