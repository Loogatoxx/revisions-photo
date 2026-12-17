/* Coin calculs de physique ch. 3 (10 jeux + calculatrice), repris du premier jeu */
/* ============ Coin calculs (physique) ============
 Chaque générateur fabrique un exercice tout neuf (nombres tirés au hasard) avec :
 - q, ans, unit, sol, part, ill, hint, help, mm : l'énoncé, la réponse, la correction (calcul libre + examen)
 - f (la bonne formule) et faux (des formules pièges) : jeux « Quelle formule ? » et « Pas à pas »
 - steps : le calcul découpé en petites étapes : jeu « Pas à pas »
 - traps : les mauvais résultats qu'on obtient avec une erreur classique : jeu « Le bon résultat »
 - err : un calcul d'élève avec UNE ligne fausse : jeu « Trouve l'erreur » */
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const GEN=[
()=>{const f=rnd([35,50,85,105,135]),N=rnd([1.8,2,2.8,4,5.6]),D=f/N;return{nom:"Diamètre du trou",
 q:`Objectif de ${f} mm ouvert à f/${fr(N)}. Diamètre D du trou du diaphragme ?`,ans:D,unit:"mm",
 sol:`D = f' ÷ N = ${f} ÷ ${fr(N)} = ${fr(D,2)} mm`,part:3,ill:"diaph",hint:"D = f' ÷ N (on DIVISE la focale par N).",
 f:"D = f' ÷ N",faux:["D = f' × N","D = N ÷ f'","D = f' − N"],
 steps:[{t:`Calcule f' ÷ N = ${f} ÷ ${fr(N)}`,ans:D,unit:"mm"}],
 traps:[{v:f*N,why:"multiplié au lieu de diviser (f' × N)"},{v:N/f,why:"divisé dans le mauvais sens (N ÷ f')"}],
 err:{lines:["D = f' × N",`D = ${f} × ${fr(N)}`,`D = ${fr(f*N)} mm`],bad:0,why:`On DIVISE la focale par N : D = f' ÷ N = ${fr(D,2)} mm. Un trou de ${fr(f*N,0)} mm serait plus grand que l'objectif !`}}},

()=>{const f=rnd([18,24,28,35,50]),e=1.5*f;return{nom:"Focale équivalente",
 q:`Un ${f} mm sur un capteur APS-C (k = 1,5). Focale équivalente ?`,ans:e,unit:"mm",
 sol:`f'éq = k × f' = 1,5 × ${f} = ${fr(e)} mm`,part:2,hint:"f'éq = k × f' : on multiplie la focale par 1,5.",
 f:"f'éq = k × f'",faux:["f'éq = f' ÷ k","f'éq = f' + k","f'éq = k ÷ f'"],
 steps:[{t:`Calcule k × f' = 1,5 × ${f}`,ans:e,unit:"mm"}],
 traps:[{v:f/1.5,why:"divisé par k au lieu de multiplier"},{v:f+1.5,why:"ajouté k au lieu de multiplier"}],
 err:{lines:["f'éq = f' ÷ k",`f'éq = ${f} ÷ 1,5`,`f'éq ≈ ${fr(f/1.5)} mm`],bad:0,why:`On MULTIPLIE par k : f'éq = 1,5 × ${f} = ${fr(e)} mm. Un petit capteur « zoome » : la focale équivalente est plus grande.`}}},

()=>{const f=rnd([24,28,35,50,85,105]),x=43.3/(2*f),a=2*Math.atan(x)*180/Math.PI,a36=2*Math.atan(36/(2*f))*180/Math.PI;return{nom:"Angle de champ",
 q:`Angle de champ diagonal d'un ${f} mm en 24 × 36 (en degrés) ?`,ans:a,unit:"°",
 sol:`α = 2 × arctan(43,3 ÷ (2 × ${f})) = ${fr(a)}°`,part:2,ill:"angle",
 hint:"α = 2 × arctan(43,3 ÷ (2 × f')). Calcule d'abord 2 × f', puis 43,3 ÷ ce nombre, puis arctan, puis × 2.",
 help:"La calculatrice du jeu a une touche arctan déjà réglée en degrés.",
 f:"α = 2 × arctan(d ÷ 2f')",faux:["α = arctan(d ÷ f')","α = 2 × tan(d ÷ 2f')","α = d ÷ 2f'"],
 steps:[{t:`Calcule 2 × f' = 2 × ${f}`,ans:2*f,unit:"mm"},{t:`Calcule d ÷ ${2*f} = 43,3 ÷ ${2*f}`,ans:x,unit:""},{t:`Calcule arctan(${fr(x,3)}), en degrés`,ans:a/2,unit:"°"},{t:`Multiplie par 2 : ${fr(a/2)} × 2`,ans:a,unit:"°"}],
 traps:[{v:a36,why:"pris 36 mm au lieu de la diagonale 43,3 mm"},{v:2*Math.atan(x),why:"laissé la calculatrice en radians au lieu des degrés"},{v:a/2,why:"oublié de multiplier par 2"}],
 err:{lines:["α = 2 × arctan(d ÷ 2f')","d = 36 mm",`α = 2 × arctan(36 ÷ ${2*f})`,`α ≈ ${fr(a36)}°`],bad:1,why:`Pour l'angle DIAGONAL, d = la diagonale du 24 × 36 = 43,3 mm (pas 36 mm). Résultat juste : ${fr(a)}°.`}}},

()=>{const f=rnd([35,50,85]),N=rnd([5.6,8,11,16]),Hmm=f*f/(N*0.03),H=Hmm/1000;return{nom:"Hyperfocale",
 q:`Hyperfocale d'un ${f} mm à f/${fr(N)}, avec e = 0,03 mm. Réponds en mètres.`,ans:H,unit:"m",mm:true,
 sol:`H = f'² ÷ (N × e) = ${f}² ÷ (${fr(N)} × 0,03) = ${fr(Hmm,0)} mm ≈ ${fr(H,2)} m`,part:5,ill:"pdc",
 hint:"H = f'² ÷ (N × e). Tout en mm, puis ÷ 1000 pour avoir des mètres.",
 f:"H = f'² ÷ (N × e)",faux:["H = f' ÷ (N × e)","H = (N × e) ÷ f'²","H = f'² × N × e"],
 steps:[{t:`Calcule f'² = ${f} × ${f}`,ans:f*f,unit:"mm²",r:1},{t:`Calcule N × e = ${fr(N)} × 0,03`,ans:N*0.03,unit:"mm",r:1},{t:`Divise : ${f*f} ÷ ${fr(N*0.03,3)}`,ans:Hmm,unit:"mm",r:2},{t:`Passe en mètres : ${fr(Hmm,0)} ÷ 1000`,ans:H,unit:"m",r:3}],
 traps:[{v:Hmm,why:"oublié de passer en mètres (÷ 1000)"},{v:f/(N*0.03)/1000,why:"oublié de mettre f' au carré"}],
 err:{lines:["H = f'² ÷ (N × e)",`H = ${f}² ÷ (${fr(N)} × 0,03)`,`H = ${fr(Hmm,0)} mm`,`H = ${fr(Hmm,0)} m`],bad:3,why:`${fr(Hmm,0)} mm, ça fait ${fr(H,2)} m : pour passer des mm aux m, on divise par 1000.`}}},

()=>{const f=rnd([50,85,100]),d=rnd([500,1000,2000,3000]),p=-d,q=p*f/(f+p),qpos=d*f/(f+d);return{nom:"Tirage",
 q:`Objectif de ${f} mm, sujet à ${d} mm (donc p = −${d} mm). Tirage p' ?`,ans:q,unit:"mm",
 sol:`p' = (p × f') ÷ (f' + p) = (−${d} × ${f}) ÷ (${f} − ${d}) = ${fr(q,2)} mm : un peu plus que ${f} mm`,part:6,ill:"focale",
 hint:"p' = (p × f') ÷ (f' + p), avec p négatif. (C'est la même chose que 1/p' − 1/p = 1/f'.)",
 f:"p' = (p × f') ÷ (f' + p)",faux:["p' = (p + f') ÷ (p × f')","p' = p × f'","p' = f' ÷ p"],
 steps:[{t:`Calcule p × f' = (−${d}) × ${f}`,ans:p*f,unit:"",r:1},{t:`Calcule f' + p = ${f} + (−${d})`,ans:f+p,unit:"",r:1},{t:`Divise : (${fr(p*f,0)}) ÷ (${fr(f+p,0)})`,ans:q,unit:"mm",r:2}],
 traps:[{v:qpos,why:"oublié que p est négatif"},{v:f,why:"pris p' = f' (comme pour un sujet très loin)"}],
 err:{lines:["p' = (p × f') ÷ (f' + p)",`p = ${d} mm`,`p' = (${d} × ${f}) ÷ (${f} + ${d})`,`p' ≈ ${fr(qpos,2)} mm`],bad:1,why:`Le sujet est devant l'objectif : p est NÉGATIF, p = −${d} mm. Résultat juste : ${fr(q,2)} mm, un peu PLUS que f' (jamais moins).`}}},

()=>{const f=rnd([50,60,100]),g=rnd([-0.5,-1,-0.25]),p=f*(1/g-1),pp=f*(1-g);return{nom:"Macro : distance p",
 q:`Objectif macro de ${f} mm, γ = ${fr(g,2)}. Distance p (avec son signe) ?`,ans:p,unit:"mm",
 sol:`p = f' × (1/γ − 1) = ${f} × (${fr(1/g,2)} − 1) = ${fr(p)} mm`,part:4,ill:"macro",
 hint:"p = f' × (1/γ − 1). Le résultat est négatif : utilise la touche ± pour le signe moins.",
 f:"p = f' × (1/γ − 1)",faux:["p = f' × (1 − γ)","p = f' × γ","p = f' ÷ γ"],
 steps:[{t:`Calcule 1/γ = 1 ÷ (${fr(g,2)})`,ans:1/g,unit:""},{t:`Enlève 1 : ${fr(1/g,2)} − 1`,ans:1/g-1,unit:""},{t:`Multiplie par f' : (${fr(1/g-1,2)}) × ${f}`,ans:p,unit:"mm"}],
 traps:[{v:-p,why:"oublié le signe moins"},{v:pp,why:"utilisé la formule de p' au lieu de celle de p"}],
 err:{lines:["p = f' × (1/γ − 1)",`γ = ${fr(-g,2)}`,`p = ${f} × (${fr(-1/g,2)} − 1)`,`p = ${fr(f*(-1/g-1))} mm`],bad:1,why:`γ est toujours négatif (l'image est à l'envers) : γ = ${fr(g,2)}. Résultat juste : p = ${fr(p)} mm.`}}},

()=>{const pp=rnd([75,100,120,150]),k=rnd([2,3,4]),p=-pp*k,g=pp/p;return{nom:"Grandissement",
 q:`L'image se forme à p' = ${pp} mm, le sujet est à p = ${fr(p,0)} mm. Grandissement γ ?`,ans:g,unit:"",
 sol:`γ = p' ÷ p = ${pp} ÷ (${fr(p,0)}) = ${fr(g,2)}`,part:4,ill:"macro",hint:"γ = p' ÷ p. Le résultat est négatif (image à l'envers).",
 f:"γ = p' ÷ p",faux:["γ = p ÷ p'","γ = p' × p","γ = p' − p"],
 steps:[{t:`Calcule p' ÷ p = ${pp} ÷ (${fr(p,0)})`,ans:g,unit:""}],
 traps:[{v:-g,why:"oublié le signe moins"},{v:p/pp,why:"divisé dans le mauvais sens (p ÷ p')"}],
 err:{lines:["γ = p' ÷ p",`γ = ${pp} ÷ ${-p}`,`γ = ${fr(-g,2)}`],bad:1,why:`p est négatif : p = ${fr(p,0)} mm. Donc γ = ${fr(g,2)}, négatif comme toujours.`}}},

()=>{const H=rnd([5,8,10,12]),D=rnd([2,3,4]),Dp=H*D/(H+D),Dl=H*D/(H-D);return{nom:"Premier plan net",
 q:`Hyperfocale H = ${H} m, mise au point à D = ${D} m. Distance du premier plan net Dp (en m) ?`,ans:Dp,unit:"m",
 sol:`Dp = H × D ÷ (H + D) = ${H*D} ÷ ${H+D} = ${fr(Dp,2)} m`,part:6,ill:"pdc",hint:"Dp = H × D ÷ (H + D). Le premier plan net est plus près que D.",
 f:"Dp = H × D ÷ (H + D)",faux:["Dp = H × D ÷ (H − D)","Dp = (H + D) ÷ (H × D)","Dp = H ÷ 2"],
 steps:[{t:`Calcule H × D = ${H} × ${D}`,ans:H*D,unit:"m²",r:1},{t:`Calcule H + D = ${H} + ${D}`,ans:H+D,unit:"m",r:1},{t:`Divise : ${H*D} ÷ ${H+D}`,ans:Dp,unit:"m",r:2}],
 traps:[{v:Dl,why:"utilisé H − D (ça, c'est le dernier plan net)"},{v:H/2,why:"pris H/2 (ça, c'est quand on fait le point sur H)"}],
 err:{lines:["Dp = H × D ÷ (H − D)",`Dp = ${H*D} ÷ ${H-D}`,`Dp ≈ ${fr(Dl,2)} m`],bad:0,why:`Avec H − D, on trouve le DERNIER plan net. Le premier : Dp = H × D ÷ (H + D) = ${fr(Dp,2)} m, plus près que D.`}}}
];

