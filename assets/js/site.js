(()=>{
const c=document.querySelector('.cmp');if(c){const i=c.querySelector('input');i.addEventListener('input',()=>c.style.setProperty('--x',i.value+'%'))}
/* formulaire : garde les réponses dans le navigateur pour préremplir l'agenda, sans les mettre dans l'adresse du serveur */
const f=document.getElementById('form-appel');
if(f){const q=new URLSearchParams(location.search);f.page.value=q.get('de')||(document.referrer?new URL(document.referrer).pathname:'');
 f.addEventListener('submit',e=>{const d=Object.fromEntries(new FormData(f));let ko=false;
  f.querySelectorAll('input[type=radio]:checked').forEach(r=>{if(r.dataset.non)ko=true});
  const p={iclosedName:d.prenom+' '+d.nom,iclosedEmail:d.email,iclosedPhone:d.telephone.replace(/[^\d+]/g,'').replace(/^00/,'+').replace(/^0/,'+33')};
  f.querySelectorAll('input[type=radio]:checked').forEach(r=>p[r.dataset.ic]=r.value);
  try{sessionStorage.setItem('cs_appel',JSON.stringify(p))}catch(_){}
  if(f.dataset.apercu){e.preventDefault();location.href=ko?f.dataset.non:f.dataset.oui}})}
const w=document.getElementById('iclosed-widget');
if(w){let p={};try{p=JSON.parse(sessionStorage.getItem('cs_appel')||'{}')}catch(_){}
 if(p.iclosedEmail)history.replaceState(null,'',location.pathname+'?'+new URLSearchParams({...p,utm_source:'site'}).toString().replace(/\+/g,'%20'));
 const s=document.createElement('script');s.src='https://app.iclosed.io/assets/widget.js';s.async=true;document.body.appendChild(s)}
})();
