/* ============ L'app : accueil, cours, chemin, leçons, méthodes, révisions, examens, progrès ============ */
const ORDRE_COURS=["c1","c3","sen","p2","p3","timg","tfor","tsto","tsav","cht","dr1","dr2","dr3","dr4","dr5","dr6","cpv","cpv2","cpv3","cgv","ang"];/* même ordre que ORDRE dans outils/fabrique_site.py */
COURS.sort((a,b)=>ORDRE_COURS.indexOf(a.id)-ORDRE_COURS.indexOf(b.id));
const GROUPES=[["sciences","Sciences","Chimie, sensito et physique"],["techno","Technologie","Images, fichiers et stockage"],["tp","TP équipements","La chambre technique"],["droit","Droit et gestion","L'entreprise du photographe"],["cpv","CPV","Analyse d'images : animalité, visage et corps"],["cg","Culture générale","Thème 2027 : le vrai du faux"],["anglais","Anglais","Oral, analyse et vocabulaire"]];
const byId=id=>COURS.find(c=>c.id===id);
/* icône dessinée d'un chapitre (les matières à un seul cours reprennent l'icône de leur matière) */
const iconeCours=c=>`<img src="img/i-${{cgv:"m-cg",ang:"m-anglais"}[c.id]||"c-"+c.id}.webp" alt="">`;
const VOC=20;/* les mots d'anglais sont rangés par paquets de 20 */

/* ---------- Toutes les questions d'un cours, avec une clé pour suivre leur maîtrise ---------- */
const partOf=p=>p===0?1:p;
function itemsOf(c){
 if(c._items)return c._items;
 const L=[];
 c.quiz.forEach((d,i)=>L.push({c,t:"quiz",k:`${c.id}:q:${i}`,p:partOf(d[3]),d}));
 c.vf.forEach((d,i)=>L.push({c,t:"vf",k:`${c.id}:v:${i}`,p:partOf(d[3]),d}));
 (c.trous||[]).forEach((d,i)=>L.push({c,t:"trous",k:`${c.id}:t:${i}`,p:partOf(d[3]),d}));
 (c.ordre||[]).forEach((d,i)=>L.push({c,t:"ordre",k:`${c.id}:o:${i}`,p:partOf(d[2]),d}));
 (c.trie||[]).forEach((d,i)=>L.push({c,t:"trie",k:`${c.id}:s:${i}`,p:partOf(d[3]),d}));
 (c.vocab||[]).forEach((d,i)=>L.push({c,t:"voc",k:`${c.id}:w:${i}`,p:"v"+Math.floor(i/VOC),d,i}));
 return c._items=L;
}
const maitrise=L=>L.length?L.reduce((s,x)=>s+pts(x.k),0)/L.length:0;
const partItems=(c,p)=>itemsOf(c).filter(x=>x.p===p);
const coursM=c=>maitrise(itemsOf(c));
const medal=m=>m>=.9?"or":m>=.6?"argent":m>=.25?"bronze":"";
const MEDLAB={or:"Or",argent:"Argent",bronze:"Bronze"};
const pc=m=>Math.round(m*100)+" %";
const rangFaible=x=>lvl(x.k)<0?.25:pts(x.k);/* 17/12/2026 : ratée (0) avant jamais vue (0,25), puis les mieux sues */
const faibles=L=>shuf(L).sort((a,b)=>rangFaible(a)-rangFaible(b));
const gensOf=c=>Array.isArray(c.calc)?c.calc:c.calc===true?GEN:[];

/* ---------- Le chemin : une étape par partie de la fiche (+ les paquets de vocabulaire) ---------- */
function etapes(c){
 const E=c.parts.map((t,i)=>({p:i+1,titre:t,lab:"Partie "+(i+1)}));
 if(c.vocab)for(let j=0;j*VOC<c.vocab.length;j++){const P=c.vocab.slice(j*VOC,(j+1)*VOC);E.push({p:"v"+j,titre:P.slice(0,3).map(v=>v[0].split(/\s*\/\s*/)[0]).join(", ")+"…",lab:`Vocabulaire ${j+1} · ${P.length} mots`})}
 return E;
}
const conseil=c=>etapes(c).find(e=>maitrise(partItems(c,e.p))<.6);
function suite(){const c=byId(save.last)||COURS[0];return{c,e:conseil(c)||etapes(c)[0]}}

/* ---------- Petits dessins de l'app ---------- */
const MASCOTTE=`<img src="img/i-mascotte.webp" alt="" width="120" height="120">`;
const flammeSVG=(s,on=true)=>`<img class="flame${on?" on":""}" src="img/i-${on?"flamme":"flammeoff"}.webp" width="${s}" height="${s}" alt="">`;
const anneau=(f,on)=>{const r=30,L=2*Math.PI*r;return`<div class="ring"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="36" cy="36" r="${r}" fill="none" stroke="${on?"var(--m)":"var(--c)"}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${L*(1-f)}" transform="rotate(-90 36 36)"/></svg>${flammeSVG(30,on)}</div>`};
const illC=(k,c)=>{const f=schema(k,c);return f?`<div class="ill">${f()}</div>`:""};
const whyC=(k,c)=>{const f=schema(k,c);return f?`<div class="why"><small>Regarde pourquoi :</small>${f()}</div>`:""};

/* ---------- Le compte à rebours jusqu'à minuit ----------
 La série compte en jours du calendrier, pas en tranches de 24 h : la flamme du jour peut
 s'allumer jusqu'à 23 h 59. Le compteur dit combien de temps il reste. */
function avantMinuit(){const d=new Date(),m=new Date(d);m.setHours(24,0,0,0);const min=Math.max(1,Math.ceil((m-d)/60000));return min>=60?`${Math.floor(min/60)} h ${String(min%60).padStart(2,"0")}`:`${min} min`}
function texteMinuit(){return`<img class='ico i' src='img/i-chrono.webp' alt=''> <b>${avantMinuit()}</b>`}/* juste le temps ; l'explication est dans la bulle « i » */
function infoJour(){
 const s=save.streak,g=save.goal||20;
 if(flammeOn())return`Ta flamme du jour est allumée. Une nouvelle journée commence à minuit : reviens demain pour la garder.`;
 return`Réponds à <b>${g} questions</b> avant minuit pour allumer ta flamme${s.n>0?" et garder ta série":""}. Le chrono montre le temps qu'il reste.${s.n>0&&s.gels?" Si tu n'y arrives pas, un gel protégera ta série.":""}`;
}
let jourAffiche=dayStr();
setInterval(()=>{const e=$("#cd");if(e)e.innerHTML=texteMinuit();
 /* à minuit, l'accueil passe à la nouvelle journée */
 if(dayStr()!==jourAffiche){jourAffiche=dayStr();if(vue==="home")home();else majTop()}},20000);