/* ============ Outils communs des calculs ============ */
const near=(v,x)=>Math.abs(v-x)<=Math.abs(x)*0.02+0.01;
const readNum=s=>parseFloat(String(s).replace(/[−–]/g,"-").replace(",",".").replace(/\s/g,""));
/* un nombre affiché avec juste ce qu'il faut de décimales */
const fx=x=>{const a=Math.abs(x),s=fr(x,a>=100?0:a>=10?1:a>=1?2:3);return a>=1000?s.replace(/\d(?=(\d{3})+(?!\d))/g,"$&\u202f"):s};/* 12 500 € (espace fine insécable) : les montants du droit se lisent mieux */
const withU=(v,u)=>fx(v)+(u==="°"?"°":u?" "+u:"");
const calcRow=u=>`<div class="calcrow"><button type="button" class="pm" aria-label="Changer le signe">±</button><input class="ans" inputmode="decimal" autocomplete="off" enterkeyhint="done" aria-label="Ta réponse${u?" en "+esc(u):""}" placeholder="Ta réponse"><span class="unit">${esc(u)}</span></div>`;
const wirePm=root=>{const b=root.querySelector(".pm"),i=root.querySelector(".ans");b.onclick=()=>{const v=i.value.trim();i.value=/^[-−]/.test(v)?v.replace(/^[-−]\s*/,""):"−"+v;i.dispatchEvent(new Event("input"));i.focus()}};
/* petit message quand le calcul est presque bon : signe, unité, virgule, radians */
const tipFor=(ans,unit,v,mm)=>mm&&near(v,ans*1000)?"Ton calcul est bon, mais tu as répondu en mm : divise par 1000 pour avoir des mètres."
 :near(v,-ans)?"Le bon nombre, mais attention au signe !"
 :unit==="°"&&near(v,ans*Math.PI/180)?"Ta calculatrice est en radians : il faut des degrés."
 :(near(v,ans*10)||near(v,ans/10)||near(v,ans*1000)||near(v,ans/1000))?"Les bons chiffres, mais la virgule n'est pas à la bonne place.":"";
