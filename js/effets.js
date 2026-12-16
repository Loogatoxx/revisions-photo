/* Les effets des objets difficiles à avoir : épiques, exclusifs, paliers de flamme.
 Ce fichier sert à deux endroits : l'appli (Ma salle, site/js/salle.js) et la planche des objets
 (planche-objets.html). Il ne dépend de rien d'autre.
 - L'effet permanent (feuilles qui bougent, reflet qui glisse, lueur…) est en CSS, dans src/effets-objets.css :
   il s'accroche à la classe o-<clé> de l'élément qui contient l'image de l'objet.
 - Les petites particules permanentes (bulles, vapeur, « z », étoiles) : fxAmbiance(racine), appelée toutes les
   1,4 s pendant que la pièce est ouverte.
 - toucherObjet(el,clé) joue l'effet du toucher ; il renvoie false si l'objet n'en a pas.
 Les particules en image reprennent les stickers dessinés (étoile, cœur, tram) ; les bulles, la vapeur et les
 lumières sont de simples formes géométriques (cercles, dégradés). */
const fxImg=n=>(window.FX_BASE||"img/")+n;
function fxAudio(){
 if(typeof save!=="undefined"&&save.snd===false)return null;
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();return AC}catch(e){return null}
}
/* une note courte (f en Hz), qui peut glisser vers une autre (vers) */
function fxTon(f,{type="sine",dur=.3,vol=.12,quand=0,vers=null}={}){
 const A=fxAudio();if(!A)return;
 const t=A.currentTime+quand,o=A.createOscillator(),g=A.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);if(vers)o.frequency.exponentialRampToValueAtTime(vers,t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g).connect(A.destination);o.start(t);o.stop(t+dur+.02);
}
/* un souffle de bruit filtré : froissement, « pouf », grésillement, cliquetis */
function fxBruit({dur=.25,f=800,q=1,vol=.2,type="bandpass",quand=0}={}){
 const A=fxAudio();if(!A)return;
 const n=Math.floor(A.sampleRate*dur),b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
 const s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime+quand;
 s.buffer=b;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=vol;s.connect(fl).connect(g).connect(A.destination);s.start(t);
}
/* une particule qui part de (x,y) en % de l'objet ; dx, dy en % de sa propre taille */
function fxPart(el,cls,{img=null,texte=null,x=50,y=50,dx=0,dy=-100,taille=20,duree=1200,delai=0,rot=0}={}){
 const p=document.createElement(img?"img":"i");p.className="fx-p "+cls;
 if(img){p.src=fxImg(img);p.alt=""}
 if(texte){p.textContent=texte;p.style.fontSize=el.clientWidth*taille/100+"px"}
 p.style.cssText+=`;left:${x}%;top:${y}%;${texte?"":`width:${taille}%;`}--dx:${dx}%;--dy:${dy}%;--rot:${rot}deg;animation-duration:${duree}ms;animation-delay:${delai}ms`;
 el.append(p);setTimeout(()=>p.remove(),duree+delai+60);
}
/* rejouer une animation CSS (classe posée puis retirée) */
function fxRejoue(el,cls,ms){
 el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);
 clearTimeout(el["_"+cls]);el["_"+cls]=setTimeout(()=>el.classList.remove(cls),ms);
}
function fxEclats(el,n){for(let i=0;i<n;i++)fxPart(el,"eclat",{img:"st-etoile.webp",x:15+Math.random()*70,y:8+Math.random()*50,taille:20+Math.random()*12,duree:900,delai:i*130})}
const fxPouf=el=>{fxRejoue(el,"fx-ecrase",520);fxBruit({dur:.2,f:260,vol:.4,type:"lowpass"})};
function fxRonron(){
 const A=fxAudio();if(!A)return;
 const t=A.currentTime,o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter(),l=A.createOscillator(),lg=A.createGain();
 l.frequency.value=25;lg.gain.value=.05;l.connect(lg).connect(g.gain);o.type="sawtooth";o.frequency.value=70;f.type="lowpass";f.frequency.value=400;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.1);g.gain.linearRampToValueAtTime(0,t+1.1);
 o.connect(f).connect(g).connect(A.destination);o.start(t);l.start(t);o.stop(t+1.15);l.stop(t+1.15);
}

