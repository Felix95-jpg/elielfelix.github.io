document.getElementById('year').textContent = new Date().getFullYear();
const menuBtn = document.getElementById('menuBtn'), menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => menu.classList.toggle('hidden'));
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));

const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-link')];
window.addEventListener('scroll', () => {
  const current = sections.find(s => window.scrollY >= s.offsetTop - 130);
  if (current) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
});

const filterButtons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project');
filterButtons.forEach(btn => btn.addEventListener('click', () => {
  const filter = btn.dataset.filter;
  filterButtons.forEach(b => { b.classList.remove('bg-sky-400', 'text-slate-950'); b.classList.add('border', 'border-slate-700'); });
  btn.classList.add('bg-sky-400', 'text-slate-950'); btn.classList.remove('border', 'border-slate-700');
  projects.forEach(card => {
    const visible = filter === 'all' || card.dataset.category.includes(filter);
    card.classList.toggle('hidden', !visible);
  });
}));