const calcTip=(c,v)=>tipFor(c.ans,c.unit,v,c.mm);

/* ============ La calculatrice du jeu ============
 Pour ne pas avoir à changer d'appli, ni se tromper entre degrés et radians : arctan donne des degrés. */
const padHTML=()=>`<button type="button" class="go alt padb" id="padB"><img class='ico i' src='img/i-calculs.webp' alt=''> Calculatrice</button><div class="pad hide" id="pad"><div class="pscr"><small id="pacc">&nbsp;</small><b id="pdisp">0</b></div><div class="pkeys">${["C","x²","arctan","÷","log","10ˣ","1/x","⌫","7","8","9","×","4","5","6","−","1","2","3","+","±","0",",","="].map(k=>`<button type="button" data-k="${k}"${["÷","×","−","+","="].includes(k)?' class="op"':""}>${k}</button>`).join("")}</div><button type="button" class="go" id="pUse">Mettre ce nombre dans ma réponse</button></div>`;
const wirePad=()=>{const B=$("#padB");if(!B)return;const P=$("#pad");B.onclick=()=>P.classList.toggle("hide");
 let disp="0",acc=null,op=null,fresh=true;
 const val=()=>readNum(disp);
 const set=v=>{disp=isFinite(v)?fr(v,6):"erreur";fresh=true};
 const run=(a,o,b)=>o==="+"?a+b:o==="−"?a-b:o==="×"?a*b:o==="÷"?a/b:b;
 const show=()=>{$("#pdisp").textContent=disp;$("#pacc").textContent=acc!=null&&op?fr(acc,6)+" "+op:" "};
 P.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k;
  if(disp==="erreur"&&k!=="C")return;
  if(/^[0-9]$/.test(k)){disp=fresh||disp==="0"?k:disp+k;fresh=false}
  else if(k===","){if(fresh){disp="0,";fresh=false}else if(!disp.includes(","))disp+=","}
  else if(k==="C"){disp="0";acc=null;op=null;fresh=true}
  else if(k==="±"){if(disp!=="0")disp=disp.startsWith("−")?disp.slice(1):"−"+disp}
  else if(k==="x²")set(val()*val())
  else if(k==="arctan")set(Math.atan(val())*180/Math.PI)
  else if(k==="log")set(Math.log10(val()))/* log décimal ; 0 ou négatif : « erreur » */
  else if(k==="10ˣ")set(Math.pow(10,val()))
  else if(k==="1/x")set(1/val())
  else if(k==="⌫"){if(!fresh){disp=disp.length>1?disp.slice(0,-1):"0";if(disp==="−")disp="0"}}
  else if(k==="="){if(op!=null){set(run(acc,op,val()));acc=null;op=null}}
  else{if(op!=null&&!fresh)set(run(acc,op,val()));acc=val();op=k;fresh=true}
  show()});
 $("#pUse").onclick=()=>{const i=$(".ans");if(i&&disp!=="erreur"){i.value=disp;i.dispatchEvent(new Event("input"));P.classList.add("hide")}};
 show()};

/* ============ Le menu du coin calculs ============ */
const CX=[
 ["logique","Logique ou pas ?","Vrai ou faux, sans calculer : est-ce que le résultat a du sens ?","facile",8,0],
 ["formule","Quelle formule ?","Choisis la bonne formule. Aucun calcul à faire !","facile",8,0],
 ["crans","Les crans","f/4, f/5,6… et les temps de pose, de tête.","facile",8,0],
 ["unites","Les unités","mm, m, et les temps comme 1/30 s.","facile",6,0],
 ["ordre","Remets dans l'ordre","Range les étapes d'un calcul, de la première à la dernière.","facile",4,0],
 ["pas","Pas à pas","Un calcul découpé en petites étapes, avec un brouillon qui se remplit.","pour commencer",4,1],
 ["resultat","Le bon résultat","3 réponses : une juste, les autres avec une erreur classique.","moyen",6,1],
 ["erreur","Trouve l'erreur","Un élève s'est trompé : touche la ligne fausse.","moyen",6,1],
 ["envers","À l'envers","On te donne le résultat : retrouve ce qui manque.","moyen",5,2],
 ["libre","Calcul libre","Comme à l'examen, avec un indice si besoin.","plus dur",6,2]];
