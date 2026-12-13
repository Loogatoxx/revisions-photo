/* Service worker : garde l'app sur le téléphone pour qu'elle marche sans internet.
 Version da3090d13c : quand elle change, le téléphone récupère les nouveaux fichiers. */
const V="rp-da3090d13c",FICHIERS=["./", "index.html", "manifest.webmanifest", "js/base.js?v=da3090d13c", "js/schemas.js?v=da3090d13c", "cours/c1.js?v=da3090d13c", "cours/c3.js?v=da3090d13c", "cours/p2.js?v=da3090d13c", "cours/p3.js?v=da3090d13c", "cours/timg.js?v=da3090d13c", "cours/tfor.js?v=da3090d13c", "cours/tsto.js?v=da3090d13c", "cours/tsav.js?v=da3090d13c", "cours/cht.js?v=da3090d13c", "cours/cgv.js?v=da3090d13c", "cours/ang.js?v=da3090d13c", "js/calculs.js?v=da3090d13c", "js/app.js?v=da3090d13c", "img/couv-ang.webp", "img/couv-c1.webp", "img/couv-c3.webp", "img/couv-calculs.webp", "img/couv-cgv.webp", "img/couv-cht.webp", "img/couv-examen.webp", "img/couv-p2.webp", "img/couv-p3.webp", "img/couv-tfor.webp", "img/couv-timg.webp", "img/couv-tsav.webp", "img/couv-tsto.webp", "img/i-accueil.webp", "img/i-argent.webp", "img/i-bronze.webp", "img/i-c-c1.webp", "img/i-c-c3.webp", "img/i-c-cht.webp", "img/i-c-p2.webp", "img/i-c-p3.webp", "img/i-c-tfor.webp", "img/i-c-timg.webp", "img/i-c-tsav.webp", "img/i-c-tsto.webp", "img/i-calculs.webp", "img/i-cartes.webp", "img/i-chrono.webp", "img/i-cible.webp", "img/i-ecrire.webp", "img/i-etoile.webp", "img/i-examen.webp", "img/i-flamme.webp", "img/i-flammeoff.webp", "img/i-gel.webp", "img/i-indice.webp", "img/i-installer.webp", "img/i-livre.webp", "img/i-m-anglais.webp", "img/i-m-cg.webp", "img/i-m-exam.webp", "img/i-m-sciences.webp", "img/i-m-techno.webp", "img/i-m-tp.webp", "img/i-mascotte.webp", "img/i-match.webp", "img/i-or.webp", "img/i-ordre.webp", "img/i-oreille.webp", "img/i-progres.webp", "img/i-quiz.webp", "img/i-revoir.webp", "img/i-son.webp", "img/i-tortue.webp", "img/i-trie.webp", "img/i-trous.webp", "img/i-vf.webp", "img/i-vibre.webp", "img/icone-180.png", "img/icone-192.png", "img/icone-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="rp-polices").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);
 /* les polices Google : gardées après la première visite */
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open("rp-polices").then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}))));return}
 if(u.origin!==location.origin)return;
 /* la page : d'abord le réseau (pour avoir la dernière version), sinon la copie gardée */
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(n=>{caches.open(V).then(c=>c.put("index.html",n.clone()));return n}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
