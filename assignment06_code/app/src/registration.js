// Core logic layer: business rules (event exists, no duplicates, capacity).
(function (root) {
  'use strict';
  var V = (typeof require !== 'undefined') ? require('./validation.js') : root.Validation;

  // Fictional sample data only.
  var EVENTS = Object.freeze([
    Object.freeze({ id: 'EV1', title: 'Intro to Robotics Workshop', capacity: 3 }),
    Object.freeze({ id: 'EV2', title: 'Chess Club Meetup', capacity: 2 }),
    Object.freeze({ id: 'EV3', title: 'Career Talk with Alumni', capacity: 1 })
  ]);

  var MSG = {
    UNKNOWN_EVENT: 'Unknown event. Please choose an event from the list.',
    DUPLICATE: 'This student is already registered for this event.',
    EVENT_FULL: 'Event is full. No seats left.'
  };

  function findEvent(id) {
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].id === id) return EVENTS[i];
    return null;
  }

  function isValidRecord(r) {
    return r && typeof r === 'object' && typeof r.name === 'string' &&
      typeof r.studentId === 'string' && typeof r.eventId === 'string' && !!findEvent(r.eventId);
  }

  // Never throws: corrupted or tampered saved data falls back to an empty store.
  function createStore(saved) {
    var regs = [];
    var recovered = false;
    if (saved) {
      try {
        var parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) regs = parsed.filter(isValidRecord); else recovered = true;
        if (Array.isArray(parsed) && regs.length !== parsed.length) recovered = true;
      } catch (e) { recovered = true; }
    }
    return { registrations: regs, recovered: recovered };
  }

  function countFor(store, eventId) {
    return store.registrations.filter(function (r) { return r.eventId === eventId; }).length;
  }

  function seatsLeft(store, eventId) {
    var ev = findEvent(eventId);
    return ev ? Math.max(0, ev.capacity - countFor(store, eventId)) : 0;
  }

  // Order of rules: name -> student ID -> event exists -> duplicate -> capacity.
  function register(store, input) {
    var v = V.validateInput(input);
    if (!v.ok) return v;
    var data = v.value;
    var ev = findEvent(data.eventId);
    if (!ev) return { ok: false, code: 'UNKNOWN_EVENT', message: MSG.UNKNOWN_EVENT };
    var dup = store.registrations.some(function (r) {
      return r.studentId === data.studentId && r.eventId === ev.id;
    });
    if (dup) return { ok: false, code: 'DUPLICATE', message: MSG.DUPLICATE };
    if (countFor(store, ev.id) >= ev.capacity) return { ok: false, code: 'EVENT_FULL', message: MSG.EVENT_FULL };
    store.registrations.push({ name: data.name, studentId: data.studentId, eventId: ev.id });
    var left = seatsLeft(store, ev.id);
    return { ok: true, code: 'OK', seatsLeft: left,
      message: 'Registered ' + data.name + ' for ' + ev.title + '. Seats left: ' + left + '.' };
  }

  var api = { EVENTS: EVENTS, MSG: MSG, createStore: createStore, register: register, seatsLeft: seatsLeft, findEvent: findEvent };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Registration = api;
})(this);
