/* ============ La boutique : dépenser ses pièces ============
 On gagne 1 pièce par bonne réponse et 10 quand la flamme du jour s'allume (voir base.js) ;
 une même question rapporte 3 pièces au plus, puis se repose 1 h. Tout est expliqué dans la boutique.
 On achète : un gel (2 au plus en réserve), une couleur et un motif pour le fond, une couleur pour le
 bandeau, et des stickers à coller sur le fond (on les place soi-même, voir « Décorer »).
 Un sticker se paie à chaque exemplaire : en coller deux, c'est en acheter deux. Un sticker retiré
 n'est pas perdu : il va dans la réserve (save.reserve) et se recolle sans repayer.
 Ce qui est acheté reste à elle : on peut changer quand on veut, sans repayer. */

const PRIX_GEL=200;   /* 14/12/2026 : gel à 200, le reste ×1,5 (elle gagne beaucoup de pièces) */
const MOTIFS=[
 ["aucun","Sans motif","le fond tout simple, juste la couleur",0],
 ["pastilles","Pastilles","de petits points, comme une trame d'imprimerie",0],
 ["carreaux","Carreaux","le papier de ton cahier",120],
 ["trame","Trame CMJ","des points cyan, magenta et jaune",180],
 ["rayures","Rayures","des bandes en biais, toutes douces",120],
 ["pellicule","Pellicule","des rangées de perforations de film",225],
 ["etoiles","Étoiles","pour les jours où tout brille",225],
 ["coeurs","Petits cœurs","des cœurs roses, tout doux",150],
 ["vichy","Vichy","le carreau de nappe de pique-nique",150],
 ["pois","Gros pois","des pois pastel, comme un tissu rétro",150],
 ["citrons","Citrons","des petits citrons partout",225],
 ["vagues","Vagues","des vagues légères, comme la mer",180]
];
const FONDS=[
 ["creme","Crème","le fond de départ",0],
 ["rose","Rose pastel","tout doux, comme une guimauve",90],
 ["peche","Pêche","chaud comme un pastel de nata",90],
 ["citron","Citron","jaune pâle, plein de soleil",90],
 ["menthe","Menthe","frais et calme",90],
 ["ciel","Ciel","bleu clair, léger",90],
 ["lavande","Lavande","violet très doux",90]
];
const BANDEAUX=[
 ["cyan","Cyan","la couleur de départ",0],
 ["magenta","Magenta","la couleur du rose des fiches",150],
 ["jaune","Jaune","comme un surligneur",150],
 ["encre","Encre","noir d'imprimerie, très chic",225],
 ["rose","Rose pastel","une guimauve en haut de l'écran",150],
 ["peche","Pêche","doux et chaud",150],
 ["menthe","Menthe","frais comme un sorbet",150],
 ["ciel","Ciel","bleu clair",150],
 ["lavande","Lavande","violet tout doux",150]
];
const PRIX_STICKER=30;
const STICKERS=[
 ["citron","Citron"],["citron_tranche","Tranche de citron"],["citron_duo","Deux citrons"],
 ["nata","Pastel de nata"],["nata_cannelle","Nata à la cannelle"],["nata_cafe","Nata et café"],
 ["chat_assis","Chat tigré"],["chat_dodo","Chat qui dort"],["chat_tasse","Chat dans une tasse"],["chat_citron","Chat au citron"],["chat_appareil","Chat photographe"],
 ["nuage","Nuage arc-en-ciel"],["coeur","Cœur timide"],["fraise","Fraise"],["fleur","Marguerite"],["etoile","Étoile"]
].filter(([k])=>typeof STICK==="undefined"||STICK.includes(k));
const DEF={motif:"pastilles",bandeau:"cyan",fond:"creme"};

