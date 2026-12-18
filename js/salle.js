/* ---------- La salle des trophées : trophées, vitrine, coffres et objets de déco ----------
 Tout ce qu'on voit ici est dessiné (images générées), rien en vectoriel.
 Idée : la salle est une récompense calme. Environ 20 minutes de révision paient un petit coffre,
 qu'on ouvre en quelques secondes puis qu'on range. Pas d'ouverture en série, pas de doublons. */

/* --- Les objets : [clé, nom, place, rareté, hauteur en % de la pièce, d'où il vient] ---
 place : "meuble" (posé sur l'étagère ou la vitrine), "sol" (posé par terre), "mur" (accroché)
 d'où : "" = dans les trois coffres (les chances changent selon le coffre) ; "bois" / "or" / "royal" = exclusif,
 seulement dans ce coffre ; "palier" = palier de flamme */
const OBJETS=[
 /* dans les trois coffres */
 ["cactus","Petit cactus","meuble","commun",7.5,""],
 ["bougie","Bougie parfumée","meuble","commun",7,""],
 ["tasse","Tasse au cœur","meuble","commun",6.5,""],
 ["livres","Pile de livres","meuble","commun",6,""],
 ["reveil","Réveil rétro","meuble","commun",7,""],
 ["plante","Plante verte","sol","commun",20,""],
 ["cadre","Photo de chat","mur","commun",12,""],
 ["horloge","Horloge","mur","commun",11,""],
 ["tab_citrons","Tableau Citrons","mur","commun",14,""],
 ["tab_pivoines","Tableau Pivoines","mur","commun",14,""],
 ["pouf","Pouf tricoté","sol","rare",10,""],
 ["boule_neige","Boule à neige de Lisbonne","meuble","rare",8,""],
 ["vase","Vase de tulipes","meuble","rare",9.5,""],
 ["lampadaire","Lampadaire","sol","rare",30,""],
 ["miroir","Miroir doré","mur","rare",13,""],
 ["affiche","Affiche appareil photo","mur","rare",15,""],
 ["tab_montagne","Tableau Montagnes","mur","rare",12,""],
 ["tab_phare","Tableau Phare","mur","rare",14,""],
 ["monstera","Grand monstera","sol","epique",28,""],
 ["appareil_vintage","Chambre à soufflet","meuble","epique",9,""],
 ["lampe_lave","Lampe à lave","meuble","epique",10,""],
 ["tab_nuit","Tableau Nuit étoilée","mur","epique",14,""],
 ["appareil_or","Appareil en or","meuble","legendaire",8.5,""],
 ["cadre_or","Coucher de soleil doré","mur","legendaire",14,""],
 /* exclusifs : chacun n'existe que dans un seul coffre */
 ["tasse_nata","Pause café et nata","meuble","exclusif",6.5,"bois"],
 ["coussin_citron","Coussin citron","sol","exclusif",9,"bois"],
 ["tab_abstrait","Tableau Soleil joyeux","mur","exclusif",14,"bois"],
 ["chat_bonheur","Chat porte-bonheur","meuble","exclusif",8.5,"or"],
 ["panier_chat","Chat qui dort","sol","exclusif",11,"or"],
 ["azulejos_cadre","Cadre d'azulejos","mur","exclusif",12,"or"],
 ["tab_lisbonne","Tableau Lisbonne","mur","exclusif",15,"or"],
 ["projecteur","Projecteur de cinéma","sol","exclusif",21,"royal"],
 ["aquarium","Aquarium","meuble","exclusif",9.5,"royal"],
 ["neon","Néon étoile","mur","exclusif",11,"royal"],
 ["tab_chat_royal","Portrait du chat royal","mur","exclusif",17,"royal"],
 /* paliers de flamme */
 ["bougie_flamme","Bougie flamme","meuble","flamme",8,"palier"],
 ["fanion_flamme","Fanion flamme","mur","flamme",13,"palier"],
 ["coussin_flamme","Coussin flamme","sol","flamme",11,"palier"],
 ["lampe_flamme","Lampe flamme","sol","flamme",27,"palier"],
 ["statue_flamme","Statue flamme dorée","meuble","flamme",9.5,"palier"],
 /* objets uniques : ni coffre ni palier, ils se gagnent avec les trophées, et ils servent à quelque chose */
 ["horloge_digitale","Horloge digitale","meuble","unique",8.5,"trophees"],
 ["piano","Piano","sol","unique",25,"trophees"],
 ["compagnon_chat","Chaton compagnon","compagnon","unique",12,"trophees"],
 ["compagnon_chien","Chiot compagnon","compagnon","unique",12,"trophees"]
];
const objet=k=>OBJETS.find(o=>o[0]===k);
const RAR={commun:"Commun",rare:"Rare",epique:"Épique",legendaire:"Légendaire",exclusif:"Exclusif",flamme:"Palier de flamme",unique:"Unique"};
const imgObjet=k=>`img/o-${k}.webp`;
/* les objets qui font quelque chose quand on les touche dans la salle (hors mode Arranger) ; les effets des
 épiques, exclusifs et paliers de flamme sont dans site/js/effets.js et src/effets-objets.css */
/* le dos de chaque carte de l'inventaire : [effet en quelques mots ("" = sans effet), mini description].
 Assez court pour tenir dans la plus petite carte (vérifié sur un écran de 375 px). */
const DOS={
 cactus:["","Un cactus tout sourire, qui ne pique pas."],
 bougie:["","Parfum lavande, pour réviser au calme."],
 tasse:["","Le chocolat chaud des longues révisions."],
 livres:["","Trois livres empilés, dont un au chat."],
 reveil:["","Il sonne l'heure de réviser."],
 plante:["","Une plante verte, facile à garder."],
 cadre:["","La photo d'un chat qui sourit."],
 horloge:["","Une horloge ronde pour le mur."],
 tab_citrons:["","Des citrons et un pichet fleuri."],
 tab_pivoines:["","Un bouquet de pivoines roses."],
 pouf:["","Un pouf tricoté, tout moelleux."],
 boule_neige:["","Le tram de Lisbonne sous la neige."],
 vase:["","Des tulipes dans un vase peint."],
 lampadaire:["","Une lumière douce pour le soir."],
 miroir:["","Un miroir doré, noué d'un ruban."],
 affiche:["","Un appareil photo, en grand."],
 tab_montagne:["","Des montagnes et un grand pré."],
 tab_phare:["","Un phare rouge et blanc, face à la mer."],
 monstera:["Elle bruisse quand tu la touches","Une grande plante aux feuilles trouées."],
 appareil_vintage:["Un vieux flash, et sa fumée","L'ancêtre des appareils photo."],
 lampe_lave:["Ses couleurs changent","De la cire qui monte et descend."],
 tab_nuit:["Une étoile filante passe","La lune dort sur le village."],
 appareil_or:["Il prend une photo au flash","Un appareil photo tout en or."],
 cadre_or:["La lumière du soir dans ta salle","Un coucher de soleil sur la mer."],
 tasse_nata:["Le café fume, la cuillère tinte","Un café et un pastel de nata."],
 coussin_citron:["Il s'écrase tout doux","Un coussin en tranche de citron."],
 tab_abstrait:["Il rayonne et brille","Un soleil et ses amis joyeux."],
 chat_bonheur:["2 pièces chaque jour","Il lève la patte pour la chance."],
 panier_chat:["Il ronronne","Un chat gris en pleine sieste."],
 azulejos_cadre:["Les carreaux scintillent","Les carreaux bleus du Portugal."],
 tab_lisbonne:["Le tram passe, ding ding","Les rues de Lisbonne."],
 projecteur:["Sa lumière sur le mur","Un projecteur de cinéma à bobines."],
 aquarium:["Des bulles, et « bloup »","Un poisson rouge dans son bocal."],
 neon:["Il s'éteint et se rallume","Une étoile de néon rose."],
 tab_chat_royal:["Reflet d'or et fanfare","Sa Majesté le chat."],
 bougie_flamme:["Sa flamme vacille","Une bougie à la flamme souriante."],
 fanion_flamme:["Il flotte au vent","Un fanion pour fêter ta série."],
 coussin_flamme:["Il s'écrase tout doux","Un coussin flamme, tout chaud."],
 lampe_flamme:["Elle s'allume et s'éteint","Une lampe à la flamme souriante."],
 statue_flamme:["Reflet d'or, étincelles","La statue des plus longues séries."],
 horloge_digitale:["La vraie heure, en direct","Une horloge à l'écran noir."],
 piano:["Un vrai clavier à jouer","Un piano droit tout rose."],
 compagnon_chat:["Il se promène, aime les câlins","Un chaton qui vit dans ta salle."],
 compagnon_chien:["Il se promène, aime les câlins","Un chiot qui vit dans ta salle."]
};
const dosCarte=k=>{const[e,d]=DOS[k]||["",""];
 return`<span class="dos" aria-hidden="true">${e?`<em>Effet</em><b>${e}</b>`:`<em class="sans">Sans effet</em>`}<i>${d}</i></span>`};
