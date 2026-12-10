const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
const setMenu=o=>{nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o);toggle.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');toggle.textContent=o?'×':'☰'};
toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.querySelectorAll('.f').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.f').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelectorAll('.card').forEach(c=>{c.hidden=b.dataset.f!=='all'&&!c.dataset.c.split(' ').includes(b.dataset.f)});
}));
document.getElementById('year').textContent=new Date().getFullYear();
