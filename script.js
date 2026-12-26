const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// Mobile menu
const menu = $('#menu'), openBtn = $('#open');
function setMenu(open) {
  menu.classList.toggle('open', open);
  openBtn.setAttribute('aria-expanded', open);
}
openBtn.addEventListener('click', () => { setMenu(true); $('#close').focus(); });
$('#close').addEventListener('click', () => { setMenu(false); openBtn.focus(); });
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); openBtn.focus(); }
});
document.addEventListener('click', e => { if (!e.target.closest('nav')) setMenu(false); });

// Tabs (click and arrow keys)
const tabs = $$('.tab');
function select(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    select(next); next.focus();
  });
});
select(tabs[1]);

// Contact form: posts to Google Forms. The reply is opaque, so only network errors are detectable.
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, button = form.querySelector('button'), status = $('#status');
  const email = $('#email').textContent;
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    await fetch(form.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)) });
    form.reset();
    status.textContent = `Thanks, your message was submitted. If you don’t hear back, email ${email}.`;
  } catch {
    status.textContent = `Your message wasn’t sent. Check your connection or email ${email}.`;
  }
  button.disabled = false;
});

//This block func displays current year in portfolio
//$('#year').textContent = new Date().getFullYear();

// Fade sections in once
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.remove('waiting'); io.unobserve(x.target); }
  }));
  $$('.reveal').forEach(el => { el.classList.add('waiting'); io.observe(el); });
}