const FAM=["Sans calculer : comprendre","Calculer avec de l'aide","Calculer toute seule"];
const rec=k=>save["cx_"+k]??(k==="libre"?save.calc:undefined);
function calcHub(){
 clearInterval(tick);$("#playTitle").textContent="Coin calculs";$("#quit").dataset.go="chap";
 $("#stage").innerHTML=`<p class="tip" style="margin-top:0;text-align:left">10 façons de t'entraîner, de la plus facile à la plus dure. Commence par le haut ! Il y a une calculatrice dans les jeux.</p>${FAM.map((fam,fi)=>`<h3 class="mh">${fam}</h3><div class="choice">${CX.filter(x=>x[5]===fi).map(([k,n,d,l,t])=>`<button class="go alt" data-cx="${k}"><b>${n}</b><span class="lvl">${l}</span><small>${d}${rec(k)!=null?" · record : "+rec(k)+"/"+t:""}</small></button>`).join("")}</div>`).join("")}<h3 class="mh">Pour réviser</h3><div class="choice"><button class="go alt" data-cx="memo"><b><img class='ico i' src='img/i-fiche.webp' alt=''> Mémo des formules</b><small>Toutes les formules, avec l'exemple de ta fiche.</small></button></div>`;
 window.scrollTo(0,0);
}
function runCx(k){
 clearInterval(tick);$("#quit").dataset.go="hub";
 $("#playTitle").textContent=k==="memo"?"Mémo des formules":CX.find(x=>x[0]===k)[1];
 ({pas,ordre:ordreCalc,memo,formule:()=>qcm("formule",formuleItems()),crans:()=>qcm("crans",cransItems()),resultat:()=>qcm("resultat",resultatItems()),erreur:()=>qcm("erreur",erreurItems()),
   logique:()=>qcm("logique",logiqueItems()),unites:()=>qcm("unites",unitesItems()),envers:()=>serieCalc("envers",ENV,5),libre:()=>serieCalc("libre",GEN,6)})[k]();
 window.scrollTo(0,0);
}
const head=(n,t,s)=>`<div class="top3"><span>${n+1}/${t}</span><span>${s} <img class='ico i' src='img/i-coche.webp' alt=''></span></div><div class="prog"><i style="width:${n/t*100}%"></i></div>`;
const BRAVO=["Bien joué !","Exact !","Bravo !","Oui, c'est ça !"];
/* écran de fin commun : score, record, ce qui est à revoir */
const fin=(key,score,tot,miss=[])=>{const k="cx_"+key,nv=score>(save[k]||0);if(nv){save[k]=score;store()}
 $("#stage").innerHTML=`<div class="end"><div class="big">${score}/${tot}</div><p>${score===tot?"Parfait, bravo !":score>=tot*0.6?"Bien joué !":"Chaque essai t'entraîne. On recommence ?"}</p>${nv?"<p><b>Nouveau record !</b></p>":""}${miss.length?`<div class="miss"><b>À revoir :</b>${miss.join("")}</div>`:""}<button class="go" id="again">Rejouer (nouveaux nombres)</button><button class="go alt" data-go="hub">Retour au coin calculs</button></div>`;
 $("#again").onclick=()=>runCx(key);window.scrollTo(0,0)};

/* ============ Un jeu de questions à choix (utilisé par 4 jeux) ============
 item : {q, post (texte sous la question), opts:[{t, ok, why}], keep (garder l'ordre), expl, part, pad (calculatrice)} */
function qcm(key,items){
 let n=0,score=0;const missed=[];
 const draw=()=>{
  if(n>=items.length)return fin(key,score,items.length,missed.map(x=>`<div><b>${esc(x.q)}</b><br>→ ${esc(x.opts.find(o=>o.ok).t)}${x.part!=null?ref(x.part):""}</div>`));
  const x=items[n],opts=x.keep?x.opts:shuf(x.opts);
  $("#stage").innerHTML=`${head(n,items.length,score)}<p class="q">${esc(x.q)}</p>${x.post||""}<div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>${x.pad?padHTML():""}<div id="after"></div>`;
  wirePad();
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
   if($("#after").innerHTML)return;const o=opts[b.dataset.i],good=opts.find(z=>z.ok);
   document.querySelectorAll(".opt").forEach((y,i)=>{if(opts[i].ok)y.classList.add("ok")});
   if(o.ok)score++;else{b.classList.add("ko");missed.push(x)}
   compte(o.ok);
   const lead=o.ok?rnd(BRAVO):x.keep?"Pas tout à fait : l'erreur est ici : « "+esc(good.t)+" ».":"Pas tout à fait : c'est « "+esc(good.t)+" ».";
   $("#after").innerHTML=`<div class="expl"><b>${lead}</b> ${!o.ok&&o.why?"<br>Ta réponse : on la trouve si on a "+esc(o.why)+".<br>":""}${esc(x.expl)}${x.part!=null?ref(x.part):""}</div><button class="go" id="next">${n+1<items.length?"Suivant":"Voir mon score"}</button>`;
   if($("#pad"))$("#pad").classList.add("hide");
   $("#next").onclick=()=>{n++;draw();window.scrollTo(0,0)};showAfter()});
 };
 draw();
}

/* Jeu « Quelle formule ? » : [ce qu'on cherche, bonne formule, partie, formule piège, pourquoi c'est un piège] */
const FORM=[
 ["le diamètre D du trou (tu connais f' et N)","D = f' ÷ N",3,"D = f' × N","on DIVISE par N, on ne multiplie pas"],
 ["le nombre d'ouverture N (tu connais f' et D)","N = f' ÷ D",3,"N = f' × D","N = la focale divisée par le diamètre"],
 ["la focale équivalente sur un capteur APS-C","f'éq = k × f'",2,"f'éq = f' ÷ k","on MULTIPLIE par k : un petit capteur « zoome »"],
 ["l'angle de champ","α = 2 × arctan(d ÷ 2f')",2,"α = arctan(d ÷ f')","il manque le « 2 × » devant et le « 2f' »"],
 ["la diagonale du capteur","d = √(L² + ℓ²)",6,"d = L + ℓ","on met les côtés au carré, on additionne, puis on prend la racine"],
 ["l'hyperfocale","H = f'² ÷ (N × e)",5,"H = f' ÷ (N × e)","la focale est AU CARRÉ"],
 ["le tirage p' (tu connais p et f')","p' = (p × f') ÷ (f' + p)",6,"p' = (p + f') ÷ (p × f')","c'est à l'envers : le produit en haut, la somme en bas"],
 ["le grandissement γ (tu connais p et p')","γ = p' ÷ p",6,"γ = p ÷ p'","c'est p' (l'image) divisé par p (le sujet)"],
 ["la distance p du sujet (tu connais f' et γ)","p = f' × (1/γ − 1)",6,"p = f' × (1 − γ)","ça, c'est la formule du tirage p'"],
 ["le tirage p' (tu connais f' et γ)","p' = f' × (1 − γ)",6,"p' = f' × (1/γ − 1)","ça, c'est la formule de la distance p"],
 ["le premier plan net","Dp = H × D ÷ (H + D)",6,"Dp = H × D ÷ (H − D)","avec H − D, c'est le DERNIER plan net"],
 ["le dernier plan net","Dl = H × D ÷ (H − D)",6,"Dl = H × D ÷ (H + D)","avec H + D, c'est le PREMIER plan net"]];
