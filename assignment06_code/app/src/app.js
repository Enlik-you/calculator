// User-facing output layer: DOM + localStorage only. All text is rendered with textContent (no innerHTML).
(function () {
  'use strict';
  var KEY = 'seo.registrations.v2';
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(regs) { try { localStorage.setItem(KEY, JSON.stringify(regs)); return true; } catch (e) { return false; } }

  var store = Registration.createStore(load());
  var form = document.getElementById('form');
  var msg = document.getElementById('msg');
  var select = document.getElementById('event');
  var list = document.getElementById('events');

  function show(text, ok) {
    msg.textContent = text;
    msg.className = ok ? 'msg ok' : 'msg err';
  }

  function renderEvents() {
    list.textContent = '';
    Registration.EVENTS.forEach(function (ev) {
      var li = document.createElement('li');
      li.textContent = ev.id + ' - ' + ev.title + ' (seats left: ' + Registration.seatsLeft(store, ev.id) + ' of ' + ev.capacity + ')';
      list.appendChild(li);
    });
  }

  Registration.EVENTS.forEach(function (ev) {
    var o = document.createElement('option');
    o.value = ev.id; o.textContent = ev.id + ' - ' + ev.title;
    select.appendChild(o);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var r = Registration.register(store, {
      name: document.getElementById('name').value,
      studentId: document.getElementById('sid').value,
      eventId: select.value
    });
    if (r.ok && !save(store.registrations)) r.message += ' (Warning: could not save in this browser.)';
    show(r.message, r.ok);
    renderEvents();
  });

  document.getElementById('reset').addEventListener('click', function () {
    store = Registration.createStore(null); save([]); renderEvents(); show('All registrations cleared (demo data).', true);
  });

  if (store.recovered) show('Saved data was unreadable and has been reset.', false);
  renderEvents();
})();
