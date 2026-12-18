/* ============ Sauvegarde en ligne : la même progression sur le téléphone et sur l'ordi ============
 La progression (le même texte que dans localStorage) est copiée dans une base Firestore (projet
 Firebase « revisions-photo »), sans compte ni mot de passe :
 - chaque sauvegarde a une clé secrète de 20 signes, gardée seulement sur les appareils reliés.
   En ligne, la sauvegarde est rangée sous l'empreinte (SHA-256) de la clé, jamais sous la clé ;
 - ajouter un appareil se fait « à la Steam Guard » : un appareil déjà relié affiche un code de
   6 signes, valable 10 minutes, qui ne sert qu'une fois et change à chaque fois. L'autre appareil le
   tape et reçoit la clé, chiffrée avec ce code. Qui trouve un vieux code ne peut donc rien en faire ;
 - la clé elle-même sert de « code de secours » si on perd tous ses appareils.
 Ensuite tout est automatique : envoi quelques secondes après chaque changement, récupération à
 chaque ouverture. Les règles de sécurité de la base sont copiées dans outils/firestore.rules. */
const SY_BASE="https://firestore.googleapis.com/v1/projects/revisions-photo/databases/(default)/documents/";
const SY_SIGNES="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";/* 32 signes : ni 0/O ni 1/I, qu'on confond */
const SY_V=((document.currentScript&&document.currentScript.src.match(/v=(\w+)/))||[])[1]||"?";
const SY_OK=!!(window.crypto&&crypto.subtle&&window.fetch);/* crypto.subtle n'existe qu'en https (ou localhost) */
/* sy = {cle, t : version en ligne connue (updateTime), h : empreinte du dernier texte envoyé ou reçu,
 sale : changé ici par Alyssa depuis, quand : dernière synchro réussie (ms)} */
let sy=(()=>{try{return JSON.parse(localStorage.getItem("revphoto_sync")||"null")}catch(e){return null}})();
let syGeste=false,syMinuterie=null,syEnvoiEnCours=false,syAttente=null,syDernierAppel=0,syHorsLigne=false,syRecree=0;
const syGarde=()=>{try{sy?localStorage.setItem("revphoto_sync",JSON.stringify(sy)):localStorage.removeItem("revphoto_sync")}catch(e){}};
/* la progression en mémoire (c'est elle qui fait foi, même si localStorage a refusé d'écrire) */
const syTexte=()=>{try{return JSON.stringify(save)}catch(e){return"{}"}};
/* la dernière version commune aux deux appareils : elle permet de réunir deux progressions sans rien perdre */
const syBase=t=>{try{t==null?localStorage.removeItem("revphoto_base"):localStorage.setItem("revphoto_base",t)}catch(e){}};
/* empreinte rapide d'un texte (FNV-1a) : savoir s'il a changé sans le garder en double */
const syEmp=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)+"."+s.length};
const syHasard=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>SY_SIGNES[x&31]).join("");
const syNet=s=>String(s).toUpperCase().replace(/[^A-Z0-9]/g,"");
const syHex=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,"0")).join("");
const syUrlSauve=async cle=>SY_BASE+"sauvegardes/"+await syHex("sauvegarde:"+cle);
const syUrlCode=async code=>SY_BASE+"appairages/"+await syHex("appairage:"+code);
const syB64=u=>btoa(String.fromCharCode(...u)),syDeB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function syCleDuCode(code){
 const k=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("chiffre:"+code));
 return crypto.subtle.importKey("raw",k,"AES-GCM",false,["encrypt","decrypt"]);
}
async function syDemande(url,methode="GET",corps){
 const opt={method:methode,cache:"no-store"};
 if(corps){opt.body=JSON.stringify(corps);opt.headers={"Content-Type":"application/json"}}
 const r=await fetch(url,opt);let j=null;try{j=await r.json()}catch(e){}
 return{ok:r.ok,code:r.status,j,etat:j&&j.error&&j.error.status};
}
const syResume=s=>{const h=s.hist||{},jours=Object.keys(h).sort();return{q:Object.values(h).reduce((a,b)=>a+(+b||0),0),p:s.pieces||0,tr:Object.keys(s.trophees||{}).length,j:jours.length?jours[jours.length-1]:null}};
const syVide=s=>{const r=syResume(s);return!r.q&&!r.p};
const syDepuis=ms=>{const m=Math.round((Date.now()-ms)/60000);return m<1?"à l'instant":m<60?"il y a "+m+" min":m<1440?"il y a "+Math.round(m/60)+" h":"il y a "+pl(Math.round(m/1440),"jour")};