const formuleItems=()=>shuf(FORM).slice(0,8).map(([lab,f,part,pg,pw])=>{
 const opts=[{t:f,ok:true},{t:pg,why:"pris la formule piège : "+pw}];
 for(const o of shuf(FORM))if(opts.length<4&&!opts.some(z=>z.t===o[1]))opts.push({t:o[1],why:"pris la formule qui donne "+o[0]});
 return{q:`Tu cherches ${lab}. Quelle formule ?`,opts,expl:`Pour ${lab} : ${f}.`,part}});

/* Jeu « Les crans » : la série des ouvertures et les temps de pose, de tête (fiche, partie 3) */
const SER=[1.4,2,2.8,4,5.6,8,11,16,22],TPS=[2000,1000,500,250,125];
const cransQ=()=>{const t=Math.floor(Math.random()*4),serie="1,4 – 2 – 2,8 – 4 – 5,6 – 8 – 11 – 16 – 22";
 if(t===0){const i=Math.floor(Math.random()*6),n=1+Math.floor(Math.random()*3),j=i+n;
  return{q:`De f/${fr(SER[i])} à f/${fr(SER[j])}, combien de crans ?`,opts:[1,2,3,4].map(k=>({t:pl(k,"cran"),ok:k===n})),expl:`On compte les pas dans la série ${serie} : ${SER.slice(i,j+1).map(v=>fr(v)).join(" → ")}.`,part:3}}
 if(t===1){const i=Math.floor(Math.random()*6),n=1+Math.floor(Math.random()*3),j=i+n,ferme=Math.random()<.5,m=2**n;
  const a=ferme?SER[i]:SER[j],b=ferme?SER[j]:SER[i],w=ferme?"divisée":"multipliée",w2=ferme?"multipliée":"divisée";
  return{q:`On passe de f/${fr(a)} à f/${fr(b)}. La lumière est…`,opts:[2,4,8].map(k=>({t:`${w} par ${k}`,ok:k===m})).concat([{t:`${w2} par ${m}`,why:"confondu ouvrir et fermer"}]),
   expl:`${ferme?"N augmente : on FERME":"N diminue : on OUVRE"} de ${pl(n,"cran")}. Chaque cran ${ferme?"divise":"multiplie"} la lumière par 2 : ${Array(n).fill(2).join(" × ")} = ${m}.`,part:3}}
 if(t===2){const i=2+Math.floor(Math.random()*5),ouvre=Math.random()<.5,r=ouvre?SER[i-1]:SER[i+1];
  const opts=[{t:"f/"+fr(r),ok:true},{t:"f/"+fr(ouvre?SER[i+1]:SER[i-1]),why:"confondu ouvrir et fermer"},{t:"f/"+fr(ouvre?SER[i-2]:SER[Math.min(i+2,8)]),why:"avancé de 2 crans au lieu d'un"}];
  return{q:`Depuis f/${fr(SER[i])}, on ${ouvre?"OUVRE":"FERME"} d'un cran. On arrive à…`,opts,expl:`Ouvrir = diminuer N (trou plus grand). Fermer = augmenter N (trou plus petit). Série : ${serie}.`,part:3}}
 const a=3+Math.floor(Math.random()*4),ti=1+Math.floor(Math.random()*3),ferme=Math.random()<.5,b=ferme?SER[a+1]:SER[a-1],tr=ferme?TPS[ti+1]:TPS[ti-1],tw=ferme?TPS[ti-1]:TPS[ti+1];
 return{q:`Photo à f/${fr(SER[a])} et 1/${TPS[ti]} s. On ${ferme?"ferme":"ouvre"} d'un cran (f/${fr(b)}). Pour garder la même exposition, le temps de pose devient…`,
  opts:[{t:`1/${tr} s`,ok:true},{t:`1/${tw} s`,why:"changé le temps dans le mauvais sens"},{t:`1/${TPS[ti]} s`,why:"gardé le même temps (la photo serait plus "+(ferme?"sombre":"claire")+")"},{t:`${tr} s`,why:`écrit « ${tr} s » : ça fait ${tr} secondes entières !`}],
  expl:`${ferme?"Fermer d'un cran = 2 fois moins de lumière, donc un temps 2 fois plus LONG":"Ouvrir d'un cran = 2 fois plus de lumière, donc un temps 2 fois plus COURT"} : 1/${TPS[ti]} s → 1/${tr} s.`,part:3}};
const cransItems=()=>{const out=[];let k=0;while(out.length<8&&k++<60){const x=cransQ();if(!out.some(o=>o.q===x.q))out.push(x)}return out};

/* Jeu « Le bon résultat » : la bonne réponse parmi des résultats d'erreurs classiques */
const resultatItems=()=>shuf(GEN).slice(0,6).map(g=>{const c=g();const opts=[{t:withU(c.ans,c.unit),ok:true}];
 for(const t of c.traps){const s=withU(t.v,c.unit);if(opts.length<4&&!opts.some(o=>o.t===s))opts.push({t:s,why:t.why})}
 for(const m of[10,0.1]){const s=withU(c.ans*m,c.unit);if(opts.length<3&&!opts.some(o=>o.t===s))opts.push({t:s,why:"mal placé la virgule"})}
 return{q:c.q,post:`<p class="tip" style="text-align:left;margin:-6px 0 10px">Calcule, ou devine le plus logique.</p>`,opts,expl:c.sol,part:c.part,pad:true}});

/* Jeu « Trouve l'erreur » : un calcul d'élève, une ligne fausse */
const erreurItems=()=>shuf(GEN).slice(0,6).map(g=>{const c=g();
 return{q:c.q,post:`<p class="tip" style="text-align:left;margin:-6px 0 10px">Un élève a fait ce calcul. Touche la ligne où il s'est trompé.</p>`,opts:c.err.lines.map((t,i)=>({t,ok:i===c.err.bad})),keep:true,expl:c.err.why,part:c.part}});

