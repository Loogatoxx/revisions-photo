/* Cours de sensitométrie, chapitre 3 (courbe H et D) + rappel des formules de densités. Fidèle à sa fiche PDF. */
COURS.push({id:"sen",groupe:"sciences",nom:"Sensitométrie : la courbe H et D",sous:"exposition, gamma, ISO, densités",mat:"Sensito · chapitre 3",col:"#00a6d6",txt:"#fff",img:"sen",
fiche:"Fiche revision sensitometrie chapitre 3.pdf",
parts:["Les courbes H et D","L'exposition H (ou lumination)","Les zones de la courbe H et D","Le gamma : la mesure du contraste","Vérifier qu'un film est correctement développé","Calculer le gamma : la pente d'une droite","Calculer la sensibilité ISO d'un film","Les densités : négatif et papier"],
quiz:[
/* 1. Les courbes H et D */
["Sur une courbe H et D, que porte l'axe horizontal (l'abscisse) ?",["log(H) : la lumière qui atteint l'émulsion","D : la densité du film après développement","t : le temps de développement du film","γ : le facteur de contraste du négatif"],"En bas, de gauche à droite : log(H), le log de l'exposition, c'est-à-dire la quantité de lumière reçue. La densité D est sur l'axe vertical.",1,"sen_courbe"],
["Sur une courbe H et D, que porte l'axe vertical (l'ordonnée) ?",["D : la densité optique après développement","log(H) : la lumière reçue par le film","E : l'éclairement reçu par le film","S : la sensibilité ISO du film"],"De bas en haut : la densité D, c'est-à-dire à quel point l'émulsion a noirci une fois développée.",1,"sen_courbe"],
["Selon le cours, les courbes H et D permettent de comprendre…",["comment les émulsions réagissent à la lumière","comment un objectif forme une image nette","comment régler la mise au point","comment ranger et archiver ses négatifs"],"C'est la définition du cours : elles montrent le comportement des émulsions (la couche sensible du film) exposées à la lumière.",1],
["Quel autre nom désigne la courbe H et D ?",["la courbe caractéristique","la courbe de mise au point","la courbe de transmission","la courbe de l'objectif"],"Elle a plusieurs noms : courbe caractéristique, courbe Hurter-Driffield, courbe H-D ou courbe D-log(H).",1],
["Le cours écrit « la courbe D = log(H) ». Ça veut dire…",["la courbe donne D en fonction de log(H)","on obtient D en tapant log(H) à la calculatrice","D et log(H) ont toujours la même valeur","D est le log du temps de pose"],"Ce n'est pas une formule à calculer : c'est le nom de la courbe. Pour chaque log(H) (en bas), on lit la densité D (à gauche) sur la courbe.",1],
["La « gamme tonale » d'un film, c'est…",["la plage des tons que le film peut reproduire","le nombre de films vendus dans une gamme","la température idéale du révélateur","la couleur du papier de tirage"],"C'est la définition du cours. La courbe H et D permet de la déterminer.",1],
["Laquelle de ces choses la courbe H et D permet-elle de faire ?",["choisir le grade du papier pour le tirage","choisir la focale de l'objectif","régler la vitesse de l'obturateur","choisir le format du fichier"],"Le cours liste : la gamme tonale, la sensibilité, le contraste, choisir et comparer des films, et le grade à utiliser pour le tirage à l'agrandisseur.",1],
["Sur un graphique en anglais, le mot « Density » veut dire…",["densité","distance","diaphragme","développement"],"Density = densité, sur l'axe vertical. « Log exposure » (log de l'exposition) est sur l'axe horizontal.",1],
["log(H), c'est…",["le logarithme décimal de l'exposition H","l'exposition H multipliée par 10","le temps de pose, en secondes","la densité divisée par H"],"On applique la touche « log » de la calculatrice à l'exposition H. Exemple : log(10) = 1, log(100) = 2.",1],
["Combien vaut log(100) ?",["2","10","100","1"],"100 = 10 × 10. Chaque fois qu'on multiplie par 10, le log augmente de 1 : log(10) = 1, log(100) = 2.",1],
/* 2. L'exposition H */
["Quelle est la formule de l'exposition H ?",["H = E × t","H = E ÷ t","H = E + t","H = t ÷ E"],"On multiplie l'éclairement E (en lux) par le temps de pose t (en secondes).",2],
["Dans H = E × t, que représente E ?",["l'éclairement reçu par le film, en lux","l'énergie du révélateur, en joules","l'écart entre deux densités","l'épaisseur de l'émulsion, en mm"],"E = l'éclairement, la lumière qui arrive sur le film argentique. Son unité est le lux (lx).",2],
["Dans H = E × t, que représente t ?",["le temps d'exposition (temps de pose)","le temps de développement du film","la température du bain","la transmittance du négatif"],"t = le temps pendant lequel le film reçoit la lumière, aussi appelé temps de pose. La transmittance T (partie 8), c'est autre chose.",2],
["Quelle est l'unité de l'exposition H ?",["le lux-seconde (lx·s)","le lux (lx)","la seconde (s)","le lux par seconde (lx/s)"],"H = E × t : des lux multipliés par des secondes donnent des lux-secondes.",2],
["L'exposition H s'appelle aussi…",["la lumination","la densité","la transmittance","la gradation"],"Le cours le dit : l'exposition H s'appelle aussi la lumination.",2],
["En calculant l'exposition H, on calcule en fait…",["l'énergie lumineuse reçue par unité de surface","la surface du film, en cm²","la vitesse de la lumière dans l'émulsion","le nombre de cristaux du film"],"Exposition = énergie reçue par le film ÷ surface du film. C'est cette énergie qui fait noircir le film.",2],
["Selon le cours, l'éclairement E, c'est…",["le flux lumineux reçu divisé par la surface du film","la surface du film divisée par le temps","l'énergie multipliée par la surface","le temps de pose divisé par le flux"],"Le cours l'écrit : éclairement = flux lumineux reçu par le film ÷ surface du film. Multiplié par le temps, cela donne l'énergie reçue par unité de surface.",2],
["On double le temps de pose, l'éclairement ne change pas. L'exposition H…",["double","ne change pas","est divisée par 2","est multipliée par 4"],"H = E × t : si t est 2 fois plus grand, H est 2 fois plus grand.",2],
["Un film reçoit 200 lx pendant 1/100 s. Son exposition H vaut…",["2 lx·s","20 000 lx·s","0,5 lx·s","200 lx·s"],"H = E × t = 200 × 1/100 = 2 lx·s. On multiplie par 1/100, donc on divise par 100.",2],
/* 3. Les zones de la courbe */
["Comment s'appelle la longue montée en ligne droite de la courbe ?",["la partie rectiligne","le pied de la courbe","l'épaule de la courbe","la zone d'inversion"],"Rectiligne = en ligne droite. C'est la zone 2 de la courbe, celle qui sert à mesurer le gamma.",3,"sen_courbe"],
["Le pied de la courbe, c'est…",["le début, où la courbe commence à monter doucement","le sommet, où la densité est la plus grande","la fin, où la courbe redescend","la droite qui sert à mesurer γ"],"Le pied (zone 1) est en bas, comme le pied d'une montagne : la densité commence à monter, doucement.",3,"sen_courbe"],
["Où se trouve l'épaule de la courbe ?",["en haut, là où la courbe s'arrondit","en bas, juste après le voile","au milieu de la partie droite","sur l'axe vertical, sous D_max"],"L'épaule (zone 3) est en haut, comme une épaule : la courbe s'arrondit, la densité monte de moins en moins.",3,"sen_courbe"],
["Après la densité maximum, la courbe redescend. Comment s'appelle cette zone ?",["la zone d'inversion","la zone du voile","le pied de la courbe","la partie rectiligne"],"Inversion : le sens s'inverse. Encore plus de lumière donne alors une densité plus faible. C'est la zone 4.",3],
["La courbe ne part pas de zéro : elle commence un peu au-dessus, sur l'axe D. Comment s'appelle ce départ ?",["le voile","l'épaule","le gamma","la lumination"],"Même avec très peu de lumière, la densité n'est pas nulle : c'est le voile.",3,"sen_courbe"],
["Sur la courbe, D_max, c'est…",["la densité maximum, au sommet de la courbe","la densité du voile, au départ","l'exposition la plus forte","le gamma idéal du film"],"max = maximum. C'est la plus grande densité, au sommet de la courbe (ligne « Densité maximum » sur le schéma).",3,"sen_courbe"],
["D_min, c'est…",["la plus petite densité, au départ de la courbe","la densité au sommet de la courbe","la densité au milieu de la partie droite","la densité du papier de tirage"],"min = minimum : c'est la densité la plus faible, en bas à gauche de la courbe. On s'en sert pour placer le point A.",3],
["Le facteur de contraste γ se calcule par…",["γ = tan(α)","γ = log(α)","γ = α × t","γ = 1 ÷ α"],"C'est le repère 5 du schéma : γ = tan(α). tan(α), c'est la pente de la partie rectiligne.",3,"sen_courbe"],
["L'angle α du gamma est mesuré entre…",["la partie rectiligne prolongée et l'axe log(H)","l'épaule et l'axe des densités D","le voile et la zone d'inversion","l'axe D et l'axe log(H)"],"On prolonge la partie droite jusqu'à l'axe log(H) : l'angle entre les deux, c'est α. Et γ = tan(α).",3,"sen_courbe"],
["De gauche à droite, on rencontre dans l'ordre…",["pied, partie rectiligne, épaule","épaule, partie rectiligne, pied","partie rectiligne, pied, épaule","pied, épaule, partie rectiligne"],"De peu à beaucoup de lumière : le pied (ça commence à monter), la ligne droite, puis l'épaule (ça s'arrondit en haut).",3,"sen_courbe"],
["Plus la partie rectiligne est raide…",["plus γ est grand","plus γ est petit","plus le voile est grand","plus D_max est petit"],"γ = tan(α) : plus la droite est raide, plus l'angle α est grand, donc plus γ (le contraste) est grand.",3],
/* 4. Le gamma */
["Le gamma (γ) d'un négatif mesure…",["son contraste","sa sensibilité ISO","son temps de pose","son voile"],"γ est le facteur de contraste du négatif.",4],
["Selon le cours, quel est le gamma idéal d'un négatif ?",["entre 0,6 et 0,7","entre 6 et 7","entre 1,6 et 1,7","entre 0,06 et 0,07"],"C'est écrit dans le cours : l'idéal est d'avoir un gamma entre 0,6 et 0,7.",4],
["Le gamma est surtout utile à connaître pour…",["le tirage des positifs, sur papier","la mise au point de l'objectif","le choix du format de fichier","le réglage du flash"],"Pour tirer un négatif sur papier, on choisit la gradation du papier d'après le gamma du négatif.",4],
["Le choix de la gradation du papier sensible dépend surtout…",["du gamma du négatif à tirer","de la taille du négatif","de la marque de l'agrandisseur","de la couleur de la lampe"],"Le cours le dit : le choix de la gradation (le niveau de contraste) du papier dépend essentiellement du gamma du négatif.",4],
["Pour changer le gamma de son négatif, le photographe peut jouer sur…",["la durée de développement","la focale de l'objectif","le cadrage de la photo","la taille du capteur"],"Le cours cite trois réglages : la formule du révélateur, la température de traitement et la durée de développement.",4],
["Quel trio permet de jouer sur le gamma d'un négatif ?",["révélateur, température, durée de développement","focale, ouverture, vitesse d'obturation","format, résolution, compression","cadrage, lumière, choix du sujet"],"Le contraste du négatif se décide au développement : formule du révélateur, température de traitement, durée de développement.",4],
["Un négatif a un gamma plus grand qu'un autre. Il est…",["plus contrasté","moins contrasté","plus sensible","plus flou"],"γ est le facteur de contraste : plus il est grand, plus le contraste du négatif est fort.",4],
["En sensitométrie, la lettre γ désigne…",["le facteur de contraste","le grandissement de l'objectif","la transmittance du négatif","l'éclairement en lux"],"En physique (l'objectif photo), γ est le grandissement. Ici, c'est le facteur de contraste : même lettre, autre sens.",4],
/* 5. Film correctement développé */
["Pour vérifier le développement, on place d'abord le point A. Sa densité est…",["D_A = D_min + 0,10","D_A = D_min + 0,80","D_A = D_max − 0,10","D_A = D_min + 1,30"],"A est placé juste au-dessus du départ de la courbe : sa densité vaut la densité minimale + 0,10.",5,"sen_ab"],
["Une fois A placé, comment place-t-on le point B ?",["log(H_B) = log(H_A) + 1,30","log(H_B) = log(H_A) + 0,80","D_B = D_A + 1,30","log(H_B) = log(H_A) + 0,10"],"On avance de 1,30 sur l'axe log(H) (l'axe horizontal). Le 0,80, c'est pour la densité.",5,"sen_ab"],
["Si le film est correctement développé, on doit trouver…",["D_B = D_A + 0,80 (± 0,05)","D_B = D_A + 1,30 (± 0,05)","D_B = D_A + 0,10 (± 0,05)","D_B = D_max (± 0,05)"],"Entre A et B, la densité doit monter de 0,80, à 0,05 près.",5,"sen_ab"],
["Que veut dire « ± 0,05 » ?",["à 0,05 près, en plus ou en moins","exactement 0,05 de plus","au moins 0,05 de moins","multiplié par 0,05"],"± se lit « plus ou moins » : la valeur peut être 0,05 au-dessus ou 0,05 en dessous.",5],
["D_min = 0,20. À quelle densité place-t-on le point A ?",["0,30","0,20","1,00","0,10"],"D_A = D_min + 0,10 = 0,20 + 0,10 = 0,30.",5],
["log(H_A) = 0,90. Quelle est l'abscisse log(H_B) du point B ?",["2,20","1,70","1,00","1,17"],"log(H_B) = log(H_A) + 1,30 = 0,90 + 1,30 = 2,20. (1,70 : on a ajouté 0,80 au lieu de 1,30.)",5,"sen_ab"],
["D_A = 0,30. Le film est bien développé si D_B est entre…",["1,05 et 1,15","1,55 et 1,65","0,35 et 0,45","0,75 et 0,85"],"D_B = D_A + 0,80 = 1,10, à 0,05 près : entre 1,05 et 1,15.",5],
["D_A = 0,25 et on mesure D_B = 0,95. Le film est-il correctement développé ?",["non : il faudrait entre 1,00 et 1,10","oui : 0,95 est assez proche","oui : D_B est plus grand que D_A","non : il faudrait entre 0,20 et 0,30"],"Il faut D_B = 0,25 + 0,80 = 1,05, à 0,05 près, donc entre 1,00 et 1,10. 0,95 est en dehors.",5],
["Une sensibilité ASA et une sensibilité ISO, c'est…",["les mêmes valeurs","l'ISO vaut 2 fois l'ASA","l'ASA vaut 10 fois l'ISO","deux mesures sans lien"],"Le cours le dit : la sensibilité s'écrit comme une sensibilité ASA ou ISO, ce sont les mêmes valeurs.",5],
["Pour déterminer sa sensibilité, le film doit être…",["correctement développé, dans un révélateur spécifié","développé dans n'importe quel révélateur","laissé sans développement","développé deux fois de suite"],"La méthode ne marche que si le film est correctement développé, dans un révélateur précisé à l'avance.",5],
["ANSI, ASA et ISO : quel est le lien ?",["l'ISO a adopté la méthode ANSI, anciennement ASA","l'ANSI a adopté la méthode ISO, puis l'a appelée ASA","ce sont trois films de marques différentes","ce sont trois révélateurs différents"],"L'ISO (Organisation internationale de normalisation) a adopté la méthode ANSI, qui s'appelait avant ASA, pour la sensibilité des films.",5],
/* 6. La pente */
["La pente d'une droite se calcule par…",["Δy ÷ Δx","Δx ÷ Δy","Δx × Δy","Δy − Δx"],"On divise l'écart vertical (Δy) par l'écart horizontal (Δx).",6,"sen_pente"],
["Sur la diapositive, la droite passe par (2 ; 2) et (8 ; 6). Combien vaut Δx ?",["6","4","8","2"],"Δx = l'écart horizontal = 8 − 2 = 6.",6,"sen_pente"],
["La droite passe par (2 ; 2) et (8 ; 6). Quelle est sa pente ?",["≈ 0,67 (4 ÷ 6)","1,5 (6 ÷ 4)","24 (4 × 6)","2 (6 − 4)"],"Δy = 6 − 2 = 4 et Δx = 8 − 2 = 6. Pente = Δy ÷ Δx = 4 ÷ 6 ≈ 0,67.",6,"sen_pente"],
["Que veut dire Δ (delta) dans Δx ou Δy ?",["l'écart entre deux valeurs","la densité maximale","le double de la valeur","l'angle de la droite"],"Δx = l'écart horizontal entre deux points, Δy = l'écart vertical.",6],
["Pour calculer γ sur la courbe H et D, on prend deux points…",["de la partie rectiligne","du pied de la courbe","de l'épaule et du voile","de la zone d'inversion"],"γ est la pente de la partie droite. Sur le pied ou l'épaule, la courbe n'est pas droite.",6],
["Sur la courbe H et D, Δy est…",["l'écart de densité entre les deux points","l'écart de log(H) entre les deux points","la densité du voile","le temps de développement"],"L'axe vertical porte la densité D : l'écart vertical Δy est donc un écart de densité.",6],
["Deux points de la partie rectiligne : log(H) passe de 1,0 à 2,0 et D de 0,5 à 1,2. γ vaut…",["0,7","1,43","0,6","1,2"],"γ = Δy ÷ Δx = (1,2 − 0,5) ÷ (2,0 − 1,0) = 0,7 ÷ 1,0 = 0,7. Un gamma idéal ! (1,43 : division à l'envers.)",6],
["Entre A et B, un film bien développé monte de 0,80 en densité pour 1,30 en log(H). Quelle pente ?",["≈ 0,62","≈ 1,63","2,10","0,50"],"Pente = Δy ÷ Δx = 0,80 ÷ 1,30 ≈ 0,62 : un gamma entre 0,6 et 0,7, le gamma idéal.",6,"sen_ab"],
["Pour calculer une pente, on divise…",["l'écart vertical par l'écart horizontal","l'écart horizontal par l'écart vertical","le y d'un point par son x","l'angle par 90°"],"Pente = Δy ÷ Δx. On prend des écarts entre deux points, pas les valeurs d'un seul point.",6],
/* 7. Sensibilité ISO */
["Quelle formule donne la sensibilité ISO d'un film ?",["S = 0,8 ÷ H_A","S = H_A ÷ 0,8","S = 0,8 × H_A","S = 0,8 + H_A"],"On divise 0,8 par l'exposition H_A du point A (en lx·s).",7],
["Dans S = 0,8 ÷ H_A, que représente H_A ?",["l'exposition au point A, en lx·s","la densité au point A","le gamma du film","la hauteur de la courbe"],"H_A est l'exposition (en lux-seconde) qui correspond au point A sur la courbe.",7],
["Où lit-on log(H_A) ?",["sur l'axe des abscisses de la courbe","sur l'axe des densités","sur la boîte du film","sur le flacon du révélateur"],"Le cours le dit : log(H_A) se mesure directement sur l'axe des abscisses (horizontal) de la courbe caractéristique.",7],
["Pourquoi le cours écrit-il aussi S = 0,8 ÷ 10^log(H_A) ?",["on lit log(H_A), et 10^log(H_A) redonne H_A","parce que 10 est la sensibilité de base","pour multiplier la densité par 10","parce que H_A vaut toujours 10"],"Sur la courbe, on lit log(H_A), pas H_A. « 10 puissance » défait le « log » : 10^log(H_A) = H_A.",7],
["H_A = 0,008 lx·s. Quelle est la sensibilité du film ?",["100 ISO","125 ISO","0,01 ISO","0,0064 ISO"],"S = 0,8 ÷ 0,008 = 100 ISO. (125 : on a oublié le 0,8 ; 0,01 : division à l'envers.)",7],
["Film 1 : H_A = 0,004 lx·s. Film 2 : H_A = 0,016 lx·s. Lequel est le plus sensible ?",["le film 1 (200 ISO)","le film 2 (50 ISO)","les deux pareils","on ne peut pas savoir"],"Le film 1 a besoin de moins de lumière : 0,8 ÷ 0,004 = 200 ISO, contre 0,8 ÷ 0,016 = 50 ISO.",7],
["Plus H_A est petit, plus le film est…",["sensible","contrasté","développé","voilé"],"S = 0,8 ÷ H_A : en divisant par un plus petit nombre, S est plus grand. Le film réagit avec moins de lumière.",7],
["Sur la calculatrice, comment passer de log(H_A) à H_A ?",["avec la touche 10^x","avec la touche log","en multipliant par 10","en divisant par log"],"10^log(H_A) = H_A : la touche 10^x défait le log (souvent « 2nde » puis « log »).",7],
/* 8. Densités */
["Pour un négatif, on définit la densité…",["par transmission","par réflexion","par développement","par exposition"],"La lumière traverse le négatif : on mesure ce qui passe, c'est la densité par transmission.",8,"sen_transmission"],
["Pour un papier, on définit la densité…",["par réflexion","par transmission","par lumination","par fixage"],"La lumière rebondit sur le papier : on mesure ce qui repart, c'est la densité par réflexion.",8,"sen_reflexion"],
["Quelle formule donne la densité d'un négatif ?",["d = log(1/T)","d = log(T)","d = 1 ÷ log(T)","d = T × log(10)"],"d = log(O_t) = log(1/T) : le log de l'opacité, qui vaut 1 ÷ T.",8],
["La transmittance T d'un négatif, c'est…",["flux transmis ÷ flux incident","flux incident ÷ flux transmis","flux réfléchi ÷ flux incident","flux transmis × flux incident"],"T = la part de lumière qui traverse : ce qui ressort divisé par ce qui arrive.",8,"sen_transmission"],
["La réflectance R d'un papier, c'est…",["flux réfléchi ÷ flux incident","flux incident ÷ flux réfléchi","flux transmis ÷ flux incident","flux réfléchi × flux incident"],"R = la part de lumière renvoyée : ce qui repart divisé par ce qui arrive.",8,"sen_reflexion"],
["L'opacité par transmission O_t vaut…",["1 ÷ T","T × 10","log(T)","1 − T"],"O_t = 1 ÷ T. Ensuite, la densité est son log : d = log(O_t).",8],
["Un négatif laisse passer 1/3 de la lumière (T ≈ 33 %). Son opacité O vaut…",["3","0,33","33","0,48"],"O = 1 ÷ T = 1 ÷ (1/3) = 3. Ensuite d = log(3) ≈ 0,48 : ça, c'est la densité.",8,"sen_transmission"],
["Un papier renvoie 50 % de la lumière (R = 0,5). Sa densité vaut…",["d = log(2) ≈ 0,30","d = log(0,5) ≈ −0,30","d = log(50) ≈ 1,70","d = 2"],"O = 1 ÷ R = 1 ÷ 0,5 = 2, puis d = log(2) ≈ 0,30. (2, c'est l'opacité : il manque le log.)",8,"sen_reflexion"],
["Le flux incident, c'est…",["la lumière qui arrive sur la surface","la lumière qui traverse le négatif","la lumière qui rebondit sur le papier","la lumière gardée par le film"],"Incident = qui arrive. Ce qui traverse, c'est le flux transmis ; ce qui rebondit, le flux réfléchi.",8],
["Plus un négatif est sombre, plus sa densité est…",["grande","petite","proche de zéro","négative"],"Sombre = peu de lumière traverse : T est petit, 1/T est grand, donc d = log(1/T) est grand.",8],
["Sur le schéma du négatif, la flèche qui sort est plus fine que celle qui entre. Pourquoi ?",["une partie de la lumière ne traverse pas","le négatif fabrique de la lumière","la lumière va plus vite en sortant","le négatif renvoie tout vers l'avant"],"Le négatif arrête une partie de la lumière : il en ressort moins qu'il n'en arrive, donc T est plus petit que 1.",8,"sen_transmission"],
["T = 50 %. Avant de calculer 1/T, on écrit T…",["0,5","50","5","0,05"],"50 % = 50 ÷ 100 = 0,5. Avec 50, on trouverait 1/50 et une densité négative, ce qui est faux ici.",8]],
vf:[
["Sur la courbe H et D, la densité D est sur l'axe horizontal.",0,"Non : D est sur l'axe vertical (l'ordonnée). L'axe horizontal porte log(H), la lumière reçue.",1],
["Courbe caractéristique, courbe H-D et courbe Hurter-Driffield désignent la même courbe.",1,"Ce sont des noms différents pour la même courbe, qu'on appelle aussi courbe D-log(H).",1],
["« Courbe D = log(H) » est une formule : on tape log(H) pour avoir D.",0,"C'est le nom de la courbe : D en fonction de log(H). La densité se lit sur la courbe, elle ne se calcule pas avec log(H).",1],
["Les courbes H et D servent à choisir et comparer des films.",1,"C'est dans la liste du cours, avec la gamme tonale, la sensibilité, le contraste et le grade du papier.",1],
["L'exposition H se mesure en lux-seconde (lx·s).",1,"H = E × t : des lux (l'éclairement) multipliés par des secondes (le temps de pose).",2],
["L'exposition et la lumination, c'est la même chose.",1,"Le cours le dit : l'exposition H s'appelle aussi la lumination.",2],
["L'exposition se calcule par H = E ÷ t.",0,"On multiplie : H = E × t. Plus on pose longtemps, plus le film reçoit de lumière.",2],
["C'est l'énergie lumineuse reçue par unité de surface qui fait noircir le film.",1,"C'est la conclusion du cours : l'exposition H mesure justement cette énergie.",2],
["La courbe H et D part toujours de zéro.",0,"Elle commence un peu au-dessus de zéro : c'est le voile.",3],
["La zone d'inversion se trouve après la densité maximum.",1,"Après D_max, la courbe redescend : encore plus de lumière donne une densité plus faible.",3],
["L'épaule est la partie basse de la courbe, juste après le voile.",0,"En bas, juste après le voile, viennent le seuil puis le pied. L'épaule est en haut, là où la courbe s'arrondit.",3],
["γ = tan(α), avec α l'angle entre la partie rectiligne prolongée et l'axe log(H).",1,"C'est le repère 5 du schéma de la courbe.",3],
["L'idéal est un gamma entre 0,6 et 0,7.",1,"C'est la valeur donnée par le cours.",4],
["Le photographe ne peut rien changer au gamma de son négatif.",0,"Il peut le choisir assez librement : formule du révélateur, température de traitement, durée de développement.",4],
["Le choix de la gradation du papier dépend surtout du gamma du négatif à tirer.",1,"C'est pour ça que le gamma est utile à connaître pour le tirage des positifs.",4],
["En sensitométrie, γ est le grandissement de l'objectif.",0,"Ici, γ est le facteur de contraste. Le grandissement, c'est le γ de la physique : même lettre, autre sens.",4],
["Le point A a une densité D_A = D_min + 0,10.",1,"A est placé juste au-dessus du départ de la courbe.",5],
["Le point B est placé 0,80 plus loin que A sur l'axe log(H).",0,"Sur l'axe log(H), c'est + 1,30. Le + 0,80, c'est l'écart de densité attendu.",5],
["Les sensibilités ASA et ISO ont les mêmes valeurs.",1,"Le cours le dit : ce sont les mêmes valeurs.",5],
["D_A = 0,25 et D_B = 1,08 : le film est correctement développé.",1,"Il faut D_B entre 1,00 et 1,10 (0,25 + 0,80 = 1,05, à 0,05 près). 1,08 est bien dedans.",5],
["La pente d'une droite se calcule par Δx ÷ Δy.",0,"C'est l'inverse : pente = Δy ÷ Δx, l'écart vertical divisé par l'écart horizontal.",6],
["Pour calculer γ, on prend deux points de la partie rectiligne.",1,"γ est la pente de la partie droite de la courbe.",6],
["Avec Δx = 6 et Δy = 4, la pente vaut environ 0,67.",1,"4 ÷ 6 ≈ 0,67 : c'est l'exemple de la diapositive.",6],
["La sensibilité se calcule par S(ISO) = 0,8 ÷ H_A.",1,"Ou S = 0,8 ÷ 10^log(H_A), si on part de log(H_A) lu sur la courbe.",7],
["Plus H_A est grand, plus le film est sensible.",0,"C'est l'inverse : on divise 0,8 par H_A. Un film sensible a besoin de peu de lumière, donc d'un petit H_A.",7],
["log(H_A) se lit sur l'axe des abscisses de la courbe caractéristique.",1,"C'est l'axe horizontal, celui des log(H).",7],
["Dans S = 0,8 ÷ H_A, l'exposition H_A est en lux-seconde (lx·s).",1,"C'est l'unité donnée par le cours pour H_A.",7],
["Pour un négatif, on calcule la densité par réflexion.",0,"Négatif : par transmission (la lumière le traverse). Papier : par réflexion.",8],
["Pour un papier, d = log(1/R).",1,"R est la réflectance : flux réfléchi ÷ flux incident.",8],
["Un négatif qui laisse passer 1/3 de la lumière a une opacité de 3.",1,"O = 1 ÷ T = 1 ÷ (1/3) = 3. Sa densité vaut log(3) ≈ 0,48.",8],
["Plus un négatif est sombre, plus sa transmittance T est grande.",0,"Sombre = peu de lumière passe : T est petite, et la densité est grande.",8]],
pairs:[["Courbe H et D","la densité D selon la lumière log(H)"],["Abscisse log(H)","axe horizontal : la lumière reçue"],["Ordonnée D","axe vertical : la densité après développement"],["Exposition H","H = E × t, en lux-seconde"],["Éclairement E","lumière reçue par le film, en lux"],["Voile","départ de la courbe, au-dessus de zéro"],["Pied","début de la courbe, qui monte doucement"],["Partie rectiligne","la montée en ligne droite"],["Épaule","le haut de la courbe, qui s'arrondit"],["Zone d'inversion","après D_max, la courbe redescend"],["Gamma γ","facteur de contraste du film"],["Pente","Δy ÷ Δx"],["Sensibilité ISO","S = 0,8 ÷ H_A"],["Transmittance T","flux transmis ÷ flux incident"],["Réflectance R","flux réfléchi ÷ flux incident"],["Opacité","1 ÷ T (négatif) ou 1 ÷ R (papier)"]],
cards:[
["Courbe H et D : que porte chaque axe ?","Horizontal (abscisse) : log(H), la lumière reçue par l'émulsion. Vertical (ordonnée) : D, la densité après développement.",1,"sen_courbe"],
["Les autres noms de la courbe H et D ?","Courbe caractéristique, courbe Hurter-Driffield, courbe H-D, courbe D-log(H).",1],
["À quoi servent les courbes H et D ?","Déterminer la gamme tonale et la sensibilité, évaluer le contraste, choisir et comparer des films, choisir le grade du papier pour le tirage à l'agrandisseur.",1],
["« Courbe D = log(H) » : ça veut dire quoi ?","Ce n'est pas une formule : la courbe donne D (axe vertical) en fonction de log(H) (axe horizontal).",1],
["Formule de l'exposition ?","H = E × t. E : éclairement (lx). t : temps de pose (s). H en lux-seconde (lx·s). On dit aussi la lumination.",2],
["Pourquoi calculer H = E × t ?","Exposition = énergie reçue par le film ÷ surface du film. C'est cette énergie qui fait noircir le film.",2],
["100 lx pendant 1/50 s : combien vaut H ?","H = E × t = 100 × 1/50 = 2 lx·s.",2],
["Les repères de la courbe, de gauche à droite ?","Voile, seuil, 1 pied, 2 partie rectiligne, 3 épaule, D_max (densité maximum), 4 zone d'inversion. Le 5, c'est γ = tan(α).",3,"sen_courbe"],
["Le voile, c'est quoi ?","Le départ de la courbe, un peu au-dessus de zéro : même avec très peu de lumière, la densité n'est pas nulle.",3],
["Comment trouve-t-on γ sur la courbe ?","γ = tan(α) : α est l'angle entre la partie rectiligne prolongée et l'axe log(H).",3,"sen_courbe"],
["La zone d'inversion ?","Après D_max : la courbe redescend, plus de lumière donne moins de densité.",3],
["Le gamma, c'est quoi ?","Le facteur de contraste du négatif. Idéal : entre 0,6 et 0,7.",4],
["Comment changer le gamma d'un négatif ?","En jouant sur la formule du révélateur, la température de traitement et la durée de développement.",4],
["Pourquoi le gamma compte-t-il au tirage ?","Le choix de la gradation du papier sensible dépend surtout du gamma du négatif à tirer.",4],
["Vérifier le développement : les 3 formules ?","D_A = D_min + 0,10 ; log(H_B) = log(H_A) + 1,30 ; D_B = D_A + 0,80 ± 0,05",5,"sen_ab"],
["ISO, ANSI, ASA ?","L'ISO a adopté la méthode ANSI (anciennement ASA) pour la sensibilité des films. ASA et ISO : mêmes valeurs. Film développé dans un révélateur spécifié.",5],
["D_A = 0,30 : quelle D_B pour un film bien développé ?","0,30 + 0,80 = 1,10, à 0,05 près : entre 1,05 et 1,15.",5],
["La pente d'une droite ?","Pente = Δy ÷ Δx (écart vertical ÷ écart horizontal). Exemple de la diapo : 4 ÷ 6 ≈ 0,67.",6,"sen_pente"],
["Calculer γ sur la courbe ?","Deux points de la partie rectiligne : γ = écart de densité ÷ écart de log(H).",6],
["Pente de la droite AB pour un film bien développé ?","0,80 ÷ 1,30 ≈ 0,62 : un gamma entre 0,6 et 0,7.",6,"sen_ab"],
["Formule de la sensibilité ISO ?","S = 0,8 ÷ H_A, ou S = 0,8 ÷ 10^log(H_A). H_A en lx·s ; log(H_A) se lit sur l'axe des abscisses.",7],
["H_A = 0,008 lx·s : quelle sensibilité ?","S = 0,8 ÷ 0,008 = 100 ISO.",7],
["Petit H_A ou grand H_A : quel film est sensible ?","Petit H_A : le film réagit avec peu de lumière, S est grand. C'est le film le plus sensible.",7],
["Densité d'un négatif ?","Par transmission : d = log(O_t) = log(1/T), avec T = flux transmis ÷ flux incident.",8,"sen_transmission"],
["Densité d'un papier ?","Par réflexion : d = log(O_r) = log(1/R), avec R = flux réfléchi ÷ flux incident.",8,"sen_reflexion"],
["Les deux exemples de la page « Explication » ?","Négatif : T ≈ 1/3 → O = 3 → d = log(3) ≈ 0,48. Papier : R = 0,5 → O = 2 → d = log(2) ≈ 0,30.",8]],
mots:[["Sensitométrie","L'étude de la façon dont un film noircit selon la lumière qu'il reçoit."],["Émulsion","La couche sensible du film, celle qui réagit à la lumière."],["Courbe caractéristique","Autre nom de la courbe H et D (ou Hurter-Driffield, H-D, D-log(H))."],["Abscisse / ordonnée","L'axe horizontal (de gauche à droite) / l'axe vertical (de bas en haut)."],["Logarithme décimal (log)","La touche « log » de la calculatrice : log(10) = 1, log(100) = 2."],["Exposition H (lumination)","La lumière reçue par le film : H = E × t, en lux-seconde (lx·s)."],["Éclairement E","La lumière qui arrive sur le film, en lux (lx)."],["Densité D","À quel point le film (ou le papier) est sombre. Plus c'est sombre, plus D est grand."],["Voile","La petite densité du départ de la courbe, au-dessus de zéro."],["D_min / D_max","La plus petite / la plus grande densité de la courbe. Le trait bas veut dire « indice »."],["Gamma γ","Le facteur de contraste du négatif : la pente de la partie rectiligne."],["Gamme tonale","La plage des tons que le film peut reproduire."],["Gradation (grade) du papier","Le niveau de contraste du papier choisi pour le tirage."],["Δ (delta)","L'écart entre deux valeurs. Δx : écart horizontal ; Δy : écart vertical."],["tan (tangente)","tan(α) donne la pente d'une droite qui fait l'angle α avec l'axe horizontal : γ = tan(α)."],["Transmittance T","La part de lumière qui traverse le négatif : flux transmis ÷ flux incident."],["Réflectance R","La part de lumière renvoyée par le papier : flux réfléchi ÷ flux incident."],["Opacité O","1 ÷ T (négatif) ou 1 ÷ R (papier). La densité, c'est son log."],["Flux lumineux","La lumière qui arrive (incident), qui traverse (transmis) ou qui rebondit (réfléchi)."],["ISO / ASA","Deux façons d'écrire la sensibilité d'un film, avec les mêmes valeurs."]],
ordre:[
["Vérifier qu'un film est correctement développé",["Placer A : D_A = D_min + 0,10","Lire log(H_A) sous le point A","Placer B : log(H_B) = log(H_A) + 1,30","Lire D_B et vérifier D_B = D_A + 0,80 ± 0,05"],5,"Il faut A pour placer B, et D_A pour savoir quelle D_B on doit trouver."],
["Les repères de la courbe, de gauche à droite",["Voile","Pied de la courbe","Partie rectiligne","Épaule de la courbe","Densité maximum (D_max)","Zone d'inversion"],3,"De très peu à beaucoup de lumière : la courbe part du voile, monte doucement (pied), en ligne droite, s'arrondit (épaule), atteint D_max, puis redescend."],
["Calculer la densité d'un négatif",["Mesurer le flux incident et le flux transmis","Calculer T = flux transmis ÷ flux incident","Calculer l'opacité O = 1 ÷ T","Calculer d = log(O)"],8,"Comme sur la page « Explication » : d'abord T, puis O = 1/T, puis d = log(O)."],
["Calculer la sensibilité ISO à partir de la courbe",["Placer le point A (D_min + 0,10)","Lire log(H_A) sur l'axe des abscisses","Calculer H_A = 10^log(H_A)","Calculer S = 0,8 ÷ H_A"],7,"On a besoin de A pour lire log(H_A), puis de H_A pour diviser 0,8."],
["Pourquoi H = E × t : le raisonnement du cours",["Exposition = éclairement × temps de pose","Exposition = (flux reçu ÷ surface) × temps","Exposition = énergie reçue ÷ surface du film","C'est cette énergie qui fait noircir le film"],2,"On remplace l'éclairement par flux ÷ surface ; flux × temps donne l'énergie ; et c'est elle qui noircit le film."]],
trie:[
["Négatif ou papier ?",["Négatif (transmission)","Papier (réflexion)"],[["d = log(1/T)",0],["d = log(1/R)",1],["Flux transmis ÷ flux incident",0],["Flux réfléchi ÷ flux incident",1],["Opacité O_t",0],["Opacité O_r",1],["T ≈ 1/3, donc O = 3",0],["R ≈ 50 %, donc O = 2",1]],8,"Le négatif, la lumière le traverse : transmission, T. Le papier, elle rebondit dessus : réflexion, R."],
["Sur la courbe H et D : quel axe ?",["Axe horizontal","Axe vertical"],[["log(H)",0],["D",1],["La lumière qui atteint l'émulsion",0],["La densité après développement",1],["D_max",1],["« Log exposure »",0],["« Density »",1],["log(H_A), lu pour la sensibilité",0]],1,"Horizontal : log(H), la lumière reçue. Vertical : D, la densité."],
["Début, milieu ou fin de la courbe ?",["Début (peu de lumière)","Partie rectiligne (milieu)","Fin (beaucoup de lumière)"],[["Voile",0],["Seuil",0],["Pied",0],["Partie rectiligne",1],["Sert à mesurer γ",1],["Épaule",2],["D_max",2],["Zone d'inversion",2]],3,"Voile, seuil et pied au début ; la partie rectiligne au milieu (c'est là qu'on mesure γ) ; épaule, D_max et inversion à la fin."]],
trous:[
["Sur la courbe H et D, l'axe vertical porte la ___ D.","densité",["durée","distance"],1,"D = la densité optique de l'émulsion après développement."],
["L'exposition H s'appelle aussi la ___.","lumination",["transmittance","gradation"],2,"Le cours le dit : exposition = lumination."],
["L'unité de l'exposition H est le ___.","lux-seconde",["lux","degré"],2,"H = E × t : des lux multipliés par des secondes."],
["La montée en ligne droite de la courbe s'appelle la partie ___.","rectiligne",["inversée","arrondie"],3,"Rectiligne = en ligne droite. C'est la zone 2."],
["Après D_max, la courbe redescend : c'est la zone d'___.","inversion",["épaule","exposition"],3,"Encore plus de lumière donne une densité plus faible : le sens s'inverse."],
["Le facteur de contraste se calcule par γ = ___(α).","tan",["log","sin"],3,"γ = tan(α) : la pente de la partie rectiligne."],
["L'idéal est d'avoir un gamma entre 0,6 et ___.","0,7",["0,8","1,3"],4,"Le cours donne un gamma idéal entre 0,6 et 0,7."],
["Pour placer A : D_A = D_min + ___.","0,10",["0,80","1,30"],5,"A est juste au-dessus du départ de la courbe."],
["Pour placer B : log(H_B) = log(H_A) + ___.","1,30",["0,80","0,10"],5,"On avance de 1,30 sur l'axe log(H). Le 0,80, c'est pour la densité."],
["La pente d'une droite se calcule par Δy ÷ ___.","Δx",["Δy","α"],6,"Écart vertical ÷ écart horizontal."],
["La sensibilité se calcule par S = ___ ÷ H_A.","0,8",["0,10","1,30"],7,"S(ISO) = 0,8 ÷ H_A."],
["Pour un papier, on définit la densité par ___.","réflexion",["transmission","exposition"],8,"La lumière rebondit sur le papier."],
["Pour un négatif, d = log(1/___).","T",["R","H"],8,"T = la transmittance du négatif : flux transmis ÷ flux incident."]],
calc:[
// 1 : exposition H = E × t
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const E=R([50,100,200,400,800]),d=R([2,4,8,15,30,60,125]);
 const ans=E/d;return{
 q:`Un film reçoit un éclairement E = ${E} lx pendant t = 1/${d} s. Quelle est son exposition H ?`,ans,unit:"lx·s",
 sol:`H = E × t = ${E} × 1/${d} = ${E} ÷ ${d} ≈ ${fr(ans,2)} lx·s.`,part:2,
 hint:"H = E × t : on multiplie l'éclairement (en lux) par le temps de pose (en secondes).",
 traps:[{v:E*d,why:`multiplié par ${d} au lieu de multiplier par 1/${d}`},{v:1/d/E,why:"divisé t par E au lieu de multiplier"}]}},
// 2 : densité D_B attendue
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const m=R([0.10,0.12,0.15,0.18,0.20,0.22,0.25]);
 const a=m+0.10,ans=a+0.80;return{
 q:`Sur la courbe d'un film, D_min = ${fr(m,2)}. Quelle densité D_B doit-on trouver si le film est correctement développé (la valeur centrale, sans le ± 0,05) ?`,ans,unit:"",
 sol:`D_A = D_min + 0,10 = ${fr(m,2)} + 0,10 = ${fr(a,2)}. Puis D_B = D_A + 0,80 = ${fr(a,2)} + 0,80 = ${fr(ans,2)} (à ± 0,05 près).`,part:5,
 hint:"D'abord D_A = D_min + 0,10, puis D_B = D_A + 0,80.",
 traps:[{v:m+0.80,why:"oublié d'ajouter 0,10 pour trouver D_A"},{v:a+1.30,why:"ajouté 1,30 (l'écart de log(H)) au lieu de 0,80"},{v:0.80,why:"oublié de partir de D_A"}]}},
// 3 : abscisse de B
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const x=R([0.50,0.60,0.75,0.80,0.90,1.05,1.20]);
 const ans=x+1.30;return{
 q:`On lit sous le point A : log(H_A) = ${fr(x,2)}. Quelle est l'abscisse log(H_B) du point B ?`,ans,unit:"",
 sol:`log(H_B) = log(H_A) + 1,30 = ${fr(x,2)} + 1,30 = ${fr(ans,2)}.`,part:5,
 hint:"log(H_B) = log(H_A) + 1,30.",
 traps:[{v:x+0.80,why:"ajouté 0,80 (l'écart de densité) au lieu de 1,30"},{v:x*1.30,why:"multiplié par 1,30 au lieu d'ajouter 1,30"}]}},