/* ---------- Envoyer et récupérer ---------- */
/* Appelé par store() (base.js) à chaque enregistrement. Seuls les changements qui suivent un geste
 d'Alyssa comptent comme « changés ici » : ceux que l'appli refait seule à l'ouverture (flamme, gel de
 la semaine) se recalculent à l'identique sur chaque appareil et ne doivent pas créer de conflit. */
function syModifie(){
 if(!sy||!sy.cle)return;
 if(syGeste&&!sy.sale){sy.sale=true;syGarde()}
 clearTimeout(syMinuterie);syMinuterie=setTimeout(syEnvoie,2500);
}
async function syEnvoie(){
 if(!SY_OK||!sy||!sy.cle||syEnvoiEnCours||window.syDort)return;
 const texte=syTexte(),h=syEmp(texte);
 if(sy.t&&h===sy.h){if(sy.sale){sy.sale=false;syGarde()}return}
 syEnvoiEnCours=true;
 try{
  const url=await syUrlSauve(sy.cle)+(sy.t?"?currentDocument.updateTime="+encodeURIComponent(sy.t):"?currentDocument.exists=false");
  const r=await syDemande(url,"PATCH",{fields:{d:{stringValue:texte},maj:{integerValue:String(Date.now())},v:{stringValue:SY_V}}});
  syHorsLigne=false;
  if(r.ok){syRecree=0;sy.t=r.j.updateTime;sy.h=h;sy.quand=Date.now();if(syEmp(syTexte())===h)sy.sale=false;syGarde();syBase(texte)}
  else if((r.code===404||r.etat==="NOT_FOUND")&&syRecree++<2){sy.t=null;syGarde();syEnvoiEnCours=false;return syEnvoie()}/* la copie en ligne a disparu : on la recrée (deux essais au plus) */
  else if(["FAILED_PRECONDITION","ALREADY_EXISTS","ABORTED"].includes(r.etat)){syEnvoiEnCours=false;return syRecupere(true)}/* changée ailleurs entre-temps */
 }catch(e){syHorsLigne=true}
 syEnvoiEnCours=false;syMaj();
 if(sy&&syEmp(syTexte())!==sy.h&&!syHorsLigne){clearTimeout(syMinuterie);syMinuterie=setTimeout(syEnvoie,3000)}
}
async function syRecupere(force){
 if(!SY_OK||!sy||!sy.cle||window.syDort)return;
 if(!force&&Date.now()-syDernierAppel<10000)return;/* pas plus d'une fois toutes les 10 s */
 syDernierAppel=Date.now();
 try{
  const r=await syDemande(await syUrlSauve(sy.cle));syHorsLigne=false;
  if(r.code===404&&syRecree<2){sy.t=null;syGarde();return syEnvoie()}
  if(!r.ok||!r.j||!r.j.fields)return;
  const t=r.j.updateTime,texte=r.j.fields.d&&r.j.fields.d.stringValue;
  if(t===sy.t){sy.quand=Date.now();syGarde();syMaj();if(syEmp(syTexte())!==sy.h)syEnvoie();return}
  if(!texte)return;
  if(!sy.sale)syAdopte(texte,t,"Progression mise à jour avec celle de ton autre appareil.");
  else syFusionne(texte,t);
 }catch(e){syHorsLigne=true;syMaj()}
}
/* Prendre la version en ligne : on l'écrit à la place de celle-ci et on recharge l'appli, qui repart
 proprement de ces données. Jamais au milieu d'un exercice : on attend qu'il soit fini. */
function syAdopte(texte,t,message){
 if(vue==="play"){syAttente=()=>syRecupere(true);return}
 try{JSON.parse(texte);localStorage.setItem("revphoto",texte)}catch(e){return}
 syBase(texte);sy.t=t;sy.h=syEmp(texte);sy.sale=false;sy.quand=Date.now();syGarde();
 try{sessionStorage.setItem("revphoto_msg",message)}catch(e){}
 location.reload();
}
/* appelé par show() (app.js) : en sortant d'un exercice, on fait ce qui attendait */
function syVue(id){if(id!=="play"&&syAttente){const f=syAttente;syAttente=null;setTimeout(f,400)}}