/* ---------- Écrans et navigation ---------- */
const VUES=["bienvenue","home","matiere","revoir","boutique","salle","progres","cours","play"];
let vue="home";
function show(id){
 clearInterval(tick);
 for(const s of VUES)$("#"+s).classList.toggle("hide",s!==id);
 document.body.dataset.vue=id;
 $("#tabs").classList.toggle("hide",!["home","matiere","revoir","boutique","salle","progres"].includes(id));
 $$("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===id));
 majTop();
 if(!calm){const el=$("#"+id);el.classList.remove("entre");void el.offsetWidth;el.classList.add("entre")}
 if(vue!==id&&["matiere","cours","play"].includes(id))history.pushState({v:id},"");
 vue=id;window.scrollTo(0,0);
 typeof syVue==="function"&&syVue(id);
}
/* un grand nombre tient dans le compteur du bandeau : 12 400 devient « 12k », 1 250 000 « 1,2M »
 (le nombre exact reste écrit dans la boutique) */
const nbCourt=n=>n<10000?String(n):n<1e6?Math.floor(n/1000)+"k":(Math.floor(n/1e5)/10).toLocaleString("fr-FR")+"M";
function majTop(){
 const s=save.streak,on=flammeOn();
 $("#chips").innerHTML=`<button class="chip${on?" on":""}" data-tab="progres" aria-label="${s.n} jours d'affilée">${flammeSVG(20,on)}<b>${nbCourt(s.n)}</b></button><button class="chip piece" id="chipP" data-tab="boutique" aria-label="${save.pieces} pièces"><img class='ico i' src='img/i-piece.webp' alt=''><b>${nbCourt(save.pieces)}</b></button>`;
 const d=dues().length;$("#badge").textContent=d>99?"99+":d;$("#badge").classList.toggle("hide",!d);
}
function playShell(titre,retourVers){
 $("#playTitle").textContent=titre;$("#quit").dataset.go=retourVers;show("play");
}
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const installee=()=>navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
const AIDE_INSTALL=`Dans Safari, touche le bouton <b>Partager</b> (le carré avec la flèche vers le haut), puis <b>« Sur l'écran d'accueil »</b>. L'app s'ouvrira en plein écran, même sans internet.`;

/* ---------- Bienvenue : le premier lancement ---------- */
function bienvenue(){
 $("#bienvenue").innerHTML=`<div class="welcome"><div class="wm">${MASCOTTE}</div><h2>Bienvenue !</h2><p>Tous tes cours à réviser, en petites leçons de 3 à 5 minutes.</p>
 <ul class="feat"><li><img class='ico i' src='img/i-livre.webp' alt=''> <b>${COURS.length} cours</b>, rangés par matière, avec un chemin conseillé.</li><li><img class='ico i' src='img/i-quiz.webp' alt=''> Plein de façons d'apprendre : quiz, vrai ou faux, cartes, textes à trous, tri, calculs…</li><li>${flammeSVG(18)} Une <b>flamme</b> par jour où tu atteins ton objectif. Chaque semaine, tu reçois un <b>gel</b> <img class='ico i' src='img/i-gel.webp' alt=''> : il protège ta série si tu rates un jour.</li></ul>
 <h3 class="mh">Ton objectif chaque jour ?</h3><div class="choice">${GOALS.map(([n,l,t])=>`<button class="go alt" data-goal="${n}"><b>${l} : ${n} questions</b><small>${t}</small></button>`).join("")}</div><p class="tip">Tu pourras le changer quand tu veux, dans « Progrès ».</p>${typeof syBloc==="function"&&SY_OK?`<button class="go alt sySuite" data-sy="relier"><img class='ico i' src='img/i-coche.webp' alt=''> J'ai déjà commencé sur un autre appareil<small>récupère ta progression avec un code</small></button>`:""}</div>`;
 show("bienvenue");
}

/* ---------- Accueil ---------- */
function dues(){return COURS.flatMap(c=>itemsOf(c).filter(x=>aRevoir(x.k)))}
function carteCours(c){
 const m=coursM(c),md=medal(m);
 return`<button class="chap" data-c="${c.id}" style="--col:${c.col}"><span class="th ic">${iconeCours(c)}</span><span class="ci"><small>${esc(c.mat)}</small><b>${esc(c.nom)}</b><span class="mbar"><i style="width:${m*100}%"></i></span><span class="mt">${pc(m)} maîtrisé${md?` · <span class="med ${md}">${MEDLAB[md]}</span>`:""}</span></span></button>`;
}
function home(){
 if(!save.goal)return bienvenue();
 const gelNeuf=gelSemaine();majFlamme();cur=null;
 const g=save.goal,n=jour(),on=flammeOn(),{c,e}=suite(),due=dues().length;
 $("#home").innerHTML=`${ios&&!installee()&&!save.noInstall?`<div class="install"><b><img class='ico i' src='img/i-installer.webp' alt=''> Installe l'app sur ton iPhone</b><p>${AIDE_INSTALL}</p><button class="go alt" data-noinstall>Plus tard</button></div>`:""}
 <div class="today">${anneau(Math.min(1,n/g),on)}<div><small>Objectif du jour</small><b>${on?"Flamme allumée !":Math.min(n,g)+" / "+g+" questions"}</b><span class="cd" id="cd">${texteMinuit()}</span></div>${infoBtn("jour","Comment marche l'objectif du jour")}</div>${bulle("jour",infoJour())}
 <div class="two cta"><button class="go" data-lecon="${c.id}|${e.p}"><img class='ico i' src='img/i-play.webp' alt=''> Continuer<small>${esc(c.mat)} · ${esc(e.lab)}</small></button><button class="go alt" data-tab="revoir"><img class='ico i' src='img/i-revoir.webp' alt=''> À revoir<small>${due?pl(due,"question"):"rien pour l'instant"}</small></button></div>
 <h3 class="gh">Tes matières</h3><div class="mats">${GROUPES.filter(([gr])=>coursDe(gr).length).map(tuile).join("")}${tuileExam()}</div>`;
 show("home");
 if(gelNeuf)toast("<img class='ico i' src='img/i-gel.webp' alt=''> Nouveau gel de la semaine ! Il protégera ta série si tu rates un jour.");
}
function toast(t){const d=$("#toast");d.innerHTML=t;d.classList.remove("hide");son("ok");clearTimeout(toast.t);toast.t=setTimeout(()=>d.classList.add("hide"),4200)}

/* ---------- Les matières : une tuile par matière, puis la liste de ses chapitres ---------- */
const coursDe=gr=>COURS.filter(c=>c.groupe===gr);
const mGroupe=L=>maitrise(L.flatMap(itemsOf));
const bestEx=k=>save["ex_"+k]!=null?"Meilleure note : "+save["ex_"+k]+"/20":"Pas encore passé";
function tuile([gr,nom,sous]){
 const L=coursDe(gr),m=mGroupe(L),col=L[0].col;
 /* une matière avec un seul cours ouvre directement ce cours */
 return`<button class="mat" ${L.length>1?`data-mat="${gr}"`:`data-c="${L[0].id}"`} style="--col:${col}"><span class="mimg"><img src="img/i-m-${gr}.webp" alt=""></span><b>${nom}</b><small>${L.length>1?pl(L.length,"chapitre"):sous}</small><span class="mbar"><i style="width:${m*100}%"></i></span><span class="mt">${pc(m)}</span></button>`;
}
const tuileExam=()=>`<button class="mat" data-mat="exam" style="--col:var(--m)"><span class="mimg"><img src="img/i-m-exam.webp" alt=""></span><b>Examens blancs</b><small>20 questions, notées sur 20</small><span class="mt">${save.ex_all!=null?"Record : "+save.ex_all+"/20":"Comme le jour J"}</span></button>`;
function matiere(gr){
 cur=null;
 if(gr==="exam"){
  const E=[["all","Tout mélangé",`Les ${COURS.length} cours`],...GROUPES.filter(([g])=>coursDe(g).length).map(([g,nom])=>[g,nom,coursDe(g).length+" cours"])];
  $("#matiere").innerHTML=`<div class="bar"><button class="back" data-go="home">Accueil</button><h2>Examens blancs</h2></div><p class="tip l">20 questions, sans correction avant la fin, puis ta note sur 20 et la correction de chaque erreur. Il y a aussi un examen dans chaque cours.</p><div class="chaps">${E.map(([k,nom,sous])=>`<button class="chap exam" data-exam="${k}"><span class="th"><img src="img/i-m-${k==="all"?"exam":k==="cg"?"cg":k}.webp" alt=""></span><span class="ci"><small>${sous}</small><b>${nom}</b><span class="best">${bestEx(k)}</span></span></button>`).join("")}</div>`;
  return show("matiere");
 }
 const G=GROUPES.find(g=>g[0]===gr),L=coursDe(gr),m=mGroupe(L);
 $("#matiere").innerHTML=`<div class="bar"><button class="back" data-go="home">Accueil</button><h2>${G[1]}</h2></div>
 <div class="today"><img class="mhead" src="img/i-m-${gr}.webp" alt=""><div><small>${G[2]}</small><b>${pc(m)} maîtrisé</b><span>${pl(L.length,"chapitre")} · touche un chapitre pour voir son chemin</span></div></div>
 <div class="chaps">${L.map(carteCours).join("")}</div>
 <button class="go alt" data-exam="${gr}"><img class='ico i' src='img/i-examen.webp' alt=''> Examen : ${G[1]}<small style="display:block;font-size:13px">${bestEx(gr)}</small></button>`;
 show("matiere");
}

/* ---------- Page d'un cours : le chemin et toutes les méthodes ---------- */
const ICM={coin:"calculs",calcl:"calculs",vcarte:"son",quiz:"quiz",vf:"vf",match:"match",cards:"cartes",trous:"trous",trie:"trie",ordre:"ordre",vecoute:"oreille",vecris:"ecrire",vmatch:"match",lexique:"livre"};
function methodes(c){
 const M=[];
 if(c.calc===true)M.push(["coin","Coin calculs","10 jeux pour s'entraîner aux calculs, du plus facile au plus dur",1]);
 else if(gensOf(c).length)M.push(["calcl","Calculs","Des calculs tout neufs à chaque fois, avec indice et calculatrice",1]);
 if(c.vocab)M.push(["lexique","Tout le vocabulaire (A → Z)",`Les ${c.vocab.length} mots comme sur la fiche, avec la recherche`,1],["vcarte","Cartes de vocabulaire",`Les ${c.vocab.length} mots, avec la prononciation`,1]);
 M.push(["quiz","Quiz à étoiles","10 questions"+(save[c.id]?" · "+"<span class='etoiles'>"+"<img class='ico i' src='img/i-etoile.webp' alt=''>".repeat(save[c.id])+"<img class='ico i off' src='img/i-etoile.webp' alt=''>".repeat(3-save[c.id])+"</span>":"")],["vf","Vrai ou faux","90 s ou sans chrono"],["match","Associer","relie les mots"],["cards","Cartes mémoire",c.cards.length>20?"20 cartes au hasard":pl(c.cards.length,"carte")]);
 if((c.trous||[]).length)M.push(["trous","Texte à trous",pl(c.trous.length,"phrase")]);
 if((c.trie||[]).length)M.push(["trie","Trie","range dans la bonne case"]);
 if((c.ordre||[]).length)M.push(["ordre","Remets dans l'ordre",pl(c.ordre.length,"suite")]);
 if(c.vocab)M.push(["vecoute","Écoute et choisis","entends le mot, trouve le sens"],["vecris","Écris le mot","en anglais, sans faute"],["vmatch","Associer le vocabulaire","anglais ↔ français"]);
 return M;
}
function cours(id){
 cur=byId(id);if(!cur)return home();save.last=id;store();
 const r=document.documentElement.style;r.setProperty("--col",cur.col);r.setProperty("--coltxt",cur.txt);
 const E=etapes(cur),sug=conseil(cur),m=coursM(cur),M=methodes(cur);
 const petits=M.filter(x=>!x[3]);if(petits.length%2)petits[petits.length-1][4]=1;
 $("#cours").innerHTML=`<div class="bar">${coursDe(cur.groupe).length>1?`<button class="back" data-mat="${cur.groupe}">${esc(GROUPES.find(g=>g[0]===cur.groupe)[1])}</button>`:`<button class="back" data-go="home">Accueil</button>`}<h2>${esc(coursDe(cur.groupe).length>1?cur.nom:GROUPES.find(g=>g[0]===cur.groupe)[1])}</h2></div>
 <div class="hero2" style="--col:${cur.col}"><span class="th ic">${iconeCours(cur)}</span><div><small>${esc(cur.mat)}</small><p>${esc(cur.sous)}</p><span class="mbar"><i style="width:${m*100}%"></i></span><span class="mt">${pc(m)} maîtrisé</span></div></div>
 <h3 class="mh">Le chemin conseillé</h3><p class="tip l">Tout est ouvert : commence où tu veux. Chaque étape est une petite leçon de 3 à 5 minutes.</p>
 <ol class="path">${E.map((e,i)=>{const pm=maitrise(partItems(cur,e.p)),md=medal(pm),is=sug&&sug.p===e.p;return`<li class="${i%2?"r":""}"><button class="node ${md}${is?" next":""}" data-lecon="${cur.id}|${e.p}"><span class="dot">${md?`<img src="img/i-${md}.webp" alt="${MEDLAB[md]}">`:i+1}</span><span class="nl"><small>${esc(e.lab)}${is?" · <b class='cons'>conseillé</b>":""}</small><b>${esc(e.titre)}</b><span class="mt">${pc(pm)}${md?" · "+MEDLAB[md]:""}</span></span></button></li>`}).join("")}
 <li class="${E.length%2?"r":""}"><button class="node fin" data-revc="${cur.id}"><span class="dot"><img class='ico i' src='img/i-revoir.webp' alt=''></span><span class="nl"><small>Pour finir</small><b>Révision du cours</b><span class="mt">10 questions, tes points faibles d'abord</span></span></button></li>
 <li class="${E.length%2?"":"r"}"><button class="node fin" data-exam="c:${cur.id}"><span class="dot"><img class='ico i' src='img/i-examen.webp' alt=''></span><span class="nl"><small>Comme le jour J</small><b>Examen du cours</b><span class="mt">${save["ex_c:"+cur.id]!=null?"Meilleure note : "+save["ex_c:"+cur.id]+"/20":"20 questions, corrigées à la fin"}</span></span></button></li></ol>
 ${animsDe(cur).length?`<h3 class="mh">En animation</h3><div class="anims">${animsDe(cur).map(k=>`<figure>${animBloc(k)}<figcaption>${esc(ANIM_TITRES[k]||"")}</figcaption></figure>`).join("")}</div>`:""}
 <h3 class="mh">Toutes les méthodes</h3><div class="modes">${M.map(x=>`<button class="mode${x[3]?" big":""}" data-mode="${x[0]}" style="${x[3]?`background:${cur.col};color:${cur.txt}`:""}${x[4]?";grid-column:1/-1":""}"><img class="ico" src="img/i-${ICM[x[0]]}.webp" alt="" onerror="this.remove()"><b>${x[1]}</b><small>${x[2]}</small></button>`).join("")}</div>
 <div class="fiche"><b>Ta fiche : ${esc(cur.fiche)}</b><small>Les questions suivent ses parties</small><ol>${cur.parts.map(p=>`<li>${esc(p)}</li>`).join("")}</ol></div>
 <details class="lex"><summary><img class='ico i' src='img/i-livre.webp' alt=''> Les mots difficiles, expliqués simplement</summary><dl>${cur.mots.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></details>`;
 show("cours");
}

/* ---------- Poser une question, quel que soit son type ----------
 fin(ok, html) est appelé une seule fois, quand elle a répondu ; html = l'explication à afficher. */
/* Voix : un fichier audio généré à l'avance (son/<nom>.mp3, liste VOIX injectée dans la page) ;
 un seul lecteur réutilisé, car l'iPhone n'autorise le son qu'à un lecteur déjà lancé par un toucher.
 Si le fichier manque ou ne joue pas : la voix intégrée du téléphone. */
const parleTel=(t,lent)=>{try{const u=new SpeechSynthesisUtterance(t.replace(/\s*\/\s*/g,", "));u.lang="en-GB";u.rate=lent?.7:.9;const v=speechSynthesis.getVoices().find(v=>/^en(-|_)GB/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const lecteur=typeof Audio!=="undefined"?new Audio():null;
const parle=(t,lent)=>{const n=typeof VOIX!=="undefined"&&VOIX[t];if(!n||!lecteur)return parleTel(t,lent);
 try{speechSynthesis.cancel()}catch(e){}
 lecteur.pause();lecteur.src="son/"+n+".mp3";lecteur.defaultPlaybackRate=lecteur.playbackRate=lent?.72:1;lecteur.preservesPitch=true;
 const p=lecteur.play();if(p&&p.catch)p.catch(()=>parleTel(t,lent))};
const voixOK=()=>(typeof VOIX!=="undefined"&&Object.keys(VOIX).length>0)||"speechSynthesis" in window;
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"'").replace(/[^a-z0-9' -]/g," ").replace(/\s+/g," ").trim();
function vocOptions(x){const V=x.c.vocab,bon=x.d[1];const o=[{t:bon,ok:true}];for(const v of shuf(V)){if(o.length>=4)break;if(!o.some(z=>z.t===v[1]))o.push({t:v[1]})}return shuf(o)}
function poser(x,box,fin){
 const c=x.c;let fait=false;const une=(ok,h)=>{if(fait)return;fait=true;fin(ok,h)};
 const choix=(opts,onPick)=>{box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(fait)return;const o=opts[b.dataset.i];box.querySelectorAll(".opt").forEach((y,i)=>{if(opts[i].ok)y.classList.add("ok")});if(!o.ok)b.classList.add("ko");onPick(o)})};
 const optsHTML=opts=>`<div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>`;
 if(x.t==="quiz"){const q=x.d,opts=shuf(q[1].map((t,i)=>({t,ok:i===0}))),sc=q[4]&&schema(q[4],c);
  box.innerHTML=`<p class="q">${esc(q[0])}</p>${sc?`<button class="hint" data-h><img class='ico i' src='img/i-indice.webp' alt=''> Un indice ? Voir le schéma</button><div class="hide" data-hi>${illC(q[4],c)}</div>`:""}${optsHTML(opts)}`;
  if(sc)box.querySelector("[data-h]").onclick=e=>{box.querySelector("[data-hi]").classList.remove("hide");e.currentTarget.classList.add("hide")};
  choix(opts,o=>{if(sc){box.querySelector("[data-h]").classList.add("hide");box.querySelector("[data-hi]").classList.add("hide")}une(o.ok,`<b>${o.ok?rnd(BRAVO):"Pas tout à fait : c'est « "+esc(q[1][0])+" »."}</b> ${esc(q[2])}${ref(q[3],c)}${whyC(q[4],c)}`)});
 }
 else if(x.t==="vf"){const[s,v,ex,p]=x.d;
  box.innerHTML=`<div class="stmt">${esc(s)}</div><div class="vf"><button style="background:var(--ok)" data-v="1">VRAI</button><button style="background:var(--ko)" data-v="0">FAUX</button></div>`;
  box.querySelectorAll(".vf button").forEach(b=>b.onclick=()=>{if(fait)return;const ok=+b.dataset.v===v;box.querySelector(".stmt").classList.add(ok?"ok":"ko");b.classList.add("sel");une(ok,`<b>${ok?"Oui !":"Non : c'est "+(v?"VRAI":"FAUX")+"."}</b> ${esc(ex)}${ref(p,c)}`)});
 }
 else if(x.t==="trous"){const[ph,bon,faux,p,ex]=x.d,[a,b]=ph.split("___"),opts=shuf([{t:bon,ok:true},...faux.map(t=>({t}))]);
  box.innerHTML=`<p class="tag">Trouve le mot qui manque</p><p class="q">${esc(a)}<span class="blank">?</span>${esc(b??"")}</p>${optsHTML(opts)}`;
  choix(opts,o=>{const bl=box.querySelector(".blank");bl.textContent=bon;bl.classList.add(o.ok?"ok":"ko");une(o.ok,`<b>${o.ok?rnd(BRAVO):"Le mot qui manque : « "+esc(bon)+" »."}</b> ${esc(ex||"")}${ref(p,c)}`)});
 }
 else if(x.t==="ordre"){const[titre,et,p,ex]=x.d,mix=shuf(et.map((t,i)=>({t,i})));let k=0,err=0;
  box.innerHTML=`<p class="tag">Remets dans l'ordre</p><p class="q">${esc(titre)}</p><p class="tip l">Touche les étapes de la première à la dernière.</p><ol class="ordre"></ol><div class="opts">${mix.map((m,j)=>`<button class="opt" data-j="${j}">${esc(m.t)}</button>`).join("")}</div><div class="ofb"></div>`;
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(fait)return;const m=mix[b.dataset.j];
   if(m.i!==k){err++;b.classList.add("bad");retour("ko");setTimeout(()=>b.classList.remove("bad"),400);box.querySelector(".ofb").textContent="Pas encore : une autre étape vient avant celle-là.";return}
   k++;b.classList.add("hide");box.querySelector(".ordre").insertAdjacentHTML("beforeend",`<li>${esc(m.t)}</li>`);box.querySelector(".ofb").textContent="";son("tap");
   if(k===et.length)une(err===0,`<b>${err===0?"Parfait, du premier coup !":"C'est dans l'ordre ! ("+pl(err,"erreur")+" en route)"}</b> ${esc(ex||"")}${ref(p,c)}`)});
 }
 else if(x.t==="trie"){const[cons,cats,els,p,ex]=x.d,L=shuf(els);let i=0,bons=0;const rates=[];
  box.innerHTML=`<p class="tag">Range dans la bonne case</p><p class="q">${esc(cons)}</p><div class="tri"><span class="tri-n"></span><div class="tri-el"></div><div class="tri-fb"></div></div><div class="tri-cats c${cats.length}">${cats.map((k,j)=>`<button class="tcat" data-j="${j}">${esc(k)}</button>`).join("")}</div>`;
  const el=box.querySelector(".tri-el"),fb=box.querySelector(".tri-fb");let lock=false;
  const step=()=>{if(i>=L.length){box.querySelector(".tri-cats").classList.add("hide");el.textContent="Terminé !";fb.textContent="";return une(bons>=Math.ceil(L.length*.8),`<b>${bons}/${L.length} bien rangés.</b> ${rates.length?"<br>À retenir : "+rates.map(([e,n])=>`« ${esc(e)} » → <b>${esc(cats[n])}</b>`).join(" · ")+"<br>":""}${esc(ex||"")}${ref(p,c)}`)}
   box.querySelector(".tri-n").textContent=`${i+1} / ${L.length}`;el.textContent=L[i][0];el.className="tri-el";fb.textContent=""};
  box.querySelectorAll(".tcat").forEach(b=>b.onclick=()=>{if(lock||fait||i>=L.length)return;lock=true;const ok=+b.dataset.j===L[i][1];
   if(ok)bons++;else rates.push(L[i]);retour(ok?"ok":"ko");el.classList.add(ok?"ok":"ko");fb.innerHTML=ok?"Oui !":`Non : c'est <b>${esc(cats[L[i][1]])}</b>`;
   setTimeout(()=>{lock=false;i++;step()},ok?500:1500)});
  step();
 }
 else if(x.t==="voc"){const[en,frm]=x.d;let mode=x.mode||"sens";if(mode==="ecoute"&&!voixOK())mode="sens";
  if(mode==="ecris"){
   box.innerHTML=`<p class="tag">Écris le mot en anglais</p><p class="q">${esc(frm)}</p><form id="vf2" class="calcrow"><input class="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Le mot en anglais" placeholder="en anglais…"></form><button class="go" id="vok">Vérifier</button><button class="hint" id="vind"><img class='ico i' src='img/i-indice.webp' alt=''> Un indice (la première lettre)</button>`;
   const inp=box.querySelector(".ans"),bonnes=en.split(/\s*[\/,]\s*/).map(norm);
   box.querySelector("#vind").onclick=e=>{e.currentTarget.textContent="Ça commence par « "+en.trim()[0]+" »"};
   const check=()=>{if(fait||!inp.value.trim())return;const v=norm(inp.value),ok=bonnes.some(b=>b===v||b.replace(/^to /,"")===v.replace(/^to /,""))||norm(en)===v;inp.disabled=true;inp.classList.add(ok?"ok":"ko");if(voixOK())parle(en);une(ok,`<b>${ok?rnd(BRAVO):"La bonne orthographe : « "+esc(en)+" »."}</b> ${esc(en)} = ${esc(frm)}${ref("voc",c)}`)};
   box.querySelector("#vok").onclick=check;box.querySelector("#vf2").onsubmit=e=>{e.preventDefault();check()};
  }else{const opts=vocOptions(x);
   box.innerHTML=`<p class="tag">${mode==="ecoute"?"Écoute, puis choisis le sens":"Que veut dire ce mot ?"}</p>${mode==="ecoute"?`<button class="say big" data-say><img class='ico i' src='img/i-son.webp' alt=''> Écouter</button><button class="say" data-slow><img class='ico i' src='img/i-tortue.webp' alt=''> Plus lentement</button>`:`<p class="q en">${esc(en)} ${voixOK()?`<button class="say" data-say aria-label="Écouter"><img class='ico i' src='img/i-son.webp' alt=''></button>`:""}</p>`}${optsHTML(opts)}`;
   const sb=box.querySelector("[data-say]");if(sb)sb.onclick=()=>parle(en);const sl=box.querySelector("[data-slow]");if(sl)sl.onclick=()=>parle(en,1);
   if(mode==="ecoute")setTimeout(()=>parle(en),250);
   choix(opts,o=>une(o.ok,`<b>${o.ok?rnd(BRAVO):"Pas tout à fait."}</b> <b>${esc(en)}</b> = ${esc(frm)}${ref("voc",c)}`));
  }
 }
}
const itemQ=x=>x.t==="trous"?x.d[0].replace("___","…"):x.t==="ordre"?"Remets dans l'ordre : "+x.d[0]:x.t==="voc"?x.d[0]+" = ?":x.d[0];
const itemBon=x=>x.t==="quiz"?x.d[1][0]:x.t==="vf"?(x.d[1]?"VRAI":"FAUX"):x.t==="trous"?x.d[1]:x.t==="ordre"?x.d[1].join(" → "):x.t==="trie"?"":x.t==="voc"?x.d[1]:"";
const itemPart=x=>x.t==="ordre"?x.d[2]:x.t==="voc"?"voc":x.d[3];
const ratesHTML=R=>R.length?`<div class="miss"><b>À revoir :</b>${R.map(x=>`<div><b>${esc(itemQ(x))}</b>${itemBon(x)?`<br>→ ${esc(itemBon(x))}`:""}${ref(itemPart(x),x.c)}</div>`).join("")}</div>`:"";

