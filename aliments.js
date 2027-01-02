/* Image et quantité habituelle d'achat de chaque aliment. « ! » : vendu par paquet entier. */
window.IMAGES = `ail 🧄 1|aubergine 🍆 280|avocat 🥑 1|betterave 🍠 300!|brocoli 🥦 450|butternut 🎃 1000|carotte 🥕 500|celeri 🥬 300|champi 🍄 250!|chouvert 🥬 900|choublanc 🥬 900|chourouge 🥬 900|choufleur 🥦 900|citron 🍋 1|concombre 🥒 400|courgette 🥒 440|echalote 🧅 3|endive 🥬 450|epinard 🥬 150!|gingembre 🫚 50|haricotv 🫛 300|herbes 🌿 1|mache 🥗 125!|navet 🥔 450|oignon 🧅 3|oignonr 🧅 1|patate 🥔 1000|patatedouce 🍠 300|poireau 🥬 400|poivron 🫑 180|pomme 🍎 4|tomate 🍅 480|tomatec 🍅 250!|panais 🥕 300|bavette 🥩 130|boeufbraiser 🥩 400|boeufhache 🥩 250!|filetporc 🥩 300|poulet 🍗 300|dinde 🍗 300|jambon 🥓 4!|pilon 🍗 4|cabillaud 🐟 150|colin 🐟 150|saumon 🐟 150|maquereau 🐟 150|maqentier 🐟 1|crevette 🦐 200|moules 🦪 600|beurre 🧈 250!|comte 🧀 200|creme 🥛 200!|feta 🧀 200!|lait 🥛 1000!|mozza 🧀 125!|oeuf 🥚 6!|parmesan 🧀 100!|ricotta 🧀 250!|tofu 🧊 200!|yaourt 🥣 500!|choucroute 🥬 500!|hareng 🐟 4!|paincomplet 🍞 400!|tortilla 🌯 8!|boulgour 🌾 500!|haricotr 🫘 1|haricotb 🫘 1|laitcoco 🥥 200!|lentillec 🫘 500!|lentillev 🫘 500!|lentilleb 🫘 500!|maquereaub 🐟 1|sardine 🐟 1|thon 🐟 1|noix 🌰 125!|nouille 🍜 250!|olive 🫒 150!|olivev 🫒 150!|passata 🥫 500!|pates 🍝 500!|poischiche 🫘 1|quinoa 🌾 400!|riz 🍚 500|rizb 🍚 500!|rizrond 🍚 500!|semoule 🌾 500!|tomateb 🥫 1|tsechee 🍅 100!|raisin 🍇 125!|orge 🌾 500!|cidre 🍾 750!|petitspois 🫛 450!|epinards 🥬 600!|haricotvs 🫛 600!|avoine 🌾 500!|levure 🧂 5|fruits 🍎 6|bouillon 🧂 6|curry 🌶️ 1|cumin 🌶️ 1|curcuma 🌶️ 1|paprika 🌶️ 1|herbesp 🌿 1|farine 🌾 1|huileo 🫒 1|huilec 🫗 1|miel 🍯 1|moutarde 🟡 1|soja 🍶 1|vinaigre 🍶 1|concentre 🥫 1`;
/* Aliments du quotidien, hors recettes : code|Nom|rayon|unité|image|quantité */
window.QUOTIDIEN = `banane|Bananes|fl|p|🍌|4
clementine|Clémentines|fl|p|🍊|8
poire|Poires|fl|p|🍐|4
kiwi|Kiwis|fl|p|🥝|6
orange|Oranges|fl|p|🍊|4
raisinf|Raisin|fl|p|🍇|1
fraise|Fraises|fl|p|🍓|1
lardon|Lardons|bo|p|🥓|1|VC
saucisse|Saucisses|bo|p|🌭|4|VC
steak|Steaks hachés|bo|p|🥩|2|V
emmental|Fromage râpé|fr|p|🧀|1|L
camembert|Camembert|fr|p|🧀|1|L
fromageb|Fromage blanc|fr|p|🥣|1|L
skyr|Skyr|fr|p|🥣|4|L
compote|Compotes|eu|p|🍎|4
cereale|Céréales|eu|p|🥣|1
cafe|Café|eu|p|☕|1
the|Thé|eu|p|🍵|1
chocolat|Chocolat|eu|p|🍫|1
confiture|Confiture|eu|p|🍓|1
biscuit|Biscuits|eu|p|🍪|1
sucre|Sucre|eu|p|🍬|1
baguette|Baguette|pa|p|🥖|1
mais|Maïs en boîte|es|p|🌽|1
eau|Eau|bs|p|💧|6
jus|Jus de fruits|bs|p|🧃|1
soda|Soda|bs|p|🥤|1
biere|Bière|bs|p|🍺|6
pizza|Pizza|su|p|🍕|1|L
frite|Frites|su|p|🍟|1
glace|Glace|su|p|🍨|1|L
saladev|Salade verte|fl|p|🥬|1
radis|Radis|fl|p|🌱|1
fenouil|Fenouil|fl|g|🌿|300
merguez|Merguez|bo|p|🌭|4|V
chorizo|Chorizo|bo|p|🌭|1|VC
bacon|Bacon|bo|p|🥓|1|VC
cordonb|Cordons bleus|bo|p|🍗|2|OL
veau|Escalopes de veau|bo|g|🥩|150|V
cotep|Côtes de porc|bo|p|🥩|1|VC
saumonf|Saumon fumé|po|p|🍣|1|F
raclette|Raclette|fr|p|🧀|1|L
bleu|Bleu ou roquefort|fr|p|🧀|1|L
gnocchi|Gnocchis|fr|g|🥔|400
pateb|Pâte brisée ou feuilletée|fr|p|🥧|1
raviole|Ravioles ou raviolis frais|fr|p|🥟|1|L
soupe|Soupe en brique|es|p|🍲|1
lentilleboite|Lentilles en boîte|es|p|🥫|1
paindemie|Pain de mie|pa|p|🍞|1
poissonp|Poisson pané|su|p|🐟|1|F
legumess|Poêlée de légumes surgelés|su|g|🥦|600
hachesurg|Steaks hachés surgelés|su|p|🥩|4|V`;