/* applique le motif et le bandeau choisis (à l'ouverture et après chaque choix) */
function appliqueStyle(){
 const st=save.style||{},r=document.documentElement;
 for(const t in DEF)r.dataset[t]=st[t]||DEF[t];
 const coul={cyan:"#00a6d6",magenta:"#e6007e",jaune:"#ffd400",encre:"#141821",rose:"#f7a8c8",peche:"#ffbf94",menthe:"#8fdcc2",ciel:"#95d5f5",lavande:"#bba6f2"}[st.bandeau||"cyan"];
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=coul;
 dessineDeco();
}

/* ---------- Stickers collés sur le fond ----------
 save.deco = [{k, x, y, r, s}] : position en % de l'écran, rotation en degrés, taille (1 = normale).
 Ils sont dans un calque fixe derrière les pages : ils dépassent entre les cartes, comme sur un bureau. */
save.deco=save.deco||[];save.reserve=save.reserve||{};
function dessineDeco(){
 let d=document.getElementById("deco");
 if(!d){d=document.createElement("div");d.id="deco";d.setAttribute("aria-hidden","true");document.body.prepend(d)}
 d.innerHTML=save.deco.map((t,i)=>`<img class="stk" data-i="${i}" src="img/st-${t.k}.webp" alt="" style="left:${t.x}%;top:${t.y}%;--r:${t.r}deg;--s:${t.s}">`).join("");
}
appliqueStyle();

/* Mode « Décorer » : les pages s'effacent, on fait glisser les stickers ; un toucher en choisit un,
 deux curseurs règlent son angle (-180° à 180°) et sa taille (×0,5 à ×2,2), un bouton le retire. */
let choixDeco=-1;
function decorer(ajout){
 if(ajout){save.deco.push({k:ajout,x:30+Math.random()*40,y:30+Math.random()*35,r:Math.round(Math.random()*30-15),s:1});choixDeco=save.deco.length-1;store()}
 document.body.classList.add("decore");dessineDeco();marqueChoix();
 let b=document.getElementById("decoBarre");
 if(!b){b=document.createElement("div");b.id="decoBarre";document.body.appendChild(b)}
 const miens=STICKERS.filter(([k])=>save.reserve[k]>0);
 /* barre compacte : 2 curseurs sur une ligne, puis la réserve et 3 boutons ; le message n'apparaît que s'il y en a un */
 b.innerHTML=`<p id="dMsg" class="hide"></p>
 <div class="dtools"><label><span>Angle</span><input type="range" id="dAngle" min="-180" max="180" step="1" aria-label="Angle du sticker"></label><label><span>Taille</span><input type="range" id="dTaille" min="0.5" max="2.2" step="0.05" aria-label="Taille du sticker"></label></div>
 <div class="dbas"><div class="dtray">${miens.map(([k,n])=>`<button data-dadd="${k}" aria-label="Recoller ${n}"><img src="img/st-${k}.webp" alt="">${save.reserve[k]>1?`<i>${save.reserve[k]}</i>`:""}</button>`).join("")}</div>
 <button class="dbtn" data-dt="retire">Retirer</button><button class="dbtn" data-dt="vue">${document.body.classList.contains("fondseul")?"Tout voir":"Fond seul"}</button><button class="dbtn fini" data-dt="fini">Fini</button></div>`;
 /* les curseurs agissent en direct sur le sticker choisi ; on enregistre quand on les lâche */
 const ang=b.querySelector("#dAngle"),tai=b.querySelector("#dTaille");
 const regle=(champ,v)=>{const t=save.deco[choixDeco];if(!t)return;t[champ]=+v;const e=document.querySelector(`#deco .stk[data-i="${choixDeco}"]`);if(e)e.style.setProperty(champ==="r"?"--r":"--s",champ==="r"?v+"deg":v)};
 ang.oninput=()=>regle("r",ang.value);tai.oninput=()=>regle("s",tai.value);
 ang.onchange=tai.onchange=()=>store();
 marqueChoix();
}
function msgDeco(t){const p=document.getElementById("dMsg");if(!p)return;p.textContent=t;p.classList.remove("hide");clearTimeout(msgDeco.t);msgDeco.t=setTimeout(()=>p.classList.add("hide"),3500)}/* message court dans la barre : il ne cache rien et s'en va seul */
/* la barre se met en haut quand le sticker choisi est dans le bas de l'écran, pour ne jamais le cacher */
function placeBarre(){
 const b=document.getElementById("decoBarre"),t=save.deco[choixDeco];if(!b)return;
 b.classList.toggle("haut",!!t&&t.y>58);
 /* en haut : 12 px sous le bandeau, quelle que soit sa hauteur (encoche de l'iPhone comprise) */
 b.style.setProperty("--sous-bandeau",Math.round(document.querySelector(".top").getBoundingClientRect().bottom+12)+"px");
}
function marqueChoix(){
 document.querySelectorAll("#deco .stk").forEach(e=>e.classList.toggle("choisi",+e.dataset.i===choixDeco));
 const t=save.deco[choixDeco],ang=document.getElementById("dAngle"),tai=document.getElementById("dTaille");
 if(!ang)return;
 ang.disabled=tai.disabled=!t;
 if(t){t.r=((t.r%360)+540)%360-180;ang.value=t.r;tai.value=t.s}/* ramène l'angle entre -180 et 180 */
 placeBarre();
}
let tire=null;
document.addEventListener("pointerdown",e=>{
 if(!document.body.classList.contains("decore"))return;
 const s=e.target.closest("#deco .stk");if(!s)return;
 e.preventDefault();choixDeco=+s.dataset.i;marqueChoix();document.body.classList.add("tire");/* pendant qu'on tire, la barre devient transparente */
 const t=save.deco[choixDeco];tire={i:choixDeco,x0:e.clientX,y0:e.clientY,x:t.x,y:t.y,el:s};s.setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove",e=>{
 if(!tire)return;const t=save.deco[tire.i];
 t.x=Math.min(95,Math.max(-5,tire.x+(e.clientX-tire.x0)/innerWidth*100));t.y=Math.min(95,Math.max(-5,tire.y+(e.clientY-tire.y0)/innerHeight*100));
 tire.el.style.left=t.x+"%";tire.el.style.top=t.y+"%";
});
document.addEventListener("pointerup",()=>{if(tire){tire=null;document.body.classList.remove("tire");placeBarre();store()}});