/* ---------- Une série de questions (leçon, révision, méthode) ---------- */
function serie({items,multi=false,pourquoi=false,fin}){
 let n=0,score=0;const rates=[];
 const draw=()=>{
  if(n>=items.length)return fin(score,items.length,rates);
  const x=items[n];
  $("#stage").innerHTML=`${head(n,items.length,score)}${multi?`<span class="tag">${esc(x.c.mat)}</span>`:""}${pourquoi?`<p class="tag raison">${raisonRevoir(x.k)}</p>`:""}<div id="qbox"></div><div id="after"></div>`;
  poser(x,$("#qbox"),(ok,html)=>{compte(ok,x.k);if(ok)score++;else rates.push(x);
   $("#after").innerHTML=`<div class="expl ${ok?"bon":"rate"}">${html}${ok?ligneSansPiece():""}</div><button class="go" id="next">${n+1<items.length?"Suivant":"Voir le résultat"}</button>`;
   $("#next").onclick=()=>{n++;draw();window.scrollTo(0,0)};showAfter()});
 };
 draw();
}
const msgScore=(s,t)=>s===t?"Parfait, bravo !":s>=t*.8?"Très bien !":s>=t*.5?"Bien, continue comme ça !":"Pas grave : chaque erreur t'aide à retenir.";
function finStd(s,t,R,{again,retour="cours",extra=""}){
 son(s>=t*.5?"fin":"tap");
 $("#stage").innerHTML=`<div class="end"><div class="big pop">${s}/${t}</div><p><b>${msgScore(s,t)}</b></p>${extra}${objectifMini()}${ratesHTML(R)}<button class="go" id="again">Recommencer</button><button class="go alt" data-go="${retour}">${retour==="home"?"Retour à l'accueil":retour==="revoir"?"Retour à « À revoir »":"Retour au cours"}</button></div>`;
 $("#again").onclick=again;window.scrollTo(0,0);
}
function objectifMini(){const g=save.goal||20,n=jour(),on=flammeOn();return`<div class="today mini">${anneau(Math.min(1,n/g),on)}<div><small>Objectif du jour</small><b>${on?"Flamme allumée !":Math.min(n,g)+" / "+g}</b></div></div>`}