/* retourner une carte : elle tourne jusqu'à être vue de profil, change de face, puis revient */
function retourneCarte(c){
 if(c.dataset.tourne)return;
 const change=()=>{c.classList.toggle("dos-on");c.setAttribute("aria-pressed",c.classList.contains("dos-on"))};
 vibre("tap");if(typeof fxBruit==="function")fxBruit({dur:.12,f:1800,vol:.07});
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return change();
 c.dataset.tourne=1;c.style.transition="transform .16s ease-in";c.style.transform="perspective(500px) rotateY(90deg)";
 setTimeout(()=>{change();c.style.transition="none";c.style.transform="perspective(500px) rotateY(-90deg)";void c.offsetWidth;
  c.style.transition="transform .2s ease-out";c.style.transform="";
  setTimeout(()=>{c.style.transition="";delete c.dataset.tourne},230)},160);
}
document.addEventListener("click",e=>{const c=e.target.closest(".invobj [data-retourne]");if(c)retourneCarte(c)});
const FONCTIONS={
 piano:"Touche-le dans ta salle pour jouer des notes.",
 horloge_digitale:"Elle affiche l'heure, la vraie, en direct.",
 appareil_or:"Touche-le dans ta salle : il prend une photo, avec le flash.",
 cadre_or:"Touche-le dans ta salle : la pièce passe en lumière de coucher de soleil.",
 monstera:"Ses feuilles bougent doucement. Touche-le : il bruisse.",
 appareil_vintage:"Touche-le : un vieux flash au magnésium, avec sa petite fumée.",
 lampe_lave:"Ses couleurs changent doucement. Touche-la : elle bouillonne.",
 tab_nuit:"Des étoiles y scintillent. Touche-le : une étoile filante passe.",
 tasse_nata:"Le café fume. Touche la tasse : « ting », la petite cuillère.",
 coussin_citron:"Touche-le : il s'écrase tout doux, « pouf ».",
 tab_abstrait:"Le soleil rayonne. Touche-le : il brille encore plus fort.",
 chat_bonheur:"Il se balance. Touche-le : une fois par jour, il t'offre 2 pièces.",
 panier_chat:"Il dort, des « z » s'envolent. Touche-le : il ronronne.",
 azulejos_cadre:"Un reflet glisse sur les carreaux. Touche-le : ils scintillent.",
 tab_lisbonne:"Touche-le : le petit tram passe en sonnant « ding ding ».",
 projecteur:"Touche-le : il projette sa lumière vers le mur, en cliquetant.",
 aquarium:"Des bulles y montent. Touche-le : un gros « bloup ».",
 neon:"Il brille et grésille parfois. Touche-le pour l'éteindre ou le rallumer.",
 tab_chat_royal:"Un reflet d'or y glisse. Touche-le : une petite fanfare royale.",
 bougie_flamme:"Sa flamme vacille. Touche-la : elle se ravive.",
 fanion_flamme:"Il flotte doucement. Touche-le : il claque au vent.",
 coussin_flamme:"Touche-le : il s'écrase tout doux, « pouf ».",
 lampe_flamme:"Elle éclaire autour d'elle. Touche-la pour l'éteindre ou la rallumer.",
 statue_flamme:"Un reflet d'or y glisse. Touche-la : elle étincelle.",
 compagnon_chat:"Il vit dans ta salle : il se promène, fait la sieste, et ronronne quand tu le caresses du doigt.",
 compagnon_chien:"Il vit dans ta salle : il se promène, fait la sieste, et remue de joie quand tu le caresses du doigt."
};

/* --- Les coffres : plus il est cher, plus les objets rares sortent souvent ---
 On ne tombe jamais deux fois sur le même objet : on tire seulement parmi ce qui manque. */
const COFFRES=[
 {k:"bois",nom:"Coffre en bois",prix:40,chances:{commun:62,rare:26,epique:4,legendaire:0,exclusif:8}},/* 17/12/2026 : plus de légendaire dans le bois (sans doublon, il finissait par sortir à 100 % pour 40 pièces) */
 {k:"or",nom:"Coffre doré",prix:120,chances:{commun:30,rare:38,epique:18,legendaire:4,exclusif:10}},
 {k:"royal",nom:"Coffre royal",prix:300,chances:{commun:8,rare:30,epique:32,legendaire:15,exclusif:15}}
];
const coffre=k=>COFFRES.find(c=>c.k===k);
const contenuCoffre=c=>OBJETS.filter(o=>(o[5]===""||o[5]===c.k)&&(c.chances[o[3]]||0)>0);/* une rareté à 0 % n'est pas dans ce coffre */
const aObjet=k=>!!(save.objets&&save.objets[k]);
const manque=c=>contenuCoffre(c).filter(o=>!aObjet(o[0]));
/* les chances réelles maintenant : seulement les raretés où il te manque encore quelque chose */
function chancesActuelles(c){
 const reste=manque(c),rar=Object.entries(c.chances).filter(([r])=>reste.some(o=>o[3]===r)),tot=rar.reduce((s,[,p])=>s+p,0);
 return rar.map(([r,p])=>[r,Math.round(p/tot*100)]);
}
function tirage(c){
 const reste=manque(c);if(!reste.length)return null;
 /* on ne garde que les raretés où il reste quelque chose, puis on retire au sort selon leurs chances */
 const rar=Object.entries(c.chances).filter(([r])=>reste.some(o=>o[3]===r));
 let x=Math.random()*rar.reduce((s,[,p])=>s+p,0),choix=rar[0][0];
 for(const[r,p]of rar){if(x<p){choix=r;break}x-=p}
 const L=reste.filter(o=>o[3]===choix);return L[Math.floor(Math.random()*L.length)];
}

/* --- Les trophées, comme sur Steam : un trophée verrouillé montre sa condition et où tu en es --- */
/* chaque cours a son propre trophée (un nouveau cours prend celui de sa matière en attendant le sien) */
const IMG_COURS={ang:"anglais",c1:"sciences",c3:"c3",cgv:"cg",cht:"tp",p2:"p2",p3:"p3",tfor:"tfor",timg:"timg",tsav:"tsav",tsto:"tsto",sen:"sen",dr1:"dr1",dr2:"dr2",dr3:"dr3",dr4:"dr4",dr5:"dr5",dr6:"dr6",cpv:"cpv",cpv2:"cpv2",cpv3:"cpv3"};
const IMG_GROUPE={sciences:"sciences",techno:"techno",tp:"tp",cg:"cg",anglais:"anglais",droit:"dr1",cpv:"cpv"};
const heures=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h} h ${String(m).padStart(2,"0")}`:`${m} min`};
const meilleurExam=()=>Math.max(-1,...Object.keys(save).filter(k=>k.startsWith("ex_")).map(k=>save[k]).filter(n=>typeof n==="number"));
const TROPHEES=[
 ...COURS.map(c=>({id:"c:"+c.id,img:IMG_COURS[c.id]||IMG_GROUPE[c.groupe]||"sciences",nom:c.mat,quoi:`Médaille d'or (90 % maîtrisé) dans « ${c.nom} »`,
  val:()=>coursM(c),max:.9,txt:v=>pc(v)+" / 90 %"})),
 {id:"t:1",img:"temps_bronze",nom:"Première heure",quoi:"Réviser 1 heure en tout",val:()=>save.temps||0,max:3600,txt:v=>heures(v)+" / 1 h"},
 {id:"t:5",img:"temps_argent",nom:"Cinq heures",quoi:"Réviser 5 heures en tout",val:()=>save.temps||0,max:18000,txt:v=>heures(v)+" / 5 h"},
 {id:"t:15",img:"temps_or",nom:"Quinze heures",quoi:"Réviser 15 heures en tout",val:()=>save.temps||0,max:54000,txt:v=>heures(v)+" / 15 h"},
 {id:"r:500",img:"rep_argent",nom:"500 réponses",quoi:"Répondre à 500 questions",val:()=>save.rep||0,max:500,txt:v=>Math.floor(v)+" / 500"},
 {id:"r:2000",img:"rep_or",nom:"2 000 réponses",quoi:"Répondre à 2 000 questions",val:()=>save.rep||0,max:2000,txt:v=>Math.floor(v)+" / 2 000"},
 {id:"e:10",img:"examen",nom:"Examen réussi",quoi:"Avoir au moins 10/20 à un examen blanc",val:()=>Math.max(0,meilleurExam()),max:10,txt:v=>`meilleure note ${v}/20, il faut 10/20`},
 {id:"e:16",img:"excellent",nom:"Excellence",quoi:"Avoir au moins 16/20 à un examen blanc",val:()=>Math.max(0,meilleurExam()),max:16,txt:v=>`meilleure note ${v}/20, il faut 16/20`},
 {id:"x:tous",img:"exclusifs",nom:"Tous les exclusifs",quoi:"Trouver les objets exclusifs des trois coffres",val:()=>OBJETS.filter(o=>o[3]==="exclusif"&&aObjet(o[0])).length,max:OBJETS.filter(o=>o[3]==="exclusif").length,txt:v=>v+" / "+OBJETS.filter(o=>o[3]==="exclusif").length},
 {id:"f:100",img:"flamme100",nom:"Flamme de 100 jours",quoi:"Tenir ta flamme 100 jours d'affilée",val:()=>record(),max:100,txt:v=>pl(v,"jour")+" / 100"}
];
const imgTrophee=t=>`img/t-${t.img}.webp`;
save.trophees=save.trophees||{};save.objets=save.objets||{};save.salle=save.salle||{};
/* première fois : on reprend ce qui a déjà été fait (réponses des 90 derniers jours, environ 10 s chacune) */
if(save.rep==null)save.rep=Object.values(save.hist||{}).reduce((s,n)=>s+n,0);
if(save.temps==null)save.temps=save.rep*10;

const SPECIAUX=[
 {k:"horloge_digitale",n:5,quoi:"Elle donne l'heure, la vraie, en direct."},
 {k:"compagnon_chat",n:8,quoi:"Un vrai compagnon : il se promène dans ta salle, fait la sieste, et adore les caresses."},
 {k:"piano",n:12,quoi:"Un vrai piano : touche-le dans ta salle pour jouer des notes."},
 {k:"compagnon_chien",n:16,quoi:"Un vrai compagnon : il trottine dans ta salle, fait la sieste, et adore les caresses."}
];
function verifSpeciaux(delai=0){
 const n=Object.keys(save.trophees).length,neufs=SPECIAUX.filter(x=>n>=x.n&&!aObjet(x.k));
 if(!neufs.length)return;
 neufs.forEach(x=>save.objets[x.k]=dayStr());store();
 const o=objet(neufs[neufs.length-1].k);
 setTimeout(()=>toast(`<span class="ttroph"><img src="${imgObjet(o[0])}" alt=""><span>${o[2]==="compagnon"?"Un compagnon arrive":"Objet unique gagné"} : <b>${esc(o[1])}</b> ! Il t'attend dans ta salle.</span></span>`),delai);
}
function verifTrophees(){
 const neufs=TROPHEES.filter(t=>!save.trophees[t.id]&&t.val()>=t.max);
 if(!neufs.length){verifSpeciaux();return}
 neufs.forEach(t=>save.trophees[t.id]=dayStr());store();
 toast(`<span class="ttroph"><img src="${imgTrophee(neufs[0])}" alt=""><span>${neufs.length>1?`<b>${neufs.length} trophées débloqués !</b> ${neufs.map(t=>esc(t.nom)).join(", ")}`:`Trophée débloqué : <b>${esc(neufs[0].nom)}</b>`}${!save.achats.vitrine?"<br><small>Achète la vitrine dans la Boutique pour l'exposer.</small>":enAttenteVitrine()?"<br><small>Ta vitrine est pleine : agrandis-la dans la Boutique pour l'exposer.</small>":""}</span></span>`);
 verifSpeciaux(4300);   /* après le message du trophée, pour ne pas l'écraser */
 if(vue==="salle")salle(sousSalle);
}