const aMoi=(type,k,prix)=>prix===0||!!(save.achats[type+":"+k]);
const piece="<img class='ico i' src='img/i-piece.webp' alt=''>";

/* Essayer : on applique l'article à toute l'appli le temps de le regarder ; une barre en bas propose
 de l'acheter ou d'annuler. Toucher ailleurs, ou changer de page, annule aussi. */
let essai=null;
function essayer(type,k,prix,nom){
 essai={type,k};document.documentElement.dataset[type]=k;
 if(type==="bandeau"){const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue("--band").trim()}
 let b=document.getElementById("essai");
 if(!b){b=document.createElement("div");b.id="essai";document.body.appendChild(b)}
 b.innerHTML=`<p>Aperçu : <b>${nom}</b>. ${type==="bandeau"?"Regarde le bandeau, en haut.":"Regarde le fond de l'écran."}</p><div><button class="go alt mini" data-essai-fin>Annuler</button><button class="go mini" data-achat="${type}|${k}|${prix}"${save.pieces<prix?" disabled":""}>${save.pieces<prix?`Il te manque ${prix-save.pieces}`:`Acheter ${piece} ${prix}`}</button></div>`;
}
function finEssai(){if(!essai)return;essai=null;document.getElementById("essai")?.remove();appliqueStyle()}
function carteStyle(type,[k,nom,desc,prix]){
 const choisi=(save.style[type]||DEF[type])===k,possede=aMoi(type,k,prix);
 const bouton=choisi?`<span class="etat on">Choisi</span>`
  :possede?`<button class="go alt mini" data-style="${type}|${k}">Choisir</button>`
  :`<button class="go mini" data-achat="${type}|${k}|${prix}"${save.pieces<prix?" disabled":""}>${piece} ${prix}</button>`;
 /* pas encore acheté : la vignette elle-même est le bouton « Essayer » (la case garde sa taille) */
 const vignette=possede?`<span class="apercu ${type}" data-${type}="${k}"></span>`
  :`<button class="apercu ${type} essayable" data-${type}="${k}" data-essai="${type}|${k}|${prix}|${esc(nom)}" aria-label="Essayer ${esc(nom)}"><i>Essayer</i></button>`;
 return`<div class="article${choisi?" choisi":""}">${vignette}<div class="at"><b>${nom}</b><small>${desc}</small></div>${bouton}</div>`;
}

