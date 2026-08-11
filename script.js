// Small interactions: mobile nav toggle, smooth scroll, year update
document.addEventListener('DOMContentLoaded', ()=> {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  toggle && toggle.addEventListener('click', ()=> nav.classList.toggle('open'));

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); if(nav.classList.contains('open')) nav.classList.remove('open'); }
    });
  });

  // set year
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
});
