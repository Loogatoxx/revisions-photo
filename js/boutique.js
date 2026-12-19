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
 ["vagues","Vagues","des vagues légères, comme la mer",180],
 ["flammes","Flammes","de petites flammes, pour les vraies régulières",0]   /* palier 14 jours */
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
 ["lavande","Lavande","violet tout doux",150],
 ["arcenciel","Arc-en-ciel","toutes les couleurs pastel à la fois",0]   /* palier 30 jours */
];
const PRIX_STICKER=30;
const STICKERS=[
 ["citron","Citron"],["citron_tranche","Tranche de citron"],["citron_duo","Deux citrons"],
 ["nata","Pastel de nata"],["nata_cannelle","Nata à la cannelle"],["nata_cafe","Nata et café"],
 ["chat_assis","Chat tigré"],["chat_dodo","Chat qui dort"],["chat_tasse","Chat dans une tasse"],["chat_citron","Chat au citron"],["chat_appareil","Chat photographe"],
 ["nuage","Nuage arc-en-ciel"],["coeur","Cœur timide"],["fraise","Fraise"],["fleur","Marguerite"],["etoile","Étoile"],
 ["flamme","Petite flamme"],["chat_couronne","Chat couronné"],["nata_doree","Nata dorée"],["chat_nata","Chat et nata"],["chat_trophee","Chat champion"],
 /* exclusivités de la boutique du jour ("jour") et rares holographiques ("rare") */
 ["chat_bain","Chat au bain","jour"],["lapin_fraise","Lapin fraise","jour"],["hamster","Hamster gourmand","jour"],["canard_parapluie","Caneton sous la pluie","jour"],
 ["grenouille","Grenouille et champignon","jour"],["panda_boba","Panda bubble tea","jour"],["axolotl","Axolotl","jour"],["limonade","Limonade rose","jour"],
 ["glace_citron","Glace au citron","jour"],["croissant","Croissant","jour"],["macarons","Macarons","jour"],["azulejo","Azulejo au citron","jour"],
 ["sardinha","Sardine de Lisbonne","jour"],["tram","Tram de Lisbonne","jour"],["appareil_retro","Appareil rétro","jour"],["pellicule","Pellicule","jour"],
 ["polaroid","Photo instantanée","jour"],["maison_champi","Maison champignon","jour"],["tournesol","Tournesol","jour"],["lune","Lune endormie","jour"],
 ["chat_neige","Chat de neige","jour"],["sapin","Petit sapin","jour"],
 ["chat_licorne","Chat licorne","rare"],["nata_holo","Nata holographique","rare"],["citron_cristal","Citron de cristal","rare"],["appareil_holo","Appareil holographique","rare"]
].filter(([k])=>typeof STICK==="undefined"||STICK.includes(k));
const JOUR_MOTIFS=[
 ["azulejos","Azulejos","les carreaux bleus de Lisbonne",300],
 ["sakura","Sakura","des pétales de cerisier qui tombent",250],
 ["nuages","Petits nuages","un ciel doux, plein de nuages",250],
 ["damier","Damier pastel","des carreaux rose et menthe",250],
 ["arcs","Arcs-en-ciel","de mini arcs-en-ciel partout",300],
 ["filantes","Étoiles filantes","fais un vœu à chaque question",300]
];
const JOUR_BANDEAUX=[
 ["coucher","Coucher de soleil","pêche, rose et violet",225],
 ["ocean","Lagon","bleu et menthe, comme une plage",225],
 ["bonbon","Barbe à papa","rose, lilas et bleu",225]
];
MOTIFS.push(...JOUR_MOTIFS.map(m=>[...m,"jour"]));BANDEAUX.push(...JOUR_BANDEAUX.map(b=>[...b,"jour"]));
const DEF={motif:"pastilles",bandeau:"cyan",fond:"creme"};

/* ---------- Boutique du jour ----------
 Chaque jour, 3 articles tirés des exclusivités (stickers « jour » et « rare », motifs et bandeaux
 du jour), qu'on ne trouve nulle part ailleurs. Tirage par « tournées » : on mélange toute la liste
 avec une graine (le numéro de la tournée), puis on en sert 3 par jour. Chaque article revient donc
 une fois par tournée (une dizaine de jours), sans revenir deux jours de suite dans une tournée.
 Les rares ne sont dans la liste qu'une tournée sur deux. Même tirage sur tous les appareils. */
const PRIX_JOUR={jour:45,rare:90};
/* un sticker rare (holographique) ne s'achète qu'une fois par passage dans la boutique du jour :
 save.rares garde, pour chacun, le jour du dernier achat. Pour un 2ᵉ exemplaire, il faut attendre qu'il revienne. */