/* --- La pièce : un panorama plus large que l'écran, qu'on parcourt en glissant le doigt ---
 Toutes les mesures sont en % de la HAUTEUR de la pièce (comme ça tout garde ses proportions sur chaque écran) :
 x = milieu de l'objet depuis le bord gauche, y = la surface où il est posé (ou son milieu s'il est au mur),
 h = sa hauteur. La pièce fait LARGEUR fois sa hauteur de large. */
let LARGEUR=152;
const X=x=>x/LARGEUR*100;   /* x en % de la hauteur → en % de la largeur de la pièce */
/* la pièce se débloque en 3 parties : l'entrée (offerte), puis on paie pour pousser le mur */
const PARTIES=[
 {fin:120,nom:"L'entrée"},
 {fin:180,nom:"Le coin fenêtre",prix:150},
 {fin:255,nom:"Le coin salon",prix:300}
];
const taille=()=>Math.min(save.salleTaille||1,PARTIES.length);
/* Deux lignes de sol pour que la pièce soit cohérente (avis d'Antigravity, 16/12/2026) :
 - CONTRE LE MUR (y = 82) : tous les meubles et les grands objets posent leurs pieds sur cette ligne,
   un peu devant la plinthe ; seule la porte, encastrée dans le mur, s'arrête à la plinthe (72,5) ;
 - DEVANT (y = 92) : le tapis et les petits objets (12 de haut au plus), un peu plus près de nous. */
const LIGNE_MUR=82,LIGNE_DEVANT=92;
/* le décor fixe (dessiné) ; la porte sert aussi à sortir. haut = posé par le haut (étagère, suspension) */
const DECOR=[
 {k:"porte",x:17,y:74.8,h:56.3,l:33,sortir:true}   /* elle coupe la plinthe et se pose sur le parquet */,
 {k:"etagere",x:103,haut:43,h:4.5},
 {k:"fenetre",x:150,y:47,h:30},
 {k:"suspension",x:150,haut:0,h:15},
 {k:"tapis",x:150,y:96,h:7,sol:true},
 {k:"console",x:215,y:LIGNE_MUR,h:21,l:23.4}
];
const PLACES=[
 /* Chaque place a une largeur maximale w : un objet plus large y est réduit. Les cases ne se touchent jamais
  (au moins 1,5 d'écart, en % de la hauteur de la pièce), ni entre elles ni avec la porte, la vitrine ou les meubles. */
 /* l'entrée : la vitrine, un tableau, l'étagère, un grand objet de chaque côté, un petit devant */
 {id:"v1",place:"meuble",x:50,y:32.2,w:10,vitrine:true},
 {id:"w1",place:"mur",x:77,y:30,w:15},{id:"w3",place:"mur",x:103,y:22,w:16},
 {id:"m1",place:"meuble",x:93.5,y:43.4,w:8},{id:"m2",place:"meuble",x:103,y:43.4,w:8},{id:"m3",place:"meuble",x:112.5,y:43.4,w:8},
 {id:"s2",place:"sol",x:79,y:LIGNE_MUR,w:26},{id:"s7",place:"sol",x:106.5,y:LIGNE_MUR,w:18},
 {id:"s1",place:"sol",x:50,y:LIGNE_DEVANT+3.5,w:12,petit:true},
 /* le coin fenêtre : le rebord, le tapis, un grand objet de chaque côté */
 {id:"m4",place:"meuble",x:142,y:42.6,w:9},{id:"m5",place:"meuble",x:158,y:42.6,w:9},
 {id:"s8",place:"sol",x:129,y:LIGNE_MUR,w:18},{id:"s3",place:"sol",x:150,y:LIGNE_DEVANT+1.5,w:12,petit:true},{id:"s4",place:"sol",x:170,y:LIGNE_MUR,w:18},
 /* le coin salon : trois tableaux, la console, un grand objet au fond et un petit devant */
 {id:"w5",place:"mur",x:192,y:28,w:16},{id:"w6",place:"mur",x:215,y:34,w:16},{id:"w7",place:"mur",x:238,y:28,w:16},
 {id:"m6",place:"meuble",x:209,y:61.4,w:8.5},{id:"m7",place:"meuble",x:221,y:61.4,w:8.5},
 {id:"s5",place:"sol",x:194,y:LIGNE_DEVANT,w:12,petit:true},{id:"s6",place:"sol",x:242,y:LIGNE_MUR,w:18}
];
const PETIT=12;   /* hauteur maximale d'un objet sur une place « devant » */
/* la vitrine : contre le mur, sur la même ligne que les autres meubles ; ses 4 étagères en % de son image */
const VITRINE={x:50,y:LIGNE_MUR,h:50,prix:100,prixGrande:200,etageres:[28.5,47.5,66.5,86],gauche:16,droite:84};
/* 17/12/2026 : 5 trophées par étagère (20 places) ; « Agrandir la vitrine » (Boutique) en met 7 (28 places), ou plus
 s'il y a un jour plus de trophées. Ceux qui n'ont pas de place restent dans la liste des trophées. */
const parEtagere=()=>save.achats.grandeVitrine?Math.max(7,Math.ceil(TROPHEES.length/VITRINE.etageres.length)):5;
const placesVitrine=()=>parEtagere()*VITRINE.etageres.length;
const enAttenteVitrine=()=>Math.max(0,Object.keys(save.trophees).length-placesVitrine());
/* --- Le mur : on réutilise les couleurs et motifs de fond déjà achetés dans la boutique (rien à repayer) ---
 Les couleurs du mur sont un peu plus soutenues que celles du fond de l'appli, sinon un grand mur paraît blanc. */
const MUR_COULEURS={salle:"#f7c3cd",creme:"#f3e6cf",rose:"#fbd3de",peche:"#f9cfae",citron:"#f8e79a",menthe:"#bfe8d6",ciel:"#bfe0f5",lavande:"#d9ccf5"};
const murChoix=()=>({
 fond:[["salle","Rose de la salle"],...FONDS.filter(f=>aMoi("fond",f[0],f[3])).map(f=>[f[0],f[1]])],
 motif:[["salle","Pois de la salle"],...MOTIFS.filter(m=>aMoi("motif",m[0],m[3])).map(m=>[m[0],m[1]])]
});
const murDe=t=>(save.salleMur&&save.salleMur[t])||"salle";
let sousSalle=null,arrange=false,placeChoisie=null,vueAvant="home",origineSalle="salle";
/* d'où on vient : le bouton retour des trophées et des coffres y ramène */
const ORIGINES={salle:"Ma salle",progres:"Progrès",boutique:"Boutique"};

function salle(s=null){
 if(s===null)return visite();
 const enVisite=!!$("#visite")?.classList.contains("on");
 if(enVisite)origineSalle="salle";else if(vue!=="salle")origineSalle=ORIGINES[vue]?vue:"salle";
 fermeVisite(false);
 const meme=vue==="salle"&&s===sousSalle,y=scrollY;sousSalle=s;show("salle");
 /* l'onglet allumé reste celui d'où on vient (Progrès pour les trophées, Boutique pour les coffres) */
 $$("#tabs button").forEach(b=>b.classList.toggle("on",b.dataset.tab===origineSalle));
 if(s==="trophees")trophesVue();else if(s==="coffres")coffresVue();else if(s.startsWith("coffre:"))coffreVue(s.slice(7));
 scrollTo(0,meme?y:0);
}
const barreSalle=(t,vers="")=>vers==="coffres"?`<div class="bar"><button class="back" data-sal="coffres">Coffres</button><h2>${t}</h2></div>`
 :`<div class="bar"><button class="back" ${origineSalle==="salle"?'data-sal=""':`data-tab="${origineSalle}"`}>${ORIGINES[origineSalle]}</button><h2>${t}</h2></div>`;

