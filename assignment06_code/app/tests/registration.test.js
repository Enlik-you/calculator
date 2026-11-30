// Run with: node --test tests/
const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../src/registration.js');
const cases = require('./cases.json');

// Common test suite (same cases are executed manually in the low-code app)
for (const c of cases) {
  test(c.id + ' ' + c.type, () => {
    const store = R.createStore(null);
    for (const p of c.pre) assert.equal(R.register(store, p).ok, true, 'precondition failed');
    const r = R.register(store, c.input);
    assert.equal(r.code, c.expect.code);
    if (c.expect.message) assert.equal(r.message, c.expect.message);
  });
}

// Extra code-only tests (cannot be reproduced through the low-code dropdown UI)
test('X1 unknown event is rejected without crashing', () => {
  const r = R.register(R.createStore(null), { name: 'Ann Lee', studentId: 'S000001', eventId: 'EV9' });
  assert.equal(r.code, 'UNKNOWN_EVENT');
});
test('X2 corrupted saved data does not crash and is reported', () => {
  const s = R.createStore('{not json');
  assert.deepEqual(s.registrations, []); assert.equal(s.recovered, true);
});
test('X3 tampered saved records are filtered out', () => {
  const s = R.createStore(JSON.stringify([{ name: 'A B', studentId: 'S000001', eventId: 'EV1' }, { evil: true }]));
  assert.equal(s.registrations.length, 1); assert.equal(s.recovered, true);
});
test('X4 capacity is exact: EV2 accepts 2, rejects 3rd', () => {
  const s = R.createStore(null);
  assert.equal(R.register(s, { name: 'A A', studentId: 'S000001', eventId: 'EV2' }).ok, true);
  assert.equal(R.register(s, { name: 'B B', studentId: 'S000002', eventId: 'EV2' }).seatsLeft, 0);
  assert.equal(R.register(s, { name: 'C C', studentId: 'S000003', eventId: 'EV2' }).code, 'EVENT_FULL');
});
test('X5 duplicate check is case-insensitive for student ID', () => {
  const s = R.createStore(null);
  R.register(s, { name: 'A A', studentId: 'S000001', eventId: 'EV1' });
  assert.equal(R.register(s, { name: 'A A', studentId: 's000001', eventId: 'EV1' }).code, 'DUPLICATE');
});
test('X6 missing input object does not crash', () => {
  assert.equal(R.register(R.createStore(null), undefined).code, 'INVALID_NAME');
});