/* ---------- Fenêtres ---------- */
function syFenetre(html){
 let v=$("#syVoile");
 if(!v){v=document.createElement("div");v.id="syVoile";v.setAttribute("role","dialog");v.setAttribute("aria-modal","true");document.body.appendChild(v)}
 v.innerHTML=`<div class="fbox syBox">${html}</div>`;v.hidden=false;
 return v;
}
function syFerme(){const v=$("#syVoile");if(v){v.hidden=true;v.innerHTML=""}clearInterval(syFerme.t)}
/* Les deux appareils ont changé chacun de leur côté (sans réseau, ou les deux ouverts en même temps) :
 on réunit les deux progressions, champ par champ, à partir de leur dernière version commune (b).
 - ce qui n'a changé que d'un côté est repris tel quel ;
 - pièces et compteurs : on additionne les changements des deux côtés (une pièce gagnée sur l'ordi
   et un achat fait sur le téléphone comptent tous les deux, sans double compte) ;
 - listes (jours de flamme, paliers, stickers du mur…) : on garde les ajouts des deux côtés et on
   applique les retraits faits de l'autre côté ;
 - le reste (une même question revue des deux côtés…) : on garde la valeur de cet appareil. */
const SY_ADDITIFS=/^(pieces|temps|visites|caresses|rep|photos)$|^(hist|reserve)\./;
function syFusion(b,l,c,chemin){
 const J=JSON.stringify,obj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
 /* un compteur avant tout : +1 de chaque côté donne +2, même si les deux valeurs sont égales */
 if(typeof l==="number"&&typeof c==="number"&&SY_ADDITIFS.test(chemin)){const x=typeof b==="number"?b:0;return Math.max(0,l+c-x)}
 if(J(l)===J(b))return c;
 if(J(c)===J(b))return l;
 if(obj(l)&&obj(c)){const r={},bb=obj(b)?b:{};for(const k of new Set([...Object.keys(c),...Object.keys(l)])){const v=syFusion(bb[k],l[k],c[k],chemin?chemin+"."+k:k);if(v!==undefined)r[k]=v}return r}
 if(J(l)===J(c))return l;
 /* listes de textes ou d'objets (pas les petites paires de nombres) : ajouts des deux côtés, retraits de l'autre côté appliqués */
 if(Array.isArray(l)&&Array.isArray(c)&&[...l,...c].every(x=>typeof x==="string"||obj(x))){
  const B=new Set((Array.isArray(b)?b:[]).map(x=>J(x))),C=new Set(c.map(x=>J(x)));
  const r=l.filter(x=>!(B.has(J(x))&&!C.has(J(x)))),R=new Set(r.map(x=>J(x)));
  for(const x of c)if(!B.has(J(x))&&!R.has(J(x))){r.push(x);R.add(J(x))}
  return r.every(x=>typeof x==="string")&&l.every((x,i)=>!i||l[i-1]<=x)?r.sort():r;
 }
 return l;
}
function syFusionne(texte,t,base){
 if(vue==="play"){syAttente=base!=null?()=>syFusionne(texte,t,base):()=>syRecupere(true);return}
 let b={},l,c;
 /* sans base commune (mémoire effacée…), on garde cet appareil plutôt que de compter des pièces deux fois */
 try{b=JSON.parse(base!=null?base:localStorage.getItem("revphoto_base")||texte)||{}}catch(e){b={}}
 try{l=JSON.parse(syTexte());c=JSON.parse(texte)}catch(e){return}
 const m=syFusion(b,l,c,"");
 try{localStorage.setItem("revphoto",JSON.stringify(m))}catch(e){return}
 /* la version en ligne devient la base commune ; la fusion partira en ligne au redémarrage */
 syBase(texte);sy.t=t;sy.h=syEmp(texte);sy.sale=true;syGarde();
 try{sessionStorage.setItem("revphoto_msg","Ta progression a été réunie avec celle de ton autre appareil.")}catch(e){}
 location.reload();
}

