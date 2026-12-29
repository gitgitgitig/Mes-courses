/* Catalogue d'ingrédients et recettes. Quantités pour 1 personne.
   Chaque recette est adaptée d'une source publiée (voir SOURCES en bas du fichier).
   Ingrédient : code|Nom|rayon|unité|poids d'une pièce en g|drapeaux
   Drapeaux : P placard, V viande hors volaille, C porc, O volaille, F poisson, E œuf, L laitage, M champignon, G crustacé */
window.CATALOGUE = `
ail|Ail|fl|gousse||P
aubergine|Aubergine|fl|g|280|
avocat|Avocat|fl|p||
betterave|Betterave cuite|fl|g|150|
brocoli|Brocoli|fl|g|450|
butternut|Courge butternut|fl|g|1000|
carotte|Carottes|fl|g|110|
celeri|Céleri branche|fl|g||
champi|Champignons de Paris|fl|g||M
chouvert|Chou vert|fl|g|900|
choublanc|Chou blanc|fl|g|900|
chourouge|Chou rouge|fl|g|900|
choufleur|Chou-fleur|fl|g|900|
citron|Citron|fl|p||
concombre|Concombre|fl|g|400|
courgette|Courgettes|fl|g|220|
echalote|Échalotes|fl|p||
endive|Endives|fl|g|150|
epinard|Pousses d'épinards|fl|g||
gingembre|Gingembre frais|fl|g||
haricotv|Haricots verts|fl|g||
herbes|Persil ou coriandre|fl|botte||
mache|Mâche ou roquette|fl|g||
navet|Navets|fl|g|150|
oignon|Oignons|fl|p||
oignonr|Oignon rouge|fl|p||
patate|Pommes de terre|fl|g|130|
patatedouce|Patate douce|fl|g|300|
poireau|Poireaux|fl|g|200|
poivron|Poivrons|fl|g|180|
pomme|Pommes|fl|p||
tomate|Tomates|fl|g|120|
tomatec|Tomates cerises|fl|g||
bavette|Bavette ou steak de bœuf|bo|g||V
boeufbraiser|Bœuf à mijoter|bo|g||V
boeufhache|Bœuf haché 5 %|bo|g||V
filetporc|Filet mignon de porc|bo|g||VC
poulet|Blanc ou haut de cuisse de poulet|bo|g||O
dinde|Escalope de dinde|bo|g||O
jambon|Jambon blanc|bo|tranche||VC
cabillaud|Dos de cabillaud|po|g||F
colin|Filet de colin ou lieu|po|g||F
saumon|Pavé de saumon|po|g||F
maquereau|Filets de maquereau frais|po|g||F
crevette|Crevettes cuites|po|g||G
moules|Moules|po|g||G
beurre|Beurre|fr|g||PL
chevre|Bûche de chèvre|fr|g||L
comte|Comté|fr|g||L
creme|Crème légère|fr|ml||L
feta|Feta|fr|g||L
lait|Lait|fr|ml||L
mozza|Mozzarella|fr|g|125|L
oeuf|Œufs|fr|p||E
parmesan|Parmesan|fr|g||L
ricotta|Ricotta|fr|g||L
tofu|Tofu ferme|fr|g||
yaourt|Yaourt nature|fr|g|125|L
paincomplet|Pain complet|pa|g||
tortilla|Tortillas complètes|pa|p||
boulgour|Boulgour|es|g||
haricotr|Haricots rouges en boîte|es|boîte||
haricotb|Haricots blancs en boîte|es|boîte||
laitcoco|Lait de coco|es|ml||
lentillec|Lentilles corail|es|g||
lentillev|Lentilles vertes|es|g||
maquereaub|Maquereaux en boîte|es|boîte||F
sardine|Sardines à l'huile d'olive|es|boîte||F
thon|Thon au naturel|es|boîte||F
noix|Noix ou cajou non salées|es|g||
nouille|Nouilles de blé complet|es|g||
olive|Olives noires|es|g||
passata|Purée de tomates|es|g||
pates|Pâtes complètes|es|g||
poischiche|Pois chiches en boîte|es|boîte||
quinoa|Quinoa|es|g||
riz|Riz complet ou semi-complet|es|g||
semoule|Semoule complète|es|g||
tomateb|Tomates concassées en boîte|es|boîte||
choucroute|Choucroute cuite nature|fr|g||
hareng|Filets de hareng fumé|fr|p||F
pilon|Pilons de poulet|bo|p||O
olivev|Olives vertes|es|g||
cidre|Cidre brut|bs|ml||
rizrond|Riz à risotto|es|g||
tsechee|Tomates séchées|es|g||
lentilleb|Lentilles blondes|es|g||
panais|Panais|fl|g|150|
raisin|Raisins secs|eu|g||
curcuma|Curcuma|es|c. à c.||P
maqentier|Maquereaux entiers vidés|po|p||F
orge|Orge perlé ou petit épeautre|es|g||
petitspois|Petits pois surgelés|su|g||
epinards|Épinards surgelés|su|g||
haricotvs|Haricots verts surgelés|su|g||
bouillon|Bouillon cube|es|cube||P
curry|Curry|es|c. à c.||P
cumin|Cumin|es|c. à c.||P
paprika|Paprika|es|c. à c.||P
herbesp|Herbes de Provence|es|c. à c.||P
farine|Farine|es|g||P
huileo|Huile d'olive|es|c. à s.||P
huilec|Huile de colza|es|c. à s.||P
miel|Miel|es|c. à c.||P
moutarde|Moutarde|es|c. à c.||P
soja|Sauce soja réduite en sel|es|c. à s.||P
vinaigre|Vinaigre|es|c. à s.||P
concentre|Concentré de tomates|es|c. à s.||P
`;

