const modeButtons = document.querySelectorAll('.mode-card');
const selectedMode = document.getElementById('selectedMode');
modeButtons.forEach(button => button.addEventListener('click', () => {
  modeButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  selectedMode.textContent = button.dataset.mode;
}));
const angle = document.getElementById('angle');
const power = document.getElementById('power');
angle.addEventListener('input', () => document.getElementById('angleValue').textContent = `${angle.value}°`);
power.addEventListener('input', () => document.getElementById('powerValue').textContent = `${power.value}%`);
document.getElementById('applySettings').addEventListener('click', () => {
  const guide = document.getElementById('guide').checked ? 'চালু' : 'বন্ধ';
  const notes = document.getElementById('notes').checked ? 'চালু' : 'বন্ধ';
  document.getElementById('feedback').textContent =
    `সেভ হয়েছে — ${selectedMode.textContent}, অ্যাঙ্গেল ${angle.value}°, পাওয়ার ${power.value}%, গাইড লাইন ${guide}, নোট ${notes}।`;
});
document.getElementById('openGame').addEventListener('click', () => {
  document.getElementById('gameNotice').textContent = 'Carrom Pool খোলার চেষ্টা করা হচ্ছে… অ্যাপ ইনস্টল না থাকলে Play Store থেকে ইনস্টল করো।';
  window.location.href = 'intent://#Intent;scheme=carrompool;package=com.miniclip.carrom;end';
  setTimeout(() => {
    document.getElementById('gameNotice').textContent = 'গেম না খুললে ফোনে Carrom Pool ইনস্টল আছে কি না দেখো।';
  }, 1800);
});
