// Reproduces candidate findings against the unmodified v1 code
const R = require(process.argv[2]);
const out = (k, v) => console.log(k.padEnd(34), JSON.stringify(v));
let s = R.createStore();
// F1 capacity off-by-one: EV3 capacity 1
out('F1 EV3 reg #1', R.register(s, 'Ann Lee', 'S000001', 'EV3'));
out('F1 EV3 reg #2 (should be full)', R.register(s, 'Bob Kim', 'S000002', 'EV3'));
// F2 unknown event
try { out('F2 unknown event', R.register(R.createStore(), 'Ann Lee', 'S000001', 'EV9')); }
catch (e) { out('F2 unknown event THROWS', e.message); }
// F3 whitespace-only name
out('F3 name "   "', R.register(R.createStore(), '   ', 'S000003', 'EV1'));
// F4 corrupted saved state
try { R.createStore('{not json'); out('F4 corrupt storage', 'ok'); }
catch (e) { out('F4 corrupt storage THROWS', e.message); }
// F5 XSS payload accepted as a name (rendered via innerHTML in app.js)
const x = R.register(R.createStore(), '<img src=x onerror=alert(1)>', 'S000004', 'EV1');
out('F5 XSS name accepted', x);
// F8 ReDoS check on /^S\d{6}$/
const t = Date.now(); R.register(R.createStore(), 'Ann Lee', 'S' + '1'.repeat(1e6), 'EV1'); out('F8 1M-char id ms', Date.now() - t);
