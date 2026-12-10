const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
const setMenu=o=>{nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o);toggle.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');toggle.textContent=o?'×':'☰'};
toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.getElementById('year').textContent=new Date().getFullYear();
const mb=document.querySelector('.motion'),rt=document.documentElement;
const setM=o=>{rt.classList.toggle('reduce',o);mb.setAttribute('aria-pressed',o);mb.textContent=o?'Animaciones reducidas':'Reducir animaciones';try{localStorage.setItem('k-reduce',o?'1':'0')}catch(e){}};
mb.addEventListener('click',()=>setM(!rt.classList.contains('reduce')));
try{if(localStorage.getItem('k-reduce')==='1')setM(true)}catch(e){}
