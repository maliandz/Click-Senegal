/* Click Sénégal: page interactions. No external requests, no API keys. */
'use strict';
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const DEST=[
 {id:'goree',t:'Île de Gorée',w:'Dakar',f:'culture',p:'dès 390 €',img:'goree-house',alt:"La Maison des Esclaves et son double escalier",d:"Une île sans voitures, ses maisons ocre et la Maison des Esclaves, lieu de mémoire classé à l'UNESCO.",l:['Traversée en chaloupe depuis Dakar','Visite guidée de la Maison des Esclaves','Déjeuner chez l\'habitant']},
 {id:'djoudj',t:'Parc du Djoudj',w:'Saint-Louis',f:'nature',p:'dès 520 €',img:'djoudj',alt:"Pélicans sur l'eau devant une pirogue",d:"L'un des plus grands sanctuaires d'oiseaux d'Afrique, avec ses pélicans et ses flamants de novembre à avril.",l:['Balade en pirogue au milieu des pélicans','Nuit à Saint-Louis, ville classée','Guide ornithologue francophone']},
 {id:'saly',t:'Saly',w:'Petite Côte',f:'plage',p:'dès 450 €',img:'saly-beach',alt:"Plage bordée de palmiers",d:"Sable fin, eau calme et soleil toute l'année : la plage idéale pour finir un voyage en douceur.",l:['Hôtel les pieds dans l\'eau','Excursion à la réserve de Bandia','Soirée musique et grillades']},
 {id:'mbour',t:'Mbour',w:'Petite Côte',f:'culture plage',p:'dès 410 €',img:'pirogues',alt:"Pirogues colorées sur la plage",d:"Le grand port de pêche artisanale : chaque fin d'après-midi, des centaines de pirogues rentrent au rivage.",l:['Arrivée des pirogues avec un pêcheur','Marché aux poissons','Atelier de peinture de pirogue']},
 {id:'goree-day',t:'Gorée à la journée',w:'Dakar',f:'culture',p:'dès 95 €',img:'goree-pier',alt:"Le port de l'île de Gorée",d:"Pour une escale à Dakar : une journée complète sur l'île avec un guide, sans vous soucier de rien.",l:['Prise en charge à l\'hôtel','Billets de chaloupe compris','Retour avant le coucher du soleil']}
];
const FILTERS=[['tous','Tout'],['culture','Culture & histoire'],['plage','Plages & océan'],['nature','Nature & oiseaux']];
const WISHES=['Plages','Culture','Nature','Gastronomie','Festivals','Le Fouta','Mer et pêche'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('#rail').innerHTML=DEST.map(d=>`<button class="dest" type="button" data-id="${d.id}" data-f="${d.f}" aria-label="${esc(d.t)}, ${esc(d.w)}, ${esc(d.p)}">
 <img src="img/${d.img}.webp" alt="${esc(d.alt)}" loading="lazy"><span class="tag">${esc(d.p)}</span>
 <span class="meta"><h3>${esc(d.t)}</h3><span class="where"><svg class="ico" style="width:16px;height:16px"><use href="#i-pin"/></svg>${esc(d.w)}</span><span class="more">Voir le séjour <svg class="ico" style="width:16px;height:16px"><use href="#i-arrow"/></svg></span></span></button>`).join('');
$('#filters').innerHTML=FILTERS.map(([k,v],i)=>`<button class="chip" type="button" data-k="${k}" aria-pressed="${i===0}">${esc(v)}</button>`).join('');
$('#wishes').innerHTML=WISHES.map((w,i)=>`<input type="checkbox" id="w${i}" name="wish" value="${esc(w)}"><label for="w${i}">${esc(w)}</label>`).join('');

/* nav */
const nav=$('#nav'),menuBtn=$('#menuBtn');
const onScroll=()=>nav.classList.toggle('solid',scrollY>innerHeight*.6||nav.classList.contains('open'));
addEventListener('scroll',onScroll,{passive:true});onScroll();
const setMenu=o=>{nav.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o);menuBtn.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');onScroll();};
menuBtn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* filters + rail */
const rail=$('#rail');
const filter=k=>{$$('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.k===k));$$('.dest').forEach(d=>d.hidden=!(k==='tous'||d.dataset.f.split(' ').includes(k)));rail.scrollTo({left:0});upd();};
$('#filters').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)filter(c.dataset.k)});
$$('footer [data-f]').forEach(a=>a.addEventListener('click',()=>filter(a.dataset.f)));
const step=()=>{const c=rail.querySelector('.dest:not([hidden])');return c?c.offsetWidth+20:300};
$('#prev').addEventListener('click',()=>rail.scrollBy({left:-step(),behavior:reduce?'auto':'smooth'}));
$('#next').addEventListener('click',()=>rail.scrollBy({left:step(),behavior:reduce?'auto':'smooth'}));
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();$('#next').click()}if(e.key==='ArrowLeft'){e.preventDefault();$('#prev').click()}});
const upd=()=>{$('#prev').disabled=rail.scrollLeft<8;$('#next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-8;};
rail.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();

/* destination dialog */
const dlg=$('#dlg');let cur=null;
rail.addEventListener('click',e=>{const b=e.target.closest('.dest');if(!b)return;cur=DEST.find(d=>d.id===b.dataset.id);
 $('#dlgImg').src='img/'+cur.img+'.webp';$('#dlgImg').alt=cur.alt;$('#dlgWhere').textContent=cur.w;$('#dlgTitle').textContent=cur.t;$('#dlgText').textContent=cur.d;$('#dlgPrice').textContent=cur.p;
 $('#dlgList').innerHTML=cur.l.map(x=>`<li>${esc(x)}</li>`).join('');
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');});
const closeDlg=()=>dlg.close?dlg.close():dlg.removeAttribute('open');
$('#dlgX').addEventListener('click',closeDlg);$('#dlgBack').addEventListener('click',closeDlg);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeDlg()});
$('#dlgGo').addEventListener('click',()=>{closeDlg();if(cur)$('#f-msg').value=`Je suis intéressé(e) par : ${cur.t} (${cur.w}).`;});

/* theme CTA pre-selects the wish */
$$('[data-theme-pick]').forEach(a=>a.addEventListener('click',()=>{const w=$$('#wishes input').find(i=>i.value===a.dataset.themePick);if(w)w.checked=true;}));

/* form */
const form=$('#planForm');
const check=(id,ok,msg)=>{const f=$('#'+id).closest('.field');f.classList.toggle('err',!ok);$('#m-'+id.slice(2)).textContent=ok?'':msg;$('#'+id).setAttribute('aria-invalid',!ok);return ok;};
let lastSend=0;
form.addEventListener('submit',e=>{e.preventDefault();
 if($('#f-web').value)return;                       /* honeypot: bots fill hidden field */
 if(Date.now()-lastSend<10000)return;               /* one request per 10 s */
 const a=check('f-name',$('#f-name').value.trim().length>1,'Indiquez votre nom.');
 const b=check('f-email',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#f-email').value.trim()),'Saisissez une adresse e-mail valide, par exemple nom@exemple.com.');
 if(!(a&&b)){(a?$('#f-email'):$('#f-name')).focus();return;}
 const v=id=>$('#'+id).value.trim(),sel=id=>{const o=$('#'+id);return o.options?o.options[o.selectedIndex].text:o.value;};
 const wishes=$$('#wishes input:checked').map(i=>i.value).join(', ')||'-';
 const body=['Nom : '+v('f-name'),'E-mail : '+v('f-email'),'Envies : '+wishes,'Période : '+sel('f-when'),'Voyageurs : '+sel('f-who'),'','Message :',v('f-msg')||'-'].join('\n');
 location.href='mailto:mariame.seye@outlook.com?subject='+encodeURIComponent('Demande de voyage - '+v('f-name'))+'&body='+encodeURIComponent(body);
 $('#okName').textContent=$('#f-name').value.trim().split(' ')[0];
 lastSend=Date.now();[...form.children].forEach(c=>{if(c.id!=='ok')c.hidden=true});$('#ok').classList.add('show');$('#ok').focus();});
$('#again').addEventListener('click',()=>{[...form.children].forEach(c=>c.hidden=false);$('#ok').classList.remove('show');$('#f-name').focus();});
['f-name','f-email'].forEach(id=>$('#'+id).addEventListener('input',()=>{const f=$('#'+id).closest('.field');if(f.classList.contains('err')){f.classList.remove('err');$('#m-'+id.slice(2)).textContent='';}}));

/* split headings into words */
$$('.split').forEach(el=>{let i=0;(function wrap(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.append(' ');return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.style.setProperty('--i',i++);s.textContent=t;w.append(s);fr.append(w)});c.replaceWith(fr)}else if(c.nodeType===1)wrap(c)})})(el)});