function boutique(){
 show("boutique");const s=save.streak;
 $("#boutique").innerHTML=`<h2 class="ttl">Boutique</h2>
 <div class="bourse"><img src="img/i-tas.webp" alt="" onerror="this.src='img/i-piece.webp'"><div><small>Tes pièces</small><b>${save.pieces}</b><p>1 pièce par bonne réponse, 10 quand ta flamme du jour s'allume.</p></div></div>
 <details class="regles"><summary>Comment gagner des pièces ?</summary><ul>
  <li><b>1 pièce</b> par bonne réponse, dans tous les exercices : quiz, vrai ou faux, paires, cartes, calculs, examen.</li>
  <li><b>10 pièces</b> de bonus quand tu atteins ton objectif du jour (${save.goal||20} questions) : ta flamme s'allume.</li>
  <li>Une même question rapporte <b>3 pièces au plus</b>. Ensuite elle se repose <b>1 heure</b> avant de rapporter à nouveau : change de questions ou de cours, tout le reste rapporte toujours.</li>
  <li>Les calculs changent à chaque fois : ils rapportent toujours.</li>
  <li>Une erreur ne coûte rien : tu ne perds jamais de pièces en répondant.</li>
  <li>Un <b>gel</b> gratuit t'attend chaque semaine (2 au plus en réserve).</li>
  <li>Ce que tu achètes reste à toi. Seuls les stickers se paient à chaque exemplaire ; un sticker retiré va dans ta réserve et se recolle gratuitement.</li>
 </ul></details>
 <h3 class="mh">Protéger ta série</h3>
 <div class="article"><span class="apercu gelb"><img src="img/i-gel.webp" alt=""></span><div class="at"><b>Un gel</b><small>Il protège ta flamme si tu rates un jour. Tu en as ${s.gels} sur 2.</small></div>${s.gels>=2?`<span class="etat">Réserve pleine</span>`:`<button class="go mini" data-achat="gel||${PRIX_GEL}"${save.pieces<PRIX_GEL?" disabled":""}>${piece} ${PRIX_GEL}</button>`}</div>
 <h3 class="mh">La couleur du fond</h3>
 <div class="articles">${FONDS.map(m=>carteStyle("fond",m)).join("")}</div>
 <h3 class="mh">Le motif du fond</h3>
 <div class="articles">${MOTIFS.map(m=>carteStyle("motif",m)).join("")}</div>
 <h3 class="mh">La couleur du bandeau</h3>
 <div class="articles">${BANDEAUX.map(b=>carteStyle("bandeau",b)).join("")}</div>
 <h3 class="mh">Les stickers</h3>
 <p class="tip l">Chaque sticker acheté se colle tout de suite sur ton fond, puis tu le places où tu veux. Tu en veux deux ? Achète-le deux fois. Un sticker retiré va dans ta réserve : tu peux le recoller sans repayer.</p>
 <button class="go alt" data-dt="ouvre"><img class='ico i' src='img/i-boutique.webp' alt=''> Décorer mon fond${save.deco.length?` (${pl(save.deco.length,"sticker")})`:""}</button>
 <div class="stickers">${STICKERS.map(([k,n])=>{const nb=save.deco.filter(t=>t.k===k).length+(save.reserve[k]||0);return`<div class="stcarte"><img src="img/st-${k}.webp" alt=""><b>${n}</b><small>${nb?`tu en as ${nb}`:"&nbsp;"}</small><button class="go mini" data-achat="sticker|${k}|${PRIX_STICKER}"${save.pieces<PRIX_STICKER?" disabled":""}>${piece} ${PRIX_STICKER}</button></div>`}).join("")}</div>
 <p class="tip">Ce que tu achètes reste à toi : tu peux changer quand tu veux, sans repayer.</p>`;
}

