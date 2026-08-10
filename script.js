const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); } });
}, {threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

let lastY = window.scrollY;
window.addEventListener('scroll', ()=>{
  const header = document.querySelector('header');
  header.style.background = window.scrollY > 40 ? 'rgba(250,246,243,0.95)' : 'rgba(250,246,243,0.85)';
});