/* ce que fait chaque objet quand on le touche */
const FX={
 /* épiques */
 monstera:el=>{fxRejoue(el,"fx-bruisse",1300);fxBruit({dur:.55,f:2600,q:.5,vol:.1,type:"highpass"})},
 appareil_vintage:el=>{fxRejoue(el,"fx-eclair",750);fxBruit({dur:.07,f:2200,vol:.5});
  for(let i=0;i<4;i++)fxPart(el,"fumee",{x:35+i*9,y:12,dy:-170-i*30,dx:(i-1.5)*45,taille:24+i*5,duree:1700,delai:180+i*90})},
 lampe_lave:el=>{fxRejoue(el,"fx-bouillonne",2600);[0,1,2].forEach(i=>fxTon(300+i*90,{dur:.13,vol:.08,quand:i*.13,vers:620+i*90}))},
 tab_nuit:el=>{fxPart(el,"filante",{img:"st-etoile.webp",x:12,y:18,dx:420,dy:260,taille:18,duree:950,rot:180});
  fxTon(1568,{dur:.7,vol:.06});fxTon(2093,{dur:.9,vol:.045,quand:.12})},
 /* exclusifs du coffre en bois */
 tasse_nata:el=>{for(let i=0;i<3;i++)fxPart(el,"vapeur",{x:40+i*9,y:10,dy:-230,dx:(i-1)*35,taille:18,duree:1500,delai:i*150});fxTon(2637,{dur:.3,vol:.06})},
 coussin_citron:fxPouf,
 tab_abstrait:el=>{fxRejoue(el,"fx-rayonne",1300);fxEclats(el,3);fxTon(880,{dur:.4,vol:.08});fxTon(1318,{dur:.55,vol:.06,quand:.1})},
 /* exclusifs du coffre doré */
 chat_bonheur:el=>{fxRejoue(el,"fx-salue",1400);fxTon(1046,{dur:.35,vol:.1});fxTon(1568,{dur:.5,vol:.08,quand:.12})},
 panier_chat:el=>{fxPart(el,"coeur",{img:"st-coeur.webp",x:50,y:5,dy:-180,taille:32,duree:1400});fxRonron()},
 azulejos_cadre:el=>{fxRejoue(el,"fx-brille",1100);[0,.08,.16].forEach((q,i)=>fxTon(1760+i*440,{dur:.3,vol:.05,quand:q}))},
 tab_lisbonne:el=>{fxPart(el,"tram",{img:"st-tram.webp",x:-12,y:96,dx:520,taille:30,duree:2300});
  fxTon(1318,{dur:.5,vol:.11,type:"triangle"});fxTon(1318,{dur:.6,vol:.11,type:"triangle",quand:.3})},
 /* exclusifs du coffre royal */
 projecteur:el=>{fxRejoue(el,"fx-projette",4200);for(let i=0;i<16;i++)fxBruit({dur:.03,f:3200,vol:.1,quand:i*.09})},
 aquarium:el=>{for(let i=0;i<8;i++)fxPart(el,"bulle-eau",{x:28+Math.random()*44,y:58,dy:-240-Math.random()*40,dx:(Math.random()*2-1)*50,taille:10+Math.random()*4,duree:1300+Math.random()*500,delai:i*80});
  [0,.16].forEach(q=>fxTon(480,{dur:.13,vol:.1,quand:q,vers:1150}))},
 neon:el=>{el.classList.toggle("fx-eteint");fxBruit({dur:.28,f:110,q:3,vol:.3,type:"lowpass"});fxTon(55,{type:"square",dur:.2,vol:.04})},
 tab_chat_royal:el=>{fxRejoue(el,"fx-brille",1100);fxEclats(el,4);[523,659,784,1046].forEach((f,i)=>fxTon(f,{dur:.35,vol:.07,quand:i*.11,type:"triangle"}))},
 /* paliers de flamme */
 bougie_flamme:el=>{fxRejoue(el,"fx-ravive",950);fxBruit({dur:.45,f:500,vol:.2,type:"lowpass"})},
 fanion_flamme:el=>{fxRejoue(el,"fx-claque",1500);fxBruit({dur:.3,f:1300,vol:.1});fxBruit({dur:.25,f:1100,vol:.08,quand:.35})},
 coussin_flamme:fxPouf,
 lampe_flamme:el=>{el.classList.toggle("fx-eteint");fxTon(el.classList.contains("fx-eteint")?330:660,{dur:.07,vol:.09,type:"square"})},
 statue_flamme:el=>{fxRejoue(el,"fx-brille",1100);fxEclats(el,3);fxTon(1568,{dur:.6,vol:.07});fxTon(2349,{dur:.7,vol:.04,quand:.1})}
};
function toucherObjet(el,k){const f=FX[k];if(!f)return false;f(el);return true}

/* les petites particules permanentes, tant que la pièce (ou la planche) est ouverte */
const AMB={
 aquarium:el=>fxPart(el,"bulle-eau",{x:32+Math.random()*36,y:60,dy:-380,dx:(Math.random()*2-1)*40,taille:6+Math.random()*4,duree:1900}),
 tasse_nata:el=>fxPart(el,"vapeur",{x:44+Math.random()*14,y:12,dy:-210,dx:(Math.random()*2-1)*30,taille:15,duree:1900}),
 panier_chat:el=>fxPart(el,"z",{texte:"z",x:70+Math.random()*10,y:12,dy:-140,dx:60,taille:16,duree:2200}),
 tab_nuit:el=>fxPart(el,"eclat",{img:"st-etoile.webp",x:14+Math.random()*72,y:12+Math.random()*40,taille:11,duree:1200})
};
function fxAmbiance(racine){
 if(!racine||(typeof calm!=="undefined"&&calm))return;
 for(const[k,f]of Object.entries(AMB))racine.querySelectorAll(".o-"+k).forEach(el=>{if(el.offsetParent&&Math.random()<.7)f(el)});
}
