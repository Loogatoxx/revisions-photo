/* ============ La boutique : dépenser ses pièces ============
 On gagne 1 pièce par bonne réponse et 10 quand la flamme du jour s'allume (voir base.js).
 On achète : un gel (2 au plus en réserve), des motifs pour le fond, des couleurs pour le bandeau.
 Un motif ou une couleur achetés restent à elle : on peut changer quand on veut, sans repayer. */

const PRIX_GEL=60;
const MOTIFS=[
 ["pastilles","Pastilles","de petits points, comme une trame d'imprimerie",0],
 ["carreaux","Carreaux","le papier de ton cahier",80],
 ["trame","Trame CMJ","des points cyan, magenta et jaune",120],
 ["rayures","Rayures","des bandes en biais, toutes douces",80],
 ["pellicule","Pellicule","des rangées de perforations de film",150],
 ["etoiles","Étoiles","pour les jours où tout brille",150]
];
const BANDEAUX=[
 ["cyan","Cyan","la couleur de départ",0],
 ["magenta","Magenta","la couleur du rose des fiches",100],
 ["jaune","Jaune","comme un surligneur",100],
 ["encre","Encre","noir d'imprimerie, très chic",150]
];

/* applique le motif et le bandeau choisis (à l'ouverture et après chaque choix) */
function appliqueStyle(){
 const st=save.style||{};
 document.documentElement.dataset.motif=st.motif||"pastilles";
 document.documentElement.dataset.bandeau=st.bandeau||"cyan";
 const coul={cyan:"#00a6d6",magenta:"#e6007e",jaune:"#ffd400",encre:"#141821"}[st.bandeau||"cyan"];
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=coul;
}
appliqueStyle();

const aMoi=(type,k,prix)=>prix===0||!!(save.achats[type+":"+k]);
const piece="<img class='ico i' src='img/i-piece.webp' alt=''>";

function carteStyle(type,[k,nom,desc,prix]){
 const choisi=(save.style[type]||(type==="motif"?"pastilles":"cyan"))===k,possede=aMoi(type,k,prix);
 const bouton=choisi?`<span class="etat on">Choisi</span>`
  :possede?`<button class="go alt mini" data-style="${type}|${k}">Choisir</button>`
  :`<button class="go mini" data-achat="${type}|${k}|${prix}"${save.pieces<prix?" disabled":""}>${piece} ${prix}</button>`;
 return`<div class="article${choisi?" choisi":""}"><span class="apercu ${type}" data-${type}="${k}"></span><div class="at"><b>${nom}</b><small>${desc}</small></div>${bouton}</div>`;
}

function boutique(){
 show("boutique");const s=save.streak;
 $("#boutique").innerHTML=`<h2 class="ttl">Boutique</h2>
 <div class="bourse"><img src="img/i-tas.webp" alt="" onerror="this.src='img/i-piece.webp'"><div><small>Tes pièces</small><b>${save.pieces}</b><p>1 pièce par bonne réponse, 10 quand ta flamme du jour s'allume.</p></div></div>
 <h3 class="mh">Protéger ta série</h3>
 <div class="article"><span class="apercu gelb"><img src="img/i-gel.webp" alt=""></span><div class="at"><b>Un gel</b><small>Il protège ta flamme si tu rates un jour. Tu en as ${s.gels} sur 2.</small></div>${s.gels>=2?`<span class="etat">Réserve pleine</span>`:`<button class="go mini" data-achat="gel||${PRIX_GEL}"${save.pieces<PRIX_GEL?" disabled":""}>${piece} ${PRIX_GEL}</button>`}</div>
 <h3 class="mh">Le motif du fond</h3>
 <div class="articles">${MOTIFS.map(m=>carteStyle("motif",m)).join("")}</div>
 <h3 class="mh">La couleur du bandeau</h3>
 <div class="articles">${BANDEAUX.map(b=>carteStyle("bandeau",b)).join("")}</div>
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
 const a=e.target.closest("[data-achat]");
 if(a&&!a.disabled){
  const[type,k,prix]=a.dataset.achat.split("|"),px=+prix;
  if(save.pieces<px)return;
  if(type==="gel"){if(save.streak.gels>=2)return;save.streak.gels++;}
  else{save.achats[type+":"+k]=1;save.style[type]=k;}
  save.pieces-=px;store();son("ok");vibre("ok");appliqueStyle();boutique();
  toast(type==="gel"?"Gel acheté : ta série est protégée.":"Acheté ! C'est appliqué.");return;
 }
 const st=e.target.closest("[data-style]");
 if(st){const[type,k]=st.dataset.style.split("|");save.style[type]=k;store();son("tap");appliqueStyle();boutique();}
});
