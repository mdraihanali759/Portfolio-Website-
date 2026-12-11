const doc=document.documentElement,menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
try{doc.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}
document.querySelector('.theme').onclick=()=>{doc.dataset.theme=doc.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',doc.dataset.theme)}catch{}};
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const form=document.querySelector('#compose');
if(form){const email='mdraihanali757@gmail.com';function compose(){if(form.reportValidity())location.href='mailto:'+email+'?subject='+encodeURIComponent(form.elements.subject.value)+'&body='+encodeURIComponent(form.elements.message.value)} form.onsubmit=e=>{e.preventDefault();compose()};document.querySelector('#draft').onclick=compose;}
