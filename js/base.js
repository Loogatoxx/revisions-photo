/* ============ Socle : outils communs, mémoire, flammes, sons et vibrations ============
 Chargé en premier : les fichiers de cours (COURS.push) et le coin calculs s'en servent. */
const COURS=[];
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
document.addEventListener("touchstart",()=>{},{passive:true});/* Safari iPhone n'applique :active (l'effet d'appui des boutons) que si la page écoute touchstart ; passive : ne bloque jamais le défilement */
/* Bulles d'info : un petit bouton bleu « i » ouvre une bulle d'explication, au lieu d'un paragraphe
 toujours affiché. Une seule bulle ouverte à la fois ; toucher ailleurs la ferme. */
const infoBtn=(id,quoi="Plus d'infos")=>`<button class="info" data-info="${id}" aria-expanded="false" aria-label="${quoi}"><img src="img/i-info.webp" alt=""></button>`;
const bulle=(id,html)=>`<div class="bulle" id="bulle-${id}" hidden>${html}</div>`;
document.addEventListener("click",e=>{
 if(e.target.closest(".bulle"))return;
 const b=e.target.closest(".info");
 $$(".bulle:not([hidden])").forEach(x=>{if(!b||x.id!=="bulle-"+b.dataset.info){x.hidden=true;$(`.info[data-info="${x.id.slice(6)}"]`)?.setAttribute("aria-expanded","false")}});
 if(b){const x=document.getElementById("bulle-"+b.dataset.info);if(x){x.hidden=!x.hidden;b.setAttribute("aria-expanded",String(!x.hidden))}}
});
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fr=(x,d=1)=>(+(+x).toFixed(d)).toString().replace(".",",").replace("-","−");
const pl=(n,mot)=>n+" "+mot+(n>1?"s":"");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let cur=null,tick=null;