// 4 : pente sur un quadrillage (méthode de la diapositive)
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];let x1,y1,dx,dy;
 do{x1=R([1,2,3]);y1=R([0,1,2,3]);dx=R([3,4,5,6]);dy=R([1,2,3,4,5])}while(dy>=dx||Math.abs((y1+dy)/(x1+dx)-dy/dx)<0.05);
 const x2=x1+dx,y2=y1+dy,ans=dy/dx,eg=Math.abs(ans-(+ans.toFixed(2)))<1e-9?"=":"≈";return{
 q:`Une droite passe par les points (${x1} ; ${y1}) et (${x2} ; ${y2}). Quelle est sa pente ?`,ans,unit:"",
 sol:`Δx = ${x2} − ${x1} = ${dx} et Δy = ${y2} − ${y1} = ${dy}. Pente = Δy ÷ Δx = ${dy} ÷ ${dx} ${eg} ${fr(ans,2)}.`,part:6,
 hint:"Pente = Δy ÷ Δx : l'écart vertical divisé par l'écart horizontal.",
 traps:[{v:dx/dy,why:"divisé Δx par Δy (à l'envers)"},{v:y2/x2,why:"divisé les valeurs d'un seul point au lieu des écarts"}]}},
// 5 : gamma avec deux points de la partie rectiligne
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];let x1,dx,g,y1,dy,x2,y2;
 do{x1=R([0.6,0.8,0.9,1.0,1.2]);dx=R([0.6,0.8,1.0,1.2,1.5]);g=R([0.55,0.6,0.65,0.7,0.75,0.8]);y1=R([0.4,0.5,0.6,0.7,0.8]);
  dy=+(g*dx).toFixed(2);x2=+(x1+dx).toFixed(2);y2=+(y1+dy).toFixed(2)}while(Math.abs(y2/x2-dy/dx)<0.1);
 const ans=dy/dx;return{
 q:`Deux points de la partie rectiligne d'une courbe H et D : log(H) = ${fr(x1,2)} et D = ${fr(y1,2)}, puis log(H) = ${fr(x2,2)} et D = ${fr(y2,2)}. Calcule le gamma γ.`,ans,unit:"",
 sol:`Écart de densité : Δy = ${fr(y2,2)} − ${fr(y1,2)} = ${fr(dy,2)}. Écart de log(H) : Δx = ${fr(x2,2)} − ${fr(x1,2)} = ${fr(dx,2)}. γ = Δy ÷ Δx = ${fr(dy,2)} ÷ ${fr(dx,2)} ≈ ${fr(ans,2)}.`,part:6,
 hint:"γ = pente de la partie rectiligne = écart de densité ÷ écart de log(H).",
 traps:[{v:dx/dy,why:"divisé l'écart de log(H) par l'écart de densité (à l'envers)"},{v:y2/x2,why:"divisé les valeurs d'un seul point au lieu des écarts"}]}},
