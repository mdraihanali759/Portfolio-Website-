const doc=document.documentElement,menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
try{doc.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}
document.querySelector('.theme').onclick=()=>{doc.dataset.theme=doc.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',doc.dataset.theme)}catch{}};
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const reveal=document.querySelector('#reveal');
if(reveal){
 const [email,phone]=JSON.parse(atob('WyJtZHJhaWhhbmFsaTc1N0BnbWFpbC5jb20iLCAiKzg4MCAxNDEwLTk1NTQ2NCJd'));
 reveal.onclick=()=>{const p=document.createElement('p');for(const [href,text] of [['mailto:'+email,email],['tel:'+phone.replace(/[^+0-9]/g,''),phone]]){const a=document.createElement('a');a.href=href;a.textContent=text;p.append(a,document.createElement('br'))}reveal.replaceWith(p);p.firstChild.focus()};
 const form=document.querySelector('#compose');
 function compose(){if(form.reportValidity())location.href='mailto:'+email+'?subject='+encodeURIComponent(form.elements.subject.value)+'&body='+encodeURIComponent(form.elements.message.value)}
 form.onsubmit=e=>{e.preventDefault();compose()};document.querySelector('#draft').onclick=compose;
}
