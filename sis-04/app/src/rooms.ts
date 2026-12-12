export type Interval = { start: number; end: number };
export type Room = { id: string; name: string; capacity: number; equipment: string[]; blocked: boolean; bookings: Interval[] };
export const ROOMS: Room[] = [
  { id: 'n12', name: 'North 12', capacity: 8, equipment: ['whiteboard'], blocked: false, bookings: [{start: 600, end: 660}] },
  { id: 'n24', name: 'North 24', capacity: 16, equipment: ['whiteboard', 'projector'], blocked: false, bookings: [] },
  { id: 'e31', name: 'East 31', capacity: 24, equipment: ['projector', 'video'], blocked: false, bookings: [{start: 780, end: 840}] },
  { id: 's08', name: 'South 08', capacity: 12, equipment: ['whiteboard', 'video'], blocked: true, bookings: [] },
  { id: 'w40', name: 'West 40', capacity: 40, equipment: ['whiteboard', 'projector', 'video'], blocked: false, bookings: [{start: 540, end: 630}] },
];