/* le petit « +1 » qui s'envole vers le compteur de pièces */
onPieces=n=>{
 const c=$("#chipP");if(c){const b=c.querySelector("b");if(b)b.textContent=save.pieces;c.classList.remove("tinte");void c.offsetWidth;c.classList.add("tinte")}
 if(calm||!c)return;
 const r=c.getBoundingClientRect(),p=document.createElement("span");
 p.className="plus";p.innerHTML=`+${n} ${piece}`;p.style.left=(r.left+r.width/2)+"px";p.style.top=(r.bottom+6)+"px";
 document.body.appendChild(p);setTimeout(()=>p.remove(),1100);
};

document.addEventListener("click",e=>{
 const es=e.target.closest("[data-essai]");
 if(es){const[type,k,prix,nom]=es.dataset.essai.split("|");son("tap");essayer(type,k,+prix,nom);return}
 if(essai&&!e.target.closest("#essai [data-achat]")){finEssai();if(e.target.closest("[data-essai-fin]"))return}
 const a=e.target.closest("[data-achat]");
 if(a&&!a.disabled){
  const[type,k,prix]=a.dataset.achat.split("|"),px=+prix;
  if(save.pieces<px)return;
  if(type==="sticker"&&save.deco.length>=20){toast("20 stickers au maximum sur le fond : retire-en un d'abord.");return}
  if(type==="gel"){if(save.streak.gels>=2)return;save.streak.gels++;}
  else if(type==="sticker"){save.pieces-=px;store();son("ok");vibre("ok");decorer(k);msgDeco("Acheté ! Fais-le glisser où tu veux.");return}
  else{save.achats[type+":"+k]=1;save.style[type]=k;}
  if(essai){essai=null;document.getElementById("essai")?.remove()}
  save.pieces-=px;store();son("ok");vibre("ok");appliqueStyle();boutique();
  toast(type==="gel"?"Gel acheté : ta série est protégée.":"Acheté ! C'est appliqué.");return;
 }
 const st=e.target.closest("[data-style]");
 if(st){const[type,k]=st.dataset.style.split("|");save.style[type]=k;store();son("tap");appliqueStyle();boutique();return}
 const add=e.target.closest("[data-dadd]");
 if(add){const k=add.dataset.dadd;if(!(save.reserve[k]>0))return;if(save.deco.length>=20){msgDeco("20 stickers au maximum : retire-en un d'abord.");return}
  save.reserve[k]--;son("tap");decorer(k);return}
 const dt=e.target.closest("[data-dt]");if(!dt)return;
 const t=save.deco[choixDeco],op=dt.dataset.dt;
 if(op==="ouvre")return decorer();
 if(op==="vue"){document.body.classList.toggle("fondseul");dt.textContent=document.body.classList.contains("fondseul")?"Tout voir":"Fond seul";son("tap");return}
 if(op==="fini"){document.body.classList.remove("decore","fondseul");choixDeco=-1;document.getElementById("decoBarre").remove();dessineDeco();store();if(vue==="boutique")boutique();return}
 if(!t){msgDeco("Touche d'abord un sticker.");return}
 if(op==="retire"){save.reserve[t.k]=(save.reserve[t.k]||0)+1;save.deco.splice(choixDeco,1);choixDeco=-1;store();son("tap");decorer();if(!save.vus.reserve){save.vus.reserve=1;store();msgDeco("Rangé dans ta réserve (en bas) : tu peux le recoller sans repayer.")}return}
 store();son("tap");dessineDeco();marqueChoix();
});
