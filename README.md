# Repro Troupeaux

Application mobile de suivi de la reproduction des troupeaux bovins, pour un centre d'insémination, ses techniciens et les éleveurs.
En français et en arabe, installable sur téléphone, utilisable sans réseau (les saisies partent au retour du réseau).

- **Centre (administrateur)** : tous les élevages, indicateurs, classement des techniciens, autorisations d'accès.
- **Technicien** : ses élevages (plus ceux autorisés par le centre), tâches du jour, saisie des IA et diagnostics.
- **Éleveur** : son élevage uniquement ; il déclare vêlages, chaleurs, tarissements et mouvements.
- **Production laitière** : lait livré par chaque élevage (chaque jour ou par période, bon de la coopérative) et contrôle laitier mensuel
  de chaque vache. Calculs selon l'ICAR : lait du jour (matin + soir), lactation par la méthode des intervalles, lait 305 jours
  (réel, ou projeté avec la courbe de Wilmink), matière grasse et protéines, lait corrigé énergie (ECM), cellules somatiques.

Les règles d'accès sont appliquées par le serveur (sécurité par ligne de PostgreSQL), pas seulement par l'application.

## Contenu

| Dossier | Rôle |
|---|---|
| `index.html`, `src/` | l'application (HTML, CSS, JavaScript, sans framework) |
| `src/store.js` | connexion, chargement des données, file d'attente hors réseau |
| `src/milk.js` | calculs de production laitière (méthodes ICAR) |
| `src/demo.js` | données fictives du mode démonstration |
| `public/` | icônes, manifeste et service worker (installation sur téléphone, hors réseau) |
| `supabase/migrations/0001_init.sql` | tables, règles d'accès, déclencheurs |
| `supabase/migrations/0002_lait.sql` | production laitière : livraisons et contrôle laitier |
| `supabase/migrations/0003_techniciens.sql` | retrait d'un technicien (élevages réaffectés, accès coupé) |
| `supabase/migrations/0004_nutrition.sql` | nutritionnistes et fournisseurs : accès avec double accord centre + éleveur, ingrédients et analyses fournis par l'éleveur, rations par lot |
| `src/nutrition.js` | liste d'ingrédients courants, ration en cours de chaque lot (aucun calcul de ration) |
| `supabase/tests/` | tests des règles d'accès sur un PostgreSQL local |
| `scripts/demo-seed.mjs` | génère des données fictives pour une base de **test** |
| `tests/` | tests automatiques (mode démo, et bout en bout avec base locale) |

Sans configuration Supabase, l'application démarre en **mode démonstration** avec des données fictives.

## Mise en service