/* Jeu « Pas à pas » : formule, puis une petite étape à la fois, avec un brouillon qui se remplit */
function pas(){
 const pool=shuf(GEN).slice(0,4);let n=0,score=0;
 const prob=()=>{
  if(n>=pool.length)return fin("pas",score,pool.length);
  const c=pool[n]();let s=-1,tries=0,helped=false;const done=[],tot=c.steps.length+1;
  const draw=()=>{
   const top=head(n,pool.length,score)+`<p class="q">${esc(c.q)}</p>`+(done.length?`<div class="brou"><small>Ton brouillon</small>${done.map(d=>`<div><img class='ico i' src='img/i-coche.webp' alt=''> ${esc(d)}</div>`).join("")}</div>`:"");
   if(s===-1){const opts=shuf([{t:c.f,ok:true},...shuf(c.faux).slice(0,2).map(t=>({t}))]);
    $("#stage").innerHTML=top+`<p class="stepq">Étape 1/${tot} : quelle formule ?</p><div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join("")}</div><div id="after"></div>`;
    document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if($("#after").innerHTML)return;const o=opts[b.dataset.i];
     if(o.ok){done.push("Formule : "+c.f);s=0;draw();return}
     helped=true;b.classList.add("ko");document.querySelectorAll(".opt").forEach((y,i)=>{if(opts[i].ok)y.classList.add("ok")});
     $("#after").innerHTML=`<div class="expl"><b>Pas tout à fait : c'est « ${esc(c.f)} ».</b>${ref(c.part)}</div><button class="go" id="next">Continuer</button>`;
     $("#next").onclick=()=>{done.push("Formule : "+c.f);s=0;draw()};showAfter()});
    return}
   if(s<c.steps.length){const st=c.steps[s],line=`${st.t} → ${withU(st.ans,st.unit)}`;
    $("#stage").innerHTML=top+`<p class="stepq">Étape ${s+2}/${tot} : ${esc(st.t)}</p><form id="cf">${calcRow(st.unit)}<button class="go" type="submit">Vérifier</button></form>${padHTML()}<div id="after"></div>`;
    wirePm($("#cf"));wirePad();
    $("#cf").onsubmit=e=>{e.preventDefault();if($("#next"))return;const v=readNum($("#cf .ans").value);
     if(isNaN(v)){$("#after").innerHTML=`<div class="expl">Écris un nombre (avec une virgule si besoin).</div>`;return}
     if(near(v,st.ans)){compte(true);done.push(line);s++;tries=0;draw();return}
     tries++;const tip=tipFor(st.ans,st.unit,v,false);
     if(tries<2){$("#after").innerHTML=`<div class="expl"><b>Pas encore.</b> ${tip?esc(tip)+" ":""}Vérifie ton calcul et réessaie !</div>`;return}
     helped=true;$("#after").innerHTML=`<div class="expl"><b>La réponse : ${esc(withU(st.ans,st.unit))}.</b> ${tip?esc(tip)+" ":""}Pas grave, on continue !</div><button class="go" id="next">Étape suivante</button>`;
     $("#next").onclick=()=>{done.push(line);s++;tries=0;draw()};showAfter()};
    return}
   if(!helped)score++;
   $("#stage").innerHTML=head(n,pool.length,score)+`<p class="q">${esc(c.q)}</p><div class="brou"><small>Ton brouillon</small>${done.map(d=>`<div><img class='ico i' src='img/i-coche.webp' alt=''> ${esc(d)}</div>`).join("")}</div><div class="expl"><b>${helped?"Calcul terminé !":"Bravo, sans aucune aide !"}</b><br>${esc(c.sol)}${ref(c.part)}</div><button class="go" id="next">${n+1<pool.length?"Calcul suivant":"Voir mon score"}</button>`;
   $("#next").onclick=()=>{n++;prob();window.scrollTo(0,0)};
  };
  draw();
 };
 prob();
}

/* Mémo : les formules de la partie 6 de la fiche, avec ses exemples */
const MEMO=[
 ["La focale et le tirage",[["le tirage","1/p' − 1/p = 1/f' (p est négatif)","f' = 50 mm, p = −2000 mm → p' ≈ 51,3 mm"],["le tirage (formule directe)","p' = (p × f') ÷ (f' + p)","(−2000 × 50) ÷ (50 − 2000) ≈ 51,3 mm"]]],
 ["Le capteur et l'angle",[["la diagonale du capteur","d = √(L² + ℓ²)","24 × 36 : √(36² + 24²) ≈ 43,3 mm"],["l'angle de champ","α = 2 × arctan(d ÷ 2f'), en degrés","35 mm : 2 × arctan(43,3 ÷ 70) ≈ 63°"],["le coefficient k","k = d du 24 × 36 ÷ d du capteur","43,3 ÷ 28,8 ≈ 1,5 (APS-C)"],["la focale équivalente","f'éq = k × f'","1,5 × 35 = 52,5 mm"]]],
 ["L'ouverture",[["le diamètre du trou","N = f' ÷ D, donc D = f' ÷ N","85 mm à f/1,8 → D = 85 ÷ 1,8 ≈ 47,2 mm"]]],
 ["Le grandissement et la macro",[["le grandissement","γ = p' ÷ p (toujours négatif)","p' = 150 mm, p = −300 mm → γ = −0,5"],["le tirage avec γ","p' = f' × (1 − γ)","f' = 100, γ = −0,5 → p' = 150 mm"],["la distance avec γ","p = f' × (1/γ − 1)","f' = 100, γ = −0,5 → p = −300 mm"],["la macro 1:1","γ = −1 ; p' = 2f' ; p = −2f'","60 mm → p' = 120 mm, p = −120 mm"]]],
 ["La profondeur de champ",[["l'hyperfocale","H = f'² ÷ (N × e), tout en mm","50 mm, f/8, e = 0,03 → H ≈ 10 417 mm"],["le premier plan net","Dp = H × D ÷ (H + D)","H = 10 417, D = 3000 → Dp ≈ 2,33 m"],["le dernier plan net","Dl = H × D ÷ (H − D)","→ Dl ≈ 4,21 m"],["la profondeur de champ","PdC = Dl − Dp","4,21 − 2,33 ≈ 1,88 m"]]]];
function memo(){
 $("#stage").innerHTML=`<p class="tip" style="margin-top:0;text-align:left">Les formules de la partie 6 de ta fiche, avec ses exemples.</p>${MEMO.map(([g,rows])=>`<h3 class="mh">${esc(g)}</h3>${rows.map(([quoi,f,ex])=>`<div class="mrow"><small>${esc(quoi)}</small><b>${esc(f)}</b><span>${esc(ex)}</span></div>`).join("")}`).join("")}<div class="expl"><b>Les pièges classiques :</b> D = f' ÷ N (et pas f' × N) · pour l'angle diagonal, d = 43,3 mm en 24 × 36 (pas 36 mm) · un temps de pose s'écrit 1/30 s, pas 30 s · toujours mettre les unités.</div><button class="go alt" data-go="hub">Retour au coin calculs</button>`;
}

