/* Cours « Images réelles et virtuelles » — fidèle à la fiche PDF */
COURS.push({id:"timg",groupe:"techno",nom:"Images réelles et virtuelles",sous:"pixels, dpi et calculs de taille",mat:"Techno · images",col:"#00a6d6",txt:"#fff",img:"timg",
fiche:"Fiche revision techno images.pdf",
parts:["Définition et résolution","La numérisation (le scanner)","L'impression","L'affichage (écran, projecteur)","L'interpolation (changer le nombre de pixels)","La linéature (l'impression en trame)","Récap : toutes les formules et définitions"],
quiz:[
// ---- partie 1
["Une image numérique, c'est…",["une grille de petits carrés de couleur : les pixels","une pellicule photo développée","une photo sur papier","un fichier sans aucune couleur"],"Chaque pixel est un petit carré de couleur. Toute l'image est un grand quadrillage de ces carrés.",1,"pixel"],
["La définition d'une image, c'est…",["le nombre de pixels en largeur × en hauteur","le nombre de points par pouce","la taille de l'image en cm","la finesse de la trame"],"La définition se compte en pixels, par exemple 6000 × 4000 px. Les points par pouce, c'est la résolution.",1],
["Un pixel a une taille réelle ?",["non, il est virtuel","oui, toujours 1 mm","oui, 1 pouce","oui, 2,54 cm"],"Un pixel n'a pas de taille : c'est juste un carré de couleur dans un fichier. Il en reçoit une quand on imprime, scanne ou affiche.",1,"pixel"],
["Un pixel auquel on donne une taille réelle (en pouces) s'appelle…",["un point","une définition","un pitch","une trame"],"Pixel + taille réelle = point. On parle alors de document plutôt que d'image.",1],
["La résolution s'exprime en…",["dpi (points par pouce)","pixels","cm","lpi"],"dpi = dots per inch = points par pouce (ppp). C'est la densité de points : plus il y en a par pouce, plus c'est fin.",1,"pixel"],
["1 pouce vaut…",["2,54 cm","25,4 cm","0,254 cm","10 cm"],"1 pouce = 2,54 cm = 25,4 mm. À savoir par cœur : toutes les formules utilisent des pouces.",1],
// ---- partie 2
["Que fait un scanner ?",["il découpe le document en points et enregistre chaque couleur en pixel","il envoie des gouttes d'encre sur le papier","il imprime la photo","il compresse le fichier"],"Il mesure la couleur de chaque petit point du document et l'enregistre sous forme d'un pixel.",2],
["Plus on scanne à une résolution élevée, plus le fichier est…",["lourd","léger","identique","vide"],"Plus de points = plus de pixels = un fichier plus gros. Il faut donc choisir la résolution selon ce qu'on veut faire de l'image.",2],
["Pour un film de 36 mm de large, scanné à 300 dpi, quelle largeur en pixels ?",["environ 425 px","environ 1080 px","environ 3 px","environ 7087 px"],"36 mm ÷ 25,4 ≈ 1,42 pouce, puis (36 ÷ 25,4) × 300 ≈ 425 px. Le 7087 px, c'est à 5000 dpi.",2],
["Un film 24 × 36 mm à 300 dpi donne une définition de…",["425 × 283 px","7087 × 4724 px","3000 × 2000 px","300 × 300 px"],"La fiche dit : toute petite image ! À 5000 dpi avec le scanner à tambour, on obtient 7087 × 4724 px.",2],
["La résolution optique d'un scanner, c'est…",["sa résolution maximale réelle","sa résolution calculée par logiciel","la taille de son écran","son nombre de couleurs"],"Elle dépend du capteur et de l'optique. Les résolutions plus hautes proposées dans les options sont seulement calculées.",2],
// ---- partie 3
["Pour imprimer une image, on donne d'abord…",["les dimensions du document final","la couleur de l'encre","le nom du fichier","le nombre de lpi"],"L'image est virtuelle, donc sans dimensions. On donne la taille voulue, et le système calcule la résolution d'impression.",3],
["Une image de 3000 px de large, imprimée sur 60 cm (23,6 pouces) : la résolution est de…",["environ 127 dpi","environ 71 dpi","environ 7080 dpi","environ 3000 dpi"],"Résolution = définition ÷ dimension : 3000 ÷ 23,6 ≈ 127 dpi. On divise, on ne multiplie pas.",3],
["Pourquoi faut-il d'abord passer les 60 cm en pouces ?",["parce que le dpi compte des points par pouce","parce que les cm sont interdits","parce que 60 est trop grand","parce que le pixel est en cm"],"Le dpi = points par POUCE. Si on garde des cm, le calcul donne un faux résultat.",3],
["Le minilab imprime à 400 dpi. Pour un document de 60 cm (23,6 pouces), il faut une largeur de…",["environ 9449 px","environ 3000 px","environ 127 px","environ 24 px"],"Définition = résolution × dimension : 400 × (60 ÷ 2,54) ≈ 9449 px. Ici on multiplie, car on cherche la définition.",3],
["L'image fait 3000 px et le minilab imprime à 400 dpi. Quelle taille obtient-on ?",["7,5 pouces, soit environ 19 cm","23,6 pouces, soit 60 cm","3000 pouces","127 pouces"],"Dimension = définition ÷ résolution : 3000 ÷ 400 = 7,5 pouces, soit 19 cm. Pour obtenir les 60 cm souhaités, il faut sur-échantillonner.",3],
["« 5000 dpi » annoncés pour une imprimante jet d'encre, ce sont…",["des gouttelettes par pouce, pas des pixels","de vrais pixels par pouce","des lignes de trame","des cm"],"Pour un seul pixel de couleur, l'imprimante fait un nuage de gouttes de plusieurs encres. Le chiffre est surtout un argument commercial.",3],
// ---- partie 4
["La définition d'un écran, c'est…",["le nombre de points par ligne et de lignes","sa taille en kg","sa luminosité","son prix"],"Par exemple 1280 × 1024 : 1280 points par ligne et 1024 lignes.",4],
["Le pitch d'un écran, c'est…",["la taille d'un point à l'écran","le nombre de lignes","la diagonale de l'écran","la couleur de l'écran"],"Pitch = taille d'un point. Pour un écran de 86 dpi, il vaut environ 0,29 mm.",4],
["La taille d'un écran est donnée par…",["sa diagonale en pouces","sa largeur en cm","sa hauteur en mm","son poids"],"Ex : un écran de 19 pouces. Pour trouver sa résolution, on a besoin de cette diagonale.",4,"diag"],
["Comment calculer la diagonale d'un écran en pixels ?",["avec Pythagore : √(largeur² + hauteur²)","en additionnant largeur + hauteur","en multipliant largeur × hauteur","en divisant largeur ÷ hauteur"],"Largeur, hauteur et diagonale forment un triangle rectangle : c'est le cas de Pythagore.",4,"diag"],
["Écran de 19 pouces, 1280 × 1024 px : la résolution est d'environ…",["86 dpi","1639 dpi","67 dpi","300 dpi"],"Diagonale = √(1280² + 1024²) ≈ 1639 px. Puis 1639 ÷ 19 ≈ 86 dpi. On a divisé la diagonale en pixels par la diagonale en pouces.",4,"diag"],
// ---- partie 5
["Le ré-échantillonnage, c'est…",["modifier le nombre de pixels d'une image","changer sa couleur","l'imprimer","la copier"],"Re-échantillonner = changer la définition (le nombre de pixels). Plus grand : sur-échantillonnage. Plus petit : sous-échantillonnage.",5],
["L'interpolation, c'est…",["le calcul qui trouve la couleur des nouveaux pixels","la copie d'une image","l'impression en trame","le choix du papier"],"On part des pixels qui existent et on calcule la couleur des nouveaux pixels qu'on ajoute.",5],
["Agrandir une image (plus de pixels), c'est du…",["sur-échantillonnage","sous-échantillonnage","moirage","scan"],"Sur = au-dessus, plus de pixels. Sous-échantillonnage = moins de pixels, image plus petite.",5],
["Quelle méthode copie simplement le pixel voisin ?",["au plus proche","bilinéaire","bicubique","automatique"],"« Au plus proche » copie 1 voisin : c'est la plus rapide, mais les contours deviennent crénelés (en escalier).",5],
["La méthode bilinéaire calcule la couleur à partir de…",["la moyenne de 4 pixels","1 seul pixel","16 pixels","tous les pixels de l'image"],"Bilinéaire = moyenne de 4 pixels voisins, qualité moyenne. Bicubique = 16 pixels, la plus précise mais la plus lente.",5],
["Quelle est la règle pour ré-échantillonner ?",["le faire tôt, juste après l'acquisition","le faire à la toute fin","le faire avant de prendre la photo","ne jamais le faire"],"Les retouches, le contraste et l'accentuation viennent après.",5],
// ---- partie 6
["La linéature, c'est…",["la finesse de la trame d'impression","le nombre de pixels de l'image","la taille de l'écran","la taille du papier"],"C'est le nombre de lignes de points de la trame par pouce. Plus elle est haute, plus la trame est fine.",6,"trame"],
["La linéature s'exprime en…",["lpi (lignes par pouce)","dpi","pixels","cm"],"lpi = lines per inch = lpp. Attention : ne pas confondre avec dpi, qui est la résolution de l'image.",6],
["Dans un magazine couleur, la linéature va…",["de 150 à 200 lpi","de 5 à 10 lpi","de 1000 à 2000 lpi","de 0 à 1 lpi"],"C'est la valeur donnée par la fiche pour un magazine couleur.",6],
["Un magazine est imprimé à 150 lpi. Quelle résolution pour l'image ?",["300 dpi","75 dpi","150 dpi","1500 dpi"],"Règle : résolution de l'image ≈ 2 × linéature. 2 × 150 = 300 dpi.",6],
["La trame sert à…",["donner l'illusion d'un dégradé avec des points de tailles différentes","faire des images plus lourdes","remplacer les pixels","agrandir l'image"],"Des points plus ou moins gros donnent l'impression de gris plus clairs ou plus foncés. Regarde de près une photo de journal.",6,"trame"],
// ---- partie 7
["Pour calculer la définition, on…",["multiplie : résolution × dimension","divise : résolution ÷ dimension","additionne","soustrait"],"Seule la définition se calcule avec un ×. Les deux autres formules sont des divisions.",7],
["Pour calculer la résolution, on…",["divise : définition ÷ dimension","multiplie : définition × dimension","additionne","soustrait"],"C'est la correction à retenir : résolution = définition ÷ dimension, avec la dimension en pouces.",7],
["Pour calculer la dimension en pouces, on…",["divise : définition ÷ résolution","multiplie : définition × résolution","ajoute 2,54","multiplie par 25,4"],"Dimension = définition ÷ résolution. Pour passer ensuite en cm, on multiplie par 2,54.",7],
["Pour passer des cm aux pouces, on…",["divise par 2,54","multiplie par 2,54","divise par 25,4","multiplie par 25,4"],"1 pouce = 2,54 cm, donc il y a moins de pouces que de cm : on divise. (Pour des mm : on divise par 25,4.)",7],
["Un jet d'encre à « 5000 dpi » : que faut-il retenir ?",["ce sont des gouttes, pas des pixels","c'est la vraie résolution de l'image","il faut une image de 5000 dpi","la trame est de 5000 lpi"],"Pour une image, 200 à 300 dpi suffisent pour un jet d'encre. Les 5000 sont un argument commercial lié à la tête d'impression.",7]],
vf:[
["La définition d'une image se compte en pixels.",1,"Définition = nombre de pixels en largeur × en hauteur.",1],
["Un pixel a une taille réelle en cm.",0,"Un pixel est virtuel. Il reçoit une taille réelle seulement quand on lui donne une résolution : il devient un point.",1],
["Pour calculer la résolution, on multiplie la définition par la dimension.",0,"C'est faux : résolution = définition ÷ dimension. Seule la définition se calcule avec un ×.",1],
["Un scanner à 300 dpi donne un fichier plus lourd qu'un scanner à 100 dpi.",1,"Plus de points par pouce = plus de pixels = fichier plus lourd.",2],
["Les résolutions plus élevées que la résolution optique du scanner sont de vrais détails.",0,"Elles sont interpolées : les pixels sont calculés, pas analysés. Aucun vrai détail en plus.",2],
["Un scanner peut avoir une résolution horizontale différente de la verticale (ex : 9600 × 4800 dpi).",1,"C'est écrit dans la fiche : la résolution optique peut être différente dans les deux sens.",2],
["Pour imprimer, il faut convertir les cm en pouces avant de calculer.",1,"Parce que dpi = points par pouce. Piège numéro 1 de la fiche.",3],
["3000 px imprimés sur 60 cm (23,6 po) donnent environ 127 dpi.",1,"3000 ÷ 23,6 ≈ 127. L'autre côté (2000 ÷ 15,7) donne aussi environ 127 dpi.",3],
["Un jet d'encre annoncé à 5000 dpi imprime vraiment 5000 pixels par pouce.",0,"Ce sont des gouttelettes d'encre par pouce. Un seul pixel est fait d'un nuage de gouttes.",3],
["La diagonale d'un écran en pixels se calcule avec Pythagore.",1,"√(largeur² + hauteur²). Puis on divise par la diagonale en pouces.",4],
["La résolution d'un écran de 19 pouces en 1280 × 1024 est d'environ 86 dpi.",1,"1639 ÷ 19 ≈ 86 dpi, et le pitch vaut environ 0,29 mm.",4],
["Pour la résolution d'un écran, on additionne la largeur et la hauteur.",0,"On calcule la diagonale avec Pythagore : on additionne les carrés de la largeur et de la hauteur, puis on prend la racine carrée.",4],
["Interpoler, c'est calculer la couleur de nouveaux pixels.",1,"On les calcule à partir des pixels voisins déjà présents.",5],
["Agrandir une image par interpolation lui ajoute de vrais détails.",0,"Les pixels ajoutés sont inventés : l'image peut devenir floue et perdre de la netteté.",5],
["La méthode bicubique analyse 16 pixels : c'est la plus précise mais la plus lente.",1,"Au plus proche = 1 voisin (rapide, en escalier), bilinéaire = 4 pixels, bicubique = 16 pixels.",5],
["La règle approximative est : résolution de l'image ≈ 2 × linéature.",1,"Ex : magazine à 150 lpi, image à 300 dpi.",6],
["Les imprimantes à sublimation utilisent une trame.",0,"Les imprimantes à sublimation et à jet d'encre n'utilisent pas de trame.",6],
["Les trames des 4 encres sont inclinées différemment pour éviter le moirage.",1,"Cyan 15°, magenta 75°, jaune 90°, noir 45°. Sinon un motif parasite apparaît quand elles se superposent mal.",6],
["Dimension = définition ÷ résolution.",1,"Exemple : 3000 ÷ 400 = 7,5 pouces. C'est une division.",7],
["Pour passer des cm aux pouces, on multiplie par 2,54.",0,"On divise par 2,54. Exemple : 60 cm ÷ 2,54 ≈ 23,6 pouces.",7],
["Une résolution interpolée n'est pas une vraie résolution.",1,"Les pixels sont calculés et non mesurés : c'est un des pièges de la fiche.",7]],
pairs:[["Définition","nombre de pixels (largeur × hauteur)"],["Résolution","nombre de points par pouce (dpi)"],["Pixel","carré de couleur, sans taille réelle"],["Point","pixel qui a une taille réelle"],["Résolution optique","résolution maximale réelle d'un scanner"],["Pitch","taille d'un point sur un écran"],["Ré-échantillonnage","changer le nombre de pixels"],["Interpolation","calculer la couleur des nouveaux pixels"],["Linéature","finesse de la trame d'impression"],["Moirage","motif parasite quand des trames se superposent mal"],["Au plus proche","copie le pixel voisin, contours en escalier"],["Bicubique","analyse 16 pixels, la plus précise"]],
cards:[
["Pixel et point : quelle différence ?","Un pixel est virtuel (pas de taille réelle). Un point est un pixel auquel on a donné une taille réelle en pouces.",1,"pixel"],
["Quelles sont les 3 formules de base ?","Définition = résolution × dimension · Résolution = définition ÷ dimension · Dimension = définition ÷ résolution. La dimension est en pouces.",1],
["Combien de cm dans 1 pouce ?","1 pouce = 2,54 cm = 25,4 mm. Pour passer des cm aux pouces : on divise par 2,54.",1],
["Exemple : photo de 15 cm à 300 dpi, combien de pixels de large ?","15 ÷ 2,54 ≈ 5,9 pouces, puis 300 × (15 ÷ 2,54) ≈ 1772 pixels.",1],
["Comment scanne un scanner ?","Il découpe le document en points, mesure la couleur de chaque point et l'enregistre en pixel.",2],
["Film 24 × 36 mm scanné à 300 dpi : quelle définition ?","36 ÷ 25,4 ≈ 1,42 po → (36 ÷ 25,4) × 300 ≈ 425 px. 24 ÷ 25,4 ≈ 0,94 po → (24 ÷ 25,4) × 300 ≈ 283 px. Résultat : 425 × 283 px.",2],
["Film de 24 × 36 mm au scanner à tambour à 5000 dpi : quelle définition ?","(36 ÷ 25,4) × 5000 ≈ 7087 px et (24 ÷ 25,4) × 5000 ≈ 4724 px : 7087 × 4724 pixels, soit environ 33,5 Mpx.",2],
["Que choisir : scanner à la résolution maximale réelle ou interpolée ?","Mieux vaut scanner à la résolution maximale réelle, puis sur-échantillonner avec un logiciel spécialisé si besoin.",2],
["Image de 3000 × 2000 px sur un traceur, document de 60 × 40 cm : quelle résolution ?","60 ÷ 2,54 = 23,6 po, puis 3000 ÷ 23,6 ≈ 127 dpi. Pour 40 cm : 2000 ÷ 15,7 ≈ 127 dpi aussi.",3],
["Image de 3000 × 2000 px sur un minilab à 400 dpi, pour 60 × 40 cm : quelle définition faut-il ?","Il faut (60 ÷ 2,54) × 400 ≈ 9449 px et (40 ÷ 2,54) × 400 ≈ 6299 px. L'image de 3000 × 2000 px est trop petite : on la sur-échantillonne à 9449 × 6299 px.",3],
["Que faire si la machine n'offre qu'une ou deux résolutions ?","On ajuste la définition de l'image (en interpolant) pour obtenir les bonnes dimensions.",3],
["Comment trouver la résolution d'un écran ?","Diagonale en pixels (Pythagore : √(largeur² + hauteur²)) ÷ diagonale en pouces.",4,"diag"],
["Écran plat de 19 pouces, 1280 × 1024 px : résolution ?","√(1280² + 1024²) ≈ 1639 px, puis 1639 ÷ 19 ≈ 86 dpi. Pitch ≈ 25,4 ÷ 86 ≈ 0,29 mm.",4,"diag"],
["Que sont la définition de l'écran et le pitch ?","Définition = nombre de points par ligne et de lignes. Pitch = taille d'un point à l'écran.",4],
["Les 3 méthodes d'interpolation, de la plus rapide à la plus précise ?","Au plus proche (copie 1 voisin) → bilinéaire (moyenne de 4 pixels) → bicubique (analyse 16 pixels).",5],
["Quels sont les défauts de « au plus proche » et du bicubique ?","Au plus proche : contours crénelés (en escalier) mais nets. Bicubique : dégradés lisses mais aspect un peu estompé, et plus lent.",5],
["Les 3 règles de l'interpolation ?","1. Créer l'image assez grande pour ne pas ajouter de pixels. 2. Sinon, laisser Photoshop ou un logiciel spécialisé interpoler. 3. Ré-échantillonner juste après l'acquisition, avant les retouches.",5],
["Qu'est-ce qu'une trame en demi-teinte ?","Des points de tailles différentes qui créent l'illusion d'un dégradé. Elle est utilisée par presque toutes les impressions.",6,"trame"],
["Quelle est la règle entre résolution et linéature ?","Résolution de l'image ≈ 2 × linéature. Ex : magazine à 150 lpi → image à 300 dpi.",6],
["Quelles impressions n'ont pas de trame ?","La sublimation et le jet d'encre. Pour un jet d'encre, la résolution équivaut à 100 lpi (150 lpi haut de gamme), donc une image de 200 à 300 dpi.",6],
["Quels sont les angles des 4 encres CMJN ?","Cyan 15°, magenta 75°, jaune 90°, noir 45°. Les angles différents évitent le moirage.",6],
["Comment trouver la diagonale d'un écran en pixels ?","√(largeur² + hauteur²). Exemple : √(1280² + 1024²) ≈ 1639 px.",7,"diag"],
["Dans les formules, que multiplie-t-on et que divise-t-on ?","On multiplie seulement pour la définition (résolution × dimension). Résolution et dimension se calculent avec une division.",7],
["Les 4 pièges de la fiche ?","Toujours convertir en pouces avant de calculer · résolution et dimension = division · une résolution interpolée n'est pas une vraie résolution · les « 5000 dpi » d'un jet d'encre sont des gouttes, pas des pixels.",7]],
mots:[["Pixel","Un carré de couleur de l'image. Il n'a pas de taille réelle : il est virtuel."],["Point","Un pixel auquel on a donné une taille réelle (en pouces)."],["Définition","Le nombre de pixels : largeur × hauteur. Exemple : 6000 × 4000 px."],["Résolution (dpi, ppp)","Le nombre de points par pouce. Plus il y en a, plus c'est fin."],["Pouce","Unité de longueur : 1 pouce = 2,54 cm = 25,4 mm."],["Résolution optique","La résolution maximale réelle d'un scanner. Au-dessus, c'est interpolé."],["Pitch","La taille d'un point sur un écran."],["Diagonale","La taille d'un écran se donne en pouces, de coin à coin. On la calcule en pixels avec Pythagore."],["Ré-échantillonnage","Changer le nombre de pixels (sur- = plus, sous- = moins)."],["Interpolation","Le calcul de la couleur des nouveaux pixels à partir de ceux qui existent."],["Linéature (lpi, lpp)","La finesse de la trame d'impression, en lignes par pouce."],["Trame (demi-teinte)","Des points de tailles différentes qui imitent un dégradé."],["Moirage","Un motif parasite quand des trames se superposent mal."]],
ordre:[
["Calculer la résolution d'impression (image 3000 px de large, document de 60 cm)",["Noter la définition (3000 px) et convertir 60 cm en pouces : 60 ÷ 2,54 ≈ 23,6 po","Diviser : 3000 ÷ 23,6","Lire le résultat : environ 127 dpi"],3,"On convertit toujours en pouces avant de diviser. Le dpi compte des points par pouce, pas par cm."],
["Calculer la résolution d'un écran",["Calculer la diagonale en pixels avec Pythagore et repérer la diagonale en pouces (donnée de l'écran)","Diviser la diagonale en pixels par la diagonale en pouces","Lire la résolution en dpi"],4,"D'abord les deux diagonales (en pixels et en pouces), ensuite la division. Sans elles, on ne peut pas diviser."],
["Les méthodes d'interpolation, de la plus rapide à la plus précise",["Au plus proche","Bilinéaire","Bicubique"],5,"Au plus proche copie 1 voisin, bilinéaire fait la moyenne de 4 pixels, bicubique analyse 16 pixels."]],
trie:[
["Pour chaque calcul, on multiplie ou on divise ?",["On multiplie","On divise"],[["Définition = résolution ? dimension",0],["Résolution = définition ? dimension",1],["Dimension = définition ? résolution",1],["Passer des cm aux pouces (? 2,54)",1],["Passer des mm aux pouces (? 25,4)",1],["Résolution d'un écran = diagonale px ? diagonale po",1],["Résolution de l'image = 2 ? linéature",0],["Passer des pouces aux cm (? 2,54)",0]],7,"Seul le calcul de la définition est une multiplication (et le passage des pouces aux cm, ou la règle des 2 × linéature). Résolution et dimension : division."],
["Avec ou sans référence à une longueur réelle (pouce, mm, cm) ?",["Sans référence à une longueur réelle","Avec référence à une longueur réelle"],[["Un pixel",0],["La définition 6000 × 4000 px",0],["Un point",1],["La résolution de 300 dpi",1],["La dimension en pouces",1],["Le pitch d'un écran",1],["Un carré de couleur dans un fichier",0]],1,"Les pixels et la définition se comptent sans unité réelle. Dès qu'il y a des pouces, des mm ou des dpi, on parle de points."]],
trous:[
["La définition d'une image se compte en ___.","pixels",["pouces","dpi"],1,"Définition = nombre de pixels en largeur × en hauteur."],
["En dpi, la résolution se mesure en points par ___.","pouce",["pixel","mètre"],1,"dpi = dots per inch = points par pouce."],
["1 pouce = ___ cm.","2,54",["25,4","0,254"],1,"1 pouce = 2,54 cm = 25,4 mm."],
["Pour passer des cm aux pouces, on ___ par 2,54.","divise",["multiplie","additionne"],1,"Il y a moins de pouces que de cm : on divise."],
["Un film de 36 mm de large = 36 ÷ 25,4 ≈ 1,42 ___.","pouce",["cm","pixel"],2,"On divise des mm par 25,4 pour obtenir des pouces."],
["Les résolutions plus élevées que la résolution optique sont ___.","interpolées",["optiques","mécaniques"],2,"Les pixels sont calculés, pas analysés."],
["Pour trouver la résolution d'impression, on ___ la définition par la dimension en pouces.","divise",["multiplie","additionne"],3,"Résolution = définition ÷ dimension."],
["Les « 5000 dpi » du jet d'encre sont des ___ d'encre.","gouttes",["pixels","lignes"],3,"Un seul pixel est fait d'un nuage de gouttes de plusieurs couleurs."],
["La taille d'un écran se donne par sa ___ en pouces.","diagonale",["largeur","hauteur"],4,"On calcule aussi la diagonale en pixels avec Pythagore."],
["Augmenter le nombre de pixels d'une image, c'est du ___-échantillonnage.","sur",["sous","inter"],5,"Sur = plus de pixels, sous = moins de pixels."],
["Une résolution d'image de 300 dpi correspond à une linéature de 150 ___.","lpi",["dpi","px"],6,"Résolution ≈ 2 × linéature, et la linéature se compte en lpi."]],
calc:[
// 1 : définition = résolution × dimension (cm -> pouces)
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const w=R([10,15,20,24,30,40]),d=R([150,300,600]);
 const po=w/2.54,ans=Math.round(po*d);return{
 q:`Une photo fait ${w} cm de large. On l'imprime à ${d} dpi. Quelle largeur en pixels (définition) faut-il ?`,ans,unit:"px",
 sol:`1) cm en pouces : ${w} ÷ 2,54 ≈ ${fr(po,1)} pouces. 2) Définition = résolution × dimension : ${d} × (${w} ÷ 2,54) ≈ ${fr(ans,0)} px.`,part:1,
 hint:"Définition = résolution × dimension, avec la dimension en pouces (cm ÷ 2,54).",
 traps:[{v:Math.round(w*2.54*d),why:"multiplié par 2,54 au lieu de diviser"},{v:w*d,why:"oublié de convertir les cm en pouces"}]}},
// 2 : résolution = définition ÷ dimension
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const px=R([3000,4000,6000]),cm=R([30,40,50,60]);
 const po=cm/2.54,ans=px/po;return{
 q:`Une image fait ${fr(px,0)} px de large. On veut l'imprimer sur ${cm} cm de large. Quelle résolution (en dpi) ?`,ans,unit:"dpi",
 sol:`1) cm en pouces : ${cm} ÷ 2,54 ≈ ${fr(po,1)} pouces. 2) Résolution = définition ÷ dimension : ${fr(px,0)} ÷ (${cm} ÷ 2,54) ≈ ${fr(ans,0)} dpi.`,part:3,
 hint:"Résolution = définition ÷ dimension (en pouces). On divise, on ne multiplie pas.",
 traps:[{v:px*po,why:"multiplié au lieu de diviser"},{v:px/cm,why:"oublié de convertir les cm en pouces"},{v:px/(cm*2.54),why:"multiplié par 2,54 au lieu de diviser"}]}},
// 3 : dimension = définition ÷ résolution
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const px=R([3000,4000,6000]),d=R([200,300,400,600]);
 const po=px/d,ans=po*2.54;return{
 q:`Une image fait ${fr(px,0)} px de large. On l'imprime à ${d} dpi. Quelle largeur obtient-on, en cm ?`,ans,unit:"cm",
 sol:`1) Dimension = définition ÷ résolution : ${fr(px,0)} ÷ ${d} = ${fr(po,1)} pouces. 2) En cm : (${fr(px,0)} ÷ ${d}) × 2,54 ≈ ${fr(ans,1)} cm.`,part:3,
 hint:"Dimension (pouces) = définition ÷ résolution. Puis × 2,54 pour avoir des cm.",
 traps:[{v:po,why:"resté en pouces : pas converti en cm"},{v:px*d*2.54,why:"multiplié au lieu de diviser"},{v:po/2.54,why:"divisé par 2,54 au lieu de multiplier pour passer en cm"}]}},