/* ---------- La mémoire : gardée sur l'appareil (localStorage), et copiée en ligne par synchro.js ---------- */
let save={};try{save=JSON.parse(localStorage.getItem("revphoto")||"{}")||{}}catch(e){save={}}/* « null » ou illisible : on repart de zéro au lieu de planter */
const store=()=>{if(window.syDort)return;/* onglet endormi : un autre onglet a la main (synchro.js) */try{localStorage.setItem("revphoto",JSON.stringify(save))}catch(e){}typeof syModifie==="function"&&syModifie()};/* syModifie : la copie en ligne (synchro.js) */
save.m=save.m||{};save.d=save.d||{};save.hist=save.hist||{};
save.faits=save.faits||[];save.pieces=save.pieces||0;save.achats=save.achats||{};save.style=save.style||{motif:"pastilles",bandeau:"cyan"};save.streak=save.streak||{n:0,best:0,last:null,gels:0,gelDays:[]};
/* demande à iOS de ne pas effacer ces données (sans garantie, mais ça ne coûte rien) */
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* ---------- Les jours (en heure du téléphone) ---------- */
const dayStr=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const dayNum=s=>{const[y,m,d]=s.split("-").map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const numDay=n=>new Date(n*864e5).toISOString().slice(0,10);
const today=()=>dayNum(dayStr());

/* ---------- Schémas et renvois à la fiche ---------- */
/* Les illustrations générées (Gemini) remplacent le dessin en code quand elles existent.
   ILLUS (liste des noms) est écrite dans la page par outils/fabrique_site.py. */
/* Titres des animations (vidéos anim/<clé>.mp4), pour le bloc « En animation » des pages de cours */
const ANIM_TITRES={cht_bascule:"La bascule du corps avant",cht_decentre:"Le décentrement",diaph:"Le diaphragme, cran par cran",macro:"Mise au point et macro 1:1",rle:"La compression RLE",raid5:"RAID 5 : panne et reconstruction",latente:"L'image latente, du cristal au négatif",pdc:"La profondeur de champ"};
const animBloc=k=>`<div class="anim" data-anim="${k}"><img class="illus" src="anim/${k}.webp" alt="" loading="lazy"><button class="voir-anim" type="button"><img src="img/i-play.webp" alt="">Animation</button></div>`;
const illusImg=k=>()=>(typeof ANIMS!=="undefined"&&ANIMS.includes(k))
 ?`<div class="anim" data-anim="${k}"><img class="illus" src="img/s-${k}.webp" alt="" loading="lazy"><button class="voir-anim" type="button"><img src="img/i-play.webp" alt="">Animation</button></div>`
 :`<img class="illus" src="img/s-${k}.webp" alt="" loading="lazy">`;
/* Bouton « Animation » : remplace l'illustration par la petite vidéo Blender (anim/<clé>.mp4), chargée seulement à ce moment-là.
 Écouté en premier (capture) pour qu'un toucher sur le bouton ne retourne pas la carte mémoire qui le contient. */
document.addEventListener("click",e=>{const b=e.target.closest(".voir-anim");if(!b)return;e.stopPropagation();e.preventDefault();
 const box=b.closest(".anim"),k=box.dataset.anim,img=box.querySelector("img.illus");
 const v=document.createElement("video");v.className="illus";v.src=`anim/${k}.mp4`;v.poster=`anim/${k}.webp`;
 v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute("playsinline","");
 v.onerror=()=>{v.replaceWith(img);box.appendChild(b);if(typeof toast==="function")toast("Animation indisponible sans internet")};
 img.replaceWith(v);b.remove();const p=v.play();if(p&&p.catch)p.catch(()=>{});
 v.onclick=ev=>{ev.stopPropagation();v.paused?v.play():v.pause()}},true);
const schema=(k,c=cur)=>!k?null:(typeof ILLUS!=="undefined"&&ILLUS.includes(k))?illusImg(k):(c&&c.schemas&&c.schemas[k])||IL[k]||null;
const ill=k=>{const f=schema(k);return f?`<div class="ill">${f()}</div>`:""};
const why=k=>{const f=schema(k);return f?`<div class="why"><small>Regarde pourquoi :</small>${f()}</div>`:""};
const ref=(p,c=cur)=>!c?"":`<span class="ref"><img class='ico i' src='img/i-fiche.webp' alt=''> Fiche ${esc(c.mat)} · ${p==="voc"?"le vocabulaire (fin de la fiche)":p===0?"début de la fiche (« Sur l'objectif, on lit… »)":"partie "+p+" : "+esc(c.parts[p-1]||"")}</span>`;
const showAfter=()=>{const a=$("#after");if(a)a.scrollIntoView({behavior:calm?"auto":"smooth",block:"start"})};

/* ---------- Maîtrise : chaque question a un niveau de 0 à 3 ----------
 Juste : le niveau monte d'un cran. Faux : retour au niveau 0.
 « À revoir » ne garde que les questions ratées au moins une fois (save.rates) : ratée, elle y est dès
 aujourd'hui ; réussie ensuite, elle revient vérifier 1, 3 puis 7 jours après, puis elle est acquise.
 Une question réussie du premier coup ne passe jamais par « À revoir » (16/12/2026 : Alyssa voyait
 revenir des questions qu'elle avait déjà réussies). */
const ECART=[0,1,3,7];
const lvl=k=>save.m[k]??-1;
const pts=k=>[0,0,.5,.8,1][lvl(k)+1];
/* les anciennes sauvegardes ne savaient pas ce qui avait été raté : on part des questions au niveau 0 */
if(!save.rates){save.rates={};for(const k in save.m)if(save.m[k]===0)save.rates[k]=1}
function note(k,ok){
 if(!k)return;const l=lvl(k);const n=ok?Math.min(3,Math.max(l,0)+1):0;
 save.m[k]=n;save.d[k]=today()+ECART[n];if(!ok)save.rates[k]=1;
}
const aRevoir=k=>!!save.rates[k]&&k in save.m&&save.d[k]<=today()&&save.m[k]<3;
/* pourquoi une question est dans « À revoir » (écrit au-dessus d'elle pendant la révision) */
const raisonRevoir=k=>{const m=save.m[k];if(!m)return"À corriger : ratée la dernière fois";
 const j=today()-(save.d[k]-ECART[m]);return`Vérification : réussie ${j<=1?"hier":"il y a "+j+" jours"}`};

/* ---------- Objectif du jour et flammes ----------
 La flamme du jour s'allume quand l'objectif (10, 20 ou 30 questions) est atteint.
 Chaque semaine, elle reçoit un gel (2 au plus en réserve) : un gel protège la série d'un jour manqué. */
const GOALS=[[10,"Tranquille","environ 5 minutes"],[20,"Régulière","environ 10 minutes"],[30,"À fond","environ 15 minutes"]];
const jour=()=>save.hist[dayStr()]||0;
/* un gel offert à la première ouverture de chaque semaine (semaines du lundi au dimanche) */
function gelSemaine(){
 const s=save.streak,w=Math.floor((today()+3)/7);/* le 1er janvier 1970 était un jeudi : +3 cale les semaines sur le lundi */
 if(s.gelWeek===w)return false;
 s.gelWeek=w;const neuf=s.gels<2;if(neuf)s.gels++;store();return neuf;
}
function majFlamme(){
 const s=save.streak,t=today();
 if(!s.last||s.n===0)return;
 const ecart=t-dayNum(s.last);
 if(ecart<=1)return;
 const manques=ecart-1;
 if(s.gels>=manques){s.gels-=manques;for(let i=1;i<=manques;i++)s.gelDays.push(numDay(dayNum(s.last)+i));s.last=numDay(t-1);}
 else{s.n=0;}
 store();
}
let onGoal=null;/* rempli par l'app : la fête quand l'objectif est atteint */
/* ---------- Les pièces ----------
 1 pièce par bonne réponse, 10 quand la flamme du jour s'allume. Elles se dépensent dans la boutique. */
let onPieces=null;/* rempli par l'app : le petit « +1 » qui s'envole vers le compteur */
let lotPieces=null;/* l'examen additionne ses pièces pour un seul « +N » à la fin (au lieu de 20 « +1 » empilés) */
function gagne(n){save.pieces=(save.pieces||0)+n;store();if(lotPieces)lotPieces.n+=n;else if(onPieces)onPieces(n)}
/* Pièces : une même question rapporte 1 pièce au plus 3 fois, puis plus rien jusqu'à 1 h après la
 première pièce (pour qu'on ne refasse pas la même question en boucle juste pour gagner). Quand une
 bonne réponse ne rapporte rien, une petite ligne dit pourquoi et dans combien de temps ça revient
 (17/12/2026 : sans elle, Alyssa croyait à un bug). Les règles sont aussi dans la boutique.
 save.gainQ[clé] = [pièces déjà gagnées, heure de la première]. Le bonus du jour (10) n'est pas limité. */
const PAUSE_PIECES=3600e3,MAX_PIECES_Q=3;
save.gainQ=save.gainQ||{};save.vus=save.vus||{};
for(const c in save.gainQ)if(Date.now()-save.gainQ[c][1]>=PAUSE_PIECES)delete save.gainQ[c];
let refusPiece=null;/* la dernière bonne réponse qui n'a rien rapporté : {min} = minutes avant qu'elle rapporte à nouveau */
let onSansPiece=null;/* rempli par l'app : le petit « +0 » gris près du compteur */
function pieceOK(cle){
 if(!cle)return true;/* exercices tirés au hasard (calculs) : pas de clé, pas de limite */
 const t=Date.now();let e=save.gainQ[cle];
 if(!e||t-e[1]>=PAUSE_PIECES)e=save.gainQ[cle]=[0,t];
 if(e[0]>=MAX_PIECES_Q){refusPiece={min:Math.max(1,Math.ceil((e[1]+PAUSE_PIECES-t)/60000))};return false}
 e[0]++;return true;
}
/* la petite ligne sous l'explication, quand une bonne réponse n'a rien rapporté */
const ligneSansPiece=()=>refusPiece?`<p class="sanspiece"><img src="img/i-piece.webp" alt=""><span>Pas de pièce cette fois : cette question t'en a déjà donné 3 dans l'heure. Elle en redonne dans ${refusPiece.min} min.</span></p>`:"";
/* temps de révision : le temps entre deux réponses, plafonné à 1 minute (une pause ne compte pas) */
let derniereRep=0;
function chrono(){const t=Date.now();save.temps=(save.temps||0)+(derniereRep?Math.min(60,(t-derniereRep)/1000):10);derniereRep=t}
function compte(ok,k,muet,cle){
 refusPiece=null;note(k,ok);chrono();save.rep=(save.rep||0)+1;
 const d=dayStr(),avant=save.hist[d]||0;save.hist[d]=avant+1;
 const g=save.goal||20,s=save.streak;
 let fete=null;
 if(avant<g&&avant+1>=g&&s.last!==d){
  majFlamme();/* hier fait (ou couvert par un gel) : la série continue ; sinon elle repart à 1 */
  s.n=s.last===numDay(today()-1)?s.n+1:1;
  s.last=d;s.best=Math.max(s.best||0,s.n);
  fete={n:s.n,gel:false};
 }
 /* on ne garde que 90 jours d'historique */
 const ks=Object.keys(save.hist);if(ks.length>90)ks.sort().slice(0,ks.length-90).forEach(x=>delete save.hist[x]);
 store();
 if(ok&&pieceOK(cle||k))gagne(1);else if(refusPiece&&!lotPieces&&onSansPiece)onSansPiece(refusPiece);
 if(fete)gagne(10);
 if(!muet)retour(ok?"ok":"ko");
 if(fete&&onGoal)setTimeout(()=>onGoal(fete),ok?350:600);
 /* les trophées : vérifiés juste après (l'examen enregistre sa note après ses 20 réponses) */
 clearTimeout(compte.tv);compte.tv=setTimeout(()=>window.verifTrophees&&verifTrophees(),400);
}
/* Mode triche, pour tester sur le Mac seulement (adresse localhost + « ?triche ») : record de 100 jours
 (tous les paliers), série en cours de 100 jours, 2 gels et 99 999 pièces. Sans effet sur le site en ligne. */
if(location.hostname==="localhost"&&/[?&]triche\b/.test(location.search)){
 Object.assign(save.streak,{n:100,best:Math.max(100,save.streak.best||0),last:dayStr(new Date(Date.now()-864e5)),gels:2});
 save.pieces=99999;store();history.replaceState(null,"",location.pathname);
}
const flammeOn=()=>save.streak.last===dayStr();

/* ---------- Sons (courts, doux) et vibrations ---------- */
let AC=null;
function son(k){
 if(save.snd===false)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
  const notes={ok:[[660,0],[880,.08]],ko:[[220,0],[180,.1]],fin:[[523,0],[659,.1],[784,.2],[1047,.3]],flamme:[[392,0],[523,.09],[659,.18],[784,.27],[1047,.4]],tap:[[500,0]]}[k]||[];
  for(const[f,t]of notes){const o=AC.createOscillator(),g=AC.createGain();o.type=k==="ko"?"triangle":"sine";o.frequency.value=f;
   const t0=AC.currentTime+t;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(k==="tap"?.05:.12,t0+.015);g.gain.exponentialRampToValueAtTime(.001,t0+(k==="tap"?.06:.18));
   o.connect(g).connect(AC.destination);o.start(t0);o.stop(t0+.2)}
 }catch(e){}
}
/* Sur iPhone, Safari n'a pas d'API de vibration. Astuce : cocher un interrupteur iOS (input switch)
 déclenche un petit « tic » sur les iOS récents. Sur Android, navigator.vibrate marche. */
let hapEl=null;
function vibre(k){
 if(save.hap===false)return;
 try{
  if(navigator.vibrate){navigator.vibrate(k==="ko"?[25,60,25]:k==="fin"||k==="flamme"?[20,40,20,40,60]:12);return}
  if(!hapEl){hapEl=document.createElement("label");hapEl.setAttribute("aria-hidden","true");hapEl.style.cssText="position:fixed;left:-200px;top:0;opacity:0;pointer-events:none";hapEl.innerHTML='<input type="checkbox" switch tabindex="-1">';document.body.append(hapEl)}
  hapEl.click();
 }catch(e){}
}
const retour=k=>{son(k);vibre(k)};