### 1. Créer la base (Supabase)
1. Créer un compte sur [supabase.com](https://supabase.com), puis un projet (région la plus proche : Europe).
2. Menu **SQL Editor** : coller tout le contenu de `supabase/migrations/0001_init.sql`, puis **Run**.
   Ensuite, dans une nouvelle requête, coller `supabase/migrations/0002_lait.sql`, puis **Run** ; de même pour `0003_techniciens.sql`, puis `0004_nutrition.sql`.
3. Menu **Authentication > Sign In / Providers** : laisser **Email** activé et **désactiver « Allow new users to sign up »** (seul le centre crée les comptes).

### 2. Saisir les techniciens et les élevages
Dans l'application, connecté en administrateur : **Élevages > Ajouter un élevage** (le technicien principal se crée au même endroit, ou depuis **Techniciens**).
Un technicien se modifie ou se retire depuis sa fiche : ses élevages passent à un autre technicien, son historique reste.
Pour un import en masse : Supabase, menu **Table Editor**, tables `technicians` puis `farms` (import d'un fichier CSV).
Pour les animaux existants, table `animals` : `farm_id`, `base_farm_id` (même valeur), `tag` (numéro de boucle), `breed`, `birth_date`, `heifer` (true pour une génisse), `lact0` (nombre de lactations déjà faites).
Le dernier vêlage de chaque vache se saisit ensuite dans l'application (événement « Vêlage » à sa date).

### 3. Créer les comptes
Les éleveurs n'ont pas toujours d'e-mail : on se connecte avec un **numéro de téléphone** et un mot de passe.
1. Menu **Authentication > Users > Add user > Create new user** :
   e-mail = `0612345678@tel.repro-troupeaux.local` (le numéro, sans espace), un mot de passe, cocher **Auto Confirm User**.
2. Relier le compte à son rôle dans **SQL Editor** :
```sql
-- centre (administrateur)
insert into profiles (user_id, role, display_name)
select id, 'admin', 'Centre' from auth.users where email = '0600000000@tel.repro-troupeaux.local';
-- technicien n°2
insert into profiles (user_id, role, tech_id, display_name)
select id, 'tech', 2, 'Hicham Bennani' from auth.users where email = '0611111111@tel.repro-troupeaux.local';
-- éleveur de l'élevage n°5
insert into profiles (user_id, role, farm_id, display_name)
select id, 'farm', 5, 'Khalid Naciri' from auth.users where email = '0655555555@tel.repro-troupeaux.local';
-- nutritionniste ou fournisseur n°1 (créé d'abord dans l'application : Accès nutrition > Nouveau nutritionniste)
insert into profiles (user_id, role, advisor_id, display_name)
select id, 'nutri', 1, 'Samira Haddou' from auth.users where email = '0677777777@tel.repro-troupeaux.local';
```
Un nutritionniste ne voit un élevage qu'après l'accord du centre **et** de l'éleveur (menu **Accès nutrition**). Il voit alors la production laitière et les ingrédients fournis par l'éleveur (avec leurs analyses), et propose sa propre ration pour chaque lot ; l'application ne calcule pas les rations. Il ne voit ni les IA ni les diagnostics.
Dans l'application, l'utilisateur tape simplement `06 12 34 56 78` (ou `+212 6 12 34 56 78`).

### 4. Mettre en ligne
Avec Netlify, Vercel ou Cloudflare Pages, relié à ce dépôt GitHub :
- commande de construction : `npm run build`, dossier publié : `dist`
- variables d'environnement (Supabase > Project Settings > API) :
  `VITE_SUPABASE_URL` = URL du projet, `VITE_SUPABASE_ANON_KEY` = clé publique *anon*.

La clé *anon* peut être publique : les règles d'accès protègent les données. Ne jamais mettre la clé *service_role* dans l'application.

### 5. Installer sur les téléphones
Ouvrir l'adresse du site dans Chrome (Android) ou Safari (iPhone), puis **Ajouter à l'écran d'accueil**.
La première connexion demande Internet ; ensuite l'application s'ouvre et enregistre les saisies même sans réseau.

## Essayer avec des données fictives
Sur un **projet Supabase de test** (pas celui du centre) : `npm run demo-seed` crée `supabase/seed_demo.sql` (40 élevages, 4 techniciens, environ 800 vaches) à coller dans le SQL Editor après la migration.

## Développement
```bash
npm install
npm run dev          # mode démonstration si .env est absent ; sinon copier .env.example en .env
npm run build
npm test             # mode démonstration, chaque écran en FR et AR sur un écran de téléphone
node tests/milk-unit.mjs   # calculs laitiers (méthode ICAR) sur des exemples calculés à la main
```
Tests de la base et de bout en bout (PostgreSQL local et Playwright) : voir `supabase/tests/README.md`.

## Limites de cette version 1
- Les alertes SMS / WhatsApp sont configurées et prévisualisées, mais pas encore envoyées : il faut un fournisseur (WhatsApp Business API ou SMS) et une fonction serveur.
- Les comptes de connexion (téléphone + mot de passe) se créent depuis Supabase.
- Un achat ou l'import d'une fiche animal demande le réseau (le numéro de l'animal est attribué par le serveur).
