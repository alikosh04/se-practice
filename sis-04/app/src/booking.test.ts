import { test, expect } from 'vitest';
import { canBook, checkRoom } from './booking';
import { filterRooms } from './filter';
import type { Room } from './rooms';
const catalog: Room[] = [
 {id:'x',name:'X',capacity:8,equipment:['board'],blocked:false,bookings:[{start:600,end:660}]},
 {id:'y',name:'Y',capacity:16,equipment:['board','projector'],blocked:false,bookings:[]},
 {id:'z',name:'Z',capacity:24,equipment:['projector'],blocked:true,bookings:[]},
];
const request = {start:600,end:660,now:540};
const free = {...request,blocked:false,bookings:[]};
test('AC1 reversed times',()=>expect(canBook({...free,start:660})).toBe(false));
test('AC1 past or current start',()=>{expect(canBook({...free,now:601})).toBe(false);expect(canBook({...free,now:600})).toBe(false);});
test('AC2 B1 exactly 120 minutes',()=>expect(canBook({...free,end:720})).toBe(true));
test('AC2 B2 121 minutes',()=>expect(canBook({...free,end:721})).toBe(false));
test('AC3 F3 blocked room',()=>expect(checkRoom(catalog,'z',request)).toBe(false));
test('AC4 B3 touching booking',()=>expect(canBook({...free,start:660,end:720,bookings:catalog[0].bookings})).toBe(true));
test('AC4 B4 overlapping booking',()=>expect(canBook({...free,start:630,end:690,bookings:catalog[0].bookings})).toBe(false));
test('AC5 does not mutate data',()=>{const before=JSON.stringify(catalog);checkRoom(catalog,'x',request);expect(JSON.stringify(catalog)).toBe(before);});
test('AC5 available slot',()=>expect(checkRoom(catalog,'y',request)).toBe(true));
test('F5 same time different room',()=>{expect(checkRoom(catalog,'x',request)).toBe(false);expect(checkRoom(catalog,'y',request)).toBe(true);});
test('F3 unknown room',()=>expect(checkRoom(catalog,'missing',request)).toBe(false));
test('F1 B5 capacity equal',()=>expect(filterRooms(catalog,{attendees:8,equipment:[]}).map(r=>r.id)).toContain('x'));
test('F1 B6 capacity one below',()=>expect(filterRooms(catalog,{attendees:9,equipment:[]}).map(r=>r.id)).not.toContain('x'));
test('F2 all selected equipment',()=>expect(filterRooms(catalog,{attendees:1,equipment:['board','projector']}).map(r=>r.id)).toEqual(['y']));
test('F4 no matching rooms',()=>expect(filterRooms(catalog,{attendees:99,equipment:[]})).toEqual([]));
test('INT filter then check selected room',()=>{const matches=filterRooms(catalog,{attendees:12,equipment:['board','projector']});expect(matches.map(r=>r.id)).toEqual(['y']);expect(checkRoom(matches,matches[0].id,request)).toBe(true);});
test('AC1 end at midnight',()=>expect(canBook({...free,start:1380,end:1440})).toBe(true));
test('AC1 invalid time',()=>expect(canBook({...free,start:NaN})).toBe(false));