// 6 : sensibilité S = 0,8 ÷ H_A
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const h=R([0.002,0.0016,0.0032,0.004,0.008,0.016,0.032]);
 const ans=0.8/h;return{
 q:`Au point A de la courbe, l'exposition vaut H_A = ${fr(h,4)} lx·s. Quelle est la sensibilité ISO du film ?`,ans,unit:"ISO",
 sol:`S = 0,8 ÷ H_A = 0,8 ÷ ${fr(h,4)} = ${fr(ans,0)} ISO.`,part:7,
 hint:"S(ISO) = 0,8 ÷ H_A, avec H_A en lux-seconde.",
 traps:[{v:1/h,why:"oublié le 0,8 (divisé 1 par H_A)"},{v:h/0.8,why:"divisé H_A par 0,8 (à l'envers)"}]}},
// 7 : sensibilité à partir de log(H_A)
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const L=R([-1.6,-1.9,-2.1,-2.4,-2.6,-2.9]);
 const h=Math.pow(10,L),ans=0.8/h;return{
 q:`On lit sur l'axe des abscisses : log(H_A) = ${fr(L,1)} (H_A en lx·s). Quelle est la sensibilité ISO du film ?`,ans,unit:"ISO",
 sol:`H_A = 10^log(H_A) = 10^(${fr(L,1)}) ≈ ${fr(h,5)} lx·s. Puis S = 0,8 ÷ H_A ≈ 0,8 ÷ ${fr(h,5)} ≈ ${fr(ans,0)} ISO.`,part:7,
 hint:"S = 0,8 ÷ 10^log(H_A). Calcule d'abord H_A avec la touche 10^x, puis divise 0,8 par H_A.",
 traps:[{v:0.8/L,why:"divisé 0,8 par log(H_A) sans faire 10^x"},{v:0.8*h,why:"multiplié 0,8 par H_A au lieu de diviser"}]}},