/* Recette : # code|Nom|minutes|type|saison (h hiver, e été, vide toute l'année)|se garde au frigo (1/0)|source : fiche Manger Bouger, ou code et emplacement|ce qui change
   puis ingrédients, puis étapes séparées par « / »
   Types : pg poisson gras, pm poisson maigre et fruits de mer, vo volaille, vr autre viande, ls légumes secs, oe œufs, vg végétarien */
window.RECETTES = `
#dahl|Curry de lentilles blondes aux épinards et riz|30|ls||1|2865-curry-de-lentilles-blondes-aux-epinards-et-riz|
lentilleb 40, epinards 200, riz 50, ail 0.25, curry 0.5, huilec 0.5
Rince les lentilles et mets-les à cuire environ 20 minutes dans deux fois leur volume d'eau froide. / Lance le riz à couvert. / Fais sauter les épinards quelques minutes avec l'ail et l'huile. / Réunis lentilles et épinards, ajoute le curry et le poivre, et sers sur le riz.
#chili|Haricots rouges façon créole et riz|25|ls||1|852-haricots-rouges-facon-creole-copie|poivron ajouté
haricotr 0.6, riz 50, poivron 120, oignon 0.7, ail 0.7, gingembre 10, curcuma 0.3, huileo 0.3
Mets le riz à cuire. / Mixe ou râpe ensemble l'ail et le gingembre. / Fais revenir l'oignon et le poivron émincés dans l'huile. / Ajoute la pâte d'ail et gingembre, le curcuma, les haricots et un peu d'eau, puis compte 15 minutes de cuisson. / Sers avec le riz égoutté.
#lentsauc|Épinards et pois chiches à la sévillane|55|ls||1|ademe p. 9|
poischiche 0.4, epinard 200, paincomplet 50, ail 1.5, vinaigre 0.5, cumin 0.3, paprika 0.3, huileo 0.5
Blanchis les épinards 3 minutes et garde un verre de leur eau. / Fais dorer l'ail et le pain, puis mixe-les avec le cumin, le vinaigre et cette eau. / Chauffe le paprika quelques secondes dans l'huile, hors du feu vif. / Ajoute les pois chiches, les épinards et la sauce, puis laisse 5 à 10 minutes à feu doux.
#curryppc|Curry de chou-fleur, pois chiches et épinards|35|ls|h|1|gimb p. 36|moins de curry
poischiche 0.3, choufleur 350, poivron 90, epinard 20, riz 60, laitcoco 100, oignon 1, ail 1, gingembre 10, curry 2, cumin 0.5, citron 0.5, huileo 0.5
Lance le riz. / Fais revenir l'oignon, l'ail et le gingembre 2 à 3 minutes, puis les épices 1 minute. / Ajoute le chou-fleur et le poivron pour 5 minutes. / Verse le lait de coco, un peu d'eau et les pois chiches rincés, et laisse mijoter 10 minutes. / Termine avec les épinards et le citron.
#couscousveg|Couscous aux légumes d'hiver|45|ls|h|1|422-couscous-aux-legumes-dhiver|plus de légumes et de pois chiches
poischiche 0.35, semoule 50, navet 75, carotte 80, panais 80, raisin 10, beurre 5, herbes 0.1, huileo 0.3
Fais gonfler les raisins dans un verre d'eau. / Coupe les légumes en cubes et cuis-les 15 à 20 minutes à l'eau bouillante. Garde l'eau de cuisson. / Fais-les ensuite dorer 7 à 8 minutes à l'huile avec les pois chiches égouttés, puis ajoute la coriandre. / Arrose la semoule d'eau de cuisson, laisse gonfler, puis égrène avec le beurre et les raisins.
#soupehar|Minestrone|40|ls||1|950-minestrone|pain complet ajouté
haricotb 0.35, carotte 75, courgette 75, celeri 20, tomateb 0.2, pates 20, ail 0.3, parmesan 10, herbes 0.1, herbesp 1, paincomplet 60
Détaille la carotte et la courgette en dés, le céleri en rondelles. / Mets-les en cocotte avec les haricots, les tomates, l'ail et les herbes sèches. Ajoute de l'eau à hauteur et couvre 20 minutes à feu doux. / Ajoute les pâtes pour 10 minutes. / Termine avec les herbes fraîches et le parmesan, et sers avec le pain.
#salpc|Salade de pois chiches, carottes et pomme|15|ls||1|ademe p. 25|pain complet ajouté
poischiche 0.4, carotte 110, pomme 0.5, mache 40, echalote 0.5, paincomplet 60, curry 0.5, moutarde 1.5, vinaigre 1, huileo 0.5
Râpe les carottes, et coupe la pomme et l'échalote en petits morceaux. / Prépare la sauce avec la moutarde, le curry, l'huile et le vinaigre. / Mélange avec la salade et les pois chiches rincés, et sers avec le pain.
#lentsal|Curry de pois chiches express aux épinards|20|ls||1|cerin p. 24|épinards et riz ajoutés
poischiche 0.5, epinards 150, tomateb 0.25, riz 50, oignon 0.3, ail 1, yaourt 30, beurre 5, cumin 0.3, curry 0.4, herbes 0.1
Lance le riz. / Chauffe le cumin dans le beurre 1 minute, puis cuis l'oignon 5 minutes et ajoute l'ail et le curry. / Ajoute les tomates, les épinards et les pois chiches, et couvre 10 minutes à feu doux. / Sers avec le yaourt et les herbes.
#burritoh|Chili aux haricots rouges et quinoa|45|ls||1|gimb p. 34|haricots rouges seulement, sans maïs
haricotr 0.75, poivron 90, tomateb 0.5, quinoa 50, oignon 0.5, ail 1, cumin 0.5, paprika 0.5, herbes 0.1, citron 0.25, huileo 1
Fais blondir l'oignon 5 minutes, puis ajoute l'ail et le poivron pour 2 à 3 minutes. / Ajoute les épices, puis les haricots, les tomates et un peu d'eau. / Laisse mijoter 20 minutes à feu doux pendant que le quinoa cuit. / Sers avec la coriandre et le citron.
#saumonbroc|Saumon en papillote et brocoli rôti|45|pg||0|gimb p. 38|plus de pommes de terre, sans câpres
saumon 150, brocoli 200, patate 150, echalote 0.5, citron 0.5, herbes 0.1, huileo 0.5
Enfourne les pommes de terre en dés 15 minutes à 200 °C, puis ajoute le brocoli pour 10 minutes. / Dépose le saumon sur du papier cuisson avec l'échalote, le citron, le persil et un filet d'huile. / Ferme la papillote et cuis-la 10 à 12 minutes à 180 °C.
#saumonpoi|Lieu au curry et fondue de poireaux|25|pm|h|0|crous février, semaine 3|sans panure, pommes de terre ajoutées
colin 130, poireau 200, patate 200, oignon 0.5, creme 15, curry 0.5, farine 8, huileo 0.7
Cuis les pommes de terre à la vapeur. / Fais revenir l'oignon, ajoute les poireaux et un petit verre d'eau, laisse fondre à feu doux, puis ajoute la crème. / Enrobe le poisson de curry et de farine. / Cuis-le 3 à 4 minutes par face, jusqu'à ce que la chair se détache.
#sardpates|Pâtes aux sardines et tomates|20|pg||0|restos p. 15|plus de sardines et de tomates
pates 70, sardine 0.6, tomate 200, oignon 0.3, herbes 0.2, huileo 0.3
Cuis les pâtes. / Fais revenir l'oignon, ajoute les tomates en morceaux et compte environ 10 minutes. / Pose les sardines dessus pour les réchauffer. / Mélange avec les pâtes et le persil.
#maqpdt|Hareng fumé, pommes de terre et salade de chou rouge|20|pg|h|0|crous février, semaine 2|huile de colza au lieu de noix
hareng 2, patate 260, chourouge 225, herbes 0.1, vinaigre 0.5, huilec 0.7, huileo 0.3
Cuis les pommes de terre en dés 10 minutes. / Coupe le hareng et mélange-le aux pommes de terre avec un filet d'huile d'olive et les herbes. / Émince finement le chou rouge et assaisonne-le avec l'huile de colza et le vinaigre.
#maqfour|Maquereau au four au citron, carottes et semoule|35|pg||0|2259-maquereaux-au-four|carottes et semoule ajoutées
maqentier 1, citron 0.5, bouillon 0.1, carotte 200, semoule 60, cumin 0.5, huileo 0.5
Préchauffe le four à 180 °C. / Rince et éponge le maquereau, couvre-le de rondelles de citron et verse un fond de bouillon. / Enfourne 30 minutes. / Pendant ce temps, cuis les carottes à la poêle avec le cumin et un peu d'eau, et fais gonfler la semoule.
#pokebowl|Saumon et lentilles corail au lait de coco|30|pg||0|200000134-saumon-et-lentilles-corail-au-lait-de-coco|plus de carottes, moins de cumin
saumon 125, lentillec 60, carotte 120, laitcoco 38, oignon 0.3, herbes 0.2, curry 0.5, cumin 0.5, paprika 0.1, huileo 0.5
Cuis les lentilles 7 minutes à l'eau bouillante et égoutte-les. / Fais revenir l'oignon et les carottes en petits cubes, puis ajoute le persil. / Ajoute les lentilles, le lait de coco et les épices, et laisse mijoter quelques minutes. / Cuis le saumon à la poêle, 4 minutes côté peau puis 3 minutes de l'autre.
#cabpapi|Colin en papillote, petits légumes et lait de coco|20|pm|h|0|crous mars, semaine 1|carottes et riz ajoutés
colin 130, poireau 150, carotte 80, riz 60, echalote 0.5, citron 0.25, laitcoco 15, herbes 0.1, huileo 0.3
Lance le riz. / Taille le poireau et la carotte en bâtonnets et blanchis-les 2 minutes. / Dépose-les sur du papier cuisson avec l'échalote, le poisson, le lait de coco et le citron, puis ferme. / Cuis 2 à 3 minutes au micro-ondes, et prolonge si la chair ne se détache pas.
#colinrat|Tajine de poisson à la butternut|70|pm|h|0|restos p. 10|
colin 130, butternut 250, carotte 55, patate 130, tomateb 0.2, oignon 0.3, ail 0.75, cumin 0.3, curcuma 0.2, huileo 0.2
Fais revenir l'oignon et l'ail avec les épices. / Ajoute les légumes en morceaux, les tomates et un verre d'eau, et cuis 25 minutes. / Dépose le poisson dessus et couvre 15 à 20 minutes.
#cabpuree|Poisson au four, petits légumes et purée de patate douce|50|pm||0|gimb p. 40|
cabillaud 150, patatedouce 150, butternut 250, courgette 110, poivron 90, oignon 0.5, citron 0.5, herbes 0.2, huileo 0.8
Fais rôtir la butternut, la courgette, le poivron et l'oignon 20 à 25 minutes à 200 °C. / Cuis la patate douce 15 minutes à l'eau et écrase-la avec un peu d'huile. / Baisse le four à 180 °C, pose le poisson citronné sur les légumes et poursuis 10 à 12 minutes. / Ajoute les herbes.
#crevnouil|Nouilles sautées aux légumes et crevettes|60|pm||0|flora p. 7|moins de sauce soja, sans parmesan
crevette 100, nouille 65, carotte 80, champi 90, oignonr 0.3, ail 0.5, gingembre 5, soja 1, herbes 0.1, huileo 0.5
Saisis les crevettes et l'ail 2 à 3 minutes, puis réserve. / Fais revenir l'oignon et les carottes, ajoute les champignons et le gingembre, puis la sauce soja. / Cuis les nouilles à part. / Mélange le tout avec la coriandre.
#thonpates|Salade de pâtes, endives, tomates et thon|20|pm|h|1|flora p. 16|moins de pâtes
pates 70, endive 150, tomatec 120, thon 1, oignonr 0.25, herbes 0.1, vinaigre 0.5, huileo 1
Cuis les pâtes et laisse-les refroidir. / Émince l'endive et l'oignon, coupe les tomates en deux. / Mélange avec le thon égoutté, les herbes, l'huile et le vinaigre, et garde au frais.
#colcurry|Curry de colin, chou-fleur et riz|40|pm|h|0|498-curry-de-colin-et-riz|plus de chou-fleur
colin 100, choufleur 180, riz 50, pomme 0.2, oignon 0.3, citron 0.2, farine 5, curry 0.6, huileo 0.3
Couvre le poisson d'eau avec la moitié de l'oignon et le citron, et laisse frémir 10 minutes. Garde ce bouillon. / Cuis le chou-fleur 20 minutes à la vapeur et lance le riz. / Fais revenir la pomme et le reste d'oignon, puis ajoute la farine et le curry 3 minutes à feu doux. / Détends avec un peu de bouillon jusqu'à obtenir une sauce lisse, et remets-y le poisson.
#moulesp|Choucroute de poisson|25|pm|h|0|crous janvier, semaine 4|
colin 130, choucroute 250, patate 200, creme 20, herbes 0.1
Rince la choucroute à l'eau très chaude et mets-la en cocotte. / Cuis les pommes de terre une dizaine de minutes. / Cuis le poisson en papillote au micro-ondes 2 à 3 minutes, jusqu'à ce que la chair se détache. / Réunis le tout 10 minutes à feu doux, puis ajoute la crème et le persil.
#pouletlegf|Tajine de poulet aux olives vertes|50|vo||1|crous février, semaine 2|carottes ajoutées
pilon 2, semoule 60, carotte 150, olivev 30, oignon 0.5, ail 1.5, gingembre 5, cumin 0.5, herbes 0.3, huileo 0.5
Fais dorer les pilons sur toutes les faces. / Ajoute l'oignon, les carottes, l'ail, les épices et les olives, puis de l'eau à hauteur et le persil. / Couvre 40 minutes, jusqu'à ce que la chair se détache de l'os. / Fais gonfler la semoule à l'eau bouillante.
#pouletcurry|Poulet au curry, carottes, petits pois et riz|20|vo||1|crous mars, semaine 3|petits pois surgelés, plus de carottes
poulet 130, petitspois 130, carotte 100, riz 60, oignon 0.5, creme 15, curry 1, huileo 0.5
Lance le riz. / Dore le poulet en lamelles 3 minutes et réserve-le. / Fais revenir l'oignon et la carotte 5 minutes. / Ajoute les petits pois, le curry, la crème et le poulet, et laisse mijoter jusqu'à ce que le poulet soit cuit à cœur.
#fajitas|Fajitas de poulet aux poivrons|20|vo||0|589-fajitas-de-poulet-aux-poivrons-grilles|yaourt à la place du fromage blanc
poulet 100, poivron 150, tortilla 2, avocat 0.25, citron 0.25, mache 15, yaourt 20, herbes 0.1, paprika 0.3, huileo 0.3
Écrase ou mixe l'avocat avec le citron, la coriandre et le paprika. / Cuis le poulet et les poivrons en lanières une dizaine de minutes à la poêle, jusqu'à ce que le poulet soit cuit à cœur. / Réchauffe les tortillas. / Garnis-les de poulet, de poivrons, d'avocat, de salade et de yaourt.
#pouletnouil|Nouilles au poulet, carotte et courgette|20|vo||1|lions p. 34|nouilles de blé complet au lieu des soba
poulet 120, nouille 65, carotte 110, courgette 150, soja 1, huileo 0.7
Fais revenir la carotte et la courgette râpées 5 minutes. / Ajoute le poulet en lamelles pour 5 à 6 minutes, jusqu'à ce qu'il soit cuit à cœur. / Cuis les nouilles à part. / Mélange avec la sauce soja et laisse 3 minutes sur le feu.
#dindechamp|Poulet Stroganoff aux champignons|25|vo||1|lions p. 19|haricots verts ajoutés, moins de crème
poulet 100, champi 125, haricotvs 120, pates 60, oignon 0.5, creme 30, beurre 5, paprika 1, herbes 0.1
Cuis les pâtes et les haricots verts. / Fais revenir l'oignon dans le beurre, puis dore le poulet en lanières jusqu'à ce qu'il soit cuit à cœur. / Ajoute les champignons et le paprika. / Baisse le feu, ajoute la crème quelques minutes et parsème de persil.
#pouletquin|Brochettes de poulet et riz pilaf aux légumes|50|vo||1|gimb p. 44|plus de légumes, sauce au yaourt au lieu du tahini
poulet 150, riz 60, poivron 120, courgette 120, echalote 0.5, ail 0.5, citron 0.5, yaourt 40, herbes 0.3, herbesp 0.5, cumin 0.5, paprika 0.5, huileo 1
Mélange le poulet en dés avec l'échalote, l'ail, les épices et l'huile, et laisse au frais au moins 15 minutes. / Cuis le riz. / Fais revenir les légumes en dés 5 minutes, puis mélange-les au riz avec les herbes et le citron. / Cuis les brochettes 10 à 12 minutes, jusqu'à ce que le poulet soit cuit à cœur, et sers avec le yaourt.
#dindepois|Poulet sauté aux haricots blancs|45|vo||1|crous janvier, semaine 1|plus de carottes, moins de haricots
poulet 130, haricotb 0.5, carotte 150, oignon 0.5, concentre 0.7, farine 3, herbesp 0.5, huileo 0.5
Fais revenir l'oignon et la carotte 10 minutes, puis réserve. / Dore le poulet en dés à feu vif, ajoute le concentré et la farine délayée dans un peu d'eau. / Remets les légumes, ajoute les herbes et couvre 20 à 30 minutes. / Ajoute les haricots rincés pour 5 minutes.
#pouletbutt|Poulet aux pois chiches, champignons et épinards|40|vo||1|200000136-poulet-aux-pois-chiches|plus de champignons, épinards ajoutés
poulet 120, poischiche 0.2, champi 120, epinard 80, semoule 50, echalote 0.5, creme 10, herbes 0.1, huileo 0.5
Fais revenir le poulet émincé dans l'huile. / Ajoute l'échalote et les champignons, et poursuis 5 minutes. / Ajoute les pois chiches et laisse une dizaine de minutes à petit feu, jusqu'à ce que le poulet soit cuit à cœur. / Prépare la semoule. / Hors du feu, incorpore les épinards et la crème, puis parsème de persil.
#bolo|Spaghettis à la bolognaise|50|vr||1|2400-spaghettis-a-la-bolognaise|carottes ajoutées
boeufhache 65, pates 65, tomateb 0.3, carotte 80, celeri 10, oignon 0.3, ail 0.2, herbesp 0.5, huileo 0.2
Fais fondre l'oignon, l'ail, le céleri et la carotte en petits dés 20 minutes à couvert et à feu doux. / Ajoute la viande, les tomates et les herbes, et laisse mijoter 15 minutes sans couvercle, jusqu'à cuisson complète de la viande. / Cuis les pâtes pendant ce temps. / Goûte la sauce avant de saler et sers.
#hachisp|Hachis à la butternut|90|vr|h|1|cerin p. 26|butternut au lieu du potiron, bœuf haché, moins de fromage
boeufhache 100, butternut 200, patate 100, lait 50, comte 15, oignon 0.3, beurre 5, herbes 0.1, huileo 0.5
Cuis la courge et les pommes de terre environ 20 minutes à l'eau, égoutte et écrase avec le lait et la moitié du fromage. / Fais revenir l'oignon et la viande jusqu'à cuisson complète, puis ajoute le persil. / Monte le plat en couches, termine par la purée, le reste de fromage et le beurre. / Enfourne 20 minutes à 210 °C.
#boeufcar|Bœuf braisé aux carottes et au cumin|195|vr|h|1|162-boeuf-braise-aux-carottes-et-au-cumin|pommes de terre ajoutées
boeufbraiser 120, carotte 210, patate 150, farine 5, cumin 0.8, bouillon 0.3, huileo 0.3
Fais dorer la viande en gros dés, puis enrobe-la de farine et poursuis 3 à 4 minutes. / Couvre d'eau avec le bouillon et le cumin, et laisse mijoter très doucement 3 heures en tout. / Ajoute les carottes en rondelles après 1 h 30, et les pommes de terre pour les 30 dernières minutes. / Goûte avant de saler.
#bavettehv|Chili con carne allégé|50|vr||1|flora p. 15|riz ajouté, plus de légumes, paprika au lieu du piment
boeufhache 100, haricotr 0.4, tomateb 0.4, poivron 100, riz 50, oignonr 0.3, ail 0.5, paprika 0.5, cumin 0.3, herbes 0.1, huileo 0.3
Fais revenir l'oignon et l'ail, puis fais bien dorer la viande. / Ajoute les tomates, les haricots rincés, le poivron et les épices. / Laisse mijoter 30 minutes et cuis le riz pendant ce temps. / Ajoute la coriandre avant de servir.
#porcpomme|Filet mignon au chou vert et pommes au cidre|35|vr|h|1|614-filet-mignon-au-chou-vert-et-pommes-au-cidre|pommes de terre ajoutées
filetporc 150, chouvert 225, pomme 0.75, patate 180, echalote 0.5, cidre 50, bouillon 0.3, huileo 0.3
Fais dorer le filet mignon de tous les côtés en cocotte avec l'huile et l'échalote. / Ajoute le chou en lanières et les pommes en quartiers, avec leur peau. / Verse le cidre, ajoute le bouillon et couvre environ 15 minutes à feu moyen. Prolonge si la viande n'est pas cuite à cœur. / Sers avec des pommes de terre vapeur.
#endivej|Endives au jambon et salade|50|vr|h|0|551-endives-au-jambon-et-salade|deux endives par personne, pain ajouté
endive 300, jambon 1, comte 15, mache 40, paincomplet 60, moutarde 0.3, vinaigre 0.3, huilec 0.5, huileo 0.5
Cuis les endives 30 minutes à l'eau bouillante, puis égoutte-les bien. / Entoure chacune d'une demi-tranche de jambon et range-les dans un plat huilé. / Poivre, ajoute le fromage et passe 10 minutes à four chaud. / Sers avec la salade en vinaigrette et le pain.
#shakshuka|Shakshuka aux haricots rouges|20|oe||0|2861-shakshuka|un œuf de plus, pain complet ajouté
oeuf 2, haricotr 0.2, tomateb 0.35, poivron 60, oignon 0.3, cumin 0.3, paprika 0.3, herbes 0.1, huilec 0.3, paincomplet 80
Fais dorer l'oignon et le poivron dans l'huile à feu moyen. / Ajoute les tomates et laisse réduire quelques minutes, puis ajoute les haricots, le cumin et le paprika. / Forme un creux par œuf, casse-les dedans et cuis jusqu'à ce que le blanc soit pris. / Parsème de coriandre et sers avec le pain.
#omelette|Omelette à la ciboulette et au chèvre|15|oe||0|crous janvier, semaine 3|salade, carottes et pain ajoutés
oeuf 2, chevre 30, mache 50, carotte 100, paincomplet 70, herbes 0.1, beurre 3, vinaigre 0.5, huilec 0.5
Bats les œufs avec la ciboulette ou les herbes et un peu de beurre fondu. / Cuis à feu moyen en remuant, ajoute le chèvre et replie. / Sers avec la salade, les carottes râpées assaisonnées et le pain.
#rizsaute|Riz cantonais aux légumes|50|oe||1|restos p. 12|plus d'œufs et de légumes, sans crevettes
oeuf 1.5, riz 60, petitspois 100, carotte 100, jambon 0.5, oignon 0.5, huileo 0.5
Cuis le riz et rince-le. / Fais revenir l'oignon, la carotte en petits dés et les petits pois jusqu'à ce qu'ils soient tendres. / Prépare une omelette et coupe-la en lanières. / Réchauffe le tout 3 minutes avec le jambon.
#frittata|Œufs aux haricots blancs et à la tomate|30|oe||0|restos p. 16|épinards et pain ajoutés
oeuf 2, haricotb 0.5, tomateb 0.5, epinards 120, paincomplet 50, oignon 0.5, moutarde 1, huileo 0.5
Fais revenir l'oignon 3 minutes. / Ajoute les tomates et les épinards pour 10 minutes. / Ajoute la moutarde et les haricots rincés pour 3 minutes. / Casse les œufs dessus, cuis environ 10 minutes à feu moyen et sers avec le pain.
#gratinbroc|Tortilla de pommes de terre et salade de carottes|45|oe||1|restos p. 9|salade et carottes ajoutées, moins de pommes de terre
oeuf 2, patate 200, oignon 0.5, mache 60, carotte 120, vinaigre 0.5, huileo 1
Cuis les pommes de terre en fines tranches 10 minutes à la poêle, puis ajoute l'oignon pour 5 minutes. / Mélange avec les œufs battus et remets à la poêle, environ 5 minutes par face à feu moyen. / Sers avec la salade et les carottes râpées.
#risottoch|Risotto aux champignons|35|vg||0|1366-risotto-aux-champignons|plus de champignons
rizrond 65, champi 150, oignon 0.3, parmesan 10, herbes 0.1, bouillon 0.3, huileo 0.3
Garde le bouillon chaud sur feu doux. / Fais suer l'oignon dans l'huile, ajoute le riz et remue jusqu'à ce qu'il devienne translucide. / Verse le bouillon louche par louche en remuant, environ 15 minutes. / Ajoute les champignons, sautés à part, et le persil. / Termine avec le parmesan.
#tofusaute|Riz complet aux légumes et tofu|40|vg||1|2492-riz-complet-aux-legumes-et-tofu|plus de légumes et de tofu
tofu 100, carotte 120, haricotvs 120, riz 60, soja 0.5, curry 0.4, herbes 0.2, huileo 0.5
Lance le riz. Pendant sa cuisson, laisse mariner le tofu en dés dans le soja et un peu de curry. / Cuis les haricots verts et les carottes en fines rondelles, à l'eau ou à la vapeur. / Mélange le riz, les légumes, l'huile et le reste de curry. / Ajoute le tofu et la coriandre.
#patesbroc|Pâtes complètes au brocoli|25|vg||1|1106-pates-completes-au-brocolis|plus de brocoli
pates 65, brocoli 180, parmesan 15, tsechee 10, ail 0.5, huileo 0.5
Cuis le brocoli et les pâtes, chacun dans son eau, puis égoutte. / Coupe les tomates séchées en petits morceaux et hache l'ail. / Réunis le tout à la poêle avec l'huile, 5 minutes à feu doux. / Ajoute le parmesan.
#soupebutt|Velouté de butternut et tartine de chèvre|30|vg|h|1|ademe p. 37|tartine de chèvre au lieu du granola
butternut 400, carotte 55, oignon 0.5, bouillon 0.4, paincomplet 80, chevre 40, huileo 1
Fais revenir l'oignon, puis ajoute la courge et la carotte en morceaux. / Couvre de bouillon, laisse mijoter 15 à 20 minutes et mixe. / Passe le pain et le chèvre quelques minutes sous le gril pour accompagner.
#ratatouille|Courgettes farcies au tofu et quinoa|90|vg|e|1|ademe p. 18|plus de tofu et de quinoa, comté au lieu du cantal
courgette 250, tofu 60, quinoa 40, tomate 60, comte 12, oeuf 0.25, oignon 0.3, ail 0.5, herbes 0.1, herbesp 0.3, huileo 1
Évide les courgettes. Fais mijoter leur chair 20 minutes avec l'oignon, les tomates, l'ail et les herbes. / Cuis le quinoa 10 minutes. / Mélange avec le tofu émietté, le fromage, l'œuf et le persil, puis farcis les courgettes. / Verse un fond d'eau dans le plat et enfourne 40 minutes à 180 °C.
#patatefarc|Dahl de lentilles corail aux courgettes|35|ls||1|ademe p. 10|riz et carottes ajoutés
lentillec 50, courgette 110, carotte 80, riz 50, laitcoco 50, oignon 0.3, ail 0.75, gingembre 5, curry 0.5, cumin 0.3, herbes 0.1, huileo 0.5
Cuis les lentilles 10 à 15 minutes à l'eau, et le riz à part. / Fais revenir l'oignon, la carotte, la courgette et l'ail. / Ajoute les lentilles pour 5 minutes. / Verse le lait de coco, un peu d'eau et les épices, et laisse mijoter 10 minutes.
#tomozza|Salade de quinoa et boulgour à la feta|30|vg|e|1|ademe p. 15|plus de tomates, concombre ajouté, sans pavot
quinoa 42, boulgour 17, tomate 150, concombre 100, feta 33, oignonr 0.2, citron 0.2, bouillon 0.2, herbes 0.1, huileo 0.5
Cuis le quinoa et le boulgour 10 minutes dans le bouillon, puis laisse-les refroidir. / Coupe les tomates, le concombre, l'oignon et la feta. / Mélange le tout avec la coriandre, le citron et l'huile.
`;