/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv,.split').forEach(el=>io.observe(el));
setTimeout(()=>$$('.rv,.split').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')}),50);

/* steps: highlight + photo swap + progress */
const lis=$$('#list li'),pics=$$('#stepsPic img');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const k=lis.indexOf(e.target);lis.forEach((l,j)=>l.classList.toggle('on',j===k));pics.forEach((p,j)=>p.classList.toggle('on',j===k));$('#list').style.setProperty('--p',(k+1)/lis.length);}}),{rootMargin:'-45% 0px -45% 0px'});
lis.forEach(l=>sio.observe(l));

/* scroll-linked motion */
if(window.gsap&&window.ScrollTrigger&&!reduce){
 gsap.registerPlugin(ScrollTrigger);
 gsap.to('#heroBg img',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.fromTo('#quoteImg',{yPercent:-8,scale:1.1},{yPercent:8,scale:1,ease:'none',scrollTrigger:{trigger:'.quote',start:'top bottom',end:'bottom top',scrub:true}});
 const th=$$('.theme');
 th.forEach((p,i)=>{
  gsap.from(p.querySelector('.cut'),{yPercent:25,opacity:0,ease:'power2.out',scrollTrigger:{trigger:p,start:'top 85%',end:'top 15%',scrub:true}});
  if(i<th.length-1)gsap.to(p.querySelector('.theme-in'),{scale:.92,opacity:.4,ease:'none',scrollTrigger:{trigger:th[i+1],start:'top bottom',end:'top top',scrub:true}});
 });
}
}