/* Jeux « Calcul libre » et « À l'envers » : on tape le résultat, avec indice et calculatrice */
function serieCalc(key,gens,tot){/* pas serie() : ce nom est celui des séries de questions (app.js) */
 let n=0,score=0;const order=shuf(gens),miss=[];
 const draw=()=>{
  if(n>=tot)return fin(key,score,tot,miss);
  const c=order[n%order.length]();
  $("#stage").innerHTML=`${head(n,tot,score)}${ill(c.ill)}<p class="q">${esc(c.q)}</p><form class="calc" id="cf">${calcRow(c.unit)}<div class="two"><button type="button" class="go alt" id="hintC"><img class='ico i' src='img/i-indice.webp' alt=''> Indice</button><button class="go" type="submit">Vérifier</button></div></form>${padHTML()}<div class="expl hide" id="hintBox"><b>La formule :</b> ${esc(c.hint)}${c.help?`<br><br>${esc(c.help)}`:""}${ref(c.part)}</div><div id="after"></div>`;
  wirePm($("#cf"));wirePad();
  $("#hintC").onclick=()=>$("#hintBox").classList.toggle("hide");
  $("#cf").onsubmit=e=>{e.preventDefault();if($("#next"))return;
   const v=readNum($("#cf .ans").value);
   if(isNaN(v)){$("#after").innerHTML=`<div class="expl">Écris un nombre (avec une virgule si besoin).</div>`;return}
   const ok=near(v,c.ans);const tip=ok?"":calcTip(c,v);
   compte(ok);if(ok)score++;else miss.push(`<div><b>${esc(c.q)}</b><br>→ ${esc(c.sol)}${ref(c.part)}</div>`);
   $("#after").innerHTML=`<div class="expl"><b>${ok?"Juste !":"Pas tout à fait."}</b> ${tip?esc(tip)+"<br>":""}Réponse : ${esc(withU(c.ans,c.unit))}<br>${esc(c.sol)}${ref(c.part)}</div><button class="go" id="next">${n+1<tot?"Suivant":"Voir mon score"}</button>`;
   if($("#pad"))$("#pad").classList.add("hide");
   $("#next").onclick=()=>{n++;draw();window.scrollTo(0,0)};showAfter()};
 };
 draw();
}
const calc=()=>serieCalc("libre",GEN,6);

/* Jeu « À l'envers » : on connaît le résultat, on retrouve la donnée (mêmes formules, prises dans l'autre sens) */
const ENV=[
()=>{const f=rnd([50,85,100]),N=rnd([2,2.8,4,5.6,8]),D=+(f/N).toFixed(1);return{q:`Un objectif de ${f} mm a un trou de diaphragme de D = ${fr(D)} mm. Quel est son nombre d'ouverture N ?`,ans:f/D,unit:"",sol:`N = f' ÷ D = ${f} ÷ ${fr(D)} ≈ ${fr(f/D,1)} : c'est f/${fr(N)}`,part:3,ill:"diaph",hint:"N = f' ÷ D (la focale divisée par le diamètre du trou)."}},
()=>{const e=rnd([27,36,42,52.5,75,127.5]),f=e/1.5;return{q:`Sur un capteur APS-C (k = 1,5), un objectif cadre comme un ${fr(e)} mm. Quelle est sa vraie focale ?`,ans:f,unit:"mm",sol:`f'éq = k × f', donc f' = f'éq ÷ k = ${fr(e)} ÷ 1,5 = ${fr(f)} mm`,part:2,hint:"f'éq = k × f'. Ici on connaît f'éq : on fait l'inverse, on DIVISE par k."}},
()=>{const s=rnd([8,10,20,40]),r=rnd([0.25,0.5,1]),i=s*r;return{q:`Un insecte de ${s} mm donne une image de ${fr(i)} mm sur le capteur. Grandissement γ (avec son signe) ?`,ans:-r,unit:"",sol:`Rapport = ${fr(i)} ÷ ${s} = ${fr(r,2)}. L'image est à l'envers, donc γ = ${fr(-r,2)}`,part:4,ill:"macro",hint:"Taille de l'image ÷ taille du sujet, puis on met le signe moins (image à l'envers)."}},
()=>{const f=rnd([50,60,100]),g=rnd([-0.25,-0.5,-1]),pp=f*(1-g);return{q:`Objectif de ${f} mm, γ = ${fr(g,2)}. Tirage p' ?`,ans:pp,unit:"mm",sol:`p' = f' × (1 − γ) = ${f} × (1 − (${fr(g,2)})) = ${f} × ${fr(1-g,2)} = ${fr(pp)} mm`,part:6,ill:"macro",hint:"p' = f' × (1 − γ). Attention : 1 − (−0,5) = 1 + 0,5 = 1,5."}}];

/* Jeu « Logique ou pas ? » : le sens des résultats, sans calculer */
const LOG=[
 ["Quand le sujet se rapproche, le tirage p' devient plus grand que f'.",1,"L'image recule : on éloigne l'objectif du capteur, donc p' > f'.",1],
 ["Le diamètre D du trou est plus petit que la focale.",1,"D = f' ÷ N, et N est plus grand que 1 : en divisant, on trouve plus petit.",3],
 ["Un trou de 140 mm sur un objectif de 50 mm, c'est logique.",0,"Le trou ne peut pas être plus grand que l'objectif : on a multiplié au lieu de diviser.",3],
 ["À f/16, le trou est plus grand qu'à f/4.",0,"Plus N est grand, plus le trou est petit.",3],
 ["Un 24 mm a un angle de champ plus grand qu'un 85 mm.",1,"Focale courte = grand angle.",2],
 ["Sur APS-C, la focale équivalente est plus petite que la vraie focale.",0,"On multiplie par 1,5 : elle est plus grande.",2],
 ["Le grandissement γ peut être positif.",0,"Il est toujours négatif : l'image est à l'envers.",4],
 ["En fermant le diaphragme (N plus grand), l'hyperfocale devient plus petite.",1,"H = f'² ÷ (N × e) : on divise par un nombre plus grand, donc H diminue.",5],
 ["Plus la focale est longue, plus l'hyperfocale est grande.",1,"f' est au carré en haut de la formule.",5],
 ["Une hyperfocale de 10 417 m, c'est logique.",0,"Plus de 10 km ! C'est 10 417 mm, soit environ 10,4 m.",5],
 ["Le premier plan net est plus près que la distance de mise au point.",1,"Dp = H × D ÷ (H + D) : on divise par plus que H, donc Dp est plus petit que D.",6],
 ["Le dernier plan net est plus près que la distance de mise au point.",0,"Dl = H × D ÷ (H − D) : il est plus loin que D.",6],
 ["Si je trouve un tirage p' plus petit que f', j'ai sûrement oublié le signe moins de p.",1,"Pour un sujet devant l'objectif, p' est toujours plus grand que f'.",6],
 ["En macro 1:1, l'image est aussi grande que le sujet.",1,"1:1 = même taille, γ = −1.",4],
 ["Un angle de champ de 1,1° pour un 35 mm, c'est logique.",0,"Un 35 mm voit large (environ 63°) : 1,1, c'est le résultat en radians, pas en degrés.",2]];
