/* Schémas des cours de sciences (SVG), repris du premier jeu */
/* ============ Couleurs et petites aides pour dessiner les schémas (SVG) ============ */
const C="#00a6d6",M="#e6007e",Y="#ffd400",G="#8a93a6";
/* flèche de (x1,y1) à (x2,y2) */
const ar=(x1,y1,x2,y2,c=G,w=2)=>{const a=Math.atan2(y2-y1,x2-x1),p=(d,s)=>`${(x2-d*Math.cos(a)+s*Math.sin(a)).toFixed(1)},${(y2-d*Math.sin(a)-s*Math.cos(a)).toFixed(1)}`;return`<line x1="${x1}" y1="${y1}" x2="${(x2-6*Math.cos(a)).toFixed(1)}" y2="${(y2-6*Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${p(9,4.5)} ${p(9,-4.5)}" fill="${c}"/>`};
/* lentille (objectif) */
const lens=(x,y,h=70)=>`<path d="M${x} ${y-h/2} Q${x+14} ${y} ${x} ${y+h/2} Q${x-14} ${y} ${x} ${y-h/2}Z" fill="#8ec3f0" stroke="${C}" stroke-width="2"/>`;
/* texte : T(x, y, texte, alignement, style en plus) */
const T=(x,y,t,a="middle",st="")=>`<text x="${x}" y="${y}" text-anchor="${a}"${st?` style="${st}"`:""}>${t}</text>`;
const svg=(h,b,lbl)=>`<svg viewBox="0 0 320 ${h}" role="img" aria-label="${lbl}">${b}</svg>`;

