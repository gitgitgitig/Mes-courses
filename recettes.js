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
avoine|Flocons d'avoine|eu|g||
levure|Levure chimique|eu|sachet||P
pateb|Pâte brisée ou feuilletée|fr|p||
camembert|Camembert|fr|p||L
bleu|Bleu ou roquefort|fr|p||L
mais|Maïs en boîte|es|p||
saucisse|Saucisses|bo|p||VC
lardon|Lardons|bo|p||VC
chorizo|Chorizo|bo|p||VC
paindemie|Pain de mie|pa|p||
lentilleboite|Lentilles en boîte|es|p||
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
#omelette|Omelette à la ciboulette et au comté|15|oe||0|crous janvier, semaine 3|comté au lieu du chèvre, salade, carottes et pain ajoutés
oeuf 2, comte 25, mache 50, carotte 100, paincomplet 70, herbes 0.1, beurre 3, vinaigre 0.5, huilec 0.5
Bats les œufs avec la ciboulette ou les herbes et un peu de beurre fondu. / Cuis à feu moyen en remuant, ajoute le comté râpé et replie. / Sers avec la salade, les carottes râpées assaisonnées et le pain.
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
#soupebutt|Velouté de butternut et tartine au comté|30|vg|h|1|ademe p. 37|tartine au comté au lieu du granola
butternut 400, carotte 55, oignon 0.5, bouillon 0.4, paincomplet 80, comte 30, huileo 1
Fais revenir l'oignon, puis ajoute la courge et la carotte en morceaux. / Couvre de bouillon, laisse mijoter 15 à 20 minutes et mixe. / Passe le pain et le comté quelques minutes sous le gril pour accompagner.
#ratatouille|Courgettes farcies au tofu et quinoa|90|vg|e|1|ademe p. 18|plus de tofu et de quinoa, comté au lieu du cantal
courgette 250, tofu 60, quinoa 40, tomate 60, comte 12, oeuf 0.25, oignon 0.3, ail 0.5, herbes 0.1, herbesp 0.3, huileo 1
Évide les courgettes. Fais mijoter leur chair 20 minutes avec l'oignon, les tomates, l'ail et les herbes. / Cuis le quinoa 10 minutes. / Mélange avec le tofu émietté, le fromage, l'œuf et le persil, puis farcis les courgettes. / Verse un fond d'eau dans le plat et enfourne 40 minutes à 180 °C.
#patatefarc|Dahl de lentilles corail aux courgettes|35|ls||1|ademe p. 10|riz et carottes ajoutés
lentillec 50, courgette 110, carotte 80, riz 50, laitcoco 50, oignon 0.3, ail 0.75, gingembre 5, curry 0.5, cumin 0.3, herbes 0.1, huileo 0.5
Cuis les lentilles 10 à 15 minutes à l'eau, et le riz à part. / Fais revenir l'oignon, la carotte, la courgette et l'ail. / Ajoute les lentilles pour 5 minutes. / Verse le lait de coco, un peu d'eau et les épices, et laisse mijoter 10 minutes.
#tomozza|Salade de quinoa et boulgour à la feta|30|vg|e|1|ademe p. 15|plus de tomates, concombre ajouté, sans pavot
quinoa 42, boulgour 17, tomate 150, concombre 100, feta 33, oignonr 0.2, citron 0.2, bouillon 0.2, herbes 0.1, huileo 0.5
Cuis le quinoa et le boulgour 10 minutes dans le bouillon, puis laisse-les refroidir. / Coupe les tomates, le concombre, l'oignon et la feta. / Mélange le tout avec la coriandre, le citron et l'huile.
#chakchouka|Chakchouka courgette-comté|25|oe||0|toi|
oeuf 2, courgette 220, tomateb 0.5, oignon 0.5, comte 20, riz 60, cumin 0.5, paprika 0.5, huileo 0.5
Lance le riz, ou prévois du pain. / Fais revenir l'oignon émincé et la courgette en petits dés 8 minutes dans l'huile. / Ajoute les tomates, le sel, le poivre, une pincée de sucre et les épices, et laisse mijoter 10 minutes. / Creuse des trous, casse les œufs dedans, couvre et cuis 5 à 6 minutes, jusqu'à ce que le blanc soit pris. / Râpe un peu de comté dessus.
#galchou|Galettes de chou-fleur et salade|30|oe||1|restos p. 26|salade ajoutée, un peu plus d'œuf
choufleur 225, oeuf 1, farine 15, ail 0.5, herbes 0.2, mache 40, huileo 0.8, vinaigre 0.3
Cuis le chou-fleur 15 minutes à l'eau, égoutte-le bien et écrase-le. / Mélange avec l'œuf, la farine, l'ail et les herbes. / Forme des galettes et dore-les environ 5 minutes par face. / Sers avec la salade.
#choubech|Chou-fleur gratiné à la béchamel|30|vg||1|crous février, semaine 4|comté au lieu du gruyère, pain ajouté
choufleur 400, lait 100, comte 20, paincomplet 60, farine 8, beurre 10
Cuis le chou-fleur 15 minutes à l'eau. / Fais fondre le beurre, ajoute la farine, puis le lait petit à petit en remuant jusqu'à épaississement. / Nappe le chou-fleur, couvre de fromage et gratine 3 à 4 minutes sous le gril.
#pateschou|Pâtes au chou-fleur et aux noix|25|vg||1|crous février, semaine 4|noix au lieu des noisettes
pates 70, choufleur 300, oignon 0.5, noix 15, herbes 0.1, huileo 1
Cuis les pâtes et le chou-fleur séparément. / Fais revenir l'oignon dans l'huile. / Ajoute le chou-fleur, les pâtes et les noix, et mélange 2 minutes à feu doux.
#curryleg|Curry de légumes au lait de coco|35|vg||1|crous janvier, semaine 2|moins de lait de coco, riz ajouté
choufleur 300, carotte 110, patatedouce 150, laitcoco 100, riz 50, oignon 0.5, ail 1, curcuma 0.5, curry 1, huileo 0.5
Cuis les légumes en morceaux à l'eau salée, et le riz à part. / Fais revenir l'oignon et l'ail avec les épices. / Ajoute les légumes et le lait de coco, et laisse mijoter 10 minutes.
#rosti|Rösti de poireaux et salade|35|oe|h|0|crous janvier, semaine 2|salade ajoutée
patate 300, poireau 100, oeuf 1, comte 15, oignon 0.5, ail 0.5, mache 40, paprika 0.3, huileo 1
Cuis les pommes de terre 10 minutes à l'eau. / Fais revenir l'oignon, l'ail et le poireau. / Écrase les pommes de terre et mélange tout avec l'œuf et le fromage. / Cuis des galettes 2 à 3 minutes par face.
#patoignon|Pâtes crémeuses aux oignons|20|vg||0|crous janvier, semaine 3|salade ajoutée, un peu plus de crème
pates 70, oignon 1, creme 30, mache 60, huileo 0.7, vinaigre 0.3
Fais fondre l'oignon émincé dans l'huile et cuis les pâtes. / Ajoute la crème à l'oignon et laisse mijoter 2 minutes. / Mélange avec les pâtes et sers avec la salade.
#blanquette|Blanquette végétarienne aux haricots blancs|40|ls|h|1|crous janvier, semaine 4|riz ajouté
haricotb 0.5, carotte 190, champi 60, poireau 100, riz 50, oeuf 0.5, creme 10, oignon 0.5, citron 0.5, farine 5, huileo 0.5
Fais revenir les légumes en dés 5 minutes. / Saupoudre de farine, couvre d'eau et laisse mijoter 25 minutes. / Ajoute les haricots rincés pour réchauffer. / Hors du feu, lie avec le mélange crème, citron et jaune d'œuf, et sers avec le riz.
#galquinoa|Galettes de quinoa aux oignons|30|oe||1|crous janvier, semaine 4|crudités ajoutées, plus de quinoa
quinoa 45, oeuf 1, oignon 0.5, yaourt 30, carotte 120, mache 40, farine 8, huileo 0.7, vinaigre 0.3
Cuis le quinoa 10 minutes et laisse-le gonfler 5 minutes. / Fais revenir l'oignon et mélange avec le quinoa, l'œuf, le yaourt et la farine. / Cuis des galettes environ 4 minutes par face. / Sers avec les carottes râpées et la salade.
#flancar|Flan de carottes au micro-ondes|25|oe||1|crous mars, semaine 1|un œuf de plus, pain et salade ajoutés
carotte 220, oeuf 2, lait 75, mache 40, paincomplet 60, curry 0.3, beurre 5
Cuis les carottes en rondelles 10 à 12 minutes. / Bats les œufs avec le lait et le curry, et mélange avec les carottes. / Verse dans un plat beurré et cuis 5 à 6 minutes au micro-ondes, jusqu'à ce que ce soit pris.
#crepesep|Crêpes aux épinards|25|oe||0|crous mars, semaine 1|yaourt au lieu du fromage frais, comté ajouté
epinards 200, oeuf 1, lait 100, yaourt 40, comte 20, farine 45, huilec 0.5
Mélange la farine, l'œuf et le lait en pâte lisse. / Réchauffe et égoutte les épinards, puis ajoute le yaourt et le comté. / Cuis les crêpes à la poêle, garnis-les et roule-les.
#curlent|Curry de lentilles corail et riz|25|ls||1|crous mars, semaine 2|carottes et riz ajoutés
lentillec 60, laitcoco 100, carotte 100, riz 50, ail 1, curry 1, huilec 0.5
Lance le riz. / Fais revenir l'ail et les carottes en petits dés, puis ajoute les lentilles rincées. / Verse le lait de coco, un verre d'eau et le curry, et laisse mijoter 20 minutes à couvert.
#tagcar|Pâtes aux rubans de carottes|20|vg||0|crous mars, semaine 4|comté ajouté
pates 70, carotte 250, comte 20, oignon 0.5, ail 1, huileo 1
Taille les carottes en rubans à l'éplucheur. / Fais revenir l'oignon et l'ail, puis cuis les rubans 5 à 10 minutes. / Mélange avec les pâtes cuites et le comté.
#rizlent|Riz et lentilles aux carottes|20|ls||1|crous mars, semaine 4|carottes ajoutées
lentilleboite 1, riz 45, carotte 100, herbes 0.1, huilec 1
Cuis le riz. / Réchauffe les lentilles égouttées. / Mélange avec les carottes râpées, l'huile et les herbes.
#terrthon|Terrine de thon express et salade|20|pm||1|crous mars, semaine 2|plus d'œuf, pain ajouté
thon 0.5, oeuf 1, creme 40, mache 60, paincomplet 60, citron 0.3, herbes 0.1, concentre 0.5, beurre 3
Mélange le thon égoutté, l'œuf, la crème, le concentré, le citron et les herbes. / Verse dans un petit plat beurré. / Cuis au micro-ondes, environ 12 minutes pour deux parts, moins pour une, jusqu'à ce que ce soit pris. / Laisse refroidir et sers avec la salade.
#risopoi|Risotto express aux poireaux|30|vg|h|0|crous février, semaine 3|sans vin blanc, plus de poireau
rizrond 65, poireau 150, parmesan 15, bouillon 0.3, huileo 0.5
Fais fondre le poireau 4 à 5 minutes. / Ajoute le riz et remue jusqu'à ce qu'il soit translucide. / Verse le bouillon chaud louche par louche, environ 20 minutes. / Termine avec le parmesan.
#patebleu|Pâtes à la crème d'épinards et au bleu|20|vg||0|crous février, semaine 2|épinards surgelés
pates 70, epinards 200, bleu 0.2, creme 30
Cuis les pâtes. / Réchauffe les épinards et égoutte-les. / Ajoute la crème et le bleu, laisse fondre et mélange avec les pâtes.
#salbet|Salade de betterave, pomme et œufs durs|20|oe||0|crous mars, semaine 2|noix au lieu des amandes, pain ajouté
betterave 150, oeuf 2, pomme 0.5, noix 10, paincomplet 60, herbes 0.1, huilec 1, vinaigre 1
Cuis les œufs 9 minutes à l'eau. / Coupe la betterave et la pomme en dés. / Assaisonne, puis ajoute les œufs et les noix.
#pizzapoele|Pizza à la poêle au thon|75|pm||0|crous mars, semaine 4|portion réduite, moins d'huile
thon 0.8, oeuf 1, lait 70, passata 130, comte 25, poivron 90, oignon 0.5, farine 80, levure 0.5, herbesp 0.5, huileo 1.5
Mélange la farine, la levure, l'œuf, le lait et un peu d'huile, et laisse reposer 1 heure. / Fais revenir le poivron et l'oignon. / Étale la pâte dans une poêle huilée, ajoute la purée de tomates, les légumes, le thon et le fromage. / Couvre et cuis 15 à 20 minutes à feu doux.
#salriz|Salade de riz au thon|55|pm|e|1|restos p. 13|un peu plus de thon et d'œuf
riz 60, thon 0.5, oeuf 1, tomate 120, poivron 60, mais 0.3, huilec 1, vinaigre 0.5
Cuis le riz et laisse-le refroidir. / Cuis les œufs 9 minutes à l'eau. / Mélange avec les légumes en dés, le maïs et le thon, puis assaisonne.
#pateleg|Pâtes courgette, champignons et petits pois|25|vg||1|restos p. 14|plus de légumes
pates 70, courgette 110, champi 80, petitspois 80, parmesan 15, creme 15, ail 0.3, herbesp 0.3
Cuis les pâtes et les légumes dans la même eau avec l'ail et les herbes. / Égoutte et ajoute le fromage et la crème.
#falapat|Falafels à la patate douce|40|ls||1|restos p. 19|salade et yaourt ajoutés
poischiche 0.6, patatedouce 150, oignonr 0.5, mache 40, yaourt 40, ail 0.5, farine 10, huileo 1
Cuis la patate douce et écrase-la avec les pois chiches rincés. / Ajoute l'oignon et l'ail hachés, puis la farine. / Forme des boulettes et fais-les dorer à la poêle. / Sers avec la salade et le yaourt.
#lentdij|Lentilles à la dijonnaise et œuf|30|ls||1|restos p. 20|carottes et œuf ajoutés
lentillev 60, carotte 150, oeuf 1, oignon 0.3, bouillon 0.3, moutarde 1.5, farine 2, herbesp 0.3
Cuis les lentilles et les carottes environ 20 minutes avec l'oignon, le bouillon et les herbes. Garde un bol de jus. / Délaye la moutarde et la farine dans ce jus. / Mélange aux lentilles jusqu'à épaississement et sers avec un œuf dur.
#soupbutpc|Soupe de butternut et pois chiches|45|ls|h|1|restos p. 21|pain ajouté
butternut 250, poischiche 0.4, tomateb 0.25, paincomplet 60, oignon 0.3, ail 0.5, cumin 0.5, bouillon 0.3, huileo 0.3
Fais revenir l'oignon, puis ajoute l'ail, le cumin et la courge. / Ajoute le bouillon, les tomates et la moitié des pois chiches, et cuis 20 minutes. / Mixe et ajoute le reste des pois chiches.
#courgpoe|Courgettes poêlées au comté, riz et œufs|25|oe||0|restos p. 25|œufs et riz ajoutés, comté au lieu du gruyère
courgette 250, comte 25, oeuf 2, riz 60, ail 0.5, huileo 0.5
Lance le riz. / Fais revenir l'ail, ajoute les courgettes en rondelles, couvre et cuis environ 15 minutes en remuant. / Ajoute le comté à mi-cuisson. / Sers avec les œufs au plat.
#poivsauc|Poivrons à la saucisse|25|vr||1|restos p. 29|riz ajouté
saucisse 1, poivron 180, tomateb 0.4, riz 50, oignon 0.5, herbesp 0.5, huileo 0.3
Lance le riz. / Fais colorer la saucisse. / Ajoute les poivrons, l'oignon, les tomates et les herbes, et laisse mijoter au moins 15 minutes, jusqu'à ce que la saucisse soit cuite à cœur.
#poelent|Poêlée de lentilles aux carottes et œuf|35|ls||1|lions p. 21|moins de lentilles
lentillev 70, carotte 220, oeuf 1, oignon 0.5, ail 0.5, bouillon 0.5, cumin 0.5, huileo 0.7
Fais revenir l'oignon, l'ail et les carottes 2 minutes. / Ajoute les lentilles, l'eau et le bouillon, et cuis 25 à 30 minutes. / Sers avec un œuf au plat.
#pouletmiel|Poulet miel et soja, brocoli et riz|20|vo||1|lions p. 23|brocoli et riz ajoutés, moins de soja
poulet 120, brocoli 180, riz 60, soja 1, miel 2, gingembre 5, herbes 0.1, huileo 0.5
Lance le riz et cuis le brocoli 8 minutes à la vapeur. / Saisis le poulet en lamelles à feu vif. / Ajoute le soja et le miel, et cuis 8 minutes à feu doux, jusqu'à ce que le poulet soit cuit à cœur.
#croque|Croque-monsieur à la poêle et salade|15|vr||0|lions p. 24|une portion au lieu de deux, salade ajoutée
paindemie 0.2, jambon 1, comte 30, mache 60, beurre 8, vinaigre 0.3, huilec 0.5
Beurre l'extérieur du pain, et garnis de jambon et de fromage. / Cuis à feu moyen 3 à 4 minutes par face. / Sers avec la salade.
#omelard|Omelette pommes de terre et lardons|25|oe||0|lions p. 27|salade ajoutée
oeuf 2, patate 200, lardon 0.25, mache 50, huileo 0.5, vinaigre 0.3
Cuis les pommes de terre 10 minutes à la vapeur. / Dore-les 10 minutes avec les lardons. / Verse les œufs battus et laisse prendre.
#omepates|Omelette aux pâtes et salade|20|oe||0|lions p. 29|salade ajoutée
oeuf 2, pates 50, mache 60, herbes 0.1, beurre 8, huilec 0.5, vinaigre 0.3
Cuis les pâtes, ou prends un reste. / Fais-les dorer au beurre. / Verse les œufs battus dessus, laisse prendre et plie. / Sers avec la salade.
#cocotte|Œufs cocotte aux petits pois et carottes|15|oe||0|lions p. 30|plus de légumes et d'œufs, pain ajouté
oeuf 2, petitspois 100, carotte 100, lardon 0.2, creme 20, paincomplet 60
Cuis les petits pois et les carottes en petits dés. / Fais dorer les lardons. / Répartis dans un ramequin avec la crème et casse les œufs dessus. / Perce les jaunes et cuis environ 2 minutes au micro-ondes, jusqu'à ce que le blanc soit pris.
#gratpat|Gratin de pâtes au jambon et petits pois|20|vr||1|lions p. 31|moins de pâtes, plus de petits pois
pates 70, jambon 1, petitspois 120, creme 20, comte 20
Cuis les pâtes et les petits pois 10 minutes. / Réchauffe le jambon en dés avec la crème. / Mélange, couvre de fromage et gratine quelques minutes.
#pdtoeuf|Pommes de terre écrasées aux œufs durs|20|oe||0|lions p. 32|haricots verts ajoutés
patate 280, oeuf 2, haricotvs 150, creme 20
Cuis les pommes de terre en morceaux et les haricots verts. / Cuis les œufs 10 minutes à l'eau. / Écrase les pommes de terre et les œufs avec la crème, sale et poivre.
#galcour|Galettes de courgette et pomme de terre|35|oe||1|lions p. 33|comté au lieu du reblochon, salade ajoutée
courgette 150, patate 130, oeuf 1, comte 15, creme 30, mache 40, farine 5, ail 0.3, huileo 0.7
Râpe les légumes et presse-les bien pour retirer l'eau. / Mélange avec l'œuf, la crème, la farine, l'ail et le fromage. / Cuis à la poêle des deux côtés jusqu'à ce que ce soit doré.
#patcour|Pâtes courgette, tomate et oignon rouge|20|vg||0|lions p. 35|plus de légumes
pates 70, courgette 150, tomate 120, oignonr 0.5, parmesan 15, huileo 0.5
Cuis les pâtes et garde un peu d'eau. / Fais revenir les légumes. / Lie le parmesan avec l'eau de cuisson et mélange le tout.
#onepot|Pâtes thon-tomate tout-en-un|20|pm||1|lions p. 37|courgette ajoutée
pates 70, thon 0.7, tomateb 0.5, courgette 100, comte 10, ail 0.5, herbesp 0.5
Mets dans une casserole les pâtes, les tomates, la courgette en dés, l'ail et de l'eau à hauteur. / Cuis 10 à 12 minutes en remuant, jusqu'à absorption. / Ajoute le thon égoutté et le fromage.
#flancour|Flan de courgettes au micro-ondes|25|oe||1|lions p. 39|moins de crème, pain ajouté
courgette 300, oeuf 2, creme 50, paincomplet 60, herbes 0.1, huileo 0.5
Cuis les courgettes huilées 5 à 10 minutes au micro-ondes et égoutte-les. / Bats les œufs avec la crème et les herbes, et verse dessus. / Cuis 7 à 10 minutes, jusqu'à ce que ce soit pris.
#pennech|Pâtes aux champignons et à la moutarde|20|vg||0|lions p. 42|moins de pâtes et de crème
pates 70, champi 150, creme 50, ail 0.5, echalote 0.5, moutarde 1.5, herbes 0.1, beurre 5
Cuis les pâtes. / Fais revenir l'échalote, l'ail et les champignons au beurre. / Ajoute la crème et la moutarde, puis mélange avec les pâtes.
#pouletcoco|Poulet coco-curry, haricots verts et riz|20|vo||1|lions p. 20|haricots verts ajoutés
poulet 110, laitcoco 90, haricotvs 150, riz 60, curry 1.5, huileo 0.3
Lance le riz et cuis les haricots verts. / Saisis le poulet en lanières 2 minutes par face. / Ajoute le lait de coco et le curry, et laisse mijoter au moins 5 minutes, jusqu'à ce que le poulet soit cuit à cœur.
#gatsem|Gâteau de semoule aux courgettes|60|oe||1|cerin p. 16|comté au lieu de l'emmental, un peu moins de fromage
courgette 220, semoule 50, lait 200, oeuf 1, comte 30, creme 10, beurre 3, herbesp 0.5
Cuis les courgettes râpées 5 minutes dans le lait, ajoute la semoule et cuis encore 5 minutes. / Hors du feu, ajoute la crème, l'œuf, les herbes et le fromage. / Verse dans un moule beurré et enfourne 35 minutes à 180 °C.
#galavoine|Galette de flocons d'avoine au comté|20|oe||1|cerin p. 15|crudités ajoutées
avoine 45, lait 100, oeuf 1, comte 25, carotte 100, mache 50, beurre 5, vinaigre 0.3, huilec 0.5
Verse le lait chaud sur les flocons et laisse gonfler. / Ajoute l'œuf et le fromage. / Cuis dans le beurre environ 3 minutes par face. / Sers avec les crudités.
#carbooign|Pâtes façon carbonara d'oignons au maquereau|20|pg||0|cerin p. 23|maquereaux en boîte au lieu de fumés, pâtes ajoutées, moins d'oignons
oignon 1.5, maquereaub 0.7, pates 60, oeuf 1, comte 20, lait 30, creme 20
Cuis les pâtes et fais fondre les oignons émincés. / Réchauffe le maquereau émietté avec la crème. / Bats l'œuf, le lait et le fromage. / Mélange tout à feu doux, jusqu'à ce que la sauce épaississe.
#tagyaourt|Pâtes aux courgettes, sauce verte au yaourt|30|vg||0|cerin p. 29|mâche ou roquette au lieu du basilic
pates 65, courgette 220, yaourt 65, mache 30, comte 22, ail 0.5
Taille les courgettes en lanières à l'économe. / Cuis les pâtes et ajoute les courgettes 2 minutes avant la fin. / Mixe la salade, l'ail et le yaourt. / Mélange avec les pâtes égouttées et le comté.
#velchou|Velouté de chou-fleur au lait, tartine au comté|30|vg||1|cerin p. 11|tartine au comté ajoutée
choufleur 220, lait 200, comte 25, paincomplet 60, moutarde 0.6, herbes 0.1, beurre 3
Cuis le chou-fleur en morceaux environ 30 minutes à feu doux et à couvert dans le lait. / Mixe avec la moutarde et le beurre. / Sers avec le pain gratiné au comté.
#tartecour|Tarte aux courgettes|45|oe||1|cerin p. 20|comté au lieu du fromage aux herbes, salade ajoutée
courgette 220, pateb 0.25, oeuf 0.5, lait 60, creme 40, comte 20, mache 40
Étale la pâte dans un moule et couvre de rondelles de courgettes. / Bats les œufs, le lait, la crème et le fromage, et verse dessus. / Enfourne 30 minutes à 220 °C.
#paincam|Pain perdu au camembert et salade|15|oe||0|cerin p. 18|un peu plus d'œuf
camembert 0.25, paincomplet 80, oeuf 1, lait 50, mache 60, beurre 8, vinaigre 0.3
Trempe le pain dans le lait, puis dans l'œuf battu. / Dore-le 2 minutes par face au beurre. / Ajoute le camembert en lamelles et couvre 1 minute. / Sers avec la salade.
#rillmaq|Rillettes de maquereau, crudités et pain|15|pg||1|cerin p. 19|maquereaux en boîte au lieu de poisson fumé, yaourt, carottes ajoutées
maquereaub 0.7, yaourt 40, carotte 150, paincomplet 80, echalote 0.3, citron 0.3, moutarde 0.5, herbes 0.1
Émiette le maquereau égoutté. / Mélange avec le yaourt, l'échalote, le citron, la moutarde et les herbes. / Sers sur du pain grillé avec les carottes en bâtonnets.
#galent|Mini-galettes de lentilles corail|50|ls||1|gimb p. 54|plus de lentilles et de légumes, sauce au yaourt ajoutée
lentillec 50, carotte 80, courgette 100, yaourt 50, mache 40, echalote 0.3, ail 0.3, cumin 0.3, farine 15
Cuis les lentilles 10 à 12 minutes et laisse refroidir. / Mélange avec les légumes râpés et essorés, l'ail, les épices et la farine. / Forme des galettes et enfourne 30 minutes à 180 °C, en retournant à mi-cuisson. / Sers avec la salade et le yaourt.
#wrapsaum|Wraps au saumon, chou et yaourt|30|pg||0|gimb p. 52|sans laitue
saumon 110, tortilla 2, choublanc 60, carotte 40, concombre 50, yaourt 40, citron 0.2, herbes 0.1, huileo 0.3
Cuis le saumon 10 à 12 minutes au four à 180 °C et émiette-le. / Mélange le yaourt, le citron et les herbes. / Garnis les tortillas avec la sauce, les légumes râpés et le saumon.
#chilisc|Chili sin carne au tofu|50|ls||1|ademe p. 16|riz ajouté
haricotr 0.35, tofu 50, tomateb 0.25, carotte 80, poivron 60, riz 50, oignon 0.5, ail 0.5, cumin 0.3, huileo 0.7
Fais revenir l'oignon et l'ail 2 minutes, puis la carotte et le poivron 5 minutes. / Ajoute le cumin et le tofu pour 8 à 10 minutes. / Ajoute les haricots, les tomates et un peu d'eau, et laisse mijoter 10 minutes. / Sers avec le riz.
#patatebro|Pommes de terre farcies au brocoli et tofu|90|vg||1|ademe p. 44|plus de brocoli
patate 300, tofu 60, brocoli 120, creme 25, oignon 0.3, huileo 0.5
Enfourne les pommes de terre entières environ 1 heure à 180 °C. / Fais revenir le tofu, le brocoli et l'oignon. / Évide les pommes de terre et écrase la chair avec la crème. / Mélange, farcis et passe sous le gril.
#veloulent|Velouté de lentilles corail et carottes au curry|30|ls||1|unicaen recette « velouté de lentilles corail »|pain ajouté
lentillec 50, carotte 110, laitcoco 50, paincomplet 60, oignon 0.3, bouillon 0.3, curry 0.8, huileo 0.3
Fais suer l'oignon, puis ajoute les carottes, les lentilles et le curry. / Verse le bouillon et laisse mijoter 20 minutes. / Ajoute le lait de coco et mixe.
#veloupat|Velouté de patate douce et carottes au coco|35|vg||1|ademe p. 36|moins de lait de coco, pain ajouté
patatedouce 175, carotte 80, laitcoco 60, paincomplet 60, oignon 0.3, curry 0.5, huileo 0.3
Fais revenir l'oignon, puis ajoute la patate douce, les carottes et l'eau. / Cuis 15 à 20 minutes et mixe. / Ajoute le lait de coco et les épices.
#hachisveg|Hachis parmentier de légumes|75|vg|h|1|ademe p. 45|plus de champignons, sans pain de mie
patate 250, carotte 110, champi 80, poireau 50, celeri 30, oignon 0.5, ail 0.3, soja 0.3, herbes 0.1, huileo 0.5
Hache les légumes et fais-les revenir 15 minutes, puis ajoute la sauce soja et le persil. / Cuis les pommes de terre 20 minutes avec le poireau et écrase-les. / Couvre les légumes de purée et enfourne 35 minutes à 220 °C.
#cabchor|Cabillaud en croûte de chorizo, haricots verts|30|pm||0|flora p. 17|haricots verts et riz ajoutés, sans chapelure
cabillaud 140, chorizo 0.1, parmesan 10, haricotvs 180, riz 60, huileo 0.3
Mixe le chorizo et le parmesan. / Couvre le poisson de ce mélange dans un plat huilé. / Enfourne 20 minutes à 200 °C. / Sers avec les haricots verts et le riz.
#currygour|Curry de légumes, pois chiches et champignons|80|ls||1|flora p. 12|quantités arrondies
poischiche 0.3, patatedouce 100, courgette 60, aubergine 60, champi 60, carotte 50, tomateb 0.25, laitcoco 50, oignon 0.3, ail 0.4, noix 10, cumin 0.3, curcuma 0.3, herbes 0.1, huileo 0.5
Fais suer l'oignon avec les épices, puis ajoute la carotte, l'aubergine, la courgette et les tomates. / Verse le lait de coco, ajoute l'ail et cuis 10 minutes à couvert. / Ajoute la patate douce et les pois chiches pour 15 minutes. / Termine avec les champignons sautés et les noix.
`;

window.SOURCES = {
  mb: ['Manger Bouger (Santé publique France)', 'https://www.mangerbouger.fr/manger-mieux/la-fabrique-a-menus/recettes/'],
  unicaen: ['Recettes 2025 (université de Caen)', 'https://www.unicaen.fr/wp-content/uploads/2025/11/recette2025web.pdf'],
  gimb: ["Le goût de l'équilibre (GIMB, Luxembourg)", 'https://gimb.public.lu/dam-assets/publications/2026/gimb-livre-de-recettes-le-got-de-lquilibre-recettes-savoureuses-et-faciles-prparer.pdf'],
  ademe: ['Recettes des 4 saisons (ADEME)', 'https://librairie.ademe.fr/ged/1774/recettes-4-saisons-legumes-legumineuses.pdf'],
  cerin: ['Cuisiner avec un petit budget (CERIN)', 'https://www.cerin.org/wp-content/uploads/2019/11/Livret-recette-ASPB-2019.pdf'],
  flora: ['Graines de chefs (lycée Flora Tristan)', 'https://flora-tristan.lycee.ac-normandie.fr/IMG/pdf/livre-recette-sist-2025-web.pdf'],
  crous: ['Livret de recettes du Crous', 'https://ephoto.lescrous.fr/link/jcd19rqrnwrhpq8.pdf'],
  restos: ['Livre de recettes des Restos du Cœur', 'https://ad69.restosducoeur.org/wp-content/uploads/sites/71/2016/04/livre-recettes-2024-avec-compression-1.pdf'],
  lions: ['Livre de recettes du Lions Club', 'https://lions-france.org/wp-content/uploads/2026/02/LIVRE-DE-RECETTES-FINAL.pdf']
};