/* ---------- Activer, ajouter un appareil, relier, code de secours ---------- */
async function syActive(discret){
 if(!SY_OK||(sy&&sy.cle))return;
 sy={cle:syHasard(20),t:null,h:null,sale:false,quand:0};syGarde();
 await syEnvoie();
 if(!discret&&vue==="progres")progres();
 if(sy&&sy.t)toast("<img class='ico i' src='img/i-coche.webp' alt=''> Ta progression est maintenant sauvegardée en ligne.");
}
/* Sur l'appareil déjà relié : un code de 6 signes, valable 10 minutes. */
async function syAjoute(){
 if(!sy||!sy.cle)return;
 syFenetre(`<b>Ajouter un appareil</b><p>Un instant…</p>`);
 let code,url;
 try{
  const cle=await syCleDuCode(code=syHasard(6)),iv=crypto.getRandomValues(new Uint8Array(12));
  const c=syB64(iv)+"."+syB64(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},cle,new TextEncoder().encode(sy.cle))));
  url=await syUrlCode(code);const fin=Date.now()+10*60000;
  const r=await syDemande(url+"?currentDocument.exists=false","PATCH",{fields:{c:{stringValue:c},exp:{timestampValue:new Date(fin).toISOString()}}});
  if(!r.ok)throw 0;
  syFenetre(`<b>Ajouter un appareil</b><p>Sur l'autre appareil, ouvre l'appli et choisis <b class="syIn">J'ai un code</b>. Tape ce code :</p>
  <div class="syCode" aria-label="Code ${code.split("").join(" ")}">${code.slice(0,3)} ${code.slice(3)}</div>
  <p class="syPetit" id="syReste"></p><button class="go alt" data-sy="fermerCode">Fermer</button>`);
  syAjoute.url=url;
  const verifie=async()=>{
   const reste=fin-Date.now();
   if(reste<=0){syFerme();syDemande(url,"DELETE").catch(()=>{});return toast("Le code a expiré. Touche « Ajouter un appareil » pour en avoir un nouveau.")}
   const e=$("#syReste");if(e)e.textContent=`Valable encore ${Math.floor(reste/60000)} min ${String(Math.floor(reste/1000)%60).padStart(2,"0")} s · il ne sert qu'une fois`;
   if(Math.floor(reste/1000)%3)return;
   /* l'autre appareil efface le code dès qu'il l'a utilisé : s'il a disparu avant la fin, c'est relié */
   try{const r=await syDemande(url);if(r.code===403&&syAjoute.url===url){syAjoute.url=null;syFenetre(`<b>C'est relié !</b><p>Ta progression est maintenant aussi sur l'autre appareil. Elle se mettra à jour toute seule, sur les deux.</p><button class="go" data-sy="fermer">Super</button>`);clearInterval(syFerme.t);son("ok")}}catch(e){}
  };
  clearInterval(syFerme.t);syFerme.t=setInterval(verifie,1000);verifie();
 }catch(e){syFenetre(`<b>Pas de connexion</b><p>Il faut internet pour ajouter un appareil. Réessaie dans un moment.</p><button class="go alt" data-sy="fermer">Fermer</button>`)}
}
/* Sur le nouvel appareil : taper le code (ou le code de secours). */
function syRelie(){
 syFenetre(`<b>Récupérer ta progression</b><p>Sur ton appareil déjà relié, va dans <b class="syIn">Progrès</b>, puis <b class="syIn">Sauvegarde en ligne</b>, et touche <b class="syIn">Ajouter un appareil</b>. Tape ici le code qui s'affiche.</p>
 <form id="syForm"><input id="syChamp" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="32" placeholder="ex. K7M 2PQ" aria-label="Code"><button class="go" type="submit">Relier</button></form>
 <p class="syPetit" id="syMsg">Tu as perdu ton téléphone ? Tape ton code de secours à la place.</p><button class="lien" data-sy="fermer">Annuler</button>`);
 setTimeout(()=>{const c=$("#syChamp");if(c)c.focus()},50);
 $("#syForm").onsubmit=async e=>{
  e.preventDefault();const n=syNet($("#syChamp").value),msg=t=>{$("#syMsg").innerHTML=t;$("#syMsg").classList.add("ko")};
  if(n.length!==6&&n.length!==20)return msg("Le code a 6 signes (ou 20 pour le code de secours).");
  if([...n].some(x=>!SY_SIGNES.includes(x)))return msg("Ce code contient un signe qui n'existe pas dans les codes (ni 0, ni O, ni 1, ni I).");
  $("#syMsg").textContent="Un instant…";$("#syMsg").classList.remove("ko");
  try{
   let cle=n;
   if(n.length===6){
    const url=await syUrlCode(n),r=await syDemande(url);
    if(!r.ok)return msg("Ce code ne marche pas : il est faux, il a déjà servi ou il a expiré. Demande un nouveau code sur ton autre appareil.");
    const[iv,ct]=r.j.fields.c.stringValue.split(".").map(syDeB64);
    cle=new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv},await syCleDuCode(n),ct));
    syRelie.url=url;
   }
   if(sy&&sy.cle===cle){syFerme();return toast("Cet appareil est déjà relié à cette sauvegarde.")}
   const r=await syDemande(await syUrlSauve(cle));
   if(!r.ok||!r.j.fields)return msg(n.length===20?"Aucune sauvegarde avec ce code de secours. Vérifie-le.":"La sauvegarde est introuvable. Réessaie avec un nouveau code.");
   const texte=r.j.fields.d.stringValue,t=r.j.updateTime;
   if(syRelie.url){syDemande(syRelie.url,"DELETE").catch(()=>{});syRelie.url=null}/* bien reçu : le code ne sert plus */
   sy={cle,t:null,h:null,sale:false,quand:0};syGarde();
   if(syVide(save))return syAdopte(texte,t,"C'est relié : voici ta progression.");
   syFusionne(texte,t,"{}");/* cet appareil avait déjà un peu de progression : on réunit les deux */
  }catch(e){msg("Pas de connexion. Il faut internet pour relier un appareil.")}
 };
}
function sySecours(){
 if(!sy||!sy.cle)return;
 const c=sy.cle.match(/.{5}/g).join("-");
 syFenetre(`<b>Code de secours</b><div class="syCode petit">${c}</div><p>Il ne sert que si tu perds tous tes appareils : tape-le dans <b class="syIn">J'ai un code</b> sur le nouveau.</p><p class="syPetit">Garde-le pour toi (une capture d'écran suffit) : avec lui, n'importe qui pourrait prendre ta progression.</p>
 <div class="two"><button class="go alt" data-sy="copier">Copier</button><button class="go" data-sy="fermer">Fermer</button></div>`);
}
function syDelie(){
 if(sy&&(sy.sale||syEmp(syTexte())!==sy.h))return syFenetre(`<b>Pas encore</b><p>Tes derniers changements ne sont pas encore en ligne. Connecte-toi à internet, attends quelques secondes, puis réessaie.</p><button class="go alt" data-sy="fermer">D'accord</button>`);
 syFenetre(`<b>Délier cet appareil ?</b><p>La progression sera effacée de cet appareil seulement. Elle reste en ligne et sur tes autres appareils.</p><div class="two"><button class="go alt" data-sy="fermer">Annuler</button><button class="go" data-sy="delierOui">Délier</button></div>`);
}