/* ============ Les schémas ============ */
const IL={
focale:()=>svg(162,`<line x1="0" y1="75" x2="320" y2="75" stroke="${G}" stroke-dasharray="4 3"/>`
 +[45,105].map(y=>ar(10,y,62,y,M,2.5)+`<line x1="60" y1="${y}" x2="120" y2="${y}" stroke="${M}" stroke-width="2.5"/><line x1="120" y1="${y}" x2="250" y2="75" stroke="${M}" stroke-width="2.5"/>`).join("")
 +lens(120,75,100)+`<rect x="250" y="30" width="8" height="90" fill="${C}"/><circle cx="250" cy="75" r="4" fill="${M}"/>`
 +T(10,128,"sujet très loin","start")+T(120,20,"objectif")+T(256,20,"capteur")+T(264,68,"F'","start")
 +ar(185,136,121,136,G)+ar(185,136,249,136,G)+T(185,128,"focale f'")+T(185,156,"= distance objectif → capteur"),
 "Rayons parallèles d'un sujet très loin, qui se croisent au foyer F' sur le capteur. La focale f' est la distance entre l'objectif et le capteur."),

diaph:()=>svg(140,[["f/2",26],["f/4",13],["f/8",6.5],["f/16",3.3]].map(([t,r],i)=>{const x=42+i*79;return`<circle class="k" cx="${x}" cy="46" r="34"/><circle cx="${x}" cy="46" r="${r}" fill="${Y}"/>${T(x,102,t,"middle","font-size:15px")}`}).join("")
 +ar(40,116,282,116,G)+T(160,136,"N grandit → trou plus petit"),
 "Le diaphragme vu de face à f/2, f/4, f/8 et f/16 : à chaque fois le trou jaune est 2 fois plus petit."),

angle:()=>svg(162,`<polygon points="105,80 15,20 15,140" fill="${C}" opacity=".22"/><line x1="135" y1="60" x2="15" y2="140" stroke="${C}" stroke-width="1.6"/><line x1="135" y1="100" x2="15" y2="20" stroke="${C}" stroke-width="1.6"/>${lens(105,80,56)}<rect x="135" y="60" width="7" height="40" fill="${C}"/>`
 +`<polygon points="225,80 170,65.3 170,94.7" fill="${M}" opacity=".25"/><line x1="300" y1="60" x2="170" y2="94.7" stroke="${M}" stroke-width="1.6"/><line x1="300" y1="100" x2="170" y2="65.3" stroke="${M}" stroke-width="1.6"/>${lens(225,80,56)}<rect x="300" y="60" width="7" height="40" fill="${M}"/>`
 +T(80,14,"focale courte")+T(240,14,"focale longue")+T(105,46,"objectif")+T(140,118,"capteur")+T(225,46,"objectif")+T(310,118,"capteur","end")
 +T(80,158,"= on voit large")+T(240,158,"= on voit serré"),
 "À gauche, focale courte : le capteur est près de l'objectif, le cône de vision est large. À droite, focale longue : le capteur est loin, le cône est étroit."),

pdc:()=>svg(130,`<rect class="k" x="8" y="50" width="34" height="26" rx="5"/><rect class="k" x="42" y="56" width="9" height="14" rx="2"/><line x1="52" y1="63" x2="316" y2="63" stroke="${G}"/>`
 +`<rect x="120" y="44" width="120" height="38" fill="${Y}" opacity=".55" stroke="#c9a400"/><line x1="160" y1="36" x2="160" y2="90" stroke="${M}" stroke-width="3"/>`
 +T(160,28,"mise au point")+T(86,58,"flou")+T(280,58,"flou")+T(180,104,"zone nette = profondeur de champ")+T(120,124,"1er plan net")+T(240,124,"dernier plan net"),
 "Profondeur de champ : autour du plan de mise au point, une zone nette jaune, entre le premier et le dernier plan net. Devant et derrière, c'est flou."),

macro:()=>svg(162,`<line x1="0" y1="70" x2="320" y2="70" stroke="${G}" stroke-dasharray="4 3"/>${ar(40,70,40,28,C,3)}${lens(160,70,100)}${ar(280,70,280,112,M,3)}<line x1="40" y1="28" x2="280" y2="112" stroke="${M}" stroke-width="1.5"/>`
 +T(40,18,"sujet")+T(316,128,"image à l'envers","end")+T(250,24,"même taille : 1:1")+T(250,42,"γ = −1")
 +`<line x1="40" y1="148" x2="158" y2="148" stroke="${G}"/><line x1="162" y1="148" x2="280" y2="148" stroke="${G}"/>`+T(100,142,"p = −2f'")+T(220,142,"p' = 2f'"),
 "Macro 1:1 : le sujet est à 2 focales devant l'objectif, l'image se forme à 2 focales derrière, de la même taille mais à l'envers."),

couches:()=>{const L=[["anti-rayure",16,"#d6e4f0"],["émulsion (AgBr)",28,"#6e6e6e"],["adhésive",18,"#e8e8e8"],["support",30,"#a9a9a9"],["anti-halo",18,"k"],["anti-curl",18,"#c9b79c"]];let y=28,o=ar(70,2,70,26,"#f2b800",3)+T(80,16,"lumière","start");
 for(const[t,h,c]of L){o+=(c==="k"?`<rect class="k" x="20" y="${y}" width="130" height="${h}"/>`:`<rect x="20" y="${y}" width="130" height="${h}" fill="${c}" stroke="#fff"/>`)+`<line x1="152" y1="${y+h/2}" x2="170" y2="${y+h/2}" stroke="${G}"/>${T(176,y+h/2+4.5,t,"start")}`;if(t.startsWith("ém"))for(let k=0;k<34;k++)o+=`<circle cx="${26+(k*37)%118}" cy="${y+4+(k*7)%20}" r="1.6" fill="#fff"/>`;y+=h}
 return svg(y+8,o,"Coupe d'une pellicule noir et blanc, de haut en bas : anti-rayure, émulsion avec les cristaux d'AgBr, adhésive, support, anti-halo, anti-curl.")},

latente:()=>{const X=[40,120,200,280],sq=(x,y,f)=>f==="k"?`<rect class="k" x="${x-24}" y="${y}" width="48" height="48" rx="7"/>`:f==="vide"?`<rect x="${x-24}" y="${y}" width="48" height="48" rx="7" fill="none" stroke="${G}" stroke-dasharray="4 3"/>`:`<rect x="${x-24}" y="${y}" width="48" height="48" rx="7" fill="#f2eee4" stroke="${G}"/>`;
 let o=["lumière","latente","révélateur","fixateur"].map((t,i)=>T(X[i],16,t)).join("");
 o+=T(8,36,"cristal qui a reçu de la lumière :","start","font-size:13px;fill:#5b6272");
 o+=sq(40,44)+ar(10,40,28,58,"#f2b800",2.5)+sq(120,44)+`<circle cx="120" cy="68" r="3" fill="#141821"/>`+sq(200,44,"k")+sq(280,44,"k");
 o+=T(120,108,"trop petit pour l'œil","middle","font-size:13px");
 o+=T(8,128,"cristal pas éclairé :","start","font-size:13px;fill:#5b6272");
 o+=sq(40,136)+sq(120,136)+sq(200,136)+sq(280,136,"vide")+T(280,165,"parti","middle","fill:#5b6272");
 for(const y of[68,160])for(let i=0;i<3;i++)o+=ar(X[i]+26,y,X[i+1]-26,y,G);
 o+=T(160,204,"Le fixateur enlève l'AgBr pas éclairé.");
 return svg(212,o,"Deux cristaux d'AgBr. Celui qui a reçu de la lumière : point d'argent invisible, puis grain noir au révélateur, qui reste après le fixateur. Celui qui n'a pas reçu de lumière ne change pas, puis le fixateur l'enlève.")},

negatif:()=>{const sc=(x,sky,body,t)=>`<rect x="${x}" y="8" width="120" height="80" rx="6" ${sky==="k"?'class="k"':`fill="${sky}" stroke="${G}"`}/><circle cx="${x+60}" cy="36" r="11" ${body==="k"?'class="k"':`fill="${body}"`}/><rect x="${x+46}" y="48" width="28" height="40" rx="6" ${body==="k"?'class="k"':`fill="${body}"`}/>${T(x+60,108,t)}`;
 return svg(118,sc(15,"#f7f3d9","k","la scène")+ar(140,48,178,48)+sc(185,"k","#f2f2f2","le négatif"),"À gauche, la scène : ciel clair et personne sombre. À droite, le négatif : ciel noir et personne claire.")},

chaine:()=>svg(200,[["Révélateur","5 à 10 min",C],["Bain d'arrêt","quelques secondes",M],["Fixateur","5 à 10 min","#13a05f"],["Lavage","10 à 20 min, à l'eau","#3a8fb7"],["Séchage","régulier, sans traces",G]].map(([t,s,c],i)=>{const y=6+i*36;return`<rect x="6" y="${y}" width="308" height="30" rx="10" fill="${c}" fill-opacity=".16" stroke="${c}"/><circle cx="24" cy="${y+15}" r="11" fill="${c}"/>${T(24,y+20,i+1,"middle","fill:#fff")}${T(42,y+20,t,"start","font-size:14px")}${T(306,y+20,s,"end","font-weight:400")}`}).join("")+T(160,194,"dans une cuve opaque (dans le noir)","middle","fill:#5b6272"),
 "Les 5 étapes dans l'ordre : révélateur 5 à 10 min, bain d'arrêt quelques secondes, fixateur 5 à 10 min, lavage 10 à 20 min, séchage régulier."),

ph:()=>svg(104,`<defs><linearGradient id="gph" x1="0" x2="1"><stop offset="0" stop-color="#e0312b"/><stop offset=".5" stop-color="#13a05f"/><stop offset="1" stop-color="#3949ab"/></linearGradient></defs><rect x="10" y="34" width="300" height="18" rx="9" fill="url(#gph)"/>`
 +`<polygon points="70,32 64,22 76,22" fill="${G}"/><polygon points="250,32 244,22 256,22" fill="${G}"/>`+T(70,16,"bain d'arrêt")+T(250,16,"révélateur")
 +T(10,70,"0 · acide","start")+T(160,70,"7")+T(310,70,"14 · basique","end")+T(70,94,"acide : pH < 7")+T(250,94,"basique : pH > 7"),
 "Échelle de pH de 0 à 14 : le bain d'arrêt est du côté acide, sous 7 ; le révélateur est du côté basique, au-dessus de 7."),

filtres:()=>svg(166,T(160,14,"lumière blanche (rouge + vert + bleu)")+[["JAUNE",Y,2,"le bleu","#141821"],["MAGENTA",M,1,"le vert","#fff"],["CYAN",C,0,"le rouge","#fff"]].map(([n,c,ab,t,tc],i)=>{const x=i*107+53;
 return[["#e0312b",0],["#13a05f",1],["#2f6db5",2]].map(([cc,k])=>`<line x1="${x-16+k*16}" y1="24" x2="${x-16+k*16}" y2="62" stroke="${cc}" stroke-width="4"/>${k==ab?"":`<line x1="${x-16+k*16}" y1="86" x2="${x-16+k*16}" y2="118" stroke="${cc}" stroke-width="4"/>`}`).join("")
 +`<rect x="${x-40}" y="62" width="80" height="24" rx="5" fill="${c}"/>${T(x,79,n,"middle","fill:"+tc)}${T(x,138,"absorbe")}${T(x,156,t)}`}).join(""),
 "La lumière blanche arrive sur 3 filtres. Le jaune absorbe le bleu, le magenta absorbe le vert, le cyan absorbe le rouge : les deux autres couleurs passent."),

filmc:()=>{const L=[["protection",15,"#e9edf2"],["voit le bleu → fait du jaune",22,"#8ec3f0"],["filtre jaune (bloque le bleu)",15,Y],["voit le vert → fait du magenta",22,"#a5d6a7"],["intercouche",15,"#e9edf2"],["voit le rouge → fait du cyan",22,"#ff9e80"],["antihalo",15,"k"],["support (plastique)",22,"#cfcfcf"]];let y=8,o="";
 for(const[t,h,c]of L){o+=(c==="k"?`<rect class="k" x="8" y="${y}" width="72" height="${h}"/>`:`<rect x="8" y="${y}" width="72" height="${h}" fill="${c}" stroke="#fff"/>`)+`<line x1="82" y1="${y+h/2}" x2="92" y2="${y+h/2}" stroke="${G}"/>${T(96,y+h/2+4.5,t,"start")}`;y+=h}
 return svg(y+8,o,"Coupe d'un film négatif couleur, de haut en bas : protection, couche qui voit le bleu et fait du jaune, filtre jaune, couche qui voit le vert et fait du magenta, intercouche, couche qui voit le rouge et fait du cyan, antihalo, support.")},

negc:()=>{const S=[["rouge","#e0312b",C,"cyan"],["vert","#13a05f",M,"magenta"],["bleu","#2f6db5",Y,"jaune"],["jaune",Y,"#2f6db5","bleu"],["magenta",M,"#13a05f","vert"],["blanc","#fff","k","noir"]];
 return svg(150,S.map(([n,a,b,nb],i)=>{const x=i*52+6;return`<rect x="${x}" y="22" width="46" height="34" rx="4" fill="${a}" stroke="${G}"/>`+(b==="k"?`<rect class="k" x="${x}" y="64" width="46" height="34" rx="4"/>`:`<rect x="${x}" y="64" width="46" height="34" rx="4" fill="${b}" stroke="${G}"/>`)+T(x+23,15,n)+T(x+23,116,nb,"middle","fill:#5b6272")}).join("")
 +T(160,142,"en haut : le sujet · en bas : son négatif"),
 "En haut, les couleurs du sujet : rouge, vert, bleu, jaune, magenta, blanc. En bas, ce qu'elles donnent sur le négatif : cyan, magenta, jaune, bleu, vert, noir.")},

masque:()=>svg(112,`<rect x="10" y="8" width="300" height="58" rx="4" fill="#d9822b"/>${[0,1,2,3].map(i=>`<rect x="${22+i*74}" y="16" width="62" height="42" rx="3" fill="#b8641c"/>`).join("")}${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${16+i*30}" y="10" width="10" height="4" fill="#fff" opacity=".7"/><rect x="${16+i*30}" y="60" width="10" height="4" fill="#fff" opacity=".7"/>`).join("")}`
 +T(160,86,"masque orange : c'est normal")+T(160,104,"on l'enlève au tirage ou au scan"),
 "Un film négatif couleur tout orange : c'est le masque intégré, normal, qu'on enlève au tirage ou au scan.")
};

