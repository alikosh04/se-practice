import { ROOMS } from './rooms.js';
import { filterRooms } from './filter.js';
import { checkRoom } from './booking.js';

const minutes = (value: string) => value ? Number(value.slice(0, 2)) * 60 + Number(value.slice(3)) : NaN;
const timeLabel = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
export function mount(root: HTMLElement) {
  root.innerHTML = `<header><div class="eyebrow">SMART CAMPUS / ROOM FINDER</div><h1>Find your study space.</h1><p>Choose your requirements and check a time slot. Demo day · current time 09:00.</p></header>
  <div class="layout"><section class="panel"><h2>01 / Requirements</h2><label for="attendees">Attendees</label><input id="attendees" type="number" min="1" step="1" value="1" required><fieldset><legend>Required equipment</legend><label><input type="checkbox" value="whiteboard"> Whiteboard</label><label><input type="checkbox" value="projector"> Projector</label><label><input type="checkbox" value="video"> Video conferencing</label></fieldset></section>
  <section class="panel catalog"><div class="section-head"><h2>02 / Matching rooms</h2><span id="count"></span></div><div id="rooms" role="group" aria-label="Matching rooms"></div></section>
  <section class="panel booking"><h2>03 / Check a slot</h2><p id="selected"></p><div class="times"><label>Start<input id="start" type="time" value="10:00" required></label><label>End<input id="end" type="time" value="11:00" required></label></div><label class="endday"><input id="endday" type="checkbox"> Ends at 24:00</label><button id="check" class="primary">Check availability</button><p id="result" role="status" aria-live="polite"></p><h3>Existing bookings</h3><ul id="bookings"></ul></section></div>`;
  const get = <T extends HTMLElement>(id: string) => root.querySelector<T>(`#${id}`)!;
  const attendees = get<HTMLInputElement>('attendees');
  const start = get<HTMLInputElement>('start'), end = get<HTMLInputElement>('end'), endday = get<HTMLInputElement>('endday');
  const check = get<HTMLButtonElement>('check');
  const list = get('rooms'), result = get('result');
  const options = Array.from(root.querySelectorAll<HTMLInputElement>('fieldset input'));
  let selected = '', checked = false;
  const current = 540;
  function updateResult() {
    const room = ROOMS.find(r => r.id === selected);
    get('selected').textContent = room ? room.name : 'Select a matching room';
    check.disabled = !room;
    get('bookings').replaceChildren();
    for (const b of room?.bookings ?? []) {
      const li = document.createElement('li'); li.textContent = `${timeLabel(b.start)} – ${timeLabel(b.end)}`; get('bookings').append(li);
    }
    if (!get('bookings').children.length) get('bookings').textContent = room ? 'No existing bookings.' : 'No room selected.';
    result.className = 'status';
    if (!room || !checked) {result.textContent = 'Choose a time and check availability.'; return;}
    if (!start.value || (!end.value && !endday.checked)) {result.textContent = 'Enter both times.'; return;}
    const ok = checkRoom(ROOMS, selected, {start: minutes(start.value), end: endday.checked ? 1440 : minutes(end.value), now: current});
    result.textContent = ok ? 'Available' : 'Unavailable'; result.classList.add(ok ? 'ok' : 'bad');
  }
  function updateCatalog() {
    const matches = filterRooms(ROOMS, {attendees: attendees.valueAsNumber, equipment: options.filter(o => o.checked).map(o => o.value)});
    if (!matches.some(r => r.id === selected)) selected = matches[0]?.id ?? '';
    get('count').textContent = `${matches.length} of ${ROOMS.length}`;
    list.replaceChildren();
    if (!matches.length) { const p = document.createElement('p'); p.className = 'empty'; p.textContent = 'No rooms match your criteria. Try fewer attendees or equipment.'; list.append(p); }
    for (const room of matches) {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'room'; button.setAttribute('aria-pressed', String(room.id === selected));
      const name = document.createElement('strong'); name.textContent = room.name;
      const detail = document.createElement('span'); detail.textContent = `${room.capacity} seats · ${room.equipment.join(', ')}${room.blocked ? ' · Blocked' : ''}`;
      button.append(name, detail); button.addEventListener('click', () => {selected = room.id; updateCatalog();}); list.append(button);
    }
    updateResult();
  }
  attendees.addEventListener('input', updateCatalog); options.forEach(o => o.addEventListener('change', updateCatalog));
  start.addEventListener('input', updateResult); end.addEventListener('input', updateResult);
  endday.addEventListener('change', () => {end.disabled = endday.checked; updateResult();});
  check.addEventListener('click', () => {checked = true; updateResult();});
  updateCatalog();
}