// 8 : densité d'un négatif
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const p=R([50,25,20,5,2,1]);/* pas 10 % : log(1/10) et log(0,1) donnent tous deux −1, les pièges se confondraient */
 const T=p/100,O=1/T,ans=Math.log10(O);return{
 q:`Un négatif laisse passer ${p} % de la lumière qu'il reçoit (T = ${p} %). Quelle est sa densité d ?`,ans,unit:"",
 sol:`T = ${p} % = ${fr(T,2)}. Opacité O = 1 ÷ T = ${fr(O,0)}. Densité d = log(O) = log(${fr(O,0)}) ≈ ${fr(ans,2)}.`,part:8,
 hint:"d = log(1/T), avec T écrit en nombre décimal (50 % = 0,5).",
 traps:[{v:Math.log10(1/p),why:`gardé T en pourcentage (1 ÷ ${p}) au lieu de ${fr(T,2)}`},{v:O,why:"oublié le log : c'est l'opacité, pas la densité"},{v:Math.log10(T),why:"calculé log(T) au lieu de log(1/T)"}]}},
// 9 : densité d'un papier
()=>{const R=a=>a[Math.floor(Math.random()*a.length)];const p=R([50,40,25,20,10,5,2]);
 const Rf=p/100,O=1/Rf,ans=Math.log10(O);return{
 q:`Un papier renvoie ${p} % de la lumière qu'il reçoit (R = ${p} %). Quelle est sa densité d ?`,ans,unit:"",
 sol:`R = ${p} % = ${fr(Rf,2)}. Opacité O = 1 ÷ R = ${fr(O,1)}. Densité d = log(O) = log(${fr(O,1)}) ≈ ${fr(ans,2)}.`,part:8,
 hint:"d = log(1/R), avec R écrit en nombre décimal (50 % = 0,5).",
 traps:[{v:O,why:"oublié le log : c'est l'opacité, pas la densité"},{v:Math.log10(Rf),why:"calculé log(R) au lieu de log(1/R)"}]}}
]});