/* --- La visite : plein écran, l'en-tête et les onglets de l'appli disparaissent --- */
function visite(){
 sousSalle=null;
 let v=$("#visite");
 if(!v){
  v=document.createElement("div");v.id="visite";v.setAttribute("role","dialog");v.setAttribute("aria-label","Ma salle");
  v.innerHTML=`<div class="vhaut"></div><div class="scene"><div class="monde"></div></div><div class="vbulle" role="status"></div><div class="vbas"></div>`;
  document.body.append(v);brancheGlisse(v.querySelector(".scene"));
 }
 const deja=v.classList.contains("on");
 if(!deja){
  if(vue!=="salle")vueAvant=vue;else if(origineSalle!=="salle")vueAvant=origineSalle;
  show("salle");$("#salle").innerHTML="";
  v.classList.add("on");document.documentElement.classList.add("en-visite");
 }
 dessineMonde();dessineBarres();
 clearInterval(horlogeTic);horlogeTic=setInterval(()=>$$("#visite .digi").forEach(e=>e.innerHTML=heureDigi()),5000);
 clearInterval(fxTic);fxTic=setInterval(()=>fxAmbiance($("#visite.on .monde")),1400);
 if(!deja)lanceVie();
 if(!deja){
  const sc=v.querySelector(".scene");
  /* on revient là où on s'était arrêté ; la première fois, devant la vitrine et la fenêtre */
  requestAnimationFrame(()=>{const max=sc.scrollWidth-sc.clientWidth;sc.scrollLeft=(save.salleX??.3)*max});
  save.visites=(save.visites||0)+1;store();
  if(save.visites<=3)bulleVisite(`<img src="img/i-glisse.webp" alt=""> Glisse ton doigt pour te promener`,4500);
 }
}
function fermeVisite(retour=true){
 const v=$("#visite");if(!v||!v.classList.contains("on"))return;
 const sc=v.querySelector(".scene"),max=sc.scrollWidth-sc.clientWidth;
 if(max>0){save.salleX=Math.round(sc.scrollLeft/max*1000)/1000;store()}
 v.classList.remove("on");document.documentElement.classList.remove("en-visite");arrange=false;clearInterval(horlogeTic);clearInterval(fxTic);stoppeVie();
 if(murMode){murMode=false;choixStk=-1;dessineMurBarre()}
 const f=$("#fete");if(f.classList.contains("clair"))f.classList.add("hide");f.classList.remove("clair");
 if(retour)(({home,revoir:revoirView,progres,boutique})[vueAvant]||home)();
}
function bulleVisite(html,ms,type=""){
 /* une icône éventuelle, puis tout le texte dans un seul bloc : sinon chaque morceau (texte, <b>+</b>…)
 devient une colonne de la bulle (18/12/2026) */
 const b=$("#visite .vbulle");b.innerHTML=html.replace(/^(\s*<img[^>]*>)?\s*([\s\S]*)$/,(m,i,t)=>(i||"")+"<span>"+t+"</span>");b.dataset.type=type;b.classList.add("on");
 clearTimeout(bulleVisite.t);if(ms)bulleVisite.t=setTimeout(()=>b.classList.remove("on"),ms);
}
/* fait glisser la pièce pour qu'une place soit bien en vue */
function montrePlace(id){
 const sc=$("#visite .scene"),el=sc&&sc.querySelector(`[data-place="${id}"]`);if(!el)return;
 const r=el.getBoundingClientRect(),c=sc.getBoundingClientRect();
 if(r.left<c.left+20||r.right>c.right-20)sc.scrollTo({left:sc.scrollLeft+r.left+r.width/2-(c.left+c.width/2),behavior:calm?"auto":"smooth"});
}
function dessineBarres(){
 const v=$("#visite");
 v.querySelector(".vhaut").innerHTML=`<button class="vbtn" data-sortir><img src="img/i-sortir.webp" alt="">Sortir</button><b>Ma salle</b><span class="vpieces"><img src="img/i-piece.webp" alt="">${nbCourt(save.pieces)}</span>`;
 if(murMode){v.querySelector(".vbas").innerHTML=`<button class="vbtn on" data-murfini><img src="img/i-pinceau.webp" alt="">J'ai fini le mur</button>`;
  const b=$("#visite .vbulle");if(b.dataset.type==="arrange")b.classList.remove("on");return}
 v.querySelector(".vbas").innerHTML=`<button class="vbtn${arrange?" on":""}" data-arrange><img src="img/i-arranger.webp" alt="">${arrange?"C'est rangé":"Arranger"}</button>
 ${arrange?`<button class="vbtn" data-mur><img src="img/i-pinceau.webp" alt="">Le mur</button>`
  :""}`;
 if(arrange)bulleVisite("Touche un <b>+</b> pour poser un objet, ou un objet pour le changer.",0,"arrange");
 else{const b=$("#visite .vbulle");if(b.dataset.type==="arrange")b.classList.remove("on")}
}
function dessineMonde(){
 const vit=!!save.achats.vitrine,vt=VITRINE,parRang=parEtagere(),attente=enAttenteVitrine();
 const rangs=TROPHEES.filter(t=>save.trophees[t.id]).sort((a,b)=>save.trophees[a.id]<save.trophees[b.id]?-1:1);
 /* une case par trophée (5 ou 7 par étagère) : il y tient en entier, posé sur la planche, sans toucher ses voisins */
 const l=(vt.droite-vt.gauche)/parRang;
 const trophs=vit?rangs.slice(0,parRang*vt.etageres.length).map((t,i)=>`<img class="vtr" src="${imgTrophee(t)}" alt="${esc(t.nom)}" style="left:${vt.gauche+l*(i%parRang)+1}%;width:${l-2}%;bottom:${100-vt.etageres[Math.floor(i/parRang)]}%">`).join("")+(attente?`<span class="vplein">Pleine · +${attente}</span>`:""):"";
 /* le sol : des lames de parquet décalées d'une rangée à l'autre */
 const lames=[0,1,2,3].map(i=>`<i style="top:${i*25}%;background-position-x:${(i*13)%30}cqh"></i>`).join("");
 const t=taille(),fin=PARTIES[t-1].fin;
 LARGEUR=fin;   /* la pièce s'arrête au mur : la suite reste une surprise */
 const decor=DECOR.filter(d=>d.x-20<LARGEUR).map(d=>{
  const pos=d.haut!=null?`left:${X(d.x)}%;top:${d.haut}%;height:${d.h}%`:`left:${X(d.x)}%;bottom:${100-d.y}%;height:${d.h}%`;
  const z=d.sol?1:d.haut!=null?3:2;
  return d.sortir?`<button class="dec porte" data-sortir style="${pos};z-index:${z}" aria-label="Sortir de la salle"><img src="img/d-${d.k}.webp" alt=""></button>`
   :`<img class="dec" src="img/d-${d.k}.webp" alt="" style="${pos};z-index:${z}">`}).join("");
 /* un objet trop grand pour une place « devant », ou une place qui n'existe plus : il retourne dans ses objets */
 for(const[id,k]of Object.entries(save.salle)){const p=PLACES.find(x=>x.id===id),o=objet(k);if(!p||!o||o[2]!==p.place||(p.petit&&o[4]>PETIT))delete save.salle[id]}
 const places=PLACES.filter(p=>p.x<fin&&(!p.vitrine||vit)).map(p=>{
  const k=save.salle[p.id],o=k&&objet(k);
  /* ce qui est plus bas dans la pièce est devant (z-index) ; le mur est toujours derrière */
  const pos=p.place==="mur"?`left:${X(p.x)}%;top:${p.y}%;height:${o?o[4]:11}%;z-index:4`:`left:${X(p.x)}%;bottom:${100-p.y}%;height:${o?o[4]:p.place==="sol"?9:7}%;z-index:${Math.round(p.y)}`;
  const taille_=o?` data-h="${o[4]}" data-w="${p.w}"`:"",src=o?`;--src:url(${imgObjet(k)})`:"";
  const digi=k==="horloge_digitale"?`<span class="digi">${heureDigi()}</span>`:"";
  return`<button class="pl p-${p.place}${o?" plein":""}${k?" o-"+k:""}" data-place="${p.id}"${taille_} style="${pos}${src}" aria-label="${o?esc(o[1]):"Place libre"}">${o?`<img src="${imgObjet(k)}" alt="">${digi}`:`<span>+</span>`}</button>`}).join("");
 const m=$("#visite .monde");m.classList.toggle("arrange",arrange);
 requestAnimationFrame(()=>m.querySelectorAll(".pl.plein img").forEach(im=>im.complete?ajusteObjet(im):im.addEventListener("load",()=>ajusteObjet(im),{once:true})));m.classList.toggle("murmode",murMode);
 m.classList.toggle("couchant",!!save.salleCouchant&&Object.values(save.salle).includes("cadre_or"));m.style.setProperty("--largeur",LARGEUR/100);
 const stk=(save.salleStick||[]).map((t,i)=>t.x<fin?`<img class="vstk${murMode?" mobile":""}${murMode&&i===choixStk?" choisi":""}" data-vstk="${i}" src="img/st-${t.k}.webp" alt="" style="left:${X(t.x)}%;top:${t.y/MUR_H}%;height:${7*t.s/MUR_H}%;--r:${t.r}deg">`:"").join("");
 const mf=murDe("fond"),mm=murDe("motif");
 m.innerHTML=`<div class="v-mur${mm==="salle"?" pois":""}" style="background-color:${MUR_COULEURS[mf]||MUR_COULEURS.salle}">${mm!=="salle"&&mm!=="aucun"?`<i class="v-motif apercu motif" data-motif="${mm}"></i>`:""}${stk}</div><div class="v-sol">${lames}</div>${decor}
  ${vit?`<div class="vitrine" data-sal="trophees" style="left:${X(vt.x)}%;bottom:${100-vt.y}%;height:${vt.h}%;z-index:${vt.y}"><img src="img/salle-vitrine.webp" alt="Vitrine">${trophs}</div>`
   :""}
  ${places}${htmlCompagnons(fin)}<div class="v-lumiere"></div>`;
 placeCompagnons();
}
/* le chat porte-bonheur : une fois par jour, il offre 2 pièces */
function bonheur(pl){
 if(save.bonheur===dayStr())return bulleVisite("Le chat porte-bonheur t'a déjà offert ses pièces aujourd'hui. Reviens demain !",2600,"nom");
 save.bonheur=dayStr();save.pieces+=2;store();majTop();dessineBarres();
 fxPart(pl,"",{img:"i-piece.webp",x:50,y:0,dy:-260,taille:38,duree:1400});
 bulleVisite("Le chat porte-bonheur t'offre <b>2 pièces</b> !",2600,"nom");
}
/* un objet plus large que sa place : on le réduit (en gardant sa forme) pour qu'il ne touche jamais son voisin */
function ajusteObjet(im){
 const b=im.closest(".pl"),w=+b.dataset.w,h=+b.dataset.h;if(!w||!h||!im.naturalWidth)return;
 b.style.height=Math.min(h,w*im.naturalHeight/im.naturalWidth)+"%";
}
/* pousser le mur : la partie suivante de la pièce est à elle */
function agrandir(){
 const suiv=PARTIES[taille()];if(!suiv)return;
 if(save.pieces<suiv.prix)return toast(`Il te manque ${suiv.prix-save.pieces} pièces pour agrandir ta salle.`);
 save.pieces-=suiv.prix;save.salleTaille=taille()+1;save.salleX=1;store();majTop();son("fin");vibre("fin");
 if(typeof boutique==="function"&&vue==="boutique")boutique(rayon);   /* la carte se met à jour sur place */
 toast(`Ta salle s'agrandit ! Va voir ce qui t'attend au bout de <b>Ma salle</b>.`);
}
/* l'horloge digitale : l'heure du téléphone, les deux points clignotent */
const heureDigi=()=>{const d=new Date();return`${String(d.getHours()).padStart(2,"0")}<i>:</i>${String(d.getMinutes()).padStart(2,"0")}`};
let horlogeTic=null,fxTic=null;

/* --- Le piano : un clavier d'une octave et demie, le son est fabriqué par le téléphone (Web Audio) ---
 Il joue même si les sons de l'appli sont coupés : c'est un instrument, elle le touche exprès. */
