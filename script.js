const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
document.documentElement.classList.add('js');

// Mobile menu
const setMenu = open => { $('#nav').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); };
$('#menu').onclick = () => setMenu(!$('#nav').classList.contains('open'));
$$('#nav a').forEach(a => a.onclick = () => setMenu(false));

// Hero message slider
const messages = ['Solid homes, thoughtfully built.', 'Renovations without the guesswork.', 'Workspaces made to last.'];
let current = 0, timer;
function show(i) {
  current = i;
  $('#headline').textContent = messages[i];
  $$('.dots button').forEach((d, n) => d.classList.toggle('on', n === i));
}
function play() {
  clearInterval(timer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    timer = setInterval(() => show((current + 1) % messages.length), 5000);
}
$$('.dots button').forEach((d, i) => d.onclick = () => { show(i); play(); });
play();

// Reveal on scroll and counters
function count(el) {
  const end = +el.dataset.count; let n = 0;
  const t = setInterval(() => { n = Math.min(end, n + Math.ceil(end / 40)); el.textContent = n; if (n === end) clearInterval(t); }, 30);
}
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.dataset.count ? count(e.target) : e.target.classList.add('show');
  observer.unobserve(e.target);
}), { threshold: 0.15 });
$$('.reveal, [data-count]').forEach(el => observer.observe(el));

// Project filter and details popup
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('.work').forEach(w => w.hidden = b.dataset.f !== 'all' && w.dataset.cat !== b.dataset.f);
});
$$('.work').forEach(w => w.onclick = () => { $('#box h3').textContent = w.querySelector('span').textContent; $('#box').showModal(); });

// Contact form (demo only)
$('#contact form').onsubmit = e => {
  e.preventDefault();
  e.target.reset();
  $('#status').textContent = 'Form checked. This is a demo, so nothing was sent.';
};