window.SOURCES = {
  mb: ['Manger Bouger (Santé publique France)', 'https://www.mangerbouger.fr/manger-mieux/la-fabrique-a-menus/recettes/'],
  gimb: ["Le goût de l'équilibre (GIMB, Luxembourg)", 'https://gimb.public.lu/dam-assets/publications/2026/gimb-livre-de-recettes-le-got-de-lquilibre-recettes-savoureuses-et-faciles-prparer.pdf'],
  ademe: ['Recettes des 4 saisons (ADEME)', 'https://librairie.ademe.fr/ged/1774/recettes-4-saisons-legumes-legumineuses.pdf'],
  cerin: ['Cuisiner avec un petit budget (CERIN)', 'https://www.cerin.org/wp-content/uploads/2019/11/Livret-recette-ASPB-2019.pdf'],
  flora: ['Graines de chefs (lycée Flora Tristan)', 'https://flora-tristan.lycee.ac-normandie.fr/IMG/pdf/livre-recette-sist-2025-web.pdf'],
  crous: ['Livret de recettes du Crous', 'https://ephoto.lescrous.fr/link/jcd19rqrnwrhpq8.pdf'],
  restos: ['Livre de recettes des Restos du Cœur', 'https://ad69.restosducoeur.org/wp-content/uploads/sites/71/2016/04/livre-recettes-2024-avec-compression-1.pdf'],
  lions: ['Livre de recettes du Lions Club', 'https://lions-france.org/wp-content/uploads/2026/02/LIVRE-DE-RECETTES-FINAL.pdf']
};
