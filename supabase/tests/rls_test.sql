-- Test des règles d'accès sur un PostgreSQL local (voir supabase/tests/README.md)
-- Lancer après supabase/tests/stub_auth.sql et supabase/migrations/0001_init.sql, 0002_lait.sql, 0003_techniciens.sql, 0004_nutrition.sql
\set ON_ERROR_STOP 0
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'),('00000000-0000-0000-0000-0000000000b1'),('00000000-0000-0000-0000-0000000000b2'),('00000000-0000-0000-0000-0000000000c1');
insert into technicians(name) values ('T1'),('T2');
insert into farms(name,breeder,tech_id) values ('F1','E1',1),('F2','E2',2),('F3','E3',2);
insert into profiles(user_id,role,tech_id,farm_id) values ('00000000-0000-0000-0000-00000000000a','admin',null,null),('00000000-0000-0000-0000-0000000000b1','tech',1,null),('00000000-0000-0000-0000-0000000000b2','tech',2,null),('00000000-0000-0000-0000-0000000000c1','farm',null,1);
insert into animals(farm_id,base_farm_id,tag) values (1,1,'A1'),(2,2,'A2'),(3,3,'A3');
set role authenticated;
\echo '--- T1 voit (attendu F1)'
set test.uid='00000000-0000-0000-0000-0000000000b1'; select string_agg(name,',') from farms;
\echo '--- T1 IA sur F2 (attendu ERREUR)'
insert into events(animal_id,farm_id,type,date,tech_id) values (2,2,'ia',current_date,1);
\echo '--- T1 IA au nom de T2 sur F1 (attendu ERREUR)'
insert into events(animal_id,farm_id,type,date,tech_id) values (1,1,'ia',current_date,2);
\echo '--- T1 IA à son nom sur F1 (attendu OK)'
insert into events(animal_id,farm_id,type,date,tech_id,data) values (1,1,'ia',current_date,1,'{"bull":"X"}');
\echo '--- T1 demande F2 (attendu OK) puis tente de s''autoriser F3 (attendu ERREUR)'
insert into access_grants(tech_id,farm_id) values (1,2);
insert into access_grants(tech_id,farm_id,status) values (1,3,'active');
\echo '--- T1 annuaire (attendu 3)'
select count(*) from farm_directory();
\echo '--- Eleveur F1 voit (attendu F1 / A1)'
set test.uid='00000000-0000-0000-0000-0000000000c1'; select string_agg(name,',') from farms; select string_agg(tag,',') from animals;
\echo '--- Eleveur IA (attendu ERREUR), velage (attendu OK)'
insert into events(animal_id,farm_id,type,date) values (1,1,'ia',current_date);
insert into events(animal_id,farm_id,type,date,data) values (1,1,'velage',current_date,'{"ease":"n","sex":"f"}');
\echo '--- Admin accepte la demande'
set test.uid='00000000-0000-0000-0000-00000000000a'; update access_grants set status='active' where tech_id=1 and farm_id=2;
\echo '--- T1 voit maintenant (attendu F1,F2)'
set test.uid='00000000-0000-0000-0000-0000000000b1'; select string_agg(name,',' order by name) from farms;
\echo '--- T2 voit (attendu F2,F3) et pas les demandes de T1 (attendu 0)'
set test.uid='00000000-0000-0000-0000-0000000000b2'; select string_agg(name,',' order by name) from farms; select count(*) from access_grants;
\echo '--- T2 transfère A2 de F2 vers F1 (attendu OK), A2 passe sur F1'
insert into events(animal_id,farm_id,type,date,data) values (2,2,'transfert',current_date,'{"from":2,"to":1}');
reset role; select farm_id from animals where tag='A2'; set role authenticated;
\echo '--- Eleveur F1 voit maintenant A1,A2 et l''historique de A2 (attendu 1 événement)'
set test.uid='00000000-0000-0000-0000-0000000000c1'; select string_agg(tag,',' order by tag) from animals; select count(*) from events where animal_id=2;
\echo '--- Eleveur F1 vend A1 (attendu OK), statut sold'
insert into events(animal_id,farm_id,type,date,data) values (1,1,'vente',current_date,'{"dest":"elev"}');
reset role; select status from animals where tag='A1';
-- ---------- Production laitière (après supabase/migrations/0002_lait.sql) ----------
set role authenticated;
\echo '--- Eleveur F1 saisit un contrôle laitier sur A2 (attendu OK) et une livraison sur F1 (attendu OK)'
set test.uid='00000000-0000-0000-0000-0000000000c1';
insert into events(animal_id,farm_id,type,date,data) values (2,1,'controle',current_date,'{"am":12.5,"pm":10.1,"fat":3.9,"prot":3.2,"scc":180}');
insert into milk_deliveries(farm_id,date_from,date_to,litres) values (1,current_date,current_date,410);
\echo '--- Eleveur F1 livraison sur F2 (attendu ERREUR)'
insert into milk_deliveries(farm_id,date_from,date_to,litres) values (2,current_date,current_date,300);
\echo '--- T2 voit les livraisons (attendu 0), T1 (accès F2 accordé) voit F1 (attendu 1)'
set test.uid='00000000-0000-0000-0000-0000000000b2'; select count(*) from milk_deliveries;
set test.uid='00000000-0000-0000-0000-0000000000b1'; select count(*) from milk_deliveries;
\echo '--- T1 relevé mensuel sur F2 (attendu OK), période à l''envers (attendu ERREUR)'
insert into milk_deliveries(farm_id,date_from,date_to,litres) values (2,current_date-30,current_date-1,9200);
insert into milk_deliveries(farm_id,date_from,date_to,litres) values (2,current_date,current_date-5,100);
reset role;
-- ---------- Retrait d'un technicien (après supabase/migrations/0003_techniciens.sql) ----------
set role authenticated;
\echo '--- T2 tente de se retirer lui-même (attendu ERREUR réservé au centre)'
set test.uid='00000000-0000-0000-0000-0000000000b2'; select retire_technician(2,1);
\echo '--- Admin retire T2 sans remplaçant alors qu''il a des élevages (attendu ERREUR)'
set test.uid='00000000-0000-0000-0000-00000000000a'; select retire_technician(2);
\echo '--- Admin retire T2, élevages à T1 (attendu 2)'
select retire_technician(2,1);
\echo '--- T2 ne voit plus rien (attendu 0 élevage, 0 animal)'
set test.uid='00000000-0000-0000-0000-0000000000b2'; select count(*) from farms; select count(*) from animals;
\echo '--- T1 voit F1,F2,F3'
set test.uid='00000000-0000-0000-0000-0000000000b1'; select string_agg(name,',' order by name) from farms;
reset role;
-- ---------- Nutritionniste (après supabase/migrations/0004_nutrition.sql) ----------
insert into auth.users values ('00000000-0000-0000-0000-0000000000d1');
insert into advisors(name,kind) values ('N1','conseil');
insert into profiles(user_id,role,advisor_id) values ('00000000-0000-0000-0000-0000000000d1','nutri',1);
set role authenticated;
\echo '--- N1 sans autorisation voit (attendu 0 élevage, 0 livraison)'
set test.uid='00000000-0000-0000-0000-0000000000d1'; select count(*) from farms; select count(*) from milk_deliveries;
\echo '--- N1 demande F1 (attendu 1), l''éleveur F1 accepte : N1 voit toujours 0 (il manque le centre)'
select nutri_request(1);
set test.uid='00000000-0000-0000-0000-0000000000c1'; select nutri_decide(1,true);
set test.uid='00000000-0000-0000-0000-0000000000d1'; select count(*) from farms;
\echo '--- N1 tente de s''accorder l''accès (attendu ERREUR)'
select nutri_decide(1,true);
\echo '--- Le centre accepte : N1 voit F1 (attendu F1), ses livraisons (attendu 1), aucune IA (attendu 0), les contrôles (attendu 1)'
set test.uid='00000000-0000-0000-0000-00000000000a'; select nutri_decide(1,true);
set test.uid='00000000-0000-0000-0000-0000000000d1'; select string_agg(name,',') from farms; select count(*) from milk_deliveries;
select count(*) from events where type='ia'; select count(*) from events where type='controle';
\echo '--- Eleveur F1 saisit un aliment (attendu OK) ; N1 le voit (attendu 1)'
set test.uid='00000000-0000-0000-0000-0000000000c1'; insert into feed_stock(farm_id,name,qty_kg,dm_pct) values (1,'Foin de luzerne',2000,85);
set test.uid='00000000-0000-0000-0000-0000000000d1'; select count(*) from feed_stock;
\echo '--- N1 tente d''ajouter un ingrédient (attendu ERREUR : seul l''élevage les fournit)'
insert into feed_stock(farm_id,name) values (1,'Orge grain');
\echo '--- N1 rationne F1 (attendu OK), F2 (attendu ERREUR)'
insert into rations(farm_id,advisor_id,lot,items) values (1,1,'Fraîches vêlées','[{"feed":"Foin de luzerne","kg":8}]');
insert into rations(farm_id,advisor_id,lot,items) values (2,1,'Fraîches vêlées','[]');
\echo '--- Eleveur F1 voit la ration (attendu 1), T2 ne la voit pas (attendu 0)'
set test.uid='00000000-0000-0000-0000-0000000000c1'; select count(*) from rations;
set test.uid='00000000-0000-0000-0000-0000000000b2'; select count(*) from rations;
\echo '--- Eleveur F1 retire l''accès : N1 ne voit plus rien (attendu 0, 0)'
set test.uid='00000000-0000-0000-0000-0000000000c1'; select nutri_decide(1,false);
set test.uid='00000000-0000-0000-0000-0000000000d1'; select count(*) from farms; select count(*) from rations;
reset role;