const NOTES=[["Do",261.63],["Do#",277.18],["Ré",293.66],["Ré#",311.13],["Mi",329.63],["Fa",349.23],["Fa#",369.99],["Sol",392],["Sol#",415.3],["La",440],["La#",466.16],["Si",493.88],["Do",523.25],["Do#",554.37],["Ré",587.33],["Ré#",622.25],["Mi",659.26]];
function notePiano(f){/* ne pas l'appeler note() : ce nom est déjà pris dans base.js (la maîtrise) */
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
  const t=AC.currentTime,g=AC.createGain();
  /* attaque rapide puis le son s'éteint doucement, comme une corde frappée */
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.24,t+.008);g.gain.exponentialRampToValueAtTime(.07,t+.35);g.gain.exponentialRampToValueAtTime(.001,t+1.6);g.connect(AC.destination);
  for(const[m,type,v]of[[1,"triangle",1],[2,"sine",.3],[3,"sine",.1]]){const o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.value=f*m;gg.gain.value=v;o.connect(gg).connect(g);o.start(t);o.stop(t+1.7)}
 }catch(e){}
}
function ouvrePiano(){
 const f=$("#fete"),blanches=NOTES.map((n,i)=>[...n,i]).filter(n=>!n[0].includes("#")),W=100/blanches.length;
 let b=0;
 const touches=NOTES.map(([nom,fr],i)=>{
  if(!nom.includes("#")){b++;return`<button class="tb" data-note="${fr}" aria-label="${nom}"><small>${nom}</small></button>`}
  return`<button class="tn" data-note="${fr}" aria-label="${nom}" style="left:${b*W}%"></button>`}).join("");
 f.innerHTML=`<div class="fbox feuille murf piano"><b>Le piano</b>
 <div class="clavier" style="--w:${W}%">${touches}</div>
 <p class="c partition">Essaie <b>Au clair de la lune</b> : Do Do Do Ré Mi, Ré, Do Mi Ré Ré Do</p>
 <div class="two"><button class="go" id="feteOk">Fermer</button></div></div>`;
 f.classList.add("clair");f.classList.remove("hide");
 $("#feteOk").onclick=()=>{f.classList.add("hide");f.classList.remove("clair")};
 /* au premier contact du doigt (pointerdown), pas au relâché : sinon la note arrive en retard */
 f.querySelector(".clavier").addEventListener("pointerdown",e=>{const k=e.target.closest("[data-note]");if(!k)return;e.preventDefault();
  notePiano(+k.dataset.note);k.classList.add("appui");setTimeout(()=>k.classList.remove("appui"),160)});
}

/* l'appareil en or : un flash blanc, le bruit de l'obturateur, et on compte les photos */
function flashPhoto(){
 const f=document.createElement("div");f.className="flash";$("#visite").append(f);setTimeout(()=>f.remove(),650);
 obturateur();vibre("ok");save.photos=(save.photos||0)+1;store();
 bulleVisite(`<img src="${imgObjet("appareil_or")}" alt=""> Clic ! Photo n° ${save.photos} de ta salle`,2200,"photo");
}
function obturateur(){
 if(save.snd===false)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
  /* deux petits « clacs » : un bruit blanc très court, filtré pour sonner métallique */
  const n=AC.sampleRate*.04,buf=AC.createBuffer(1,n,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  for(const dt of[0,.09]){const src=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+dt;
   src.buffer=buf;fl.type="bandpass";fl.frequency.value=dt?1800:2600;g.gain.value=.5;src.connect(fl).connect(g).connect(AC.destination);src.start(t)}
 }catch(e){}
}
/* le coucher de soleil doré : la lumière de la pièce devient orangée ; on retouche pour revenir au jour */
function coucher(){
 save.salleCouchant=!save.salleCouchant;store();son("tap");
 $("#visite .monde").classList.toggle("couchant",save.salleCouchant);
 bulleVisite(save.salleCouchant?`<img src="${imgObjet("cadre_or")}" alt=""> La lumière du coucher de soleil`:`<img src="${imgObjet("cadre_or")}" alt=""> Retour à la lumière du jour`,1800,"lumiere");
}

/* --- Les compagnons : ils vivent dans la salle dès qu'elle les a gagnés ---
 Chacun a sa petite vie : il se promène sur le parquet, s'assoit (et cligne des yeux, bouge la queue), fait la
 sieste, puis bâille et s'étire en se réveillant. Une caresse (un toucher) le rend content : il saute de joie,
 ronronne ou fait « wouf », et un cœur s'envole au-dessus de sa tête.
 Chaque geste est une bande de 4 images (outils/decouper_planches.py) : le CSS en montre une à la fois.
 ANIM : [largeur/hauteur d'une image, hauteur d'affichage en % de la pièce], recopié depuis ce script. */
const ANIM={"chat_assis":[0.888,11.5],"chat_content":[0.883,11.45],"chat_dort":[1.33,9.26],"chat_etire":[1.49,10.28],"chat_marche":[1.147,10.21],"chien_assis":[0.914,12.5],"chien_content":[1.076,11.92],"chien_dort":[2.01,8.01],"chien_etire":[1.328,11.07],"chien_marche":[1.142,11.0]};
const GESTE={assis:"assis",marche:"marche",sieste:"dort",content:"content",etire:"etire"};
const COMPAGNONS=["chat","chien"];
const anim={},vieT={},ticT={};
const compagnonsLa=()=>COMPAGNONS.filter(q=>aObjet("compagnon_"+q));
function styleGeste(q,etat){
 const g=GESTE[etat],[r,h]=ANIM[q+"_"+g];
 return{h,r,img:`url(img/a-${q}_${g}.webp)`};
}
function htmlCompagnons(fin){
 return compagnonsLa().map((q,i)=>{
  const a=anim[q]||(anim[q]={x:20+i*20,y:95,etat:"assis",dir:1});
  a.x=Math.min(fin-6,Math.max(6,a.x));
  if(a.etat==="marche")a.etat="assis";   /* la pièce est redessinée en pleine promenade : il est arrivé, il s'assoit */
  const g=styleGeste(q,a.etat);
  return`<button class="compagnon ${q} ${a.etat}" data-compagnon="${q}" aria-label="Caresser ${q==="chat"?"ton chaton":"ton chiot"}" style="left:${X(a.x)}%;bottom:${100-a.y}%;z-index:${Math.round(a.y)};height:${g.h}%;--r:${g.r};--dir:${a.dir};--f:${a.etat==="etire"?3:0}"><i class="spr" style="background-image:${g.img}"></i><span class="zz" aria-hidden="true">z<i>z</i></span></button>`}).join("");
}
function etatCompagnon(el,q,etat){
 const a=anim[q],g=styleGeste(q,etat);a.etat=etat;clearTimeout(ticT[q]);
 el.className=`compagnon ${q} ${etat}`;
 el.style.height=g.h+"%";el.style.setProperty("--r",g.r);el.style.setProperty("--dir",a.dir);
 el.style.setProperty("--f",etat==="etire"?3:0);   /* après le geste joué une fois, il reste sur la dernière image */
 el.querySelector(".spr").style.backgroundImage=g.img;
 if(etat==="assis")petitsGestes(q);
}
/* assis, il ne reste pas figé : il cligne des yeux, penche la tête, bouge la queue */
function petitsGestes(q){
 clearTimeout(ticT[q]);
 ticT[q]=setTimeout(()=>{
  const el=$(`#visite [data-compagnon="${q}"]`);if(!el||anim[q].etat!=="assis")return;
  const r=Math.random(),f=r<.5?2:r<.75?1:3,duree=f===2?170:1400+Math.random()*1200;
  el.style.setProperty("--f",f);
  ticT[q]=setTimeout(()=>{el.style.setProperty("--f",0);petitsGestes(q)},duree);
 },1600+Math.random()*2600);
}
/* sa plus grande largeur et sa plus grande hauteur (couché, il est plus large) : de quoi ne jamais toucher */
const largeurMax=q=>Math.max(...Object.values(GESTE).map(g=>ANIM[q+"_"+g][0]*ANIM[q+"_"+g][1]));
const hauteurMax=q=>Math.max(...Object.values(GESTE).map(g=>ANIM[q+"_"+g][1]));
/* ce qui occupe le sol, d'après les places (et pas d'après les images : à l'ouverture elles ne sont pas encore
 chargées). Une place compte pour toute sa largeur maximale : c'est large, mais jamais trop juste. */
