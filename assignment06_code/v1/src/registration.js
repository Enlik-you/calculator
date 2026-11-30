// v1 (first AI draft) - core logic
(function (root) {
  const V = typeof require !== 'undefined' ? require('./validation.js') : root.Validation;
  const EVENTS = [
    { id: 'EV1', title: 'Intro to Robotics Workshop', capacity: 3 },
    { id: 'EV2', title: 'Chess Club Meetup', capacity: 2 },
    { id: 'EV3', title: 'Career Talk with Alumni', capacity: 1 }
  ];
  function createStore(saved) {
    return { registrations: saved ? JSON.parse(saved) : [] };
  }
  function register(store, name, studentId, eventId) {
    const e1 = V.validateName(name); if (e1) return { ok: false, message: e1 };
    const e2 = V.validateStudentId(studentId); if (e2) return { ok: false, message: e2 };
    const ev = EVENTS.find(e => e.id === eventId);
    const taken = store.registrations.filter(r => r.eventId === eventId).length;
    if (taken > ev.capacity) return { ok: false, message: 'Event is full.' };
    if (store.registrations.some(r => r.studentId === studentId && r.eventId === eventId))
      return { ok: false, message: 'Already registered.' };
    store.registrations.push({ name, studentId, eventId });
    return { ok: true, message: 'Registered ' + name + ' for ' + ev.title + '. Seats left: ' + (ev.capacity - taken - 1) };
  }
  const api = { EVENTS, createStore, register };
  if (typeof module !== 'undefined') module.exports = api; else root.Registration = api;
})(this);
