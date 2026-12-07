/* shared nav: mobile menu + dropdowns, WhatsApp float, footer year */
(()=>{
const WA_NUMBER='919876543210'; // business WhatsApp number (country code + number, no + or spaces)
const m=document.getElementById('menu'),l=document.getElementById('links');
const closeAll=except=>document.querySelectorAll('.dd.open').forEach(d=>{if(d!==except){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false');}});
m.addEventListener('click',()=>{const o=l.classList.toggle('open');m.setAttribute('aria-expanded',o);if(!o)closeAll();});
document.querySelectorAll('.dd').forEach(d=>{
 const b=d.querySelector('button'),desk=()=>matchMedia('(min-width:981px)').matches;
 b.addEventListener('click',e=>{e.stopPropagation();const o=desk()||!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o);});
 d.addEventListener('mouseenter',()=>{if(desk()){closeAll(d);d.classList.add('open');b.setAttribute('aria-expanded','true');}});
 d.addEventListener('mouseleave',()=>{if(desk()){d.classList.remove('open');b.setAttribute('aria-expanded','false');}});
});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))closeAll();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();});
l.addEventListener('click',e=>{if(e.target.closest('a')){l.classList.remove('open');m.setAttribute('aria-expanded','false');closeAll();}});
window.GC_WA=t=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
const f=document.getElementById('wa-float');if(f&&f.getAttribute('href')==='#')f.href=GC_WA("Hello G Creations & Service! I'd like to know more about your interior services.");
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=GC_WA(a.dataset.wa);a.target='_blank';a.rel='noopener';});
const y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