const estRare=k=>STICKERS.find(s=>s[0]===k)?.[2]==="rare";
const rarePris=k=>(save.rares||{})[k]===dayStr();
const DEBUT_TOURNEES=dayNum("2026-12-15");
function hasard(g){return()=>{g|=0;g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}/* nombres « au hasard » mais toujours les mêmes pour une graine */
function listeJour(c){
 return[...STICKERS.filter(s=>s[2]==="jour"||(s[2]==="rare"&&c%2===0)).map(s=>({type:"sticker",k:s[0],nom:s[1],rare:s[2]==="rare",prix:PRIX_JOUR[s[2]]})),
  ...JOUR_MOTIFS.map(m=>({type:"motif",k:m[0],nom:m[1],desc:m[2],prix:m[3],m})),...JOUR_BANDEAUX.map(b=>({type:"bandeau",k:b[0],nom:b[1],desc:b[2],prix:b[3],m:b}))];
}
function melange(c){const L=listeJour(c),r=hasard(c*7919+13);for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L}
function jourDeTournee(L,d){const A=L.slice(d*3,d*3+3);for(let i=0;A.length<3;i++)A.push(L[i]);return A}/* dernier jour d'une tournée : on complète */
function articlesDuJour(jour=today()){/* jour : numéro du jour (par défaut aujourd'hui) */
 let d=Math.max(0,jour-DEBUT_TOURNEES),c=0;
 for(;;){const n=Math.ceil(listeJour(c).length/3);if(d<n)break;d-=n;c++}
 const L=melange(c);
 /* premier jour d'une tournée : rien de ce qui était là la veille (dernier jour de la tournée d'avant) */
 if(c>0){const P=melange(c-1),veille=jourDeTournee(P,Math.ceil(P.length/3)-1).map(a=>a.type+a.k),hier=a=>veille.includes(a.type+a.k);
  for(let i=0;i<3;i++)if(hier(L[i])){const j=L.findIndex((x,m)=>m>=3&&!hier(x));if(j>0)[L[i],L[j]]=[L[j],L[i]]}}
 return jourDeTournee(L,d);
}
const duJour=(type,k)=>articlesDuJour().some(a=>a.type===type&&a.k===k);
function finDuJour(){const m=new Date();m.setHours(24,0,0,0);const n=Math.round((m-new Date())/60000);return n>=60?`${Math.floor(n/60)} h ${String(n%60).padStart(2,"0")}`:`${n} min`}

/* ---------- Paliers de flamme ----------
 Le record de série (jours d'affilée) débloque des articles qu'on ne trouve pas autrement. Le record ne
 baisse jamais : ce qui est débloqué le reste, même si la série casse. Au palier, l'article est offert
 (un sticker arrive dans la réserve, un motif ou un bandeau devient à elle) ; un sticker de palier
 peut ensuite être racheté comme les autres. save.paliers = les paliers déjà fêtés. */
const PALIERS=[
 [3,"sticker","flamme","Petite flamme"],
 [7,"sticker","chat_couronne","Chat couronné"],
 [14,"motif","flammes","Motif Flammes"],
 [21,"sticker","nata_doree","Nata dorée"],
 [30,"bandeau","arcenciel","Bandeau arc-en-ciel"],
 [50,"sticker","chat_nata","Chat et nata"],
 [100,"sticker","chat_trophee","Chat champion"],
 /* objets de la salle des trophées, seulement par les paliers */
 [10,"objet","bougie_flamme","Bougie flamme"],
 [40,"objet","fanion_flamme","Fanion flamme"],
 [60,"objet","coussin_flamme","Coussin flamme"],
 [80,"objet","lampe_flamme","Lampe flamme"],
 [100,"trophee","flamme100","Trophée des 100 jours"],
 [125,"objet","statue_flamme","Statue flamme dorée"]
].filter(([,t,k])=>t!=="sticker"||STICKERS.some(s=>s[0]===k)).sort((a,b)=>a[0]-b[0]);
const record=()=>Math.max(save.streak.best||0,save.streak.n||0);
const palierDe=(type,k)=>PALIERS.find(p=>p[1]===type&&p[2]===k);
const debloque=(type,k)=>{const p=palierDe(type,k);return!p||record()>=p[0]};
const prochain=()=>PALIERS.find(p=>record()<p[0]);
const imgPalier=([,t,k])=>`<span class="pimg">${t==="sticker"?`<img src="img/st-${k}.webp" alt="">`:t==="objet"?`<img src="img/o-${k}.webp" alt="">`:t==="trophee"?`<img src="img/t-${k}.webp" alt="">`:`<span class="apercu ${t}" data-${t}="${k}"></span>`}</span>`;
/* Écran des paliers : une grille de 2 colonnes qui défile de haut en bas (plus de frise sur le côté) */
function paliersVue(){
 const r=record();
 $("#boutique").innerHTML=`<div class="bar"><button class="back" data-boutique>Boutique</button><h2>Paliers de flamme</h2></div>
 <div class="today record">${flammeSVG(44,true)}<div><small>Ton record</small><b>${pl(r,"jour")} d'affilée</b></div>${infoBtn("paliers")}</div>
 ${bulle("paliers","Chaque palier de jours d'affilée t'offre un cadeau qu'on ne trouve nulle part ailleurs. Il arrive tout seul : les stickers vont dans ta réserve, les objets dans ta salle, le trophée dans ta vitrine, les motifs et bandeaux se choisissent dans la boutique. Ce qui est débloqué le reste, même si ta série s'arrête.")}
 <div class="grille-paliers">${PALIERS.map(p=>{const[j,,,nom]=p,ok=r>=j;return`<div class="palier${ok?" ok":""}">${imgPalier(p)}<b>${j} jours</b><small>${nom}</small><em>${ok?"Débloqué":`encore ${pl(j-r,"jour")}`}</em></div>`}).join("")}</div>`;
}
const verrou=j=>`<span class="etat verrou"><img class='ico i' src='img/i-flammeoff.webp' alt=''>${j} jours</span>`;

/* applique le motif et le bandeau choisis (à l'ouverture et après chaque choix) */
function appliqueStyle(){
 const st=save.style||{},r=document.documentElement;
 for(const t in DEF)r.dataset[t]=st[t]||DEF[t];
 const coul={cyan:"#00a6d6",magenta:"#e6007e",jaune:"#ffd400",encre:"#141821",rose:"#f7a8c8",peche:"#ffbf94",menthe:"#8fdcc2",ciel:"#95d5f5",lavande:"#bba6f2",arcenciel:"#f9b4cf"}[st.bandeau||"cyan"];
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=coul;
 dessineDeco();
}

/* ---------- Stickers collés sur le fond ----------
 save.deco = [{k, x, y, r, s}] : position en % de l'écran, rotation en degrés, taille (1 = normale).
 Ils sont dans un calque fixe derrière les pages : ils dépassent entre les cartes, comme sur un bureau. */
save.deco=save.deco||[];save.reserve=save.reserve||{};
/* donne les cadeaux des paliers atteints et pas encore fêtés ; renvoie les nouveaux */
function verifPaliers(){
 save.paliers=save.paliers||[];save.objets=save.objets||{};const neufs=[];
 for(const p of PALIERS)if(record()>=p[0]&&!save.paliers.includes(p[0])){
  save.paliers.push(p[0]);neufs.push(p);
  if(p[1]==="sticker")save.reserve[p[2]]=(save.reserve[p[2]]||0)+1;
  else if(p[1]==="objet")save.objets[p[2]]=dayStr();
  else if(p[1]!=="trophee")save.achats[p[1]+":"+p[2]]=1;/* le trophée, lui, est donné par la salle */
 }
 if(neufs.length)store();return neufs;
}
const phrasePaliers=L=>L.map(p=>`Palier ${p[0]} jours : tu débloques <b>${p[3]}</b>${p[1]==="sticker"?" (il t'attend dans ta réserve, dans ton inventaire)":p[1]==="objet"?" (il t'attend dans ta salle)":p[1]==="trophee"?" (il rejoint ta vitrine)":" (à choisir dans la boutique)"} !`).join("<br>");
/* record déjà atteint avant la mise à jour : cadeaux donnés au premier lancement, avec un message */
{const L=verifPaliers();if(L.length)setTimeout(()=>toast(phrasePaliers(L)),1500)}
function dessineDeco(){
 let d=document.getElementById("deco");
 if(!d){d=document.createElement("div");d.id="deco";d.setAttribute("aria-hidden","true");document.body.prepend(d)}
 /* le cadre .stk porte la position et l'ombre (toujours vers le bas) ; l'image dedans tourne et grandit */
 d.innerHTML=save.deco.map((t,i)=>`<span class="stk" data-i="${i}" style="left:${t.x}%;top:${t.y}%;--r:${t.r}deg;--s:${t.s}"><img src="img/st-${t.k}.webp" alt=""></span>`).join("");
}
appliqueStyle();

/* Mode « Décorer » : les pages s'effacent, on fait glisser les stickers ; un toucher en choisit un,
 deux curseurs règlent son angle (-180° à 180°) et sa taille (×0,5 à ×2,2), un bouton le retire.
 18/12/2026 (Carlos) : un sticker qu'on pose (acheté ou pris dans la réserve) n'est collé qu'avec « Ok » ; tant qu'il
 ne l'est pas, toucher un autre sticker de la réserve l'ÉCHANGE (le premier retourne dans la réserve) au lieu de le
 coller d'office. Après « Ok », on peut en poser d'autres ; « Fini » revient à l'écran de base. */
let choixDeco=-1,nouveauDeco=-1;/* nouveauDeco : le sticker qu'on est en train de poser (pas encore collé avec « Ok ») */
function decorer(ajout){
 if(!ajout&&!document.body.classList.contains("decore"))nouveauDeco=-1;/* on entre dans le mode sans nouveau sticker : rien en cours de pose */
 if(ajout){save.deco.push({k:ajout,x:30+Math.random()*40,y:30+Math.random()*35,r:Math.round(Math.random()*30-15),s:1});choixDeco=nouveauDeco=save.deco.length-1;store()}
 document.body.classList.add("decore");dessineDeco();marqueChoix();
 let b=document.getElementById("decoBarre");
 if(!b){b=document.createElement("div");b.id="decoBarre";document.body.appendChild(b)}
 const miens=STICKERS.filter(([k])=>save.reserve[k]>0);
 /* barre compacte : 2 curseurs sur une ligne, puis la réserve et 3 boutons ; le message n'apparaît que s'il y en a un */
 b.innerHTML=`<p id="dMsg" class="hide"></p>
 <div class="dtools"><label><span>Angle</span><input type="range" id="dAngle" min="-180" max="180" step="1" aria-label="Angle du sticker"></label><label><span>Taille</span><input type="range" id="dTaille" min="0.5" max="2.2" step="0.05" aria-label="Taille du sticker"></label></div>
 <div class="dbas"><div class="dtray">${miens.map(([k,n])=>`<button data-dadd="${k}" aria-label="Recoller ${n}"><img src="img/st-${k}.webp" alt="">${save.reserve[k]>1?`<i>${save.reserve[k]}</i>`:""}</button>`).join("")}</div>
 <button class="dbtn" data-dt="retire">Retirer</button><button class="dbtn" data-dt="vue">${document.body.classList.contains("fondseul")?"Tout voir":"Fond seul"}</button>${nouveauDeco>=0&&save.deco[nouveauDeco]?`<button class="dbtn fini" data-dt="ok">Ok</button>`:`<button class="dbtn fini" data-dt="fini">Fini</button>`}</div>`;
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
 /* 18/12/2026 (Carlos) : pour un sticker qu'on est en train de poser, « Ne pas coller » ; pour un sticker déjà collé, « Retirer » */
 const rb=document.querySelector('#decoBarre [data-dt="retire"]');if(rb)rb.textContent=t&&choixDeco===nouveauDeco?"Ne pas coller":"Retirer";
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

const aMoi=(type,k,prix)=>debloque(type,k)&&(prix===0||!!(save.achats[type+":"+k]));
const piece="<img class='ico i' src='img/i-piece.webp' alt=''>";

/* Essayer : on applique l'article à toute l'appli le temps de le regarder ; une barre en bas propose
 de l'acheter ou d'annuler. Toucher ailleurs, ou changer de page, annule aussi. */
let essai=null;
function essayer(type,k,prix,nom){
 essai={type,k};document.documentElement.dataset[type]=k;
 if(type==="bandeau"){const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue("--band").trim()}
 let b=document.getElementById("essai");
 if(!b){b=document.createElement("div");b.id="essai";document.body.appendChild(b)}
 const pal=palierDe(type,k),ferme=!debloque(type,k);
 b.innerHTML=`<p>Aperçu : <b>${nom}</b>. ${type==="bandeau"?"Regarde le bandeau, en haut.":"Regarde le fond de l'écran."}</p><div><button class="go alt mini" data-essai-fin>Annuler</button>${ferme?`<button class="go mini" disabled>Palier ${pal[0]} jours</button>`:`<button class="go mini" data-achat="${type}|${k}|${prix}"${save.pieces<prix?" disabled":""}>${save.pieces<prix?`Il te manque ${prix-save.pieces}`:`Acheter ${piece} ${prix}`}</button>`}</div>`;
}
function finEssai(){if(!essai)return;essai=null;document.getElementById("essai")?.remove();appliqueStyle()}
function carteStyle(type,[k,nom,desc,prix]){
 const choisi=(save.style[type]||DEF[type])===k,possede=aMoi(type,k,prix);
 const pal=palierDe(type,k),ferme=!debloque(type,k);
 const bouton=ferme?verrou(pal[0]):choisi?`<span class="etat on">Choisi</span>`
  :possede?`<button class="go alt mini" data-style="${type}|${k}">Choisir</button>`
  :`<button class="go mini" data-achat="${type}|${k}|${prix}"${save.pieces<prix?" disabled":""}>${piece} ${prix}</button>`;
 /* pas encore acheté : la vignette elle-même est le bouton « Essayer » (la case garde sa taille) */
 const vignette=possede?`<span class="apercu ${type}" data-${type}="${k}"></span>`
  :`<button class="apercu ${type} essayable" data-${type}="${k}" data-essai="${type}|${k}|${prix}|${esc(nom)}" aria-label="Essayer ${esc(nom)}"><i>Essayer</i></button>`;
 return`<div class="article${choisi?" choisi":""}">${vignette}<div class="at"><b>${nom}</b><small>${ferme?`Palier : ${pal[0]} jours de série d'affilée.`:desc}</small></div>${bouton}</div>`;
}

/* ---------- La boutique, en rayons ----------
 L'écran principal garde l'essentiel (pièces, boutique du jour) et des tuiles qui ouvrent chaque
 rayon sur son propre écran, pour ne plus avoir une page interminable. `rayon` retient l'écran
 ouvert : après un achat, on reste dans le même rayon. */
let rayon=null;
const RAYONS={
 gel:["Protéger ta série",()=>`<img src="img/i-gel.webp" alt="">`,()=>`${save.streak.gels} sur 2 en réserve`],
 fond:["Le fond",()=>`<span class="apercu fond" data-fond="${save.style.fond||DEF.fond}"><span class="apercu motif" data-motif="${save.style.motif||DEF.motif}"></span></span>`,()=>"Couleur et motif"],
 bandeau:["Le bandeau",()=>`<span class="apercu bandeau" data-bandeau="${save.style.bandeau||DEF.bandeau}"></span>`,()=>"La couleur du haut"],
 stickers:["Les stickers",()=>`<img src="img/st-nata.webp" alt="">`,()=>save.deco.length?`${pl(save.deco.length,"sticker")} collé${save.deco.length>1?"s":""}`:"À coller sur ton fond"],
};
/* Inventaire : tout ce qu'elle possède sur un seul écran (fond, motif, bandeau, stickers).
 Un toucher sur une pastille l'applique tout de suite : plus besoin d'aller d'un rayon à l'autre. */
function inventaire(){
 const grille=(type,L)=>`<div class="inv">${L.filter(([k,,,prix])=>aMoi(type,k,prix)).map(([k,nom])=>{const on=(save.style[type]||DEF[type])===k;
  return`<button class="pastille${on?" on":""}" data-style="${type}|${k}" aria-label="${esc(nom)}"${on?' aria-pressed="true"':""}><span class="apercu ${type}" data-${type}="${k}"></span><small>${nom}</small></button>`}).join("")}</div>`;
 const miens=STICKERS.filter(([k])=>save.deco.some(t=>t.k===k)||save.reserve[k]>0);
 return`<button class="go" data-dt="ouvre"><img class='ico i' src='img/i-boutique.webp' alt=''> Décorer mon fond</button>
 <div class="mhl"><h3 class="mh">Couleur du fond</h3>${infoBtn("inv")}</div>
 ${bulle("inv","Touche une pastille pour l'appliquer tout de suite. Ici, il n'y a que ce qui est à toi : le reste se trouve dans les rayons de la boutique.")}
 ${grille("fond",FONDS)}
 <h3 class="mh">Motif</h3>${grille("motif",MOTIFS)}
 <h3 class="mh">Bandeau</h3>${grille("bandeau",BANDEAUX)}
 <h3 class="mh">Mes stickers</h3>
 ${miens.length?`<div class="inv st">${miens.map(([k,n])=>{const colles=save.deco.filter(t=>t.k===k).length,res=save.reserve[k]||0;
  return res?`<button class="pastille" data-dadd="${k}" aria-label="Coller ${esc(n)}"><img src="img/st-${k}.webp" alt=""><small>${res} à coller</small></button>`
   :`<div class="pastille"><img src="img/st-${k}.webp" alt=""><small>${colles} collé${colles>1?"s":""}</small></div>`}).join("")}</div>`
  :`<p class="tip">Pas encore de sticker : il y en a dans le rayon Stickers et dans la boutique du jour.</p>`}
 ${collectionObjets()}`;
}
function boutique(r=null){
 /* même écran (achat, choix d'un style) : on garde la position, sinon on repart en haut */
 const meme=vue==="boutique"&&r===rayon,y=scrollY;
 rayon=r;show("boutique");dessineBoutique(r);scrollTo(0,meme?y:0);
}
function dessineBoutique(r){
 const s=save.streak;
 if(r==="paliers")return paliersVue();
 const barre=t=>`<div class="bar"><button class="back" data-boutique>Boutique</button><h2>${t}</h2></div>`;
 const contenu={
  gel:()=>` <div class="article"><span class="apercu gelb"><img src="img/i-gel.webp" alt=""></span><div class="at"><b>Un gel</b><small>Il protège ta flamme si tu rates un jour. Tu en as ${s.gels} sur 2.</small></div>${s.gels>=2?`<span class="etat">Réserve pleine</span>`:`<button class="go mini" data-achat="gel||${PRIX_GEL}"${save.pieces<PRIX_GEL?" disabled":""}>${piece} ${PRIX_GEL}</button>`}</div>`,
  fond:()=>` <div class="mhl"><h3 class="mh">La couleur</h3>${infoBtn("style")}</div>
 ${bulle("style","Ce que tu achètes reste à toi : tu peux changer quand tu veux, sans repayer. Touche un aperçu pour l'essayer avant d'acheter.")}
 <div class="articles">${FONDS.map(m=>carteStyle("fond",m)).join("")}</div>
 <h3 class="mh">Le motif</h3>
 <div class="articles">${MOTIFS.filter(m=>!m[4]||aMoi("motif",m[0],m[3])).map(m=>carteStyle("motif",m)).join("")}</div>`,
  bandeau:()=>` <div class="articles">${BANDEAUX.filter(b=>!b[4]||aMoi("bandeau",b[0],b[3])).map(b=>carteStyle("bandeau",b)).join("")}</div>`,
  inventaire:inventaire,
  stickers:()=>` <div class="mhl"><p class="tip l">Achète, colle, place.</p>${infoBtn("stickers")}</div>
 <p class="bulle" id="bulle-stickers" hidden>Chaque sticker acheté se colle tout de suite sur ton fond, puis tu le places où tu veux. Tu en veux deux ? Achète-le deux fois. Un sticker retiré va dans ta réserve : tu peux le recoller sans repayer.</p>
 <div class="stickers">${STICKERS.filter(([k,,x])=>!x||save.deco.some(t=>t.k===k)||save.reserve[k]>0).map(([k,n,x])=>{const nb=save.deco.filter(t=>t.k===k).length+(save.reserve[k]||0),pal=palierDe("sticker",k);if(x)return`<div class="stcarte"><img src="img/st-${k}.webp" alt=""><b>${n}</b><small>tu en as ${nb}</small><span class="etat">Boutique du jour</span></div>`;if(pal&&!debloque("sticker",k))return`<div class="stcarte ferme"><img src="img/st-${k}.webp" alt=""><b>${n}</b><small>Palier</small>${verrou(pal[0])}</div>`;return`<div class="stcarte"><img src="img/st-${k}.webp" alt=""><b>${n}</b><small>${nb?`tu en as ${nb}`:"&nbsp;"}</small><button class="go mini" data-achat="sticker|${k}|${PRIX_STICKER}"${save.pieces<PRIX_STICKER?" disabled":""}>${piece} ${PRIX_STICKER}</button></div>`}).join("")}</div>`,
 };
 if(r&&contenu[r]){$("#boutique").innerHTML=barre(r==="inventaire"?"Mon inventaire":RAYONS[r][0])+contenu[r]();return}
 $("#boutique").innerHTML=` <h2 class="ttl">Boutique</h2>
 <div class="bourse"><img src="img/i-tas.webp" alt="" onerror="this.src='img/i-piece.webp'"><div><small>Tes pièces</small><b>${save.pieces}</b></div>${infoBtn("pieces","Comment gagner des pièces")}</div>
 ${bulle("pieces",`<ul>
  <li><b>1 pièce</b> par bonne réponse, dans tous les exercices : quiz, vrai ou faux, textes à trous, paires, cartes, calculs, examen (l'examen te les donne toutes à la fin).</li>
  <li><b>10 pièces</b> de bonus quand tu atteins ton objectif du jour (${save.goal||20} questions) : ta flamme s'allume.</li>
  <li>Une même question rapporte <b>3 pièces au plus</b>. Ensuite elle se repose <b>1 heure</b> avant de rapporter à nouveau (une petite ligne te le dit, avec le temps qui reste) : change de questions ou de cours, tout le reste rapporte toujours.</li>
  <li>Les calculs changent à chaque fois : ils rapportent toujours.</li>
  <li>Une erreur ne coûte rien : tu ne perds jamais de pièces en répondant.</li>
  <li>Un <b>gel</b> gratuit t'attend chaque semaine (2 au plus en réserve).</li>
  <li>La <b>boutique du jour</b> change à minuit : 3 exclusivités, qui reviennent de temps en temps. Les stickers <b>rares</b> sont holographiques et plus difficiles à croiser : un seul exemplaire à chaque passage, il faut attendre qu'ils reviennent pour un 2ᵉ.</li>
  <li>Pour <b>Ma salle</b>, tes pièces achètent ici la vitrine de tes trophées (puis de quoi l'agrandir quand elle est pleine), des coffres d'objets de déco, et de la place en plus (Agrandir ma salle).</li>
  <li>Les <b>paliers de flamme</b> (3, 7, 14, 21, 30, 50 et 100 jours d'affilée) t'offrent des cadeaux qu'on ne peut pas acheter.</li>
  <li>Ce que tu achètes reste à toi. Seuls les stickers se paient à chaque exemplaire ; un sticker retiré va dans ta réserve et se recolle gratuitement.</li>
</ul>`)}
 <div class="mhl"><h3 class="mh">La boutique du jour</h3>${infoBtn("jourb")}<span class="chrono-jour"><img class='ico i' src='img/i-chrono.webp' alt=''> ${finDuJour()}</span></div>
 ${bulle("jourb",`Trois exclusivités, rien qu'aujourd'hui. Nouveaux articles dans <b>${finDuJour()}</b>. Elles reviendront… mais pas tout de suite ! Les stickers <b>rares</b>, holographiques, sont encore plus difficiles à croiser : un seul exemplaire à chaque passage.`)}
 <div class="jour">${articlesDuJour().map(a=>{
  if(a.type==="sticker"){const nb=save.deco.filter(t=>t.k===a.k).length+(save.reserve[a.k]||0);
   return`<div class="jcarte${a.rare?" rare":""}">${a.rare?`<span class="pastille-rare">Rare</span>`:""}<img src="img/st-${a.k}.webp" alt=""><b>${a.nom}</b><small>${nb?`tu en as ${nb}`:"sticker"}</small>${a.rare&&rarePris(a.k)?`<span class="etat">Acheté</span>`:`<button class="go mini" data-achat="sticker|${a.k}|${a.prix}"${save.pieces<a.prix?" disabled":""}>${piece} ${a.prix}</button>`}</div>`}
  const a_moi=aMoi(a.type,a.k,a.prix),choisi=(save.style[a.type]||DEF[a.type])===a.k;
  return`<div class="jcarte">${a_moi?`<span class="apercu ${a.type}" data-${a.type}="${a.k}"></span>`:`<button class="apercu ${a.type} essayable" data-${a.type}="${a.k}" data-essai="${a.type}|${a.k}|${a.prix}|${esc(a.nom)}" aria-label="Essayer ${esc(a.nom)}"><i>Essayer</i></button>`}<b>${a.nom}</b><small>${a.type==="motif"?"motif":"bandeau"}</small>${choisi?`<span class="etat on">Choisi</span>`:a_moi?`<button class="go alt mini" data-style="${a.type}|${a.k}">Choisir</button>`:`<button class="go mini" data-achat="${a.type}|${a.k}|${a.prix}"${save.pieces<a.prix?" disabled":""}>${piece} ${a.prix}</button>`}</div>`}).join("")}</div>
 <button class="palierbtn" data-paliers>${imgPalier(prochain()||PALIERS[PALIERS.length-1])}<span><b>Les paliers de flamme</b><small>${prochain()?`Prochain cadeau dans ${pl(prochain()[0]-record(),"jour")} : ${prochain()[3]}`:"Tout est débloqué, bravo !"}</small></span><i aria-hidden="true">›</i></button>
 <button class="palierbtn invbtn" data-rayon="inventaire"><span class="pimg"><img src="img/i-inventaire.webp" alt=""></span><span><b>Mon inventaire</b><small>Tout ce qui est à toi, à choisir en un toucher</small></span><i aria-hidden="true">›</i></button>
 <button class="palierbtn coffrebtn" data-sal="coffres"><span class="pimg"><img src="img/c-bois-ferme.webp" alt=""></span><span><b>Les coffres de ta salle</b><small>Des objets pour décorer ta salle des trophées</small></span><i aria-hidden="true">›</i></button>
 ${carteVitrine()}${carteAgrandir()}
 <div class="rayons">${Object.entries(RAYONS).map(([k,[t,img,sous]])=>`<button class="rayon" data-rayon="${k}"><span class="rimg">${img()}</span><b>${t}</b><small>${sous()}</small></button>`).join("")}</div>`;
}

/* le petit « +1 » qui s'envole vers le compteur de pièces */
onPieces=n=>{
 const c=$("#chipP");if(!c)return;const b=c.querySelector("b");if(b)b.textContent=nbCourt(save.pieces);c.setAttribute("aria-label",save.pieces+" pièces");
 if(!calm){c.classList.remove("tinte");void c.offsetWidth;c.classList.add("tinte")}
 const r=c.getBoundingClientRect(),p=document.createElement("span");
 p.className="plus"+(calm?" calme":"");p.innerHTML=`+${n} ${piece}`;/* animations réduites : il apparaît sans bouger */p.style.left=(r.left+r.width/2)+"px";p.style.top=(r.bottom+6)+"px";
 document.body.appendChild(p);setTimeout(()=>p.remove(),1100);
};

/* une bonne réponse qui ne rapporte rien : « +0 » en gris, avec le temps de repos de la question */
onSansPiece=r=>{
 const c=$("#chipP");if(!c)return;const rc=c.getBoundingClientRect(),p=document.createElement("span");
 p.className="plus zero"+(calm?" calme":"");p.innerHTML=`+0 ${piece} <small>repos ${r.min} min</small>`;p.style.top=(rc.bottom+6)+"px";p.style.left="0px";
 document.body.appendChild(p);const w=p.getBoundingClientRect().width;/* centré sous le compteur, sans sortir de l'écran */
 p.style.left=Math.min(innerWidth-w/2-8,Math.max(w/2+8,rc.left+rc.width/2))+"px";setTimeout(()=>p.remove(),1800);
};

document.addEventListener("click",e=>{
 if(e.target.closest("[data-paliers]")){son("tap");boutique("paliers");return}
 const ry=e.target.closest("[data-rayon]");if(ry){son("tap");boutique(ry.dataset.rayon);return}
 if(e.target.closest("[data-boutique]")){son("tap");boutique();return}
 const es=e.target.closest("[data-essai]");
 if(es){const[type,k,prix,nom]=es.dataset.essai.split("|");son("tap");essayer(type,k,+prix,nom);return}
 if(essai&&!e.target.closest("#essai [data-achat]")){finEssai();if(e.target.closest("[data-essai-fin]"))return}
 const a=e.target.closest("[data-achat]");
 if(a&&!a.disabled){
  const[type,k,prix]=a.dataset.achat.split("|"),px=+prix;
  if(save.pieces<px||!debloque(type,k))return;
  const ex=type==="sticker"?STICKERS.find(s=>s[0]===k)?.[2]:[...MOTIFS,...BANDEAUX].find(m=>m[0]===k&&m[4]);/* exclusivité : seulement le jour où elle est en boutique */
  if(ex&&!duJour(type,k)){toast("Cet article n'est plus dans la boutique du jour. Il reviendra !");return}
  if(type==="sticker"&&estRare(k)&&rarePris(k)){toast("Tu as déjà ton exemplaire de ce sticker rare. Pour un 2ᵉ, attends qu'il revienne dans la boutique du jour !");return}
  if(type==="gel"){if(save.streak.gels>=2)return;save.streak.gels++;}
  /* 19/12/2026 (Carlos) : un sticker acheté va dans l'inventaire, sans ouvrir la pose : on peut en acheter plusieurs
   d'affilée ; on le colle ensuite depuis l'inventaire (Boutique › Mon inventaire) */
  else if(type==="sticker"){save.pieces-=px;if(estRare(k))save.rares={...save.rares,[k]:dayStr()};save.reserve[k]=(save.reserve[k]||0)+1;store();son("ok");vibre("ok");boutique(rayon);toast("Acheté ! Il t'attend dans ton inventaire, prêt à coller.");return}
  else{save.achats[type+":"+k]=1;save.style[type]=k;}
  if(essai){essai=null;document.getElementById("essai")?.remove()}
  save.pieces-=px;store();son("ok");vibre("ok");appliqueStyle();boutique(rayon);
  toast(type==="gel"?"Gel acheté : ta série est protégée.":"Acheté ! C'est appliqué.");return;
 }
 const st=e.target.closest("[data-style]");
 if(st){const[type,k]=st.dataset.style.split("|");save.style[type]=k;store();son("tap");appliqueStyle();boutique(rayon);return}
 const add=e.target.closest("[data-dadd]");
 if(add){const k=add.dataset.dadd;if(!(save.reserve[k]>0))return;
  const p=save.deco[nouveauDeco];
  if(nouveauDeco>=0&&p){/* un sticker est en cours de pose : on l'échange, il n'est pas collé (il retourne dans la réserve) */
   if(p.k===k)return;save.reserve[p.k]=(save.reserve[p.k]||0)+1;save.reserve[k]--;p.k=k;choixDeco=nouveauDeco;store();son("tap");decorer();return}
  if(save.deco.length>=20){msgDeco("20 stickers au maximum : retire-en un d'abord.");return}
  save.reserve[k]--;son("tap");decorer(k);msgDeco("Place-le où tu veux, puis touche Ok.");return}
 const dt=e.target.closest("[data-dt]");if(!dt)return;
 const t=save.deco[choixDeco],op=dt.dataset.dt;
 if(op==="ouvre")return decorer();
 if(op==="vue"){document.body.classList.toggle("fondseul");dt.textContent=document.body.classList.contains("fondseul")?"Tout voir":"Fond seul";son("tap");return}
 if(op==="ok"){nouveauDeco=choixDeco=-1;store();son("ok");vibre("tap");decorer();msgDeco("Collé ! Choisis-en un autre en bas, ou touche Fini.");return}
 if(op==="fini"){document.body.classList.remove("decore","fondseul");choixDeco=nouveauDeco=-1;document.getElementById("decoBarre").remove();dessineDeco();store();if(vue==="boutique")boutique(rayon);return}
 if(!t){msgDeco("Touche d'abord un sticker.");return}
 if(op==="retire"){save.reserve[t.k]=(save.reserve[t.k]||0)+1;save.deco.splice(choixDeco,1);nouveauDeco=choixDeco===nouveauDeco?-1:choixDeco<nouveauDeco?nouveauDeco-1:nouveauDeco;choixDeco=-1;store();son("tap");decorer();if(!save.vus.reserve){save.vus.reserve=1;store();msgDeco("Rangé dans ta réserve (en bas) : tu peux le recoller sans repayer.")}return}
 store();son("tap");dessineDeco();marqueChoix();
});
