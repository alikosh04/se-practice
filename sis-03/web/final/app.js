const rooms = {
  a: { blocked: false, existing: [[600,660]] },
  b: { blocked: true, existing: [[600,660]] },
  c: { blocked: false, existing: [[600,660],[700,760]] }
};
const byId = id => document.getElementById(id);
function updateSchedule() {
  const room = rooms[byId('room').value];
  byId('schedule').textContent = (room.blocked ? 'Blocked · ' : '') + 'Existing reservations: ' + room.existing.map(pair => pair.join('–')).join(', ');
}
byId('room').addEventListener('change', updateSchedule);
updateSchedule();
function check(start,end,now,room) {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > 1440 || start >= end || start <= now) return 'Enter whole minutes in the same day, with start after now and before end.';
  if (end-start > 120) return 'Choose a duration of 120 minutes or less.';
  if (room.blocked) return 'This room is blocked.';
  if (!room.existing.every(([left,right]) => end <= left || start >= right)) return 'This time overlaps an existing reservation.';
  return '';
}
byId('checker').addEventListener('submit', event => {
  event.preventDefault();
  const values = ['start','end','now'].map(id => byId(id).valueAsNumber);
  const reason = check(...values,rooms[byId('room').value]);
  byId('result').textContent = reason ? 'Unavailable — ' + reason : 'Available — No conflicts found.';
});