// 4 : résolution d'un écran par Pythagore
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const e=R([[1280,1024,19],[1920,1080,24],[2560,1440,27],[1600,900,20]]);
 const [w,h,p]=e,diag=Math.sqrt(w*w+h*h),ans=diag/p;return{
 q:`Un écran de ${p} pouces (diagonale) affiche ${fr(w,0)} × ${fr(h,0)} pixels. Quelle est sa résolution en dpi ?`,ans,unit:"dpi",
 sol:`1) Diagonale en pixels (Pythagore) : √(${fr(w,0)}² + ${fr(h,0)}²) ≈ ${fr(diag,0)} px. 2) Résolution = ${fr(diag,0)} ÷ ${p} ≈ ${fr(ans,0)} dpi.`,part:4,
 hint:"Diagonale en pixels = √(largeur² + hauteur²), puis ÷ diagonale en pouces.",
 traps:[{v:(w+h)/p,why:"addition de la largeur et de la hauteur au lieu de Pythagore"},{v:w/p,why:"largeur au lieu de la diagonale en pixels"},{v:diag*p,why:"multiplié au lieu de diviser"}]}},
// 5 : résolution ≈ 2 × linéature
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const l=R([85,100,120,150,175,200]);const ans=2*l;return{
 q:`Un magazine est imprimé avec une trame de ${l} lpi. Quelle résolution (dpi) pour les images ?`,ans,unit:"dpi",
 sol:`Résolution ≈ 2 × linéature : 2 × ${l} = ${ans} dpi.`,part:6,
 hint:"Résolution de l'image ≈ 2 × linéature.",
 traps:[{v:l/2,why:"divisé par 2 au lieu de multiplier"},{v:l,why:"oublié de doubler"}]}},