/* ---------- Une leçon = une étape du chemin ---------- */
function lecon(id,p){
 cur=byId(id);save.last=id;store();
 const e=etapes(cur).find(z=>String(z.p)===String(p));if(!e)return cours(id);
 p=e.p;playShell(e.lab,"cours");
 const avant=maitrise(partItems(cur,p));let items,intro;
 if(typeof p==="string"){
  const L=partItems(cur,p);items=faibles(L).slice(0,10).map((x,i)=>({...x,mode:["sens","ecoute","ecris"][i%3]}));
  intro=`<p class="tip l">Lis les mots (touche <img class='ico i' src='img/i-son.webp' alt=''> pour les entendre), puis entraîne-toi.</p><div class="vlist">${L.map(x=>`<div><b>${esc(x.d[0])}</b>${voixOK()?`<button class="say" data-parle="${esc(x.d[0])}" aria-label="Écouter"><img class='ico i' src='img/i-son.webp' alt=''></button>`:""}<span>${esc(x.d[1])}</span></div>`).join("")}</div>`;
 }else{
  /* une grosse partie (plus de 22 questions, ex. CPV partie 8 : 42) a des leçons deux fois plus longues */
  const L=partItems(cur,p),f=t=>faibles(L.filter(x=>x.t===t)),g=Math.min(2,Math.max(1,Math.round(L.length/15)));
  items=shuf([...f("quiz").slice(0,4*g),...f("vf").slice(0,2*g),...f("trous").slice(0,2*g)]).concat(faibles(L.filter(x=>x.t==="ordre"||x.t==="trie")).slice(0,g));
  /* « À retenir » : 3 cartes de la partie, tirées au hasard (toutes finissent par passer), sans répéter une image */
  const K=shuf(cur.cards.filter(k=>partOf(k[2])===p)).slice(0,3),vus=new Set();
  intro=K.length?`<div class="retiens">${K.map(k=>`<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span>${k[3]&&!vus.has(k[3])&&vus.add(k[3])?illC(k[3],cur):""}</div>`).join("")}</div>`:"";
 }
 $("#stage").innerHTML=`<p class="tag">${esc(cur.mat)}</p><h2 class="lt">${esc(e.titre)}</h2>${intro?`<h3 class="mh">À retenir</h3>${intro}`:""}<button class="go" id="goL">C'est parti : ${pl(items.length,"question")}</button>${ref(typeof p==="string"?"voc":p)}`;
 $$("[data-parle]").forEach(b=>b.onclick=()=>parle(b.dataset.parle));
 $("#goL").onclick=()=>serie({items,fin:(s,t,R)=>{
  const apres=maitrise(partItems(cur,p)),md=medal(apres),mdA=medal(avant),E=etapes(cur),nx=E[E.findIndex(z=>z.p===p)+1];
  son("fin");if(md&&md!==mdA)vibre("fin");
  $("#stage").innerHTML=`<div class="end"><div class="big pop">${s}/${t}</div><p><b>${msgScore(s,t)}</b></p>
   <div class="gain"><small>${esc(e.lab)} : maîtrise</small><span class="mbar"><i id="gainBar" style="width:${avant*100}%"></i></span><span class="mt">${pc(avant)} → <b>${pc(apres)}</b>${md&&md!==mdA?` · <span class="med ${md}">Médaille ${MEDLAB[md]} !</span>`:""}</span></div>
   ${objectifMini()}${ratesHTML(R)}
   ${nx?`<button class="go" data-lecon="${cur.id}|${nx.p}">Étape suivante : ${esc(nx.lab)}</button>`:`<button class="go" data-revc="${cur.id}">Révision du cours</button>`}<button class="go alt" id="again">Refaire cette leçon</button><button class="go alt" data-go="cours">Retour au cours</button></div>`;
  $("#again").onclick=()=>lecon(id,p);window.scrollTo(0,0);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=$("#gainBar");if(b)b.style.width=apres*100+"%"}));
 }});
}

