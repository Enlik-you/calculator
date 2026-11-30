// Input validation layer: pure functions, no DOM, no storage.
(function (root) {
  'use strict';
  var NAME_RE = /^\p{L}[\p{L} '\-]*$/u;   // letters, spaces, hyphen, apostrophe
  var ID_RE = /^S\d{6}$/;                  // e.g. S123456

  var MSG = {
    INVALID_NAME: "Name must be 2-50 letters; spaces, - and ' are allowed.",
    INVALID_ID: 'Student ID must be S followed by 6 digits (e.g. S123456).'
  };

  function normalizeName(raw) {
    return String(raw == null ? '' : raw).trim().replace(/\s+/g, ' ');
  }
  function normalizeId(raw) {
    return String(raw == null ? '' : raw).trim().toUpperCase();
  }

  // Returns { ok:true, value:{name, studentId, eventId} } or { ok:false, code, message }
  function validateInput(input) {
    input = input || {};
    var name = normalizeName(input.name);
    if (name.length < 2 || name.length > 50 || !NAME_RE.test(name)) {
      return { ok: false, code: 'INVALID_NAME', message: MSG.INVALID_NAME };
    }
    var studentId = normalizeId(input.studentId);
    if (!ID_RE.test(studentId)) {
      return { ok: false, code: 'INVALID_ID', message: MSG.INVALID_ID };
    }
    return { ok: true, value: { name: name, studentId: studentId, eventId: String(input.eventId || '').trim() } };
  }

  var api = { validateInput: validateInput, normalizeName: normalizeName, normalizeId: normalizeId, MSG: MSG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Validation = api;
})(this);