const logiqueItems=()=>shuf(LOG).slice(0,8).map(([t,v,e,part])=>({q:t,post:`<p class="tip" style="text-align:left;margin:-6px 0 10px">Réfléchis sans calculer : est-ce vrai ?</p>`,opts:[{t:"VRAI",ok:v===1},{t:"FAUX",ok:v===0}],keep:true,expl:e,part}));

/* Jeu « Les unités » */
const uniteQ=()=>{const t=Math.floor(Math.random()*5);
 if(t===0){const v=rnd([1500,2330,4210,10417,15625,3000]),m=v/1000;return{q:`${fr(v,0)} mm, ça fait combien de mètres ?`,opts:[{t:fr(m,3)+" m",ok:true},{t:fr(v/100,2)+" m",why:"divisé par 100 au lieu de 1000"},{t:fr(v,0)+" m",why:"oublié de convertir"},{t:fr(v/10000,4)+" m",why:"divisé par 10 000 au lieu de 1000"}],expl:"1 m = 1000 mm : pour passer des mm aux m, on DIVISE par 1000.",part:6}}
 if(t===1){const m=rnd([0.25,0.5,2.33,3,1.88,4.21]),v=m*1000;return{q:`${fr(m,2)} m, ça fait combien de millimètres ?`,opts:[{t:fr(v,0)+" mm",ok:true},{t:fr(m*100,0)+" mm",why:"multiplié par 100 au lieu de 1000"},{t:fr(m/1000,5)+" mm",why:"divisé au lieu de multiplier"}],expl:"Pour passer des m aux mm, on MULTIPLIE par 1000. Les formules de la fiche veulent tout en mm.",part:6}}
 if(t===2){const x=rnd([30,60,125,250,500]);return{q:`Un temps de pose de « 1/${x} s », c'est…`,opts:[{t:`une seconde coupée en ${x} : très court`,ok:true},{t:`${x} secondes`,why:`confondu « 1/${x} s » et « ${x} s »`},{t:`${x} minutes`,why:"confondu secondes et minutes"}],expl:`1/${x} s = un ${x}ᵉ de seconde. Le piège : écrire « ${x} s », qui veut dire ${x} secondes entières.`,part:6}}
 if(t===3){const set=shuf([["1/500 s",4],["1/125 s",3],["1/30 s",2],["30 s",1]]);return{q:"Quel temps de pose est le plus COURT ?",opts:set.map(([s,k])=>({t:s,ok:k===4,why:k===1?"lu « 30 s » comme très court : c'est 30 secondes !":"il y a plus court"})),expl:"Plus le nombre sous la barre est grand, plus le temps est court : 1/500 s < 1/125 s < 1/30 s. Et 30 s, c'est 30 secondes entières.",part:6}}
 return{q:"Dans la formule de l'hyperfocale H = f'² ÷ (N × e), on met f' et e en…",opts:[{t:"mm (puis on divise par 1000 pour des m)",ok:true},{t:"m",why:"mis des mètres : la fiche dit « tout en mm »"},{t:"cm",why:"mis des cm : la fiche dit « tout en mm »"}],expl:"La fiche dit « tout en mm ». On trouve H en mm, puis on divise par 1000 pour avoir des mètres.",part:6}};
const unitesItems=()=>{const out=[];let k=0;while(out.length<6&&k++<60){const x=uniteQ();if(!out.some(o=>o.q===x.q))out.push(x)}return out};

/* Jeu « Remets dans l'ordre » : on touche les étapes dans l'ordre (deux étapes de même rang peuvent s'échanger) */
function ordreCalc(){
 const pool=[];let k=0;while(pool.length<4&&k++<40){const c=rnd(GEN)();if(c.steps.length>=2&&!pool.some(p=>p.nom===c.nom))pool.push(c)}
 let n=0,score=0;
 const draw=()=>{
  if(n>=pool.length)return fin("ordre",score,pool.length);
  const c=pool[n],items=[{t:"Formule : "+c.f,r:0},...c.steps.map((s,i)=>({t:s.t,r:s.r??i+1}))],mix=shuf(items);let errs=0;const taken=new Set();
  $("#stage").innerHTML=`${head(n,pool.length,score)}<p class="q">${esc(c.q)}</p><p class="tip" style="text-align:left;margin:-6px 0 10px">Touche les étapes dans l'ordre, de la première à la dernière.</p><ol class="ordre" id="ord"></ol><div class="opts">${mix.map((x,i)=>`<button class="opt" data-k="${i}">${esc(x.t)}</button>`).join("")}</div><div id="after"></div>`;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.k,x=mix[i];if(taken.has(i))return;
   const minR=Math.min(...mix.filter((_,j)=>!taken.has(j)).map(y=>y.r));
   if(x.r!==minR){errs++;b.classList.add("bad");setTimeout(()=>b.classList.remove("bad"),400);$("#after").innerHTML=`<div class="expl">Pas encore : une autre étape vient avant celle-là.</div>`;return}
   taken.add(i);b.classList.add("hide");$("#ord").insertAdjacentHTML("beforeend",`<li>${esc(x.t)}</li>`);$("#after").innerHTML="";
   if(taken.size===mix.length){compte(errs===0);if(errs===0)score++;
    $("#after").innerHTML=`<div class="expl"><b>${errs===0?"Parfait, du premier coup !":"C'est dans l'ordre !"}</b> Le résultat : ${esc(withU(c.ans,c.unit))}.<br>${esc(c.sol)}${ref(c.part)}</div><button class="go" id="next">${n+1<pool.length?"Calcul suivant":"Voir mon score"}</button>`;
    $("#next").onclick=()=>{n++;draw();window.scrollTo(0,0)};showAfter()}
  });
 };
 draw();
}