/* ---------- Révisions ---------- */
function revoirView(){
 const D=dues(),par=COURS.map(c=>({c,n:D.filter(x=>x.c===c).length})).filter(z=>z.n),nErr=D.filter(x=>!save.m[x.k]).length;
 $("#revoir").innerHTML=`<h2 class="vt">À revoir</h2><p class="tip l">Seulement les questions que tu as ratées${D.length?` : <b>${nErr} à corriger</b>, et <b>${D.length-nErr} à vérifier</b>`:""}. Une fois réussie, une question revient vérifier 1, puis 3, puis 7 jours après. Ensuite, elle est acquise.</p>
 ${D.length?`<button class="go big2" data-rev="all"><img class='ico i' src='img/i-revoir.webp' alt=''> Réviser maintenant<small>${pl(Math.min(10,D.length),"question")} sur ${D.length}, ${nErr?"tes erreurs d'abord":"tous cours mélangés"}</small></button><div class="chaps">${par.map(({c,n})=>`<button class="chap" data-rev="${c.id}" style="--col:${c.col}"><span class="th ic">${iconeCours(c)}</span><span class="ci"><small>${esc(c.mat)}</small><b>${esc(c.nom)}</b><span class="best">${pl(n,"question")} à revoir</span></span></button>`).join("")}</div>`
 :`<div class="vide">${flammeSVG(64,flammeOn())}<p><b>Rien à revoir pour l'instant.</b></p><p class="tip">Fais une leçon : les questions ratées viendront ici.</p><button class="go" data-tab="home">Choisir une leçon</button></div>`}`;
 show("revoir");
}
function reviser(id){
 const D=dues().filter(x=>id==="all"||x.c.id===id);if(!D.length)return revoirView();
 if(id!=="all")cur=byId(id);
 playShell("Révision","revoir");
 /* les erreurs d'abord, puis les vérifications */
 const items=[...shuf(D.filter(x=>!save.m[x.k])),...shuf(D.filter(x=>save.m[x.k]))].slice(0,10).map(x=>x.t==="voc"?{...x,mode:"sens"}:x);
 serie({items,multi:id==="all",pourquoi:true,fin:(s,t,R)=>finStd(s,t,R,{again:()=>reviser(id),retour:"revoir"})});
}
function revCours(id){
 cur=byId(id);playShell("Révision du cours","cours");
 const items=faibles(itemsOf(cur)).slice(0,10).map(x=>x.t==="voc"?{...x,mode:"sens"}:x);
 serie({items:shuf(items),fin:(s,t,R)=>finStd(s,t,R,{again:()=>revCours(id)})});
}

/* ---------- Les méthodes d'un cours ---------- */
function startMode(k){
 const c=cur,I=itemsOf(c),T={quiz:"Quiz",vf:"Vrai ou faux",match:"Associer",cards:"Cartes mémoire",trous:"Texte à trous",trie:"Trie",ordre:"Remets dans l'ordre",coin:"Coin calculs",calcl:"Calculs",vcarte:"Cartes de vocabulaire",vecoute:"Écoute et choisis",vecris:"Écris le mot",vmatch:"Associer le vocabulaire",lexique:"Tout le vocabulaire"};
 playShell(T[k],"cours");
 const run=(t,nb,extra={})=>serie({items:shuf(I.filter(x=>x.t===t)).slice(0,nb).map(x=>({...x,...extra})),fin:(s,tt,R)=>finStd(s,tt,R,{again:()=>startMode(k)})});
 if(k==="quiz")return serie({items:shuf(I.filter(x=>x.t==="quiz")).slice(0,10),fin:(s,t,R)=>{const st=s>=8?3:s>=6?2:s>=4?1:0;const nv=st>(save[c.id]||0);if(nv){save[c.id]=st;store()}finStd(s,t,R,{again:()=>startMode("quiz"),extra:`<div class="stars">${"★".repeat(st)+"☆".repeat(3-st)}</div>${nv?"<p><b>Nouveau record !</b></p>":""}`})}});
 if(k==="vf")return jeuVF();
 if(k==="match")return jeuMatch(c.pairs);
 if(k==="cards")return jeuCartes(shuf(c.cards).slice(0,20));/* par paquets de 20 (CPV : 45 cartes) */
 if(k==="trous")return run("trous",10);
 if(k==="trie")return run("trie",4);
 if(k==="ordre")return run("ordre",5);
 if(k==="coin")return calcHub();
 if(k==="calcl")return jeuCalc(c);
 if(k==="vcarte")return jeuCartes(c.vocab.map(([en,f])=>[en,f,"voc"]),true);
 if(k==="vecoute")return run("voc",10,{mode:"ecoute"});
 if(k==="vecris")return run("voc",10,{mode:"ecris"});
 if(k==="vmatch")return jeuMatch(c.vocab);
 if(k==="lexique")return lexique(c);
}

/* Animations d'un cours : celles dont la clé apparaît dans ses données (questions, cartes…) */
const animsDe=c=>{if(typeof ANIMS==="undefined")return[];const t=JSON.stringify(c,(k,v)=>k[0]==="_"?undefined:v);return ANIMS.filter(k=>t.includes('"'+k+'"'))};

/* Tout le vocabulaire, de A à Z comme à la fin de la fiche (sans compter a, an, the, to devant),
 avec une recherche qui ignore les accents et les majuscules, en anglais comme en français. */
const sansAccent=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const cleAZ=en=>sansAccent(en).replace(/^(a|an|the|to)\s+/,"").replace(/[^a-z0-9 ]/g,"").trim();
function lexique(c){
 const V=c.vocab.map(([en,f],i)=>({en,f,k:cleAZ(en),n:sansAccent(en+" | "+f)})).sort((a,b)=>a.k.localeCompare(b.k));
 const lettres=[...new Set(V.map(v=>v.k[0].toUpperCase()))];
 $("#stage").innerHTML=`<div class="lexhaut"><input type="search" class="ans cherche" id="cherche" placeholder="Mot anglais ou français" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" aria-label="Chercher un mot"><div class="abc">${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l=>`<button type="button" data-l="${l}"${lettres.includes(l)?"":" disabled"}>${l}</button>`).join("")}</div><p class="tip l" id="nb"></p></div><div id="lexL"></div>`;
 const marque=(t,q)=>{if(!q)return esc(t);const n=sansAccent(t),i=n.indexOf(q);return i<0?esc(t):esc(t.slice(0,i))+"<mark>"+esc(t.slice(i,i+q.length))+"</mark>"+esc(t.slice(i+q.length))};
 const dessine=()=>{
  const q=sansAccent($("#cherche").value.trim()),L=q?V.filter(v=>v.n.includes(q)):V;
  $("#nb").textContent=q?(L.length?pl(L.length,"mot")+" trouvé"+(L.length>1?"s":""):"Aucun mot ne correspond. Essaie le début du mot, ou en français."):pl(V.length,"mot")+", rangés comme sur la fiche";
  let h="",l0="";
  for(const v of L){const l=v.k[0].toUpperCase();if(!q&&l!==l0){h+=`<h3 class="mh lettre" id="lx-${l}">${l}</h3>`;l0=l}
   h+=`<div><b>${marque(v.en,q)}</b>${voixOK()?`<button class="say" data-parle="${esc(v.en)}" aria-label="Écouter"><img class='ico i' src='img/i-son.webp' alt=''></button>`:""}<span>${marque(v.f,q)}</span></div>`}
  $("#lexL").className="vlist";$("#lexL").innerHTML=h;
  $(".abc").classList.toggle("hide",!!q);
 };
 dessine();
 /* l'en-tête de recherche se colle sous le bandeau : on mesure leurs hauteurs pour les sauts A → Z */
 const r=document.documentElement.style,hb=$(".top").getBoundingClientRect().height;
 r.setProperty("--haut-bandeau",hb+"px");r.setProperty("--lex-marge",(hb+$(".lexhaut").getBoundingClientRect().height+8)+"px");
 $("#cherche").oninput=dessine;
 $(".abc").onclick=e=>{const b=e.target.closest("[data-l]");if(!b)return;const t=$("#lx-"+b.dataset.l);if(t)t.scrollIntoView({behavior:calm?"auto":"smooth"})};
 $("#lexL").onclick=e=>{const b=e.target.closest("[data-parle]");if(b)parle(b.dataset.parle)};
}

