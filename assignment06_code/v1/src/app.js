// v1 (first AI draft) - UI
const store = Registration.createStore(localStorage.getItem('regs'));
document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();
  const r = Registration.register(store,
    document.getElementById('name').value,
    document.getElementById('sid').value,
    document.getElementById('event').value);
  localStorage.setItem('regs', JSON.stringify(store.registrations));
  document.getElementById('msg').innerHTML = r.message;
});
