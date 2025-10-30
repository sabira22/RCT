// smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  })
});

// mobile nav toggle
const btn = document.querySelector('.hamburger');
if(btn){
  btn.addEventListener('click', ()=>{
    const nav = document.querySelector('.nav');
    if(nav) nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
  })
}