/* Vrai ou faux : 90 secondes ou sans chrono */
function jeuVF(mode){
 clearInterval(tick);const c=cur,key=s=>`${c.id}:v:${c.vf.indexOf(s)}`;
 if(!mode){$("#stage").innerHTML=`<p class="q">Comment veux-tu jouer ?</p><div class="choice"><button class="go" id="vfT"><img class='ico i' src='img/i-chrono.webp' alt=''> 90 secondes<small>réponds vite, ton record est gardé</small></button><button class="go alt" id="vfL"><img class='ico i' src='img/i-tortue.webp' alt=''> Sans chrono<small>${c.vf.length>20?"20 phrases au hasard":pl(c.vf.length,"phrase")}, à ton rythme, avec l'explication à chaque fois</small></button></div>`;$("#vfT").onclick=()=>jeuVF("t");$("#vfL").onclick=()=>jeuVF("libre");return}
 const timed=mode==="t";let pool=timed?shuf(c.vf):shuf(c.vf).slice(0,20),i=0,score=0,t=90,lock=false;const wrong=[];/* sans chrono : 20 phrases au plus, « Rejouer » en tire 20 autres */
 $("#stage").innerHTML=`<div class="top3">${timed?`<span class="timer" id="tm">90</span>`:`<span style="align-self:center">Phrase <b id="nb">1</b>/${pool.length}</span>`}<span style="align-self:center">Score : <b id="sc">0</b></span></div><div class="stmt" id="st"></div><div class="vf"><button style="background:var(--ok)" data-v="1">VRAI</button><button style="background:var(--ko)" data-v="0">FAUX</button></div><div class="fb" id="fb"></div><div id="after"></div>`;
 const put=()=>{if(i>=pool.length){if(!timed)return end();pool=shuf(c.vf);i=0}$("#st").textContent=pool[i][0];$("#st").className="stmt";$("#fb").innerHTML="";$("#after").innerHTML="";if($("#nb"))$("#nb").textContent=i+1;lock=false};
 const end=()=>{clearInterval(tick);let rec="";if(timed){if(score>(save["vf_"+c.id]||0)){save["vf_"+c.id]=score;store();rec="<p><b>Nouveau record !</b></p>"}else rec=`<p class="tip">Ton record : ${save["vf_"+c.id]}</p>`}
  son("fin");$("#stage").innerHTML=`<div class="end"><div class="big pop">${score}${timed?"":"/"+pool.length}</div><p>${timed?"bonnes réponses en 90 secondes":"bonnes réponses"}</p>${rec}${objectifMini()}${wrong.length?`<div class="miss"><b>Tes erreurs :</b>${wrong.map(w=>`<div><b>${esc(w[0])}</b><br>→ ${w[1]?"VRAI":"FAUX"} : ${esc(w[2])}${ref(w[3])}</div>`).join("")}</div>`:""}<button class="go" id="again">Rejouer</button><button class="go alt" data-go="cours">Retour au cours</button></div>`;$("#again").onclick=()=>jeuVF()};
 put();
 if(timed)tick=setInterval(()=>{if(!$("#tm")){clearInterval(tick);return}t--;$("#tm").textContent=t;if(t<=0)end()},1000);
 $$(".vf button").forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const s=pool[i],ok=(+b.dataset.v)===s[1];compte(ok,key(s));
  if(ok){score++;$("#sc").textContent=score}else if(!wrong.includes(s))wrong.push(s);
  $("#st").className="stmt "+(ok?"ok":"ko");
  if(timed){if(!ok)$("#fb").innerHTML=`Non : c'est <b>${s[1]?"VRAI":"FAUX"}</b>. ${esc(s[2])}`;setTimeout(()=>{if($("#st")){i++;put()}},ok?400:2600)}
  else{$("#fb").innerHTML=`<b>${ok?"Oui !":"Non : c'est "+(s[1]?"VRAI":"FAUX")+"."}</b> ${esc(s[2])}${ref(s[3])}${ok?ligneSansPiece():""}`;$("#after").innerHTML=`<button class="go" id="next">${i+1<pool.length?"Phrase suivante":"Voir mon score"}</button>`;$("#next").onclick=()=>{i++;put();window.scrollTo(0,0)};showAfter()}});
}

/* Associer : 6 paires à relier */
function jeuMatch(all){
 const ps=shuf(all).slice(0,6),rateM=new Set();let sel=null,done=0,errs=0;
 const cleVoc=p=>all===cur.vocab?`${cur.id}:w:${cur.vocab.indexOf(p)}`:null;/* un mot trouvé sans erreur compte comme réussi */
 const L=shuf(ps.map((p,i)=>({t:p[0],i}))),R=shuf(ps.map((p,i)=>({t:p[1],i})));
 $("#stage").innerHTML=`<p class="tip" style="margin-top:0">Touche un mot, puis ce qui va avec. Erreurs : <b id="er">0</b></p><div class="match"><div class="col">${L.map(x=>`<button class="tile" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div><div class="col">${R.map(x=>`<button class="tile" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div></div><div id="after"></div>`;
 $$(".tile").forEach(b=>b.onclick=()=>{
  if(b.classList.contains("done"))return;
  if(!sel||sel.dataset.s===b.dataset.s){if(sel)sel.classList.remove("sel");sel=b;b.classList.add("sel");if(cur.vocab&&b.dataset.s==="L"&&voixOK()&&all===cur.vocab)parle(b.textContent);return}
  if(sel.dataset.i===b.dataset.i){const ip=+b.dataset.i;sel.classList.remove("sel");sel.classList.add("done");b.classList.add("done");done++;sel=null;compte(true,rateM.has(ip)?null:cleVoc(ps[ip]),false,"m:"+cur.id+":"+ps[ip][0]);
   if(done===ps.length){const k="match_"+cur.id+(all===cur.vocab?"_voc":""),rec=save[k]==null||errs<save[k];if(rec){save[k]=errs;store()}son("fin");
    $("#after").innerHTML=`<div class="end"><div class="big pop">${errs===0?"Parfait !":pl(errs,"erreur")}</div>${rec?"<p><b>Nouveau record !</b></p>":`<p class="tip">Ton record : ${pl(save[k],"erreur")}</p>`}${objectifMini()}<button class="go" id="again">Rejouer (d'autres mots)</button><button class="go alt" data-go="cours">Retour au cours</button></div>`;$("#again").onclick=()=>jeuMatch(all);showAfter()}}
  else{errs++;rateM.add(+(sel.dataset.s==="L"?sel:b).dataset.i);compte(false);$("#er").textContent=errs;const a=sel;[a,b].forEach(x=>{x.classList.add("bad");setTimeout(()=>x.classList.remove("bad","sel"),400)});sel=null}
 });
}

/* Cartes mémoire : on retourne, puis « Je savais » ou « À revoir » */
function jeuCartes(list,voix=false){
 let deck=shuf(list),i=0;const again=[];
 const draw=()=>{
  if(i>=deck.length){const su=deck.length-again.length;son("fin");
   $("#stage").innerHTML=`<div class="end"><div class="big pop">${su}/${deck.length}</div><p>cartes sues</p>${objectifMini()}${again.length?`<button class="go" id="rev">Revoir les ${again.length} à revoir</button>`:"<p>Tout est su, bravo !</p>"}<button class="go alt" id="all">Recommencer tout</button><button class="go alt" data-go="cours">Retour au cours</button></div>`;
   if(again.length)$("#rev").onclick=()=>jeuCartes(again.slice(),voix);$("#all").onclick=()=>jeuCartes(list,voix);return}
  const k=deck[i];
  $("#stage").innerHTML=`<div class="top3"><span>Carte ${i+1}/${deck.length}</span><span>${again.length} à revoir</span></div><div class="prog"><i style="width:${i/deck.length*100}%"></i></div><div class="flip"><div class="fc" id="fc" role="button" tabindex="0" aria-label="Retourner la carte"><div class="f">${esc(k[0])}${voix&&voixOK()?`<button class="say" id="sayc" aria-label="Écouter"><img class='ico i' src='img/i-son.webp' alt=''></button>`:""}</div><div class="b">${k[3]?(schema(k[3])?schema(k[3])():""):""}<span>${esc(k[1])}</span>${ref(k[2])}</div></div></div><p class="tip">Touche la carte pour la retourner</p><div class="two"><button class="go alt" id="no">À revoir</button><button class="go" id="yes" style="background:var(--ok)">Je savais <img class='ico i' src='img/i-coche.webp' alt=''></button></div>`;
  const fc=$("#fc");fc.onclick=()=>{fc.classList.toggle("on");son("tap")};fc.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();fc.classList.toggle("on")}};
  if(voix&&$("#sayc")){$("#sayc").onclick=e=>{e.stopPropagation();parle(k[0])};setTimeout(()=>parle(k[0]),200)}
  const cle="c:"+cur.id+":"+(Array.isArray(k)?k[0]:k),iv=k[2]==="voc"?cur.vocab.findIndex(v=>v[0]===k[0]):-1,kv=iv<0?null:`${cur.id}:w:${iv}`;
  $("#yes").onclick=()=>{compte(true,kv,false,cle);i++;draw()};$("#no").onclick=()=>{compte(false,kv);again.push(k);i++;draw()};
 };
 draw();
}

/* Calculs d'un cours (techno) : nombres tirés au hasard, indice, calculatrice */
function jeuCalc(c,tot=6){
 const G=shuf(gensOf(c));let n=0,score=0;const miss=[];
 const draw=()=>{
  if(n>=tot){son("fin");const k="calc_"+c.id,nv=score>(save[k]||0);if(nv){save[k]=score;store()}
   $("#stage").innerHTML=`<div class="end"><div class="big pop">${score}/${tot}</div><p>calculs justes (à 2 % près)</p>${nv?"<p><b>Nouveau record !</b></p>":""}${objectifMini()}${miss.length?`<div class="miss"><b>À revoir :</b>${miss.map(q=>`<div><b>${esc(q.q)}</b><br>→ ${esc(q.sol)}${ref(q.part,c)}</div>`).join("")}</div>`:""}<button class="go" id="again">Nouveaux calculs</button><button class="go alt" data-go="cours">Retour au cours</button></div>`;$("#again").onclick=()=>jeuCalc(c,tot);window.scrollTo(0,0);return}
  const q=G[n%G.length]();
  $("#stage").innerHTML=`${head(n,tot,score)}${q.ill?illC(q.ill,c):""}<p class="q">${esc(q.q)}</p><form class="calc" id="cf">${calcRow(q.unit)}<div class="two"><button type="button" class="go alt" id="hintC"><img class='ico i' src='img/i-indice.webp' alt=''> Indice</button><button class="go" type="submit">Vérifier</button></div></form>${padHTML()}<div class="expl hide" id="hintBox"><b>La formule :</b> ${esc(q.hint)}${ref(q.part,c)}</div><div id="after"></div>`;
  wirePm($("#cf"));wirePad();$("#hintC").onclick=()=>$("#hintBox").classList.toggle("hide");
  $("#cf").onsubmit=e=>{e.preventDefault();if($("#next"))return $("#next").click();const v=readNum($("#cf .ans").value);
   if(isNaN(v)){$("#after").innerHTML=`<div class="expl">Écris un nombre (avec une virgule si besoin).</div>`;return}
   const ok=near(v,q.ans);compte(ok);/* nombres tirés au hasard : pas de limite de pièces (règle de la boutique) */if(ok)score++;else miss.push(q);
   let tip="";if(!ok){tip=calcTip(q,v);const tr=(q.traps||[]).find(z=>near(v,z.v));if(!tip&&tr)tip="Ta réponse : on la trouve si on a "+tr.why+"."}
   $("#after").innerHTML=`<div class="expl ${ok?"bon":"rate"}"><b>${ok?"Juste !":"Pas tout à fait."}</b> ${tip?esc(tip)+"<br>":""}Réponse : ${esc(withU(q.ans,q.unit))}<br>${esc(q.sol)}${ref(q.part,c)}</div><button class="go" id="next">${n+1<tot?"Suivant":"Voir mon score"}</button>`;
   if($("#pad"))$("#pad").classList.add("hide");$("#next").onclick=()=>{n++;draw();window.scrollTo(0,0)};showAfter()};
 };
 draw();
}

