// Шапка при скролле
const header = document.getElementById('header');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 50));

// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Анимация появления
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Счётчики
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseFloat(el.dataset.count);
  const dec = +(el.dataset.decimal || 0);
  if (location.search.includes('static') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = dec ? target.toFixed(dec) : target.toLocaleString('ru-RU') + (target > 1000 ? '+' : '');
    return;
  }
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 1800, 1);
    const val = target * (1 - Math.pow(1 - p, 3));
    el.textContent = dec ? val.toFixed(dec) : Math.floor(val).toLocaleString('ru-RU') + (p === 1 && target > 1000 ? '+' : '');
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});

// Слайдер отзывов
const slides = document.querySelectorAll('.slide');
const dots = document.getElementById('dots');
let current = 0;
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.addEventListener('click', () => show(i));
  dots.appendChild(b);
});
function show(i) {
  slides[current].classList.remove('active');
  dots.children[current].classList.remove('active');
  current = i;
  slides[current].classList.add('active');
  dots.children[current].classList.add('active');
}
show(0);
setInterval(() => show((current + 1) % slides.length), 5000);

// Маска телефона
const phone = document.querySelector('input[name="phone"]');
phone.addEventListener('input', () => {
  let d = phone.value.replace(/\D/g, '').replace(/^[78]/, '').slice(0, 10);
  let r = '+7';
  if (d.length) r += ' (' + d.slice(0, 3);
  if (d.length >= 3) r += ') ' + d.slice(3, 6);
  if (d.length >= 6) r += '-' + d.slice(6, 8);
  if (d.length >= 8) r += '-' + d.slice(8, 10);
  phone.value = r;
});

// Дата: не раньше сегодняшней
const date = document.querySelector('input[name="date"]');
date.min = new Date().toISOString().split('T')[0];

// Форма
const form = document.getElementById('form');
const toast = document.getElementById('toast');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(inp => {
    const bad = !inp.value.trim() || (inp.name === 'phone' && inp.value.replace(/\D/g, '').length < 11);
    inp.classList.toggle('error', bad);
    if (bad) ok = false;
  });
  if (!ok) return showToast('Заполните все поля корректно');
  showToast(`Спасибо, ${form.name.value}! Мы перезвоним вам в течение 10 минут`);
  form.reset();
});
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}