function obstacles(){
 const fin=PARTIES[taille()-1].fin,vt=VITRINE;
 const obs=PLACES.filter(p=>p.place==="sol"&&p.x<fin&&objet(save.salle[p.id])).map(p=>{const o=objet(save.salle[p.id]);
  return{g:p.x-p.w/2,d:p.x+p.w/2,h:p.y-o[4],b:p.y}});
 if(save.achats.vitrine)obs.push({g:vt.x-vt.h*.27,d:vt.x+vt.h*.27,h:vt.y-vt.h,b:vt.y});   /* la vitrine */
 DECOR.filter(d=>d.l&&d.x<fin).forEach(d=>obs.push({g:d.x-d.l/2,d:d.x+d.l/2,h:d.y-d.h,b:d.y}));   /* la porte, la console */
 return obs;
}
function libre(q,x,y,obs=obstacles()){
 const fin=PARTIES[taille()-1].fin,w=largeurMax(q)/2,h=hauteurMax(q),air=1.8;
 if(x-w<2||x+w>fin-2)return false;
 if(obs.some(o=>x-w<o.d+air&&x+w>o.g-air&&y-h<o.b+air&&y>o.h-air))return false;
 return!COMPAGNONS.some(o=>o!==q&&anim[o]&&compagnonsLa().includes(o)&&Math.abs(anim[o].x-x)<w+largeurMax(o)/2+air);
}
function placeLibre(q,pres){
 const fin=PARTIES[taille()-1].fin,obs=obstacles();
 for(let essai=0;essai<60;essai++){
  const x=essai<30&&pres!=null?pres+(Math.random()*2-1)*50:6+Math.random()*(fin-12),y=86+Math.random()*11;
  if(pres!=null&&Math.abs(x-pres)<14)continue;                 /* une vraie promenade, pas du sur-place */
  if(libre(q,x,y,obs))return{x,y};
 }
 return null;
}
/* après chaque dessin de la pièce : un compagnon qui gêne (un objet vient d'être posé là) change de place */
function placeCompagnons(){
 const obs=obstacles();
 compagnonsLa().forEach(q=>{const a=anim[q],el=$(`#visite [data-compagnon="${q}"]`);if(!a||!el||libre(q,a.x,a.y,obs))return;
  const l=placeLibre(q,null);if(!l)return;a.x=l.x;a.y=l.y;
  el.style.left=X(a.x)+"%";el.style.bottom=100-a.y+"%";el.style.zIndex=Math.round(a.y)});
}
function vie(q){
 clearTimeout(vieT[q]);
 const v=$("#visite"),a=anim[q];if(!v||!v.classList.contains("on")||!a)return;
 const el=v.querySelector(`[data-compagnon="${q}"]`);if(!el)return;
 const r=Math.random(),fin=PARTIES[taille()-1].fin,ensuite=(ms)=>vieT[q]=setTimeout(()=>vie(q),ms);
 if(a.etat==="sieste"){
  if(r<.55&&libre(q,a.x,a.y))return ensuite(6000);              /* il continue sa sieste */
  a.dir=Math.random()<.5?-1:1;etatCompagnon(el,q,"etire");        /* il bâille et s'étire */
  vieT[q]=setTimeout(()=>{etatCompagnon(el,q,"assis");ensuite(2500+Math.random()*2500)},2100);
  return;
 }
 const gene=!libre(q,a.x,a.y),l=(r<.55||gene)&&!calm?placeLibre(q,a.x):null;
 if(l){                                                           /* il part se promener, vers une place libre */
  const nx=l.x,ny=l.y;
  const dur=Math.max(1.4,Math.hypot(nx-a.x,ny-a.y)/(q==="chien"?8:5.5));
  a.dir=nx<a.x?-1:1;etatCompagnon(el,q,"marche");
  el.style.transition=`left ${dur}s linear,bottom ${dur}s linear`;
  requestAnimationFrame(()=>{a.x=nx;a.y=ny;el.style.left=X(nx)+"%";el.style.bottom=100-ny+"%";el.style.zIndex=Math.round(ny)});
  vieT[q]=setTimeout(()=>{el.style.transition="none";etatCompagnon(el,q,"assis");ensuite(3500+Math.random()*4000)},dur*1000+60);
  return;
 }
 if(r<.8){etatCompagnon(el,q,"assis");return ensuite(4500+Math.random()*5000)}
 etatCompagnon(el,q,"sieste");ensuite(10000+Math.random()*8000);  /* une petite sieste */
}
function lanceVie(){
 compagnonsLa().forEach((q,i)=>{
  Object.values(GESTE).forEach(g=>{new Image().src=`img/a-${q}_${g}.webp`});   /* prêtes avant le premier geste */
  clearTimeout(vieT[q]);vieT[q]=setTimeout(()=>vie(q),1800+i*1300);
  if(anim[q]&&anim[q].etat==="assis")petitsGestes(q);
 });
}
function stoppeVie(){for(const q in vieT)clearTimeout(vieT[q]);for(const q in ticT)clearTimeout(ticT[q])}
function caresse(el,qui){
 const a=anim[qui];clearTimeout(vieT[qui]);
 /* il s'arrête là où il est, même en pleine promenade ou en pleine sieste */
 const r=el.getBoundingClientRect(),m=$("#visite .monde").getBoundingClientRect();
 a.x=(r.left+r.width/2-m.left)/m.height*100;a.y=(r.bottom-m.top)/m.height*100;
 el.style.transition="none";el.style.left=X(a.x)+"%";el.style.bottom=100-a.y+"%";
 etatCompagnon(el,qui,"content");vibre("ok");
 const c=document.createElement("img");c.className="coeur-vole";c.src="img/st-coeur.webp";c.alt="";el.append(c);setTimeout(()=>c.remove(),1400);
 cri(qui);save.caresses=(save.caresses||0)+1;store();
 vieT[qui]=setTimeout(()=>{etatCompagnon(el,qui,"assis");vieT[qui]=setTimeout(()=>vie(qui),3000)},1900);
}
function cri(qui){
 if(save.snd===false)return;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
  const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();
  if(qui==="chat"){
   /* ronron : un son grave qui vibre 25 fois par seconde */
   const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=25;lg.gain.value=.05;lfo.connect(lg).connect(g.gain);
   o.type="sawtooth";o.frequency.value=70;f.type="lowpass";f.frequency.value=400;
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.1);g.gain.linearRampToValueAtTime(0,t+.9);
   o.connect(f).connect(g).connect(AC.destination);o.start(t);lfo.start(t);o.stop(t+.95);lfo.stop(t+.95);
  }else{
   /* « wouf » : un son court qui descend */
   o.type="triangle";o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(180,t+.16);f.type="lowpass";f.frequency.value=1200;
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.18,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.2);
   o.connect(f).connect(g).connect(AC.destination);o.start(t);o.stop(t+.22);
  }
 }catch(e){}
}

/* glisser : au doigt, c'est le défilement normal du téléphone (avec son élan) ;
 à la souris, on tire la pièce, et la molette la fait aussi défiler de côté */
function brancheGlisse(sc){
 let x0=null,s0=0,bouge=false;
 sc.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.target.closest(".vstk.mobile"))return;x0=e.clientX;s0=sc.scrollLeft;bouge=false});
 addEventListener("pointermove",e=>{if(x0==null)return;const dx=e.clientX-x0;if(Math.abs(dx)>5)bouge=true;sc.scrollLeft=s0-dx});
 addEventListener("pointerup",()=>{x0=null});
 sc.addEventListener("click",e=>{if(bouge){e.stopPropagation();e.preventDefault();bouge=false}},true);
 sc.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){sc.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
}

