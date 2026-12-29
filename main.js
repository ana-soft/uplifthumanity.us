const mobile=document.querySelector('.mobile-toggle'), nav=document.querySelector('#nav'), work=document.querySelector('.work-toggle');
mobile.addEventListener('click',()=>{const open=mobile.getAttribute('aria-expanded')!=='true';mobile.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)});
work.addEventListener('click',()=>{const open=work.getAttribute('aria-expanded')!=='true';work.setAttribute('aria-expanded',open);work.parentElement.classList.toggle('open',open)});
document.addEventListener('click',e=>{if(!e.target.closest('.work-menu')){work.setAttribute('aria-expanded','false');work.parentElement.classList.remove('open')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){work.setAttribute('aria-expanded','false');work.parentElement.classList.remove('open');mobile.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
for(const a of nav.querySelectorAll('a')) if(a.pathname===location.pathname)a.setAttribute('aria-current','page');
const form=document.querySelector('#contact-form');
if(form){form.elements.subject.value=new URLSearchParams(location.search).get('subject')||'';form.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#form-status').textContent='Message not sent. Contact delivery is not configured yet; your information has not been stored.'})}