/* ---------- Examens blancs : 20 questions, aucune correction avant la fin ---------- */
function examen(scope){
 const L=scope==="all"?COURS:scope.startsWith("c:")?[byId(scope.slice(2))]:COURS.filter(c=>c.groupe===scope);
 const seul=L.length===1,nom=scope==="all"?"Tout mélangé":seul?L[0].nom:GROUPES.find(g=>g[0]===scope)[1];
 cur=seul?L[0]:null;playShell("Examen : "+nom,seul?"cours":"home");
 /* 17/12/2026, avec 18 cours : chaque cours a sa chance (celui qui reçoit une question de moins est tiré au hasard),
  un cours qui n'a qu'une question peut aussi tomber sur un vrai ou faux (arrondi au hasard),
  un cours trop court est complété par les autres questions, et il y a toujours 2 calculs quand il y en a. */
 const EX=["quiz","vf","trous","voc"],gens=shuf(L.flatMap(c=>gensOf(c).map(g=>({c,g})))),nCalc=gens.length?2:0,reste=20-nCalc;
 const it=[],pris=new Set(),prend=x=>{pris.add(x.k);it.push(x.t==="voc"?{...x,mode:"sens"}:{...x})};/* une copie : la réponse donnée ne doit pas rester sur la question en mémoire */
 const arr=x=>Math.floor(x+Math.random());
 const quota=new Map(shuf(L).map((c,i)=>[c,Math.floor(reste/L.length)+(i<reste%L.length?1:0)]));
 L.forEach(c=>{const I=itemsOf(c).filter(x=>EX.includes(x.t)),q=quota.get(c);if(!q)return;
  const pick=(t,n)=>shuf(I.filter(x=>x.t===t&&!pris.has(x.k))).slice(0,n);
  const sel=shuf([...pick("vf",arr(q*.3)),...pick("trous",arr(q*.15)),...(c.vocab?pick("voc",arr(q*.2)):[])]).slice(0,q);
  sel.forEach(prend);pick("quiz",q-sel.length).forEach(prend)});
 if(it.length<reste)shuf(L.flatMap(c=>itemsOf(c).filter(x=>EX.includes(x.t)&&!pris.has(x.k)))).slice(0,reste-it.length).forEach(prend);
 it.forEach(x=>x.opts=x.t==="quiz"?shuf(x.d[1].map((t,i)=>({t,ok:i===0}))):x.t==="trous"?shuf([{t:x.d[1],ok:true},...x.d[2].map(t=>({t}))]):x.t==="voc"?vocOptions(x):null);
 for(let i=0;i<nCalc;i++){const{c,g}=gens[i%gens.length];it.push({c,t:"calc",q:g()})}
 const list=shuf(it),t0=Date.now();let n=0;
 const mmss=()=>{const s=Math.floor((Date.now()-t0)/1000);return Math.floor(s/60)+" min "+String(s%60).padStart(2,"0")};
 tick=setInterval(()=>{if($("#chrono"))$("#chrono").textContent=mmss()},1000);
 const draw=()=>{
  if(n>=list.length)return finir();
  const x=list[n];let body="";
  if(x.opts)body=`<p class="q">${x.t==="trous"?esc(x.d[0]).replace("___",'<span class="blank">?</span>'):x.t==="voc"?"Que veut dire « "+esc(x.d[0])+" » ?":esc(x.d[0])}</p><div class="opts">${x.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>`;
  if(x.t==="vf")body=`<div class="stmt">${esc(x.d[0])}</div><div class="vf"><button style="background:var(--ok)" data-v="1">VRAI</button><button style="background:var(--ko)" data-v="0">FAUX</button></div>`;
  if(x.t==="calc")body=`<p class="q">${esc(x.q.q)}</p><form id="cf">${calcRow(x.q.unit)}</form>${padHTML()}<p class="tip">Calculatrice autorisée.</p>`;
  $("#stage").innerHTML=`<div class="top3"><span>Question ${n+1}/${list.length}</span><span class="chrono" id="chrono">${mmss()}</span></div><div class="prog"><i style="width:${n/list.length*100}%"></i></div>${seul?"":`<span class="tag">${esc(x.c.mat)}</span>`}${body}<button class="go" id="nextQ" disabled>${n+1<list.length?"Question suivante":"Terminer l'examen"}</button><button class="go alt" id="skip">Je ne sais pas, je passe</button>`;
  const nx=$("#nextQ");
  if(x.opts)$$(".opt").forEach(b=>b.onclick=()=>{$$(".opt").forEach(o=>o.classList.remove("sel"));b.classList.add("sel");x.a=+b.dataset.i;nx.disabled=false;son("tap")});
  if(x.t==="vf")$$(".vf button").forEach(b=>b.onclick=()=>{$$(".vf button").forEach(o=>o.classList.remove("sel"));b.classList.add("sel");x.a=+b.dataset.v;nx.disabled=false;son("tap")});
  if(x.t==="calc"){wirePm($("#cf"));wirePad();const inp=$("#cf .ans");inp.oninput=()=>{x.a=inp.value;nx.disabled=isNaN(readNum(inp.value))};$("#cf").onsubmit=e=>{e.preventDefault();if(!nx.disabled)nx.click()}}
  nx.onclick=()=>{n++;draw();window.scrollTo(0,0)};$("#skip").onclick=()=>{delete x.a;n++;draw();window.scrollTo(0,0)};
 };
 const finir=()=>{
  clearInterval(tick);const duree=mmss(),per=new Map(L.map(c=>[c,{ok:0,tot:0}]));let sur20=0;const errs=[];
  const gains=[];
  /* le temps de l'examen compte comme temps de révision (au plus 1 min 30 par question) */
  save.temps=(save.temps||0)+Math.min((Date.now()-t0)/1000,list.length*90);derniereRep=Date.now();
  for(const x of list){let ok=false,tienne="(pas de réponse)",bon="",ex="",part;
   if(x.opts){ok=x.a!=null&&x.opts[x.a].ok;if(x.a!=null)tienne=x.opts[x.a].t;bon=x.opts.find(o=>o.ok).t;ex=x.t==="quiz"?x.d[2]:x.t==="trous"?x.d[4]||"":x.d[0]+" = "+x.d[1];part=itemPart(x)}
   if(x.t==="vf"){ok=x.a!=null&&x.a===x.d[1];if(x.a!=null)tienne=x.a?"VRAI":"FAUX";bon=x.d[1]?"VRAI":"FAUX";ex=x.d[2];part=x.d[3]}
   if(x.t==="calc"){const v=readNum(x.a);ok=!isNaN(v)&&near(v,x.q.ans);if(x.a!=null&&x.a!=="")tienne=x.a+" "+x.q.unit;bon=withU(x.q.ans,x.q.unit);const tip=ok||isNaN(v)?"":calcTip(x.q,v);ex=(tip?tip+" ":"")+x.q.sol;part=x.q.part}
   if(x.k)note(x.k,ok);/* la maîtrise suit aussi l'examen */
   gains.push([ok,x.k||null]);
   const r=per.get(x.c);r.tot++;if(ok){r.ok++;sur20++}else errs.push({x,tienne,bon,ex,part});
  }
  if(list.length!==20)sur20=Math.round(sur20*20/list.length);/* examen plus court (cours peu fourni) : la note reste sur 20 */
  /* les 20 réponses comptent pour l'objectif du jour (sans 20 sons d'un coup) ; seules les bonnes rapportent une pièce */
  lotPieces={n:0};let sansPiece=0;for(const[ok,cle]of gains){compte(ok,null,true,cle);if(refusPiece)sansPiece++}const gainEx=lotPieces.n;lotPieces=null;if(gainEx&&onPieces)onPieces(gainEx);
  const k="ex_"+scope,rec=save[k]==null||sur20>save[k];if(rec){save[k]=sur20;store()}
  son("fin");vibre("fin");
  const msg=sur20>=16?"Excellent, tu es prête !":sur20>=12?"Très bien, encore quelques points à revoir.":sur20>=10?"C'est la moyenne : regarde tes erreurs, elles te disent quoi relire.":"Pas grave : chaque erreur ci-dessous te dit exactement quoi relire dans ta fiche.";
  const q=x=>x.t==="calc"?x.q.q:x.t==="voc"?"Que veut dire « "+x.d[0]+" » ?":x.t==="trous"?x.d[0].replace("___","…"):x.d[0];
  $("#stage").innerHTML=`<div class="end"><div class="big pop">${sur20}/20</div><p><b>${msg}</b></p><p class="tip">Temps : ${duree}${rec?" · Nouveau record !":" · Meilleure note : "+save[k]+"/20"}${gainEx?` · +${pl(gainEx,"pièce")}`:""}</p>${sansPiece?`<p class="sanspiece c"><img src="img/i-piece.webp" alt=""><span>${sansPiece>1?sansPiece+" bonnes réponses n'ont":"Une bonne réponse n'a"} rien rapporté : ${sansPiece>1?"ces questions":"cette question"} t'avai${sansPiece>1?"ent":"t"} déjà donné 3 pièces dans l'heure.</span></p>`:""}
   ${seul?"":`<div class="chb">${[...per].filter(([,r])=>r.tot).map(([c,r])=>`<div class="row"><span><span>${esc(c.mat)}</span><span>${r.ok}/${r.tot}</span></span><div class="bar2"><i style="width:${r.ok/r.tot*100}%;background:${c.col}"></i></div></div>`).join("")}</div>`}
   ${objectifMini()}
   ${errs.length?`<div class="miss"><b>La correction de tes erreurs :</b>${errs.map(e=>`<div><b>${esc(q(e.x))}</b><br><span class="yours">Ta réponse : ${esc(e.tienne)}</span><br><span class="good">Bonne réponse : ${esc(e.bon)}</span><br>${esc(e.ex)}${ref(e.part,e.x.c)}</div>`).join("")}</div>`:"<p>Aucune erreur, bravo !</p>"}
   <button class="go" id="again">Nouvel examen</button><button class="go alt" data-go="${seul?"cours":"home"}">${seul?"Retour au cours":"Retour à l'accueil"}</button></div>`;
  $("#again").onclick=()=>examen(scope);window.scrollTo(0,0);
 };
 draw();
}