/* --- Écran des trophées --- */
function trophesVue(){
 const n=Object.keys(save.trophees).length;
 const L=[...TROPHEES].sort((a,b)=>(!!save.trophees[b.id])-(!!save.trophees[a.id]));
 $("#salle").innerHTML=`${barreSalle("Mes trophées")}
 <div class="today">${`<img class="mhead" src="img/t-flamme100.webp" alt="">`}<div><small>Trophées</small><b>${n} sur ${TROPHEES.length}</b><span class="mbar"><i style="width:${n/TROPHEES.length*100}%"></i></span></div>${infoBtn("trophees")}</div>
 ${bulle("trophees","Les trophées se gagnent en révisant : une médaille d'or dans un cours, du temps passé à répondre, des examens blancs réussis, ta flamme. Ils se rangent tout seuls dans la vitrine de ta salle, une fois qu'elle est achetée (dans la Boutique). Le temps compte seulement quand tu réponds : une pause de plus d'une minute ne compte pas.")}
 <h3 class="mh">Objets uniques</h3>
 <div class="trophs">${SPECIAUX.map(x=>{const o=objet(x.k),a=aObjet(x.k);
  return`<div class="troph spec${a?" ok":""}"><img class="${a?"":"verrou"}" src="${imgObjet(x.k)}" alt=""><div><b>${esc(o[1])} <span class="rar r-unique">Unique</span></b><small>${esc(x.quoi)}</small>${a?`<em>Gagné le ${dateFr(save.objets[x.k])}</em>`:`<span class="mbar"><i style="width:${Math.min(1,n/x.n)*100}%"></i></span><em>${Math.min(n,x.n)} / ${x.n} trophées</em>`}</div></div>`}).join("")}</div>
 <h3 class="mh">Les trophées</h3>
 <div class="trophs">${L.map(t=>{const ok=save.trophees[t.id],v=Math.min(t.val(),t.max);
  return`<div class="troph${ok?" ok":""}"><img src="${imgTrophee(t)}" alt=""><div><b>${esc(t.nom)}</b><small>${esc(t.quoi)}</small>${ok?`<em>Débloqué le ${dateFr(ok)}</em>`:`<span class="mbar"><i style="width:${v/t.max*100}%"></i></span><em>${t.txt(v)}</em>`}</div></div>`}).join("")}</div>`;
}
/* le bouton « Mes trophées » de l'écran Progrès */
/* la vitrine des trophées s'achète dans la Boutique (pas dans la salle) ; la carte disparaît une fois achetée */
function carteVitrine(){
 if(save.achats.vitrine){
  if(save.achats.grandeVitrine)return"";
  const n=Object.keys(save.trophees).length,max=placesVitrine(),att=enAttenteVitrine(),grande=Math.max(7,Math.ceil(TROPHEES.length/VITRINE.etageres.length))*VITRINE.etageres.length;
  return`<div class="palierbtn agrandbtn vitrinebtn"><span class="pimg"><img src="img/salle-vitrine.webp" alt=""></span><span><b>Agrandir la vitrine</b><small>${grande} places au lieu de ${max}. ${att?`Elle est pleine : ${pl(att,"trophée")} ${att>1?"attendent":"attend"} une place.`:`Déjà ${n} sur ${max}.`}</small></span><button class="go mini" data-vitrine2${save.pieces<VITRINE.prixGrande?" disabled":""}><img class="ico i" src="img/i-piece.webp" alt=""> ${VITRINE.prixGrande}</button></div>`;
 }
 return`<div class="palierbtn agrandbtn vitrinebtn"><span class="pimg"><img src="img/salle-vitrine.webp" alt=""></span><span><b>La vitrine des trophées</b><small>Elle s'installe dans ta salle, et tes trophées s'y rangent tout seuls.</small></span><button class="go mini" data-vitrine${save.pieces<VITRINE.prix?" disabled":""}><img class="ico i" src="img/i-piece.webp" alt=""> ${VITRINE.prix}</button></div>`;
}
function achatVitrine(){
 if(save.achats.vitrine)return;
 if(save.pieces<VITRINE.prix)return toast(`La vitrine coûte ${VITRINE.prix} pièces : il t'en manque ${VITRINE.prix-save.pieces}.`);
 save.pieces-=VITRINE.prix;save.achats.vitrine=1;store();majTop();son("fin");vibre("fin");
 if(typeof boutique==="function"&&vue==="boutique")boutique(rayon);   /* la carte se met à jour sur place */
 toast(`Ta vitrine est installée dans <b>Ma salle</b> : ${Object.keys(save.trophees).length?"tes trophées y sont rangés !":"tes trophées viendront s'y ranger."}`);
}
function achatGrandeVitrine(){
 if(!save.achats.vitrine||save.achats.grandeVitrine)return;
 if(save.pieces<VITRINE.prixGrande)return toast(`Agrandir la vitrine coûte ${VITRINE.prixGrande} pièces : il t'en manque ${VITRINE.prixGrande-save.pieces}.`);
 save.pieces-=VITRINE.prixGrande;save.achats.grandeVitrine=1;store();majTop();son("fin");vibre("fin");
 if(typeof boutique==="function"&&vue==="boutique")boutique(rayon);
 toast(`Ta vitrine est agrandie : <b>${placesVitrine()} places</b> pour tes trophées.`);
}
function carteAgrandir(){
 const suiv=PARTIES[taille()];if(!suiv)return"";
 const n=PLACES.filter(p=>p.x>=PARTIES[taille()-1].fin&&p.x<suiv.fin).length;
 return`<div class="palierbtn agrandbtn"><span class="pimg"><img src="img/i-agrandir.webp" alt=""></span><span><b>Agrandir ma salle</b><small>Pousse le mur : ${n} places de plus pour tes objets. Ce qu'il y a derrière ? Surprise !</small></span><button class="go mini" data-agrandir${save.pieces<suiv.prix?" disabled":""}><img class="ico i" src="img/i-piece.webp" alt=""> ${suiv.prix}</button></div>`;
}
/* pour l'inventaire de la boutique : pas de bouton vers la salle, juste la collection d'un coup d'œil */
function collectionObjets(){
 const a=OBJETS.filter(o=>aObjet(o[0])).length,poses=Object.values(save.salle);
 const ou=o=>o[5]===""?(o[3]==="legendaire"?"Coffres doré et royal":"Dans les coffres"):o[5]==="palier"?`Flamme de ${(PALIERS.find(p=>p[2]===o[0])||[])[0]} jours`
  :o[5]==="trophees"?`${(SPECIAUX.find(x=>x.k===o[0])||{}).n} trophées`:`Coffre ${{bois:"en bois",or:"doré",royal:"royal"}[o[5]]}`;
 return`<div class="mhl"><h3 class="mh">Mes objets de déco</h3><span class="compte">${a} sur ${OBJETS.length}</span>${infoBtn("invobj")}</div>
 ${bulle("invobj","Ceux que tu n'as pas encore restent cachés, comme dans les coffres, avec l'endroit où les trouver. <b>Touche une carte pour la retourner</b> : derrière, ce que fait l'objet. Pour les placer, va dans <b>Ma salle</b> et touche <b>Arranger</b>.")}
 <div class="contenu invobj">${OBJETS.map(o=>{const m=aObjet(o[0]);
  /* pas encore à elle : caché comme dans les coffres (point d'interrogation, « ??? »), et le dos ne dit rien */
  if(!m)return`<button class="obj r-${o[3]} cache" data-retourne aria-pressed="false" aria-label="Objet mystère : retourner la carte"><span class="noir"><img src="img/i-mystere.webp" alt=""></span><b>???</b><small>${ou(o)}</small><span class="dos" aria-hidden="true"><em class="sans">Mystère</em><i>Trouve-le pour découvrir ce qu'il fait.</i></span></button>`;
  return`<button class="obj r-${o[3]}" data-retourne aria-pressed="false" aria-label="${esc(o[1])} : retourner la carte"><img src="${imgObjet(o[0])}" alt=""><b>${esc(o[1])}</b><small>${o[2]==="compagnon"||poses.includes(o[0])?"Dans ta salle":"Rangé"}</small>${dosCarte(o[0])}</button>`}).join("")}</div>`;
}
function boutonTrophees(){
 const n=Object.keys(save.trophees).length,der=TROPHEES.filter(t=>save.trophees[t.id]).sort((a,b)=>save.trophees[a.id]<save.trophees[b.id]?-1:1).pop();
 return`<button class="palierbtn" data-sal="trophees"><span class="pimg"><img src="${der?imgTrophee(der):"img/t-flamme100.webp"}" alt=""></span><span><b>Mes trophées</b><small>${n} sur ${TROPHEES.length} débloqués</small></span><i aria-hidden="true">›</i></button>`;
}
const dateFr=d=>{const[a,m,j]=d.split("-");return`${+j} ${["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][m-1]}`};

/* --- Écran des coffres --- */
function coffresVue(){
 $("#salle").innerHTML=`${barreSalle("Les coffres")}
 <div class="bourse"><img src="img/i-tas.webp" alt="" onerror="this.src='img/i-piece.webp'"><div><small>Tes pièces</small><b>${save.pieces}</b></div>${infoBtn("coffres","Comment marchent les coffres")}</div>
 ${bulle("coffres",`<ul><li>Un coffre te donne <b>un objet</b> pour décorer ta salle.</li><li>Tu ne tombes <b>jamais deux fois</b> sur le même objet : quand tu as tout trouvé, le coffre est complet.</li><li>Plus le coffre est cher, plus les objets <b>rares</b> sortent souvent. Les chances sont écrites dans chaque coffre.</li><li>Certains objets n'existent <b>que dans un seul coffre</b>, et les <b>légendaires</b> ne sortent que des coffres doré et royal.</li><li>Un coffre en bois, c'est à peu près 20 minutes de révision.</li></ul>`)}
 <div class="coffres">${COFFRES.map(c=>{const t=contenuCoffre(c).length,m=manque(c).length,fini=!m;
  return`<div class="coffre"><button class="cimg" data-sal="coffre:${c.k}" aria-label="Voir le contenu"><img src="img/c-${c.k}-ferme.webp" alt=""></button>
  <div class="cinfo"><b>${c.nom}</b><small>${t-m} sur ${t} objets trouvés</small><button class="lien" data-sal="coffre:${c.k}">Voir le contenu</button></div>
  ${fini?`<span class="etat">Complet</span>`:`<button class="go mini" data-ouvrir="${c.k}"${save.pieces<c.prix?" disabled":""}><img class="ico i" src="img/i-piece.webp" alt=""> ${c.prix}</button>`}</div>`}).join("")}</div>`;
}
function coffreVue(k){
 const c=coffre(k);if(!c)return coffresVue();
 const L=contenuCoffre(c).sort((a,b)=>Object.keys(RAR).indexOf(a[3])-Object.keys(RAR).indexOf(b[3]));
 $("#salle").innerHTML=`${barreSalle(c.nom,"coffres")}
 <div class="today"><img class="mhead" src="img/c-${k}-ouvert.webp" alt=""><div><small>${manque(c).length?"Tes chances à la prochaine ouverture":"Coffre complet"}</small><span class="chances">${chancesActuelles(c).map(([r,p])=>`<span class="rar r-${r}">${RAR[r]} ${p} %</span>`).join("")}</span></div>${infoBtn("chances","Comment sont calculées les chances")}</div>
 ${bulle("chances",`Au départ : ${Object.entries(c.chances).filter(([,p])=>p>0).map(([r,p])=>`${RAR[r].toLowerCase()} ${p} %`).join(", ")}. Comme tu ne retombes jamais sur un objet que tu as déjà, une rareté dont tu as tout trouvé disparaît, et les autres montent d'autant.`)}
 <div class="contenu">${L.map(o=>{const a=aObjet(o[0]);
  return`<div class="obj r-${o[3]}${a?"":" cache"}">${a?`<img src="${imgObjet(o[0])}" alt="">`:`<span class="noir"><img src="img/i-mystere.webp" alt=""></span>`}<b>${a?esc(o[1]):"???"}</b><small>${RAR[o[3]]}${FONCTIONS[o[0]]?" · interactif":""}</small></div>`}).join("")}</div>
 ${manque(c).length?`<div class="two cta"><button class="go" data-ouvrir="${k}"${save.pieces<c.prix?" disabled":""}>Ouvrir · <img class="ico i" src="img/i-piece.webp" alt=""> ${c.prix}</button></div>`:`<p class="tip c">Tu as tout trouvé dans ce coffre, bravo !</p>`}`;
}

/* --- Ouverture : le coffre tremble, s'ouvre, l'objet sort (3 secondes en tout) --- */
function ouvrir(k){
 const c=coffre(k);if(!c)return;
 if(save.pieces<c.prix)return toast(`Il te manque ${c.prix-save.pieces} pièces pour ce coffre.`);
 const o=tirage(c);if(!o)return;
 save.pieces-=c.prix;save.objets[o[0]]=dayStr();store();majTop();
 const f=$("#fete");f.classList.remove("clair");
 f.innerHTML=`<div class="fbox ouverture r-${o[3]}"><button class="canim" aria-label="Toucher le coffre pour l'ouvrir"><img class="cf" src="img/c-${k}-ferme.webp" alt=""><img class="co" src="img/c-${k}-ouvert.webp" alt=""><img class="cobj" src="${imgObjet(o[0])}" alt=""></button>
 <p class="ctap">Touche le coffre <b>3 fois</b> pour l'ouvrir !</p>
 <div class="crev"><span class="rar r-${o[3]}">${RAR[o[3]]}${o[3]==="exclusif"?" · "+c.nom.toLowerCase():""}</span><b>${esc(o[1])}</b>${FONCTIONS[o[0]]?`<p class="fct">${FONCTIONS[o[0]]}</p>`:""}<div class="two"><button class="go" id="placer">Le placer</button><button class="go ghost" id="feteOk">Plus tard</button></div></div></div>`;
 f.classList.remove("hide");
 /* c'est elle qui ouvre : chaque toucher le fait trembler plus fort, le 3ᵉ l'ouvre */
 const box=f.querySelector(".ouverture");let n=0;
 f.querySelector(".canim").onclick=()=>{
  if(box.classList.contains("ouvert"))return;
  n++;
  if(n>=3||calm){box.classList.add("ouvert");son(o[3]==="commun"?"ok":"fin");vibre("fin");return}
  son("tap");vibre("ok");box.dataset.tap=n;box.classList.remove("secoue");void box.offsetWidth;box.classList.add("secoue");
 };
 $("#feteOk").onclick=()=>{f.classList.add("hide");salle(sousSalle)};
 $("#placer").onclick=()=>{f.classList.add("hide");arrange=true;salle();choisir(PLACES.find(p=>p.place===o[2]&&!save.salle[p.id]&&(!p.vitrine||save.achats.vitrine)&&p.x<PARTIES[taille()-1].fin&&(!p.petit||o[4]<=PETIT))?.id||null,o[0])};
}

/* --- Choisir l'objet d'une place (une feuille en bas de l'écran) --- */
function choisir(id,mettre){
 const p=PLACES.find(x=>x.id===id);
 if(!p){if(mettre)toast("Toutes les places de ce type sont prises : touche-en une pour changer d'objet.");return}
 if(mettre){poserObjet(p.id,mettre);return}
 $("#fete").classList.remove("clair");
 const act=save.salle[p.id],ailleurs=Object.entries(save.salle).filter(([id])=>id!==p.id).map(([,k])=>k);
 /* seulement ce qui est libre : un objet déjà posé ailleurs n'apparaît pas (on croirait en avoir plus) */
 const tous=OBJETS.filter(o=>o[2]===p.place&&aObjet(o[0])&&(!p.petit||o[4]<=PETIT)),L=tous.filter(o=>!ailleurs.includes(o[0]));
 const lieu=p.petit?"devant, par terre (un petit objet)":{meuble:"sur le meuble",sol:"par terre",mur:"au mur"}[p.place];
 const f=$("#fete");
 f.innerHTML=`<div class="fbox feuille"><b>Un objet ${lieu}</b>
 ${L.length?"":tous.length?`<p>Tous tes objets à mettre ${lieu} sont déjà posés ailleurs. Enlève-en un pour le mettre ici, ou trouve-en d'autres dans les coffres.</p>`:`<p>Tu n'as pas encore d'objet à mettre ${lieu}. Les coffres en donnent !</p>`}
 <div class="choix">${L.map(o=>`<button class="obj r-${o[3]}${o[0]===act?" sel":""}" data-poser="${o[0]}"><img src="${imgObjet(o[0])}" alt=""><small>${esc(o[1])}</small></button>`).join("")}<button class="obj achat" data-sal="coffres"><img src="img/c-bois-ferme.webp" alt=""><small>Acheter un coffre</small></button></div>
 <div class="two">${act?`<button class="go ghost" data-poser="">Enlever</button>`:""}<button class="go ghost" id="feteOk">Fermer</button></div></div>`;
 f.classList.remove("hide");placeChoisie=p.id;
 $("#feteOk").onclick=()=>f.classList.add("hide");
}
/* --- Décorer le mur : une barre compacte qui flotte au-dessus du sol (comme « Décorer » pour le fond) ---
 Onglets Couleur / Motif / Stickers, une rangée de petites pastilles, et pour un sticker choisi :
 l'angle, la taille et « Retirer ». Le mur reste visible pendant qu'on essaie. */
let murMode=false,murTab="fond",choixStk=-1,tireStk=null;
const MAX_STK=15,MUR_H=.72;   /* le mur occupe les 72 % du haut de la pièce */
function dessineMurBarre(){
 const v=$("#visite");if(!v)return;let b=v.querySelector(".vmur");
 if(!murMode){b?.remove();return}
 const ancien=b?.querySelector(".mtray")?.scrollLeft||0;
 if(!b){b=document.createElement("div");b.className="vmur";v.append(b)}
 b.style.setProperty("--vbas",v.querySelector(".vbas").offsetHeight+"px");
 const coul=MUR_COULEURS[murDe("fond")]||MUR_COULEURS.salle,C=murChoix(),t=(save.salleStick||[])[choixStk];
 let tray;
 if(murTab==="stick"){
  const miens=STICKERS.filter(([k])=>save.reserve[k]>0);
  tray=miens.length?miens.map(([k,n])=>`<button data-madd="${k}" aria-label="Coller ${esc(n)}"><img src="img/st-${k}.webp" alt="">${save.reserve[k]>1?`<i>${save.reserve[k]}</i>`:""}</button>`).join("")
   :`<p class="mvide">Ta réserve est vide : les stickers achetés et pas collés sur ton fond arrivent ici.</p>`;
 }else tray=C[murTab].map(([k,nom])=>`<button class="msw${murDe(murTab)===k?" on":""}" data-murk="${murTab}:${k}" aria-label="${esc(nom)}">${murTab==="fond"?`<span style="background:${MUR_COULEURS[k]}"></span>`
  :`<span class="apercu motif" data-motif="${k}" style="background-color:${coul}">${k==="salle"?`<i class="pois-salle"></i>`:""}</span>`}</button>`).join("");
 b.innerHTML=`<div class="mtabs">${[["fond","Couleur"],["motif","Motif"],["stick","Stickers"]].map(([k,n])=>`<button class="${murTab===k?"on":""}" data-mtab="${k}">${n}</button>`).join("")}${infoBtn("mur","Comment marche le mur")}</div>
 ${bulle("mur",`Les couleurs et les motifs achetés pour le fond de l'appli servent aussi pour le mur, sans repayer. Les stickers viennent de ta réserve : ceux que tu as achetés mais pas collés sur ton fond. Fais-les glisser au doigt ; « Retirer » les remet dans ta réserve.`)}
 <div class="dtray mtray">${tray}</div>
 ${murTab==="stick"&&t?`<div class="dbas"><div class="dtools"><label><span>Angle</span><input type="range" id="mAngle" min="-180" max="180" step="1" value="${t.r}" aria-label="Angle du sticker"></label><label><span>Taille</span><input type="range" id="mTaille" min="0.6" max="1.8" step="0.05" value="${t.s}" aria-label="Taille du sticker"></label></div><button class="dbtn" data-mretire>Retirer</button></div>`:""}`;
 b.querySelector(".mtray").scrollLeft=ancien;
 const ang=b.querySelector("#mAngle"),tai=b.querySelector("#mTaille");
 const regle=(champ,val)=>{const st=save.salleStick[choixStk];if(!st)return;st[champ]=+val;
  const e=$(`#visite .vstk[data-vstk="${choixStk}"]`);if(e){if(champ==="r")e.style.setProperty("--r",val+"deg");else e.style.height=7*val/MUR_H+"%"}};
 if(ang){ang.oninput=()=>regle("r",ang.value);tai.oninput=()=>regle("s",tai.value);ang.onchange=tai.onchange=()=>store()}
}
function murOuvre(on){
 if(!on)$$(".bulle:not([hidden])").forEach(x=>x.hidden=true);
 murMode=on;choixStk=-1;if(on)murTab="fond";
 dessineMonde();dessineBarres();dessineMurBarre();store();
}
function colleStk(k){
 save.salleStick=save.salleStick||[];
 if(save.salleStick.length>=MAX_STK)return toast(`${MAX_STK} stickers au plus sur le mur : retire-en un d'abord.`);
 if(!(save.reserve[k]>0))return;
 /* il se colle au milieu de ce qu'on voit, sur le mur */
 const sc=$("#visite .scene"),h=sc.clientHeight,fin=PARTIES[taille()-1].fin;
 const decal=sc.querySelector(".monde")?.offsetLeft||0;/* pièce centrée sur un grand écran (18/12/2026) */
 const x=Math.min(fin-4,Math.max(4,(sc.scrollLeft+sc.clientWidth/2-decal)/h*100));
 save.reserve[k]--;save.salleStick.push({k,x,y:Math.round(26+Math.random()*16),r:Math.round(Math.random()*24-12),s:1});
 choixStk=save.salleStick.length-1;store();son("tap");dessineMonde();dessineMurBarre();
}
/* faire glisser un sticker du mur (seulement en mode « Le mur ») */
document.addEventListener("pointerdown",e=>{
 const el=e.target.closest("#visite .vstk.mobile");if(!el)return;
 e.preventDefault();choixStk=+el.dataset.vstk;const t=save.salleStick[choixStk];
 tireStk={el,t,x0:e.clientX,y0:e.clientY,x:t.x,y:t.y,h:$("#visite .scene").clientHeight};el.setPointerCapture(e.pointerId);
 $$("#visite .vstk").forEach(x=>x.classList.toggle("choisi",x===el));
 if(murTab!=="stick"){murTab="stick"}dessineMurBarre();
});
document.addEventListener("pointermove",e=>{
 if(!tireStk)return;const{t,el,h}=tireStk,fin=PARTIES[taille()-1].fin;
 t.x=Math.min(fin-3,Math.max(3,tireStk.x+(e.clientX-tireStk.x0)/h*100));t.y=Math.min(68,Math.max(5,tireStk.y+(e.clientY-tireStk.y0)/h*100));
 el.style.left=X(t.x)+"%";el.style.top=t.y/MUR_H+"%";
});
document.addEventListener("pointerup",()=>{if(tireStk){tireStk=null;store()}});
function poserObjet(id,k){
 /* un objet n'est qu'à une seule place : on l'enlève d'abord de l'ancienne */
 for(const[i,v]of Object.entries(save.salle))if(v===k)delete save.salle[i];
 if(k)save.salle[id]=k;else delete save.salle[id];
 store();$("#fete").classList.add("hide");son("ok");salle(null);
 if(k)requestAnimationFrame(()=>montrePlace(id));
}

document.addEventListener("click",e=>{
 const T=e.target;
 if(T.closest("[data-sortir]")){son("tap");fermeVisite(true);return}
 const s=T.closest("[data-sal]");if(s){if(s.closest("#fete"))$("#fete").classList.add("hide");salle(s.dataset.sal||null);return}
 if(T.closest("[data-agrandir]")){agrandir();return}
 if(T.closest("[data-mur]")){son("tap");murOuvre(true);return}
 if(T.closest("[data-murfini]")){son("tap");murOuvre(false);return}
 const mt=T.closest("[data-mtab]");if(mt){murTab=mt.dataset.mtab;son("tap");dessineMurBarre();return}
 const ma=T.closest("[data-madd]");if(ma){colleStk(ma.dataset.madd);return}
 if(T.closest("[data-mretire]")){const t=save.salleStick[choixStk];if(t){save.reserve[t.k]=(save.reserve[t.k]||0)+1;save.salleStick.splice(choixStk,1);choixStk=-1;store();son("tap");dessineMonde();dessineMurBarre()}return}
 const mk=T.closest("[data-murk]");if(mk){
  /* on voit le mur changer tout de suite, la barre reste ouverte pour essayer d'autres choix */
  const[t,k]=mk.dataset.murk.split(":");save.salleMur={...(save.salleMur||{}),[t]:k};store();son("tap");dessineMonde();dessineMurBarre();return}
 if(T.closest("[data-arrange]")){arrange=!arrange;son("tap");salle(null);return}
 const po=T.closest("[data-poser]");if(po){poserObjet(placeChoisie,po.dataset.poser);return}
 const cp=T.closest("[data-compagnon]");if(cp){caresse(cp,cp.dataset.compagnon);return}
 const pl=T.closest("[data-place]");if(pl&&murMode)return;
 const fct=pl&&!arrange&&{piano:ouvrePiano,appareil_or:flashPhoto,cadre_or:coucher}[save.salle[pl.dataset.place]];
 if(fct){fct();return}
 /* hors du mode Arranger, un objet ne s'échange pas : il rebondit et dit son nom (le menu, c'est dans Arranger) */
 if(pl){if(arrange){choisir(pl.dataset.place);return}
  const o=objet(save.salle[pl.dataset.place]);if(!o)return;
  if(toucherObjet(pl,o[0])){if(o[0]==="chat_bonheur")bonheur(pl);else bulleVisite(`<b>${esc(o[1])}</b> · ${RAR[o[3]]}`,1800,"nom");return}
  pl.classList.remove("boing");void pl.offsetWidth;pl.classList.add("boing");vibre("tap");
  bulleVisite(`<b>${esc(o[1])}</b> · ${RAR[o[3]]}`,1800,"nom");return}
 const ou=T.closest("[data-ouvrir]");if(ou&&!ou.disabled){ouvrir(ou.dataset.ouvrir);return}
 if(T.closest("[data-vitrine]")){achatVitrine();return}
 if(T.closest("[data-vitrine2]")){achatGrandeVitrine();return}
});
/* au lancement : après le message des paliers (affiché à 1,5 s pendant 4 s), pour ne pas l'écraser */
setTimeout(verifTrophees,6000);
