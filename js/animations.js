const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('visible');
  observer.unobserve(entry.target);
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const onScroll = () => document.getElementById('nav').classList.toggle('solid', scrollY > 30);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
