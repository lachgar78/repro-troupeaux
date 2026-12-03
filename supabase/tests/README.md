# Tests de la base et de bout en bout

Sur un PostgreSQL 16 local (sans Supabase), `stub_auth.sql` imite le schéma `auth` de Supabase.

```bash
P="psql -h <hôte> -p <port> -U postgres"
$P -c 'create database t'
$P -d t -f supabase/tests/stub_auth.sql -f supabase/migrations/0001_init.sql -f supabase/migrations/0002_lait.sql -f supabase/migrations/0003_techniciens.sql -f supabase/migrations/0004_nutrition.sql
$P -d t -f supabase/tests/rls_test.sql     # chaque ligne « attendu » doit correspondre
```

Bout en bout (application réelle dans un navigateur, faux serveur Supabase qui exécute le SQL avec les règles d'accès) :

```bash
$P -c 'create database e2e'
node scripts/demo-seed.mjs > /tmp/seed.sql
$P -d e2e -f supabase/tests/stub_auth.sql -f supabase/migrations/0001_init.sql -f supabase/migrations/0002_lait.sql -f supabase/migrations/0003_techniciens.sql -f supabase/migrations/0004_nutrition.sql -f /tmp/seed.sql
VITE_SUPABASE_URL=http://127.0.0.1:5480 VITE_SUPABASE_ANON_KEY=test npm run build
PGARGS="-h <hôte> -p <port> -U postgres -d e2e" node tests/e2e-live.mjs
```
Le test connecte un technicien, un administrateur et un éleveur, saisit des événements (y compris hors réseau),
demande et accorde un accès, enregistre un achat, un contrôle laitier et une livraison de lait, et vérifie chaque résultat dans la base.

Calculs laitiers (méthode ICAR) vérifiés sur des exemples calculés à la main : `node tests/milk-unit.mjs`.
