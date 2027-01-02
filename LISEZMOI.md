# Mes courses

Menus équilibrés de la semaine, et la liste de courses qui va avec.

## Créer le site (depuis le Mac, une seule fois)

1. **Préparer** : double-clique sur mes-courses.zip pour obtenir le dossier `mes-courses`.
2. **Supabase** : va sur supabase.com, ouvre le projet de Mes finances, puis SQL Editor et une nouvelle requête. Ouvre `supabase.sql` avec TextEdit, copie tout, colle et clique sur Run. Le message attendu est « Success. No rows returned ». Rien n'est modifié dans tes finances.
3. **GitHub, créer le dépôt** : connecté au compte gitgitgitig, clique sur New repository. Nom : `mes-courses`. Visibilité : Public. Clique sur Create repository.
4. **GitHub, envoyer les fichiers** : dans le dépôt vide, clique sur « uploading an existing file ». Ouvre le dossier, sélectionne tous les fichiers (Cmd + A) et glisse-les dans la page. Clique sur Commit changes. `index.html` doit apparaître directement à la racine du dépôt.
5. **Mettre en ligne** : Settings > Pages. Source : Deploy from a branch. Branche : `main`, dossier `/ (root)`. Clique sur Save et attends jusqu'à 10 minutes.
6. **Vérifier** : ouvre https://gitgitgitig.github.io/Mes-courses/ et connecte-toi avec le compte de Mes finances. « À jour » doit s'afficher en haut à gauche.
7. **iPhone** : ouvre la même adresse dans Safari, puis Partager > Sur l'écran d'accueil. Connecte-toi une fois dans l'app.

## Si ça coince

- « Table Supabase absente » : refais l'étape 2.
- Page 404 : attends quelques minutes, puis vérifie que `index.html` est à la racine et non dans un sous-dossier.
- « E-mail ou mot de passe incorrect » : c'est le mot de passe de connexion à Mes finances qu'il faut, pas la clé de 50 caractères.

`config.js` est déjà rempli avec l'adresse et la clé publique de ton projet Supabase.

## Comment ça marche

- **Frigo** : « Ajouter », puis touche les images de ce que tu as. Touche un aliment pour changer sa quantité ou demander à en avoir toujours.
- **Repas** : les jours vides se remplissent seuls, et les repas prévus ne changent que si tu le demandes (« Nouvelles idées », « Autre idée », « Adapter »). L'épingle garde un repas. « Je peux acheter » prévoit une semaine équilibrée, « Je vide le frigo » limite les achats.
- **Courses** : ce qui manque pour tes repas. Un article touché part tout de suite dans le frigo.
- En plus des 105 recettes, l'app compose des plats avec ton stock et propose des remplacements (du riz au lieu de la semoule). Ces plats composés sont signalés dans leur fiche.
- La liste de courses est séparée par magasin : Grand Frais pour les fruits, légumes et poissons, Leclerc pour le reste. Tout se change dans les réglages.
- Un repas dont le jour est passé est considéré comme mangé : ses ingrédients sont retirés du frigo, et tu peux l'annuler.

## Bon à savoir

- L'app marche sans réseau et se synchronise au retour de la connexion.
- La liste et les menus ne sont pas chiffrés comme tes finances. Ils sont protégés par ta connexion : seul ton compte peut les lire dans l'app, et toi dans le tableau de bord Supabase.
- Pour modifier les recettes fournies, édite `recettes.js`. Après tout changement de fichier, change aussi `VERSION` dans `sw.js`, sinon l'ancienne version reste affichée.

104 des 105 recettes sont adaptées de sources publiées (la chakchouka est la tienne), indiquées avec un lien dans chaque fiche. Les durées absentes de la source sont estimées, et les étapes sont détaillées avec des repères de cuisine courants.

Police : Bricolage Grotesque, licence SIL Open Font License 1.1.