/* ---------- Progrès et réglages ---------- */
function progres(){
 majFlamme();const s=save.streak,on=flammeOn(),g=save.goal||20,t=today(),faits=new Set(save.faits||[]),gels=new Set(s.gelDays||[]);
 const lundi=t-((new Date().getDay()+6)%7)-21,jours=[];for(let d=lundi;d<lundi+28;d++)jours.push(d);
 const total=Object.values(save.hist).reduce((a,b)=>a+b,0),semaine=jours.slice(21).reduce((a,d)=>a+(save.hist[numDay(d)]||0),0);
 $("#progres").innerHTML=`<h2 class="vt">Progrès</h2>
 <div class="streak">${flammeSVG(72,on)}<div><b>${pl(s.n,"jour")} d'affilée</b><span>Record : ${pl(s.best||0,"jour")}</span><span><img class='ico i' src='img/i-gel.webp' alt=''> ${s.gels}/2 gel${s.gels>1?"s":""} : ${s.gels>1?"ils protègent":s.gels?"il protège":""}${s.gels?" ta série si tu rates un jour.":"tu en reçois un chaque semaine."}</span></div></div>
 <div class="cal"><div class="calh">${["L","M","M","J","V","S","D"].map(j=>`<span>${j}</span>`).join("")}</div><div class="calg">${jours.map(d=>{const k=numDay(d),st=d>t?"futur":faits.has(k)?"fait":gels.has(k)?"gel":save.hist[k]?"un":"";return`<span class="${st}${d===t?" auj":""}" title="${k}">${st==="fait"?flammeSVG(16):st==="gel"?"<img class='ico i' src='img/i-gel.webp' alt=''>":new Date(d*864e5).getUTCDate()}</span>`}).join("")}</div></div>
 <div class="stats s4"><div><b>${total}</b><small>questions au total</small></div><div><b>${heures(save.temps||0)}</b><small>de révision en tout</small></div><div><b>${semaine}</b><small>cette semaine</small></div><div><b>${jour()}</b><small>aujourd'hui</small></div></div>
 ${boutonTrophees()}
 <h3 class="mh">Maîtrise par cours</h3><div class="mlist">${COURS.map(c=>{const m=coursM(c);return`<button class="mrow2" data-c="${c.id}"><span>${esc(c.mat)}</span><span class="mbar"><i style="width:${m*100}%;background:${c.col}"></i></span><b>${pc(m)}</b></button>`}).join("")}</div>
 <h3 class="mh">Réglages</h3>
 <div class="set"><small>Objectif du jour</small><div class="seg">${GOALS.map(([n,l])=>`<button class="${g===n?"on":""}" data-goal="${n}">${l}<small>${n} questions</small></button>`).join("")}</div></div>
 <div class="set row"><span><img class='ico i' src='img/i-son.webp' alt=''> Sons</span><button class="tog${save.snd===false?"":" on"}" data-set="snd" role="switch" aria-checked="${save.snd!==false}"><i></i></button></div>
 ${ios||matchMedia("(pointer:coarse)").matches?`<div class="set row"><span><img class='ico i' src='img/i-vibre.webp' alt=''> Vibrations<small>sur iPhone : un petit « tic », selon la version d'iOS</small></span><button class="tog${save.hap===false?"":" on"}" data-set="hap" role="switch" aria-checked="${save.hap!==false}"><i></i></button></div>`:""}
 ${typeof syBloc==="function"?syBloc():""}
 <div class="set"><small><img class='ico i' src='img/i-installer.webp' alt=''> Installer l'app</small><p>${installee()?"L'app est installée sur ton écran d'accueil. <img class='ico i' src='img/i-pouce.webp' alt=''>":ios?AIDE_INSTALL:"Sur ordinateur, garde cette page dans tes favoris. Dans Chrome ou Edge, tu peux aussi l'installer avec le bouton « Installer » au bout de la barre d'adresse."}</p></div>
 <p class="note">Les questions viennent de tes fiches de révision : en cas de doute, la fiche fait foi. Ta progression est gardée sur cet appareil${typeof sy!=="undefined"&&sy&&sy.cle?" et copiée en ligne":""}.</p>`;
 show("progres");
}

/* ---------- La fête quand l'objectif du jour est atteint ---------- */
onGoal=({n,gel})=>{
 save.faits=save.faits||[];const d=dayStr();if(!save.faits.includes(d)){save.faits.push(d);if(save.faits.length>120)save.faits.shift();store()}
 son("flamme");vibre("flamme");
 const f=$("#fete");f.innerHTML=`<div class="fbox">${flammeSVG(110)}<b>${pl(n,"jour")} d'affilée !</b><p>${gel?"7 jours de plus : tu gagnes un <b>gel <img class='ico i' src='img/i-gel.webp' alt=''></b>. Il protégera ta série si tu rates un jour.":"Objectif du jour atteint : ta flamme est allumée."}</p>${(()=>{const L=typeof verifPaliers==="function"?verifPaliers():[];return L.length?`<p class="palierneuf">${phrasePaliers(L)}</p>`:""})()}<button class="go" id="feteOk">Continuer</button></div>`;
 f.classList.remove("hide");$("#feteOk").onclick=()=>{f.classList.add("hide");majTop()};majTop();
};

/* ---------- Tous les clics de l'app passent ici ---------- */
document.addEventListener("click",e=>{
 const T=e.target;
 const tab=T.closest("[data-tab]");if(tab){({home,revoir:revoirView,progres,boutique,salle:()=>salle()})[tab.dataset.tab]();return}
 const g=T.closest("[data-go]");if(g){const v=g.dataset.go;if(v==="hub"){playShell("Coin calculs","cours");calcHub();return}if(v==="revoir")return revoirView();if(v==="home"||!cur)return home();return cours(cur.id)}
 const x=T.closest("[data-cx]");if(x){runCx(x.dataset.cx);return}
 const l=T.closest("[data-lecon]");if(l){const[id,p]=l.dataset.lecon.split("|");lecon(id,/^\d+$/.test(p)?+p:p);return}
 const mt=T.closest("[data-mat]");if(mt){matiere(mt.dataset.mat);return}
 const c=T.closest("[data-c]");if(c){cours(c.dataset.c);return}
 const ex=T.closest("[data-exam]");if(ex){examen(ex.dataset.exam);return}
 const rv=T.closest("[data-rev]");if(rv){reviser(rv.dataset.rev);return}
 const rc=T.closest("[data-revc]");if(rc){revCours(rc.dataset.revc);return}
 const m=T.closest("[data-mode]");if(m){startMode(m.dataset.mode);return}
 const go=T.closest("[data-goal]");if(go){save.goal=+go.dataset.goal;store();son("tap");vue==="progres"?progres():home();return}
 const st=T.closest("[data-set]");if(st){const k=st.dataset.set;save[k]=save[k]===false;store();st.classList.toggle("on",save[k]!==false);st.setAttribute("aria-checked",save[k]!==false);if(save[k]!==false){son("ok");if(k==="hap")vibre("ok")}return}
 if(T.closest("[data-noinstall]")){save.noInstall=1;store();home();return}
});
/* Sur ordinateur (18/12/2026) : les touches 1 à 9 choisissent une réponse, Entrée passe à la question suivante */
document.addEventListener("keydown",e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||vue!=="play"||e.target.closest("input,textarea,select,[contenteditable]"))return;
 if(/^[1-9]$/.test(e.key)){const b=$$("#stage .opts .opt").filter(x=>!x.disabled&&x.offsetParent)[+e.key-1];if(b){e.preventDefault();b.click()}return}
 if(e.key==="Enter"){const n=$("#next");if(n&&!n.disabled&&document.activeElement!==n){e.preventDefault();n.click()}}
});
/* une image qui manque (icône pas encore générée…) reste invisible au lieu de s'afficher cassée */
document.addEventListener("error",e=>{if(e.target.tagName==="IMG")e.target.style.visibility="hidden"},true);
/* bouton « retour » d'Android et geste retour : on remonte d'un écran */
addEventListener("popstate",()=>{if(vue==="play"&&cur)cours(cur.id);else if(vue==="cours"&&cur&&coursDe(cur.groupe).length>1)matiere(cur.groupe);else if(vue!=="home")home()});
/* au retour dans l'app (le lendemain par exemple), on remet l'accueil à jour */
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&vue==="home")home()});
if("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
home();