// 6 : film en mm -> pixels
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const mm=R([24,36]),d=R([300,600,1200,2400]);
 const po=mm/25.4,ans=Math.round(po*d);return{
 q:`On scanne un film dont le côté fait ${mm} mm, à ${fr(d,0)} dpi. Combien de pixels sur ce côté ?`,ans,unit:"px",
 sol:`1) mm en pouces : ${mm} ÷ 25,4 ≈ ${fr(po,2)} pouce. 2) Définition = résolution × dimension : ${fr(d,0)} × (${mm} ÷ 25,4) ≈ ${fr(ans,0)} px.`,part:2,
 hint:"Pour des mm, on divise par 25,4 pour avoir des pouces. Puis définition = résolution × dimension.",
 traps:[{v:Math.round(mm/2.54*d),why:"divisé par 2,54 au lieu de 25,4 (mm confondus avec cm)"},{v:mm*d,why:"oublié de convertir les mm en pouces"},{v:Math.round(mm*25.4*d),why:"multiplié par 25,4 au lieu de diviser"}]}},
// 7 : pitch
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const d=R([86,100,110,127,150]);const ans=25.4/d;return{
 q:`Un écran a une résolution de ${d} dpi. Quelle est la taille d'un point (pitch), en mm ?`,ans,unit:"mm",
 sol:`1 pouce = 25,4 mm, donc pitch = 25,4 ÷ ${d} ≈ ${fr(ans,2)} mm.`,part:4,
 hint:"Un pouce contient d points : on divise 25,4 mm par la résolution.",
 traps:[{v:25.4*d,why:"multiplié au lieu de diviser"},{v:2.54/d,why:"2,54 (cm) utilisé au lieu de 25,4 (mm)"}]}}
],
schemas:{
pixel:()=>'<svg viewBox="0 0 320 180" role="img" aria-label="Le même carré de 1 pouce : 3 points par pouce à gauche, 6 points par pouce à droite, plus fin"><g stroke="#141821" fill="none" stroke-width="2"><rect x="30" y="30" width="108" height="108" fill="#ffd400" fill-opacity=".35"/><path d="M66 30V138M102 30V138M30 66H138M30 102H138" stroke="#8a93a6"/><rect x="182" y="30" width="108" height="108" fill="#00a6d6" fill-opacity=".3"/><path d="M200 30V138M218 30V138M236 30V138M254 30V138M272 30V138M182 48H290M182 66H290M182 84H290M182 102H290M182 120H290" stroke="#8a93a6"/></g><text x="84" y="22" text-anchor="middle">3 dpi</text><text x="236" y="22" text-anchor="middle">6 dpi</text><text x="160" y="164" text-anchor="middle">même carré de 1 pouce : plus de points = plus fin</text></svg>',
diag:()=>'<svg viewBox="0 0 320 180" role="img" aria-label="Triangle rectangle : la largeur et la hauteur en pixels, la diagonale est l\'hypoténuse"><path stroke="#141821" d="M40 140H260V40Z" fill="#00a6d6" fill-opacity=".18" stroke-width="3"/><path stroke="#141821" d="M240 140V120H260" fill="none" stroke-width="2"/><text x="150" y="162" text-anchor="middle">largeur (px)</text><text x="272" y="96">hauteur (px)</text><text x="86" y="82" fill="#e6007e" transform="rotate(-24 120 90)">diagonale</text></svg>',
trame:()=>'<svg viewBox="0 0 320 180" role="img" aria-label="Trame en demi-teinte : des points de plus en plus gros du clair vers le foncé"><g fill="#141821"><circle cx="30" cy="80" r="2"/><circle cx="70" cy="80" r="5"/><circle cx="118" cy="80" r="9"/><circle cx="172" cy="80" r="13"/><circle cx="232" cy="80" r="17"/><circle cx="288" cy="80" r="21"/></g><text x="20" y="140">clair</text><text x="260" y="140">foncé</text><text x="160" y="30" text-anchor="middle">même trame, points de tailles différentes</text></svg>'
}});