/* ---------- Le bloc dans Progrès › Réglages, et sur l'écran de bienvenue ---------- */
const syEtat=()=>!sy||!sy.cle?"Pas encore activée.":syHorsLigne?"En attente d'internet : tes derniers changements partiront dès que possible.":sy.quand?"Activée · dernière copie "+syDepuis(sy.quand)+".":"Activée · première copie en cours…";
function syBloc(){
 if(!SY_OK)return"";
 const lie=sy&&sy.cle;
 return`<div class="set" id="sySet"><div class="syTete"><small><img class='ico i' src='img/i-coche.webp' alt=''> Sauvegarde en ligne</small>${infoBtn("sync","Comment marche la sauvegarde en ligne")}</div>
 ${bulle("sync",`<ul><li>Ta progression est copiée en ligne toute seule : rien n'est perdu si ton téléphone casse.</li><li>Pour réviser sur l'ordi, ouvre <b>loogatoxx.github.io/revisions-photo</b>, choisis <b>J'ai un code</b>, puis touche ici <b>Ajouter un appareil</b> et tape le code affiché. Ensuite, tout se met à jour tout seul.</li><li>Le code change à chaque fois, ne marche que 10 minutes et ne sert qu'une fois : quelqu'un qui le verrait plus tard ne pourrait rien en faire.</li></ul>`)}
 <p id="syEtat">${syEtat()}</p>
 ${lie?`<div class="two"><button class="go" data-sy="ajouter">Ajouter un appareil</button><button class="go alt" data-sy="secours">Code de secours</button></div><div class="syLiens"><button class="lien" data-sy="relier">Relier à une autre sauvegarde</button><button class="lien" data-sy="delier">Délier cet appareil</button></div>`
 :`<div class="two"><button class="go" data-sy="activer">Activer</button><button class="go alt" data-sy="relier">J'ai un code</button></div>`}</div>`;
}
function syMaj(){const e=$("#syEtat");if(e)e.textContent=syEtat()}

document.addEventListener("click",e=>{
 const b=e.target.closest("[data-sy]");if(!b)return;
 const a=b.dataset.sy;son("tap");
 if(a==="activer")return syActive(false).then(()=>vue==="progres"&&progres());
 if(a==="relier")return syRelie();
 if(a==="ajouter")return syAjoute();
 if(a==="secours")return sySecours();
 if(a==="delier")return syDelie();
 if(a==="fermer")return syFerme();
 if(a==="fermerCode"){const u=syAjoute.url;syAjoute.url=null;syFerme();if(u)syDemande(u,"DELETE").catch(()=>{});return}/* fermé = le code ne marche plus */
 if(a==="copier"){navigator.clipboard&&navigator.clipboard.writeText(sy.cle.match(/.{5}/g).join("-")).then(()=>toast("Code de secours copié."),()=>{});return}
 if(a==="utiliserIci")return location.reload();
 if(a==="delierOui"){try{localStorage.removeItem("revphoto")}catch(x){}sy=null;syGarde();syBase(null);location.reload()}
});

/* ---------- Un seul onglet actif ----------
 Sur un ordi, deux onglets de l'appli partagent la même mémoire mais chacun garde sa propre copie de la
 progression : le dernier qui enregistre effacerait les gains de l'autre. Le dernier onglet ouvert prend
 la main ; les autres s'endorment (plus d'enregistrement ni de synchro) jusqu'à « Utiliser ici ». */
const SY_ONGLET=Math.random().toString(36).slice(2);
let syCanal=null;try{syCanal=new BroadcastChannel("revphoto")}catch(e){}
if(syCanal)syCanal.onmessage=e=>{
 if(!e.data||!e.data.actif||e.data.actif===SY_ONGLET||window.syDort)return;
 window.syDort=true;clearTimeout(syMinuterie);
 syFenetre(`<b>Ouverte ailleurs</b><p>L'appli vient d'être ouverte dans un autre onglet ou une autre fenêtre. Pour ne rien perdre, elle ne marche que dans un seul à la fois.</p><button class="go" data-sy="utiliserIci">Utiliser ici</button>`);
};
syCanal&&syCanal.postMessage({actif:SY_ONGLET});
document.addEventListener("keydown",e=>{
 if(e.key!=="Escape")return;
 const v=$("#syVoile");if(!v||v.hidden)return;
 const b=v.querySelector('[data-sy="fermerCode"],[data-sy="fermer"]');if(b){e.preventDefault();b.click()}
});

/* ---------- Quand synchroniser ---------- */
["pointerdown","keydown"].forEach(t=>addEventListener(t,()=>{syGeste=true},true));
document.addEventListener("visibilitychange",()=>{if(document.hidden){syGeste=false;clearTimeout(syMinuterie);syEnvoie()}else syRecupere()});
addEventListener("focus",()=>syRecupere());/* sur l'ordi, revenir sur la fenêtre */
addEventListener("online",()=>{syHorsLigne=false;syEnvoie();syRecupere(true)});
setInterval(()=>{if(!document.hidden)syRecupere()},120000);
(function syDemarre(){
 if(!SY_OK)return;
 let m=null;try{m=sessionStorage.getItem("revphoto_msg");sessionStorage.removeItem("revphoto_msg")}catch(e){}
 if(m)setTimeout(()=>toast("<img class='ico i' src='img/i-coche.webp' alt=''> "+esc(m)),600);
 if(vue==="bienvenue")bienvenue();/* l'écran de bienvenue a été dessiné avant ce fichier : on ajoute le bouton « J'ai déjà commencé » */
 /* une progression déjà commencée est mise à l'abri sans rien demander ; un appareil tout neuf
 (l'ordi, la première fois) attend qu'Alyssa choisisse « J'ai un code » */
 if(!sy||!sy.cle){if(!syVide(save))syActive(true);return}
 syRecupere(true);
})();
