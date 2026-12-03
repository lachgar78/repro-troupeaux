import {generateDemo} from './demo.js';
import * as store from './store.js';
import * as milk from './milk.js';
import * as nutri from './nutrition.js';
/* ---------- Langues ---------- */
const S={
app:['Repro Troupeaux','متابعة التناسل'],
login_t:['Connexion','تسجيل الدخول'],login_sub:['Entrez le numéro de téléphone et le mot de passe donnés par le centre.','أدخل رقم الهاتف وكلمة المرور التي سلمها لك المركز.'],
f_login:['Téléphone (ou e-mail)','الهاتف (أو البريد الإلكتروني)'],f_pw:['Mot de passe','كلمة المرور'],login_btn:['Se connecter','دخول'],
login_err:['Numéro ou mot de passe incorrect.','الرقم أو كلمة المرور غير صحيحة.'],login_net:['Pas de réseau : la première connexion demande Internet.','لا توجد شبكة: أول دخول يتطلب الإنترنت.'],
logout:['Se déconnecter','تسجيل الخروج'],needNet:['Cette action demande une connexion Internet.','هذا الإجراء يتطلب اتصالا بالإنترنت.'],
offline:['Hors réseau : les saisies sont gardées sur le téléphone.','بدون شبكة: يتم حفظ الإدخالات في الهاتف.'],pendingN:['{0} saisie(s) en attente d’envoi','{0} إدخال(ات) في انتظار الإرسال'],
synced:['{0} saisie(s) envoyée(s) au serveur','تم إرسال {0} إدخال(ات) إلى الخادم'],failedN:['{0} saisie(s) refusée(s) par le serveur : contactez le centre.','رفض الخادم {0} إدخال(ات): اتصل بالمركز.'],
noProfile:['Votre compte n’est pas encore relié à un profil. Demandez au centre de l’activer.','حسابك غير مرتبط بعد بملف. اطلب من المركز تفعيله.'],
loadErr:['Impossible de charger les données. Vérifiez le réseau puis réessayez.','تعذر تحميل البيانات. تحقق من الشبكة ثم أعد المحاولة.'],retry:['Réessayer','إعادة المحاولة'],
entryNoteLive:['Chaque saisie est envoyée au serveur. Sans réseau, elle reste sur le téléphone et part dès le retour du réseau.','يرسل كل إدخال إلى الخادم. بدون شبكة يبقى في الهاتف ويرسل عند عودة الشبكة.'],
noFarms:['Aucun élevage ne vous est encore attribué.','لم تُسند إليك أي ضيعة بعد.'],dupTag:['Ce numéro de boucle existe déjà.','رقم الحلقة هذا موجود مسبقا.'],saveErr:['Enregistrement impossible : {0}','تعذر الحفظ: {0}'],
map_title:['Carte des élevages','خريطة الضيعات'],map_open:['Voir sur la carte','عرض على الخريطة'],map_all:['Tout','الكل'],map_techs:['Afficher les techniciens','إظهار التقنيين'],
map_hint:['Touchez un élevage ou un technicien sur la carte.','المس ضيعة أو تقنيا على الخريطة.'],
map_note:['Carte schématique, positions GPS fictives. Dans l’application réelle : position GPS enregistrée à la création de l’élevage, fond de carte détaillé, et position du technicien relevée à chaque saisie, avec son accord.','خريطة تقريبية بمواقع GPS وهمية. في التطبيق الحقيقي: يُسجَّل موقع GPS عند إنشاء الضيعة مع خريطة مفصلة، ويُسجَّل موقع التقني عند كل إدخال بموافقته.'],
route:['Itinéraire','المسار'],gps:['GPS','GPS'],location:['Localisation','الموقع'],lastSeen:['Dernière intervention : {0}, le {1}','آخر تدخل: {0}، في {1}'],base:['Base','المقر'],
legendTech:['Technicien (dernière intervention)','تقني (آخر تدخل)'],legendFarm:['Élevage, couleur du technicien principal','ضيعة، بلون التقني الرئيسي'],openFarm:['Voir la fiche','عرض البطاقة'],
distBase:['{0} km de la base du technicien','{0} كلم من مقر التقني'],map_filter:['Technicien','التقني'],map_zone:['Zone','المنطقة'],
acc_title:['Accès des techniciens','صلاحيات التقنيين'],acc_sub:['Chaque technicien voit ses élevages. Un autre élevage ne s’ouvre qu’avec votre autorisation.','يرى كل تقني ضيعاته فقط. لا تُفتح ضيعة أخرى إلا بإذنكم.'],
acc_rules:['Qui voit quoi','من يرى ماذا'],rule_farm:['Éleveur : uniquement son élevage et ses animaux.','المربي: ضيعته وحيواناته فقط.'],rule_tech:['Technicien : ses élevages, plus les accès que vous autorisez.','التقني: ضيعاته، بالإضافة إلى الصلاحيات التي تمنحونها.'],rule_admin:['Centre : tous les élevages et tous les techniciens.','المركز: جميع الضيعات وجميع التقنيين.'],
acc_pending:['Demandes en attente','طلبات في الانتظار'],acc_none:['Aucune demande.','لا توجد طلبات.'],acc_ok:['Autoriser','قبول'],acc_no:['Refuser','رفض'],acc_rev:['Retirer','سحب'],
acc_give:['Donner un accès','منح صلاحية'],acc_active:['Accès autorisés en cours','الصلاحيات الجارية'],acc_hist:['Historique des accès','سجل الصلاحيات'],acc_noActive:['Aucun accès supplémentaire en cours.','لا توجد صلاحيات إضافية حاليا.'],
dur:['Durée','المدة'],d7:['7 jours','7 أيام'],d30:['30 jours','30 يوما'],d90:['90 jours','90 يوما'],d0:['Sans limite','بدون حد'],
reason:['Motif','السبب'],rs_rempl:['Remplacement','تعويض'],rs_renfort:['Renfort','دعم'],rs_suivi:['Suivi technique','تتبع تقني'],
until:['jusqu’au {0}','إلى غاية {0}'],noLimit:['sans limite','بدون حد'],asked:['demandé le {0}','طُلب في {0}'],
gs_pending:['En attente','في الانتظار'],gs_active:['Autorisé','مقبول'],gs_refused:['Refusé','مرفوض'],gs_revoked:['Retiré','مسحوب'],gs_expired:['Expiré','منتهي'],
acc_granted:['Accès autorisé','تم منح الصلاحية'],acc_refusedT:['Demande refusée','تم رفض الطلب'],acc_revokedT:['Accès retiré','تم سحب الصلاحية'],
req_title:['Demander l’accès à un autre élevage','طلب الولوج إلى ضيعة أخرى'],req_note:['La demande part au centre. L’élevage apparaît dans votre liste dès que l’administrateur l’autorise.','يُرسل الطلب إلى المركز. تظهر الضيعة في لائحتك بمجرد موافقة المسؤول.'],
req_send:['Envoyer la demande','إرسال الطلب'],req_sent:['Demande envoyée au centre','تم إرسال الطلب إلى المركز'],req_mine:['Mes demandes','طلباتي'],req_dup:['Une demande est déjà en cours pour cet élevage.','يوجد طلب جار لهذه الضيعة.'],
acc_temp:['Accès autorisé {0}','صلاحية {0}'],ownFarms:['{0} élevages principaux','{0} ضيعات رئيسية'],acc_manage:['Gérer les accès','إدارة الصلاحيات'],acc_short:['Accès','الصلاحيات'],
k_tgest:['Taux de gestation (21 j)','نسبة الحمل (21 يوما)'],k_tdet:['Détection des chaleurs (21 j)','رصد الشبق (21 يوما)'],
kn_tgest:['Taux de gestation : sur chaque période de 21 jours, part des vaches qui pouvaient être fécondées (plus de 60 j après vêlage, non gestantes, présentes) et qui le sont devenues. Il combine la détection des chaleurs et la réussite de l’IA. Les 45 derniers jours sont exclus, faute de diagnostic.','نسبة الحمل: في كل فترة من 21 يوما، نسبة الأبقار القابلة للإخصاب (أكثر من 60 يوما بعد الولادة، غير عشار، حاضرة) التي أصبحت عشارا. تجمع بين رصد الشبق ونجاح التلقيح. تُستثنى آخر 45 يوما لغياب التشخيص.'],
nav_inv:['Inventaire','الجرد'],inv_title:['Inventaire du troupeau','جرد القطيع'],inv_open:['Inventaire détaillé','الجرد المفصل'],inv_at:['Situation au {0}','الوضعية بتاريخ {0}'],inv_all:['Tous les élevages','جميع الضيعات'],
inv_total:['Effectif présent','العدد الحالي'],inv_preg:['Gestantes, taries comprises','العشار، مع الجافة'],inv_vides:['Vides','الفارغة'],inv_heif:['Génisses non inséminées','عجلات غير ملقحة'],
inv_cats:['Par catégorie','حسب الفئة'],inv_byfarm:['Par élevage','حسب الضيعة'],inv_csv:['Exporter l’inventaire (CSV)','تصدير الجرد (CSV)'],inv_note:['Calculé automatiquement à partir des événements saisis (vêlages, IA, diagnostics, tarissements, mouvements).','يُحسب تلقائيا انطلاقا من الأحداث المدخلة (الولادات، التلقيح، التشخيص، التجفيف، التحركات).'],
pctPreg:['% gestantes','% العشار'],total:['Total','المجموع'],ofHerd:['{0} % du troupeau','{0}% من القطيع'],
cat_gest:['Gestantes','عشار'],cat_tar:['Taries (gestantes)','جافة (عشار)'],cat_ins:['Inséminées, à confirmer','ملقحة، في انتظار التأكيد'],cat_vw:['Vides, attente après vêlage (< 60 j)','فارغة، فترة ما بعد الولادة (أقل من 60 يوما)'],
cat_vi:['Vides à inséminer','فارغة للتلقيح'],cat_hr:['Génisses à mettre à la reproduction','عجلات جاهزة للتلقيح'],cat_hy:['Génisses de moins de 15 mois','عجلات أقل من 15 شهرا'],
tr_scope:['Type de transfert','نوع التحويل'],tr_int:['Même région (dans la base)','نفس الجهة (داخل القاعدة)'],tr_ext:['Hors région (autre base)','خارج الجهة (قاعدة أخرى)'],
f_extName:['Élevage ou organisme qui reçoit','الضيعة أو الجهة المستقبلة'],f_extRegion:['Région','الجهة'],f_extContact:['Contact (téléphone)','الاتصال (الهاتف)'],
errExt:['Indiquez qui reçoit l’animal.','أدخل الجهة المستقبلة.'],st_transfert:['Transférée hors région','محولة خارج الجهة'],
exp_title:['Exporter la fiche complète','تصدير البطاقة الكاملة'],exp_note:['Identité, tous les événements (IA, diagnostics, vêlages, mouvements) et les résultats de chaque lactation. Pour un transfert hors région, envoyez le fichier JSON à la base qui reçoit l’animal : elle l’importe en un clic. Le CSV s’ouvre dans Excel.','الهوية وجميع الأحداث (التلقيح، التشخيص، الولادات، التحركات) ونتائج كل رضاعة. عند التحويل خارج الجهة، أرسل ملف JSON إلى القاعدة المستقبلة لتستورده بنقرة واحدة. ملف CSV يفتح في Excel.'],
exp_json:['Fiche complète (JSON)','البطاقة الكاملة (JSON)'],exp_csv:['Historique pour Excel (CSV)','السجل لـ Excel (CSV)'],exp_saved:['Fichier enregistré','تم حفظ الملف'],
exp_copied:['Téléchargement indisponible ici : fiche copiée dans le presse-papiers','التحميل غير متاح هنا: تم نسخ البطاقة'],exp_fail:['Export impossible sur cet écran.','التصدير غير ممكن هنا.'],
exp_after:['Animal sorti de la base : exportez sa fiche complète pour la base qui le reçoit.','خرج الحيوان من القاعدة: صدّر بطاقته الكاملة للقاعدة المستقبلة.'],
imp_title:['Vous recevez un animal d’une autre région ?','هل تستقبل حيوانا من جهة أخرى؟'],imp_btn:['Importer sa fiche (.json)','استيراد بطاقته (.json)'],
imp_bad:['Ce fichier n’est pas une fiche d’animal valide.','هذا الملف ليس بطاقة حيوان صالحة.'],imp_done:['Fiche importée : {0} ({1} événements)','تم استيراد البطاقة: {0} ({1} حدث)'],
imported:['importé','مستورد'],transferExt:['Transfert depuis {0}','تحويل من {0}'],
e_achat:['Achat','شراء'],e_vente:['Vente','بيع'],e_mort:['Mort','نفوق'],e_transfert:['Transfert','تحويل'],
grp_repro:['Reproduction','التناسل'],grp_mvt:['Mouvements','تحركات القطيع'],st_vente:['Vendue','مباعة'],st_mort:['Morte','نافقة'],st_achat:['Achetée','مشتراة'],
f_num:["Numéro de l'animal",'رقم الحيوان'],f_birth:['Date de naissance','تاريخ الولادة'],f_lact:['Nombre de vêlages','عدد الولادات'],f_prov:['Provenance (vendeur, souk…)','المصدر (البائع، السوق…)'],
f_price:['Prix (DH)','الثمن (درهم)'],f_buyer:['Acheteur','المشتري'],f_dest:['Destination','الوجهة'],d_elev:['Autre élevage','ضيعة أخرى'],d_abat:['Abattoir','المجزرة'],d_souk:['Souk','السوق'],
f_cause:['Cause','السبب'],c_mal:['Maladie','مرض'],c_acc:['Accident','حادث'],c_velage:['Vêlage difficile','ولادة عسيرة'],c_inc:['Inconnue','غير معروف'],
f_to:['Élevage de destination','الضيعة المستقبلة'],mo_prod:['Production faible','إنتاج ضعيف'],errNum:["Indiquez le numéro de l'animal.",'أدخل رقم الحيوان.'],errTo:["Choisissez un autre élevage.",'اختر ضيعة أخرى.'],
mvt:['Mouvements','تحركات القطيع'],mv_in:['Entrées','الدخول'],mv_out:['Sorties','الخروج'],mv_in1:['Entrée','دخول'],mv_out1:['Sortie','خروج'],mv_none:['Aucun mouvement sur la période.','لا توجد تحركات خلال هذه الفترة.'],
mv_ach:['Achats','المشتريات'],mv_ven:['Ventes','المبيعات'],mv_mor:['Morts','النفوق'],mv_ref:['Réformes','الإقصاء'],
dh:['DH','درهم'],newCow:['Animal ajouté : {0}','تمت إضافة الحيوان: {0}'],boughtOn:['achetée le {0}','اشتريت في {0}'],
al_title:['Alertes SMS et WhatsApp','تنبيهات SMS وواتساب'],al_sub:["Chaque personne reçoit chaque jour le résumé de ses tâches, sur son téléphone.",'يتوصل كل شخص يوميا بملخص مهامه على هاتفه.'],
al_settings:['Réglages','الإعدادات'],al_channel:["Canal d'envoi",'قناة الإرسال'],ch_wa:['WhatsApp','واتساب'],ch_sms:['SMS','SMS'],
al_hour:["Heure d'envoi",'ساعة الإرسال'],al_who:['Destinataires','المستلمون'],who_tech:['Techniciens inséminateurs ({0})','التقنيون الملقحون ({0})'],who_farm:['Éleveurs ({0})','المربون ({0})'],who_admin:['Centre : résumé des indicateurs chaque lundi','المركز: ملخص المؤشرات كل يوم اثنين'],
al_types:['Alertes envoyées','التنبيهات المرسلة'],al_preview:['Aperçu du message','معاينة الرسالة'],al_for:['Destinataire','المستلم'],
al_admin_rcp:['Centre (résumé du lundi)','المركز (ملخص الاثنين)'],al_copy:['Copier le message','نسخ الرسالة'],al_copied:['Message copié','تم نسخ الرسالة'],al_wa:['Ouvrir dans WhatsApp','فتح في واتساب'],
al_chars:['{0} caractères · {1} SMS','{0} حرفا · {1} رسالة SMS'],al_saved:['Réglages enregistrés','تم حفظ الإعدادات'],
al_how:["Dans la maquette, rien n'est envoyé : l'aperçu montre le message exact. Dans l'application réelle, le serveur enverra ces messages automatiquement chaque jour, via WhatsApp Business ou un fournisseur SMS (service payant, quelques centimes par message).",'في هذا النموذج لا يُرسل أي شيء: المعاينة تعرض الرسالة كما هي. في التطبيق الحقيقي سيرسل الخادم هذه الرسائل تلقائيا كل يوم عبر واتساب للأعمال أو مزود SMS (خدمة مؤدى عنها، بضعة سنتيمات للرسالة).'],
al_off:['Désactivé pour ce destinataire dans les réglages.','معطل لهذا المستلم في الإعدادات.'],
m_hello:['Bonjour {0}, vos tâches du jour :','مرحبا {0}، مهامك لهذا اليوم:'],m_none:["Rien à faire aujourd'hui.",'لا توجد مهام اليوم.'],m_open:["Détails dans l'application Repro Troupeaux.",'التفاصيل في تطبيق متابعة التناسل.'],
m_week:['Résumé des indicateurs ({0})','ملخص المؤشرات ({0})'],m_low:['Élevages sous 35 % de réussite IA1 :','ضيعات أقل من 35% نجاح التلقيح الأول:'],m_more:['+{0} autres','+{0} أخرى'],m_moreFarms:['+{0} autres élevages','+{0} ضيعات أخرى'],
k_kpiweek:['Résumé hebdomadaire des indicateurs','ملخص أسبوعي للمؤشرات'],mockFull:['Données fictives','بيانات وهمية'],monthNote:['Les deux derniers mois sont exclus : la plupart des IA récentes ne sont pas encore diagnostiquées.','تم استبعاد الشهرين الأخيرين: معظم التلقيحات الحديثة لم تُشخَّص بعد.'],mock:['Maquette','نموذج'],
role:['Profil','الحساب'],period:['Période','الفترة'],
p3:['3 derniers mois','آخر 3 أشهر'],p6:['6 derniers mois','آخر 6 أشهر'],p12:['12 derniers mois','آخر 12 شهرا'],
r_admin:["Centre d'insémination (administrateur)",'مركز التلقيح (المسؤول)'],r_tech:['Techniciens','التقنيون'],r_farm:['Éleveurs','المربون'],
nav_dash:['Tableau de bord','لوحة القيادة'],nav_home:['Accueil','الرئيسية'],hello:['Bonjour','مرحبا'],r_adminS:['Centre (admin)','المركز (المسؤول)'],al_short:['Alertes','التنبيهات'],nav_farms:['Élevages','الضيعات'],nav_techs:['Techniciens','التقنيون'],nav_todo:['À faire','المهام'],nav_entry:['Saisir','إدخال'],nav_herd:['Mon troupeau','قطيعي'],nav_perf:['Mes résultats','نتائجي'],
all:['Ensemble des élevages','جميع الضيعات'],
k_tria1:['Réussite en IA1','نجاح التلقيح الأول'],k_trall:['Réussite toutes IA','نجاح جميع التلقيحات'],k_iaf:['IA par fécondation','تلقيحات لكل إخصاب'],k_p3:['Vaches à 3 IA et plus','أبقار بثلاث تلقيحات أو أكثر'],
k_ivia1:['Vêlage – 1re IA','الولادة – التلقيح الأول'],k_iviaf:['Vêlage – IA fécondante','الولادة – التلقيح المخصب'],k_ivv:['Vêlage – vêlage','المدة بين ولادتين'],k_p90:['1re IA après 90 j','تلقيح أول بعد 90 يوما'],
k_age1:['Âge au 1er vêlage','العمر عند أول ولادة'],k_avort:['Avortements','الإجهاض'],k_refinf:['Réformes pour infertilité','الإقصاء بسبب العقم'],k_nia:['IA réalisées','التلقيحات المنجزة'],
obj:['Objectif','الهدف'],u_j:['j','يوم'],u_mois:['mois','شهر'],
st_gest:['Gestante','عشار'],st_tarie:['Tarie, gestante','جافة، عشار'],st_insem:['Inséminée','ملقحة'],st_nondiag:['À diagnostiquer','للتشخيص'],st_vide:['Vide','فارغة'],st_heifer:['Génisse','عجلة'],st_reform:['Réformée','مقصاة'],
a_insem:['À inséminer','للتلقيح'],a_heat:['Retour en chaleur à surveiller','مراقبة عودة الشبق'],a_diag:['Diagnostic de gestation à faire','تشخيص الحمل'],a_calv:['Vêlages prévus sous 30 jours','ولادات متوقعة خلال 30 يوما'],a_dry:['À tarir','للتجفيف'],
e_velage:['Vêlage','ولادة'],e_ia:['Insémination','تلقيح'],e_diag:['Diagnostic de gestation','تشخيص الحمل'],e_chaleur:['Chaleur observée','شبق ملاحظ'],e_avort:['Avortement','إجهاض'],e_tarissement:['Tarissement','تجفيف'],e_reforme:['Réforme','إقصاء'],
f_farm:['Élevage','الضيعة'],f_cow:['Animal','الحيوان'],f_type:['Événement','الحدث'],f_date:['Date','التاريخ'],f_tech:['Technicien','التقني'],f_bull:['Taureau / semence','الثور / السائل المنوي'],
f_res:['Résultat','النتيجة'],r_pleine:['Pleine','عشار'],r_vide:['Vide','فارغة'],f_meth:['Méthode','الطريقة'],m_echo:['Échographie','الفحص بالصدى'],m_palper:['Palper rectal','الجس المستقيمي'],
f_ease:['Déroulement','نوع الولادة'],ez_n:['Normal','عادية'],ez_a:['Aidé','بمساعدة'],ez_c:['Césarienne','قيصرية'],f_calf:['Veau','العجل'],sx_m:['Mâle','ذكر'],sx_f:['Femelle','أنثى'],
f_motif:['Motif','السبب'],mo_inf:['Infertilité','العقم'],mo_prod:['Production faible','إنتاج ضعيف'],mo_mal:['Maladie','مرض'],mo_vente:['Vente','بيع'],mo_mort:['Mort','نفوق'],
save:['Enregistrer','حفظ'],saved:['Enregistré : {0} de {1}','تم الحفظ: {0} للحيوان {1}'],reset:['Effacer mes saisies de test','مسح إدخالاتي التجريبية'],resetConfirm:["Confirmer : effacer {0} saisie(s)",'تأكيد: مسح {0} إدخال'],resetDone:['Saisies effacées','تم المسح'],
entryTitle:['Saisir un événement','إدخال حدث'],entryNote:["Dans la maquette, vos saisies restent sur cet appareil et recalculent aussitôt les indicateurs.",'في هذا النموذج، تبقى إدخالاتك على هذا الجهاز وتُحدَّث المؤشرات فورا.'],
errDate:['La date ne peut pas être dans le futur.','لا يمكن أن يكون التاريخ في المستقبل.'],
farmsN:['{0} élevages · {1} vaches · {2} techniciens','{0} ضيعة · {1} بقرة · {2} تقنيين'],
herdStatus:['Statut du troupeau','حالة القطيع'],monthly:['Réussite en IA1 par mois','نجاح التلقيح الأول حسب الشهر'],
watch:['Élevages à surveiller','ضيعات تحتاج متابعة'],watchNote:['Les 5 plus faibles taux de réussite en IA1 (au moins 8 IA1).','أضعف 5 نسب نجاح للتلقيح الأول (8 تلقيحات على الأقل).'],
indicators:['Indicateurs','المؤشرات'],tasks:['À faire aujourd’hui','مهام اليوم'],
sort:['Trier par','ترتيب حسب'],s_tria1_asc:['Réussite IA1 (plus faible)','نجاح التلقيح الأول (الأضعف)'],s_tria1_desc:['Réussite IA1 (meilleure)','نجاح التلقيح الأول (الأفضل)'],s_ivv:['Vêlage – vêlage (plus long)','المدة بين ولادتين (الأطول)'],s_name:['Nom','الاسم'],
cows:['vaches','بقرة'],breeder:['Éleveur','المربي'],commune:['Commune','الجماعة'],mainTech:['Technicien principal','التقني الرئيسي'],effectif:['Effectif','العدد'],
animals:['Animaux','الحيوانات'],history:['Historique','السجل'],nextAction:['Prochaine action','الإجراء التالي'],addEvent:['Saisir un événement','إدخال حدث'],
breed:['Race','السلالة'],born:['Née le','تاريخ الولادة'],lact:['Lactation','الرضاعة'],lactN:['{0}e lactation','الرضاعة {0}'],
ranking:['Classement des techniciens','ترتيب التقنيين'],rankNote:["Chaque IA compte pour le technicien qui l'a faite, y compris en remplacement. Un taux calculé sur moins de 30 IA1 est peu fiable.",'يُحتسب كل تلقيح للتقني الذي أنجزه، بما في ذلك عند التعويض. النسبة المحسوبة على أقل من 30 تلقيحا أولا غير موثوقة.'],
lowN:['peu fiable','غير موثوق'],zone:['Zone','المنطقة'],farmsServed:['Élevages','الضيعات'],perFarm:['Résultats par élevage servi','النتائج حسب الضيعة'],
nothing:['Rien à signaler.','لا شيء.'],since:['depuis {0} j','منذ {0} يوما'],postCalv:['{0} j après vêlage','{0} يوما بعد الولادة'],ageM:['{0} mois','{0} شهرا'],
afterFail:['à réinséminer après IA{0} vide','لإعادة التلقيح بعد التلقيح {0}'],iaDays:['IA{0} il y a {1} j','التلقيح {0} منذ {1} يوما'],dueOn:['vêlage prévu le {0}','ولادة متوقعة في {0}'],
late:['en retard','متأخر'],rankIA:['IA{0}','تلقيح {0}'],res_pleine:['pleine','عشار'],res_vide:['vide','فارغة'],res_attente:['en attente','في الانتظار'],res_nondiag:['non diagnostiquée','غير مشخصة'],
by:['par {0}','بواسطة {0}'],replace:['remplaçant','تعويض'],yourEntry:['votre saisie','إدخالك'],
next_insem:['Inséminer dès la prochaine chaleur.','التلقيح عند الشبق القادم.'],next_heat:['Surveiller un retour en chaleur entre 18 et 24 jours après l’IA.','مراقبة عودة الشبق بين 18 و24 يوما بعد التلقيح.'],
next_diag:['Faire le diagnostic de gestation.','إجراء تشخيص الحمل.'],next_dry:['Tarir avant le vêlage prévu le {0}.','التجفيف قبل الولادة المتوقعة في {0}.'],next_calv:['Préparer le vêlage prévu le {0}.','الاستعداد للولادة المتوقعة في {0}.'],
next_wait:['Attendre la période d’insémination (dès 60 j après vêlage).','انتظار فترة التلقيح (ابتداء من 60 يوما بعد الولادة).'],next_none:['Aucune.','لا شيء.'],next_heifer:['Mettre à la reproduction à partir de 15 mois.','التلقيح ابتداء من 15 شهرا.'],
myFarm:['Mon élevage','ضيعتي'],techLabel:['Technicien','التقني'],tech_myres:['Mes résultats','نتائجي'],
notAllowed:["Cette page n'est pas accessible avec ce profil.",'هذه الصفحة غير متاحة لهذا الحساب.'],
chooseCow:['Choisir un animal','اختر حيوانا'],openAll:['Voir tout','عرض الكل'],
nav_milk:['Lait','الحليب'],ml_title:['Production laitière','الإنتاج الحليبي'],e_controle:['Contrôle laitier','مراقبة حليبية'],
ml_cur:['Livré en {0}','المسلَّم في {0}'],ml_curTo:['au {0}','إلى غاية {0}'],ml_perCow:['Litres par vache traite et par jour ({0})','لتر لكل بقرة حلوب في اليوم ({0})'],ml_inMilk:['Vaches en lactation','أبقار في فترة الحلب'],
ml_chart:['Lait livré par mois','الحليب المسلَّم شهريا'],ml_lgDel:['Livré (litres)','المسلَّم (لتر)'],ml_lgEst:['Estimé par le contrôle laitier','التقدير حسب المراقبة الحليبية'],
ml_gapNote:['L’écart entre le lait estimé et le lait livré correspond surtout au lait des veaux, à la consommation de la ferme et aux pertes. Mois en cours : partiel.','الفرق بين الحليب المقدَّر والمسلَّم يمثل أساسا حليب العجول والاستهلاك في الضيعة والضياع. الشهر الحالي: جزئي.'],
ml_last:['Dernier contrôle laitier','آخر مراقبة حليبية'],ml_lastOn:['Contrôle du {0}','مراقبة يوم {0}'],ml_noCtl:['Aucun contrôle laitier saisi.','لم تُدخل أي مراقبة حليبية.'],
ml_nTested:['Vaches contrôlées','الأبقار المراقَبة'],ml_avgKg:['Lait moyen (kg/j)','متوسط الحليب (كلغ/يوم)'],ml_fat:['TB moyen','متوسط الدهون'],ml_prot:['TP moyen','متوسط البروتين'],
ml_sccHigh:['Cellules > 200 000/ml','الخلايا > 200 000/مل'],ml_ecm:['Lait corrigé énergie (ECM)','الحليب المصحح بالطاقة (ECM)'],
ml_lacts:['Lactations (méthode ICAR)','مواسم الحلب (طريقة ICAR)'],ml_herd305:['Moyenne 305 jours de l’étable','متوسط 305 أيام للقطيع'],
ml_herd305n:['Lactations terminées ou de plus de 305 j sur les 12 derniers mois · n = {0}','مواسم منتهية أو تجاوزت 305 أيام خلال آخر 12 شهرا · n = {0}'],ml_cur305:['Lactations en cours','مواسم الحلب الجارية'],
ml_cow:['Vache','البقرة'],ml_dim:['JL','أيام'],ml_dimL:['Jours de lactation','أيام الحلب'],ml_milk:['Lait','الحليب'],ml_cum:['Cumul','المجموع'],ml_305:['305 j','305 يوم'],
ml_proj:['projeté','متوقع'],ml_real:['réel','فعلي'],ml_peak:['Pic','الذروة'],ml_rank:['Lact.','الموسم'],ml_scc:['Cellules','الخلايا'],ml_tb:['TB','الدهون'],ml_tp:['TP','البروتين'],
ml_alerts:['À surveiller','للمتابعة'],al_scc2:['Cellules élevées à 2 contrôles de suite (mammite probable)','خلايا مرتفعة في مراقبتين متتاليتين (التهاب ضرع محتمل)'],
al_keto:['TB/TP au-dessus de 1,5 en début de lactation (risque de cétose)','نسبة الدهون/البروتين فوق 1,5 في بداية الحلب (خطر الكيتوزية)'],al_acid:['TB/TP en dessous de 1 (risque d’acidose)','نسبة الدهون/البروتين أقل من 1 (خطر الحموضة)'],
al_noctl:['Pas de contrôle depuis plus de 45 jours','بدون مراقبة منذ أكثر من 45 يوما'],
ml_ctlBtn:['Saisir le contrôle laitier','إدخال المراقبة الحليبية'],ml_delBtn:['Saisir une livraison','إدخال تسليم الحليب'],ml_dels:['Livraisons','التسليمات'],ml_noDel:['Aucune livraison saisie.','لا توجد تسليمات مُدخلة.'],
ml_methods:['Calculs selon les règles de l’ICAR (comité international pour le contrôle des performances) : lait du jour = traite du matin + traite du soir (une seule traite pesée : × 2) ; lactation par la méthode des intervalles (Fleischmann) ; lait 305 jours arrêté au 305e jour, et projeté avec la courbe de Wilmink pour une lactation en cours (dès 3 contrôles) ; matière grasse et protéines en kg par la même méthode ; lait corrigé énergie (ECM, formule de Sjaunja) ; seuil de 200 000 cellules/ml. Les contrôles des 4 premiers jours après vêlage ne sont pas retenus. 1 litre = 1,03 kg.','الحسابات وفق قواعد ICAR (اللجنة الدولية لمراقبة الإنتاج): حليب اليوم = حلبة الصباح + حلبة المساء (عند وزن حلبة واحدة: × 2)؛ الموسم بطريقة الفترات (Fleischmann)؛ حليب 305 أيام يتوقف عند اليوم 305، ويُتوقَّع بمنحنى Wilmink للموسم الجاري (ابتداء من 3 مراقبات)؛ الدهون والبروتين بالكلغ بنفس الطريقة؛ الحليب المصحح بالطاقة (ECM، معادلة Sjaunja)؛ عتبة 200 000 خلية/مل. لا تُعتمد مراقبات الأيام الأربعة الأولى بعد الولادة. 1 لتر = 1,03 كلغ.'],
ml_ctlTitle:['Contrôle laitier','المراقبة الحليبية'],ml_ctlNote:['Pesez le lait de chaque vache au matin et au soir. Les taux (TB, TP) et les cellules peuvent être ajoutés plus tard, à l’arrivée des résultats du laboratoire : choisissez la même date.','زن حليب كل بقرة في الصباح والمساء. يمكن إضافة نسب الدهون والبروتين والخلايا لاحقا عند وصول نتائج المختبر: اختر نفس التاريخ.'],
ml_mode:['Pesée','الوزن'],ml_m2:['Matin + soir','الصباح + المساء'],ml_m1:['Total du jour','مجموع اليوم'],ml_am:['Matin (kg)','الصباح (كلغ)'],ml_pm:['Soir (kg)','المساء (كلغ)'],ml_kg:['Total (kg)','المجموع (كلغ)'],
ml_fatF:['TB (%)','الدهون (%)'],ml_protF:['TP (%)','البروتين (%)'],ml_sccF:['Cellules (×1000/ml)','الخلايا (×1000/مل)'],ml_lastKg:['dernier : {0} kg','آخر وزن: {0} كلغ'],
ml_lab:['Résultats du laboratoire (CSV)','نتائج المختبر (CSV)'],ml_labBtn:['Importer le fichier du laboratoire','استيراد ملف المختبر'],
ml_labNote:['Colonnes reconnues : numéro de boucle, TB, TP, cellules (et lait). Séparateur point-virgule ou virgule. Les valeurs remplissent le formulaire : vérifiez puis enregistrez.','الأعمدة المعتمدة: رقم الحلقة، الدهون، البروتين، الخلايا (والحليب). الفاصل فاصلة منقوطة أو فاصلة. تملأ القيم الاستمارة: تحقق ثم احفظ.'],
ml_labDone:['{0} vache(s) remplie(s), {1} numéro(s) inconnu(s)','تم ملء {0} بقرة، {1} رقم غير معروف'],ml_labBad:['Fichier non reconnu : il faut une colonne « boucle » ou « numéro ».','ملف غير معروف: يلزم عمود «الحلقة» أو «الرقم».'],
ml_save:['Enregistrer le contrôle','حفظ المراقبة'],ml_savedN:['Contrôle enregistré : {0} vache(s)','تم حفظ المراقبة: {0} بقرة'],ml_none:['Aucune valeur saisie.','لم يتم إدخال أي قيمة.'],
ml_errV:['Valeur hors limites pour {0} : {1}','قيمة غير مقبولة للبقرة {0}: {1}'],ml_noLact:['Aucune vache en lactation dans cet élevage.','لا توجد أبقار في فترة الحلب في هذه الضيعة.'],
ml_delTitle:['Livraison de lait','تسليم الحليب'],ml_delNote:['Lait livré au centre de collecte ou à la coopérative : chaque jour, ou le total d’une période inscrit sur le bon de la coopérative.','الحليب المسلَّم لمركز التجميع أو التعاونية: يوميا، أو مجموع فترة كما في وصل التعاونية.'],
ml_dDay:['Livraison du jour','تسليم اليوم'],ml_dPer:['Total d’une période','مجموع فترة'],ml_from:['Du','من'],ml_to:['Au','إلى'],ml_litres:['Quantité (litres)','الكمية (لتر)'],ml_note:['Remarque','ملاحظة'],
ml_errL:['Indiquez une quantité en litres.','أدخل الكمية باللتر.'],ml_errP:['Période invalide.','فترة غير صالحة.'],ml_errOv:['Une livraison couvre déjà cette période.','يوجد تسليم يغطي هذه الفترة.'],ml_delSaved:['Livraison enregistrée : {0} L','تم حفظ التسليم: {0} لتر'],
ml_lastLact:['Lactation en cours','موسم الحلب الحالي'],ml_prevLacts:['Lactations précédentes','المواسم السابقة'],ml_lactN:['Lactation {0}','الموسم {0}'],ml_calvOn:['vêlage le {0}','ولادة في {0}'],
ml_curve:['Courbe de lactation','منحنى الحلب'],ml_lgTests:['Contrôles (kg/j)','المراقبات (كلغ/يوم)'],ml_lgFit:['Courbe ajustée (Wilmink)','المنحنى المعدَّل (Wilmink)'],
ml_tests:['Contrôles','المراقبات'],ml_dried:['tarie le {0}','جُففت في {0}'],ml_noData:['Pas encore de contrôle laitier pour cette lactation.','لا توجد بعد مراقبة حليبية لهذا الموسم.'],
ml_flag_gap:['Plus de 75 jours entre deux contrôles : résultat moins précis.','أكثر من 75 يوما بين مراقبتين: نتيجة أقل دقة.'],ml_flag_late1:['Premier contrôle plus de 75 jours après le vêlage : résultat moins précis.','أول مراقبة بعد أكثر من 75 يوما من الولادة: نتيجة أقل دقة.'],
ml_flag_at:['Une seule traite pesée sur certains contrôles : lait du jour estimé (× 2).','وزن حلبة واحدة في بعض المراقبات: حليب اليوم مقدَّر (× 2).'],
ml_vl:['L/vache/j','لتر/بقرة/يوم'],ml_kgd:['kg/j','كلغ/يوم'],ml_L:['L','لتر'],ml_kgU:['kg','كلغ'],ml_delOf:['Livré ({0})','المسلَّم ({0})'],ml_avg305:['Moy. 305 j','متوسط 305 يوم'],
ml_FP:['TB/TP','الدهون/البروتين'],ml_lactNow:['{0} en lactation','{0} في فترة الحلب'],ml_partial:['en cours','جار'],ml_period:['du {0} au {1}','من {0} إلى {1}'],
ff_new:['Nouvel élevage','ضيعة جديدة'],ff_edit:['Modifier l’élevage','تعديل الضيعة'],ff_add:['Ajouter un élevage','إضافة ضيعة'],ff_editBtn:['Modifier','تعديل'],
ff_note:['Les champs marqués * sont obligatoires. Les animaux s’ajoutent ensuite par la saisie « Achat » ou depuis Supabase.','الحقول المشار إليها بـ * إلزامية. تُضاف الحيوانات بعد ذلك عبر إدخال «شراء» أو من Supabase.'],
ff_name:['Nom de l’élevage','اسم الضيعة'],ff_nameEx:['Élevage Naciri','ضيعة الناصري'],ff_phone:['Téléphone','الهاتف'],ff_lat:['Latitude (ex. 32.65)','خط العرض (مثال 32.65)'],ff_lng:['Longitude (ex. -8.43)','خط الطول (مثال -8.43)'],
ff_gps:['Utiliser ma position actuelle','استعمال موقعي الحالي'],ff_gpsNote:['À faire sur place, dans l’élevage : le téléphone donne la position exacte.','يتم ذلك في عين المكان داخل الضيعة: يعطي الهاتف الموقع بدقة.'],
ff_gpsErr:['Position GPS indisponible : autorisez la localisation ou saisissez les coordonnées.','الموقع غير متاح: اسمح بتحديد الموقع أو أدخل الإحداثيات.'],
ff_noTech:['Aucun technicien enregistré : ajoutez d’abord un technicien.','لا يوجد أي تقني: أضف تقنيا أولا.'],
ff_errName:['Indiquez le nom de l’élevage.','أدخل اسم الضيعة.'],ff_errBreeder:['Indiquez le nom de l’éleveur.','أدخل اسم المربي.'],ff_errGps:['Coordonnées GPS invalides (Maroc : latitude 20 à 37, longitude -18 à 0).','إحداثيات غير صالحة (المغرب: خط العرض من 20 إلى 37، خط الطول من -18 إلى 0).'],
ff_errDup:['Un élevage de ce nom existe déjà pour cet éleveur.','توجد ضيعة بهذا الاسم لنفس المربي.'],ff_created:['Élevage créé : {0}','تم إنشاء الضيعة: {0}'],ff_saved:['Élevage modifié : {0}','تم تعديل الضيعة: {0}'],
ff_after:['Pour que l’éleveur se connecte, créez ensuite son compte (numéro de téléphone) dans Supabase, comme indiqué dans le guide.','لكي يدخل المربي، أنشئ بعد ذلك حسابه (رقم الهاتف) في Supabase كما في الدليل.'],
ff_back:['Retour','رجوع'],ft_new:['Nouveau technicien','تقني جديد'],ft_name:['Nom et prénom','الاسم الكامل'],ft_town:['Ville de base','مدينة المقر'],ft_errName:['Indiquez le nom du technicien.','أدخل اسم التقني.'],ft_created:['Technicien ajouté : {0}','تمت إضافة التقني: {0}'],
ft_edit:['Modifier le technicien','تعديل التقني'],ft_retire:['Retirer ce technicien','سحب هذا التقني'],ft_retired:['Techniciens retirés','التقنيون المسحوبون'],ft_react:['Réactiver','إعادة التفعيل'],
ft_retTitle:['Retirer {0}','سحب {0}'],ft_retNote:['Le technicien n’apparaît plus dans les listes et ne peut plus ouvrir aucun élevage. Ses IA et diagnostics restent dans l’historique et dans les résultats passés. Vous pourrez le réactiver plus tard.','لا يظهر التقني بعد الآن في اللوائح ولا يمكنه فتح أي ضيعة. تبقى تلقيحاته وتشخيصاته في السجل وفي النتائج السابقة. يمكنكم إعادة تفعيله لاحقا.'],
ft_retFarms:['Ses {0} élevages passent au technicien :','تنتقل ضيعاته ({0}) إلى التقني:'],ft_retNone:['Aucun élevage ne lui est attribué.','لا توجد ضيعات مسندة إليه.'],ft_retNoOther:['Ajoutez d’abord un autre technicien pour reprendre ses élevages.','أضف أولا تقنيا آخر ليتسلم ضيعاته.'],
ft_retOk:['Confirmer le retrait','تأكيد السحب'],ft_retDone:['{0} retiré · {1} élevage(s) réaffecté(s)','تم سحب {0} · تمت إعادة إسناد {1} ضيعة'],ft_reactDone:['{0} réactivé','تمت إعادة تفعيل {0}'],ft_saved:['Technicien modifié : {0}','تم تعديل التقني: {0}'],
ft_isRetired:['Retiré','مسحوب'],ft_retAcc:['Les accès temporaires qu’il avait à d’autres élevages sont aussi retirés.','تُسحب أيضا الصلاحيات المؤقتة التي كانت لديه على ضيعات أخرى.'],
inv_pdf:['Exporter en PDF','تصدير PDF'],rp_title:['Inventaire des animaux','جرد الحيوانات'],rp_print:['Enregistrer en PDF','حفظ بصيغة PDF'],
rp_how:['Dans la fenêtre qui s’ouvre, choisissez « Enregistrer au format PDF » comme imprimante (sur iPhone : bouton Partager > Imprimer, puis agrandir l’aperçu).','في النافذة التي تظهر، اختر «حفظ بصيغة PDF» كطابعة (على iPhone: زر المشاركة > طباعة، ثم تكبير المعاينة).'],
rp_edited:['Édité le {0} · Repro Troupeaux','حُرر في {0} · متابعة التناسل'],rp_age:['Âge','العمر'],rp_lastCalv:['Dernier vêlage','آخر ولادة'],rp_due:['Vêlage prévu','الولادة المتوقعة'],rp_milk:['Lait (kg/j)','الحليب (كلغ/يوم)'],
cs_gest:['Gestantes','عشار'],cs_tar:['Taries','جافة'],cs_ins:['Inséminées','ملقحة'],cs_vi:['Vides à inséminer','فارغة للتلقيح'],cs_vw:['Vides < 60 j','فارغة < 60 يوما'],cs_hr:['Génisses à inséminer','عجلات للتلقيح'],cs_hy:['Génisses < 15 mois','عجلات < 15 شهرا'],
rp_cat:['Catégorie','الفئة'],rp_detail:['Situation','الوضعية'],rp_page:['Page','صفحة'],rp_years:['{0} ans','{0} سنة'],rp_summary:['Récapitulatif','ملخص'],rp_sign:['Visa du responsable','تأشيرة المسؤول'],
ml_projFew:['Lait 305 j projeté à partir de {0} contrôles : estimation encore approximative (± 15 %), plus fiable à partir de 6 contrôles.','حليب 305 أيام متوقع انطلاقا من {0} مراقبات: تقدير تقريبي (± 15%)، يصبح أدق ابتداء من 6 مراقبات.'],ml_csv:['Exporter les lactations (CSV)','تصدير المواسم (CSV)'],ml_ofTot:['{0} % des vaches contrôlées','{0}% من الأبقار المراقَبة'],
nu_short:['Accès','الصلاحيات'],nu_title:['Alimentation','التغذية'],nu_sub:['Stock d’aliments de l’élevage et rations par catégorie, formulées par le nutritionniste.','مخزون الأعلاف في الضيعة والعلائق حسب الفئة، يعدها خبير التغذية.'],
nu_access:['Accès nutrition','صلاحيات التغذية'],nu_accessSub:['Conseillers en nutrition et fournisseurs d’aliments','مستشارو التغذية ومزودو الأعلاف'],
nu_herd:['Troupeau par catégorie','القطيع حسب الفئة'],nu_rations:['Rations','العلائق'],nu_stock:['Aliments disponibles','الأعلاف المتوفرة'],
nu_addFeed:['Ajouter un aliment','إضافة علف'],nu_editFeed:['Modifier l’aliment','تعديل العلف'],nu_delFeed:['Supprimer','حذف'],nu_feed:['Aliment','العلف'],
nu_kgBrut:['kg bruts','كلغ خام'],nu_kgMS:['kg MS','كلغ مادة جافة'],nu_ms:['Matière sèche ingérée','المادة الجافة المستهلكة'],
nu_milkAllowed:['Lait permis','الحليب الممكن'],nu_eP:['par l’énergie / par les protéines','حسب الطاقة / حسب البروتين'],nu_conc:['Concentrés dans la MS','المركزات في المادة الجافة'],
nu_cost:['Coût par animal et par jour','التكلفة لكل رأس في اليوم'],nu_costHead:['DH/animal/j','درهم/رأس/يوم'],nu_dayCost:['Coût journalier du troupeau','التكلفة اليومية للقطيع'],
nu_by:['Par {0}, le {1}','من طرف {0}، بتاريخ {1}'],nu_forMilk:['pour {0} kg de lait','لـ {0} كلغ من الحليب'],nu_edit:['Modifier','تعديل'],nu_make:['Formuler','إعداد'],
nu_noRation:['Pas encore de ration pour cette catégorie.','لا توجد عليقة بعد لهذه الفئة.'],nu_perDay:['{0} kg/j consommés','{0} كلغ/يوم مستهلكة'],nu_days:['{0} j','{0} يوما'],
nu_daysNote:['Jours de stock = quantité disponible ÷ consommation de toutes les rations (effectif × kg par animal).','أيام المخزون = الكمية المتوفرة ÷ استهلاك كل العلائق (العدد × كلغ لكل رأس).'],
nu_noStock:['Aucun aliment saisi. L’éleveur ou le nutritionniste peut ajouter les aliments disponibles.','لم يتم إدخال أي علف. يمكن للمربي أو لخبير التغذية إضافة الأعلاف المتوفرة.'],
nu_method:['Calculs selon le système INRA (UFL, PDI), en version simplifiée : repères pour le nutritionniste, à ajuster avec les analyses des fourrages.','حسابات حسب نظام INRA (UFL، PDI) في صيغة مبسطة: مؤشرات لخبير التغذية، تعدل حسب تحاليل الأعلاف.'],
nu_lib:['Choisir dans la liste','اختيار من اللائحة'],nu_libNote:['Remplit les valeurs moyennes des tables (à corriger si vous avez une analyse).','يملأ القيم المتوسطة من الجداول (تصحح إذا توفر تحليل).'],
nu_qty:['Quantité disponible (kg bruts)','الكمية المتوفرة (كلغ خام)'],nu_dm:['Matière sèche (%)','المادة الجافة (%)'],nu_price:['Prix (DH/kg brut)','الثمن (درهم/كلغ خام)'],
nu_errName:['Indiquez le nom de l’aliment.','أدخل اسم العلف.'],nu_errQty:['Indiquez la quantité disponible en kg.','أدخل الكمية المتوفرة بالكلغ.'],nu_errDm:['La matière sèche doit être entre 1 et 100 %.','يجب أن تكون المادة الجافة بين 1 و100%.'],
nu_feedDel:['Aliment supprimé : {0}','تم حذف العلف: {0}'],nu_feedSaved:['Aliment enregistré : {0}','تم حفظ العلف: {0}'],
nu_rationOf:['Ration : {0}','العليقة: {0}'],nu_rationNote:['{0} animaux dans cette catégorie. Quantités en kg bruts par animal et par jour.','{0} رأس في هذه الفئة. الكميات بالكلغ الخام لكل رأس في اليوم.'],
nu_pv:['Poids vif (kg)','الوزن الحي (كلغ)'],nu_milkT:['Lait visé (kg/j)','الحليب المستهدف (كلغ/يوم)'],nu_gmq:['Croissance visée (kg/j)','النمو المستهدف (كلغ/يوم)'],
nu_milkHint:['Moyenne des derniers contrôles de cette catégorie : {0} kg/j.','متوسط آخر المراقبات لهذه الفئة: {0} كلغ/يوم.'],
nu_items:['Aliments de la ration','أعلاف العليقة'],nu_addItem:['Ajouter un aliment','إضافة علف'],nu_itemsNote:['Les aliments du stock de l’élevage apparaissent en premier, avec leurs valeurs.','تظهر أعلاف مخزون الضيعة أولا مع قيمها.'],
nu_balance:['Bilan de la ration','حصيلة العليقة'],nu_saveRation:['Enregistrer la ration','حفظ العليقة'],
nu_errItems:['Ajoutez au moins un aliment avec une quantité.','أضف علفا واحدا على الأقل مع كميته.'],nu_errDmItem:['Un aliment n’a pas de matière sèche : complétez-le dans le stock.','أحد الأعلاف بدون مادة جافة: أكمله في المخزون.'],
nu_rationSaved:['Ration enregistrée : {0}','تم حفظ العليقة: {0}'],nu_myFarms:['Mes élevages','ضيعاتي'],nu_nRations:['{0} ration(s)','{0} عليقة'],
nu_none:['Aucun élevage autorisé pour l’instant. Demandez l’accès : le centre et l’éleveur doivent tous deux accepter.','لا توجد ضيعة مرخصة حاليا. اطلب الصلاحية: يجب أن يوافق المركز والمربي معا.'],
nu_requests:['Mes demandes','طلباتي'],nu_reqBtn:['Demander l’accès à un élevage','طلب الصلاحية على ضيعة'],
nu_rulesNutri:['Vous voyez la production laitière, les contrôles et le stock d’aliments des élevages autorisés. Les inséminations et les diagnostics ne vous sont pas visibles.','ترى الإنتاج الحليبي والمراقبات ومخزون الأعلاف في الضيعات المرخصة. التلقيحات والتشخيصات غير مرئية لك.'],
nu_rules:['Un nutritionniste ou un fournisseur d’aliments n’ouvre un élevage que si le centre ET l’éleveur l’ont autorisé. Il voit alors la production laitière, les contrôles et le stock d’aliments, et il formule les rations. Il ne voit ni les inséminations ni les diagnostics. Le centre ou l’éleveur peut retirer l’accès à tout moment.','لا يفتح خبير التغذية أو مزود الأعلاف ضيعة إلا إذا رخص له المركز والمربي معا. يرى حينها الإنتاج الحليبي والمراقبات ومخزون الأعلاف ويعد العلائق، ولا يرى التلقيحات ولا التشخيصات. يمكن للمركز أو المربي سحب الصلاحية في أي وقت.'],
nu_reqNote:['Le centre et l’éleveur reçoivent la demande.','يتوصل المركز والمربي بالطلب.'],nu_giveUp:['Renoncer','التخلي'],nu_centre:['Centre','المركز'],
nu_waitBoth:['En attente du centre et de l’éleveur','في انتظار المركز والمربي'],nu_waitCentre:['En attente du centre','في انتظار المركز'],nu_waitFarm:['En attente de l’éleveur','في انتظار المربي'],
nu_invite:['Autoriser un nutritionniste','الترخيص لخبير تغذية'],nu_advisor:['Nutritionniste ou fournisseur','خبير التغذية أو المزود'],
nu_invNoteA:['Accord du centre. L’éleveur doit aussi accepter.','موافقة المركز. يجب أن يوافق المربي أيضا.'],nu_invNoteF:['Votre accord. Le centre doit aussi accepter.','موافقتك. يجب أن يوافق المركز أيضا.'],
nu_advisors:['Nutritionnistes et fournisseurs','خبراء التغذية والمزودون'],nu_newAdv:['Nouveau nutritionniste','خبير تغذية جديد'],nu_editAdv:['Modifier le nutritionniste','تعديل خبير التغذية'],
nu_advNote:['Créez ensuite son compte de connexion (voir le guide d’installation).','أنشئ بعد ذلك حساب الدخول الخاص به (انظر دليل التثبيت).'],nu_company:['Société','الشركة'],nu_advActive:['Actif','نشيط'],
nu_stockN:['{0} aliment(s) en stock','{0} علف في المخزون'],nu_banner:['{0} demande(s) d’accès nutrition à valider','{0} طلب صلاحية تغذية في انتظار موافقتك'],
nc_lact1:['Début de lactation (< 100 j)','بداية الموسم (< 100 يوم)'],nc_lact2:['Milieu de lactation (100-200 j)','وسط الموسم (100-200 يوم)'],nc_lact3:['Fin de lactation (> 200 j)','نهاية الموسم (> 200 يوم)'],nc_taries:['Vaches taries','الأبقار الجافة'],nc_genisses:['Génisses','العجلات'],
nk_fourrage:['Fourrage','علف خشن'],nk_concentre:['Concentré','مركز'],nk_mineral:['Minéral','معادن'],nk_autre:['Autre','آخر'],
ak_conseil:['Conseil en nutrition','استشارة التغذية'],ak_fournisseur:['Fournisseur d’aliments','مزود الأعلاف'],r_nutri:['Nutritionnistes','خبراء التغذية'],
nf_acid:['Plus de 50 % de concentrés dans la MS : risque d’acidose.','أكثر من 50% من المركزات في المادة الجافة: خطر الحموضة.'],
nf_dmHigh:['Matière sèche au-dessus de la capacité d’ingestion : la ration ne sera pas tout consommée.','المادة الجافة تفوق قدرة الاستهلاك: لن تستهلك العليقة كاملة.'],
nf_dmLow:['Matière sèche trop faible : encombrement insuffisant.','المادة الجافة ضعيفة جدا: امتلاء غير كاف.'],
nf_nExcess:['Excès d’azote dégradable (PDIN > PDIE) : énergie à rééquilibrer.','فائض الآزوت المتحلل (PDIN > PDIE): يجب إعادة توازن الطاقة.'],
nf_nLack:['Manque d’azote dégradable (PDIE > PDIN) : ajouter un tourteau.','نقص الآزوت المتحلل (PDIE > PDIN): أضف كسبا.'],
nf_uflLow:['Énergie insuffisante (moins de 95 % des besoins).','طاقة غير كافية (أقل من 95% من الحاجيات).'],nf_pdiLow:['Protéines insuffisantes (moins de 95 % des besoins).','بروتين غير كاف (أقل من 95% من الحاجيات).'],
};
let lang='fr';
try{lang=localStorage.getItem('rt-lang')||'fr'}catch(e){}
function t(k,...a){let s=(S[k]||[k,k])[lang==='ar'?1:0];a.forEach((v,i)=>{s=s.split('{'+i+'}').join(v)});return s}
const MONTHS={fr:['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],ar:['يناير','فبراير','مارس','أبريل','ماي','يونيو','يوليوز','غشت','شتنبر','أكتوبر','نونبر','دجنبر']};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Dates ---------- */
const dn=s=>Math.round(Date.parse(s+'T00:00:00Z')/864e5);
const TODAY=store.LIVE?Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5):dn('2026-11-22');
const fmt=n=>{const d=new Date(n*864e5);return String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')+'/'+d.getUTCFullYear()};
const ymd=n=>new Date(n*864e5).toISOString().slice(0,10);
const nf=(v,d)=>v==null?'—':v.toFixed(d).replace('.',',');

let TECHS=[],FARMS=[],COWS=[],BASE_EVENTS=[],DIR=[];
let COWMAP=new Map(),FARMMAP=new Map(),TECHMAP=new Map(),DIRMAP=new Map();
let USER_COWS=[],MILK=[],USER_MILK=[],USER_FARMS=[],USER_TECHS=[];
let ADVISORS=[],NGR=[],FEEDS=[],RATIONS=[];
const saveUserMilk=()=>{if(store.LIVE)return;try{localStorage.setItem('rt-user-milk',JSON.stringify(USER_MILK))}catch(e){}};
const saveUserCows=()=>{if(store.LIVE)return;try{localStorage.setItem('rt-user-cows',JSON.stringify(USER_COWS))}catch(e){}};
function setData(d){
  TECHS=d.TECHS;FARMS=d.FARMS;COWS=d.COWS;BASE_EVENTS=d.EVENTS;MILK=d.MILK||[];
  if(!store.LIVE){try{const r=JSON.parse(localStorage.getItem('rt-user-refs')||'null')||{};USER_TECHS=r.techs||[];USER_FARMS=r.farms||[]}catch(e){USER_TECHS=[];USER_FARMS=[]}
    for(const x of USER_TECHS){const i=TECHS.findIndex(y=>y.id===x.id);if(i>=0)TECHS[i]=x;else TECHS.push(x)}
    for(const x of USER_FARMS){const i=FARMS.findIndex(y=>y.id===x.id);if(i>=0)FARMS[i]=Object.assign(FARMS[i],x);else FARMS.push(x)}}
  if(!store.LIVE){try{USER_MILK=JSON.parse(localStorage.getItem('rt-user-milk')||'[]')||[]}catch(e){USER_MILK=[]}}
  COWS.forEach(c=>{if(c.farm0==null)c.farm0=c.farm});
  if(!store.LIVE){try{USER_COWS=JSON.parse(localStorage.getItem('rt-user-cows')||'[]')||[]}catch(e){USER_COWS=[]}USER_COWS.forEach(c=>COWS.push(c))}
  ADVISORS=d.ADVISORS||[];NGR=d.NGRANTS||[];FEEDS=d.FEEDS||[];RATIONS=d.RATIONS||[];
  if(!store.LIVE){try{const r=JSON.parse(localStorage.getItem('rt-nutri')||'null');if(r&&Array.isArray(r.ADVISORS)){ADVISORS=r.ADVISORS;NGR=r.NGR||[];FEEDS=r.FEEDS||[];RATIONS=r.RATIONS||[]}}catch(e){}}
  DIR=d.DIR||FARMS.map(f=>({id:f.id,name:f.name,zone:f.zone,tech:f.tech}));
  COWMAP=new Map(COWS.map(c=>[c.id,c]));FARMMAP=new Map(FARMS.map(f=>[f.id,f]));TECHMAP=new Map(TECHS.map(x=>[x.id,x]));DIRMAP=new Map(DIR.map(f=>[f.id,f]));
}
const isActive=x=>x&&x.active!==false;
const activeTechs=()=>TECHS.filter(isActive);
const farmInfo=id=>FARMMAP.get(id)||DIRMAP.get(id)||{id,name:'#'+id,zone:'',tech:0};
function km(a,b){const r=Math.PI/180,dLa=(b.lat-a.lat)*r,dLo=(b.lng-a.lng)*r,h=Math.sin(dLa/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLo/2)**2;return 6371*2*Math.asin(Math.sqrt(h))}

/* ---------- Saisies de l'utilisateur (stockées sur l'appareil) ---------- */
let USER=[];
if(!store.LIVE)try{USER=JSON.parse(localStorage.getItem('rt-user-events')||'[]')||[]}catch(e){USER=[]}
const saveUser=()=>{if(store.LIVE)return;try{localStorage.setItem('rt-user-events',JSON.stringify(USER))}catch(e){}};
let GRANTS=null;
if(!store.LIVE)try{GRANTS=JSON.parse(localStorage.getItem('rt-grants')||'null')}catch(e){GRANTS=null}
if(!Array.isArray(GRANTS))GRANTS=store.LIVE?[]:[{id:'g1',tech:3,farm:2,from:TODAY-5,until:TODAY+9,status:'active',reason:'rempl',asked:TODAY-6},{id:'g2',tech:4,farm:1,from:null,until:null,status:'pending',reason:'renfort',asked:TODAY-1}];
const saveGrants=()=>{if(store.LIVE)return;try{localStorage.setItem('rt-grants',JSON.stringify(GRANTS))}catch(e){}};
const gState=g=>g.status==='active'&&g.until!=null&&g.until<TODAY?'expired':g.status;
const grantFor=(tech,farm)=>GRANTS.find(g=>g.tech===tech&&g.farm===farm&&gState(g)==='active');

/* ---------- Analyse : cycles, résultats d'IA, statuts ---------- */
let A={},IAINFO=new Map(),MCACHE=new Map();
const ORD={achat:-1,velage:0,controle:1,chaleur:1,transfert:1,ia:2,diag:3,avort:4,tarissement:4,reforme:5,vente:5,mort:5};
const EXITS=['reforme','vente','mort'];
function analyze(){
  const by=new Map();
  for(const e of BASE_EVENTS.concat(USER)){if(!by.has(e.cow))by.set(e.cow,[]);by.get(e.cow).push(e)}
  A={};IAINFO=new Map();MCACHE=new Map();
  for(const c of COWS){
    const evs=(by.get(c.id)||[]).slice().sort((a,b)=>a.date-b.date||ORD[a.type]-ORD[b.type]);
    const cycles=[];c.farm=c.farm0;let cur=(c.heifer||c.bought)?{calv:null,prev:null,parity:0,ias:[],other:[]}:null,last=null,k=0,reform=null;
    for(const e of evs){
      if(e.type==='velage'){if(cur){cur.end=e.date;cycles.push(cur)}k++;cur={calv:e.date,prev:last,parity:c.lact0+k,ias:[],other:[]};last=e.date}
      else if(EXITS.includes(e.type)||(e.type==='transfert'&&e.ext)){if(!reform)reform=e}
      else if(e.type==='transfert'){c.farm=e.to}
      else if(e.type==='achat'){}
      else if(cur){(e.type==='ia'?cur.ias:cur.other).push(e)}
    }
    if(cur){cur.end=null;cycles.push(cur)}
    for(const cy of cycles){
      cy.ias.forEach((ia,i)=>{
        const nd=i+1<cy.ias.length?cy.ias[i+1].date:(cy.end??Infinity);
        const btw=cy.other.filter(o=>o.date>ia.date&&o.date<nd);
        let res;
        if(btw.some(o=>o.type==='avort'||(o.type==='diag'&&o.res==='pleine')))res='pleine';
        else if(btw.some(o=>o.type==='diag'&&o.res==='vide'))res='vide';
        else if(i<cy.ias.length-1)res='vide';
        else if(cy.end!=null)res='pleine';
        else if(reform&&reform.date>ia.date)res='vide';
        else res=TODAY-ia.date<35?'attente':'nondiag';
        IAINFO.set(ia.id,{res,rank:i+1});
      });
    }
    A[c.id]={evs,cycles,reform};
    A[c.id].status=statusOf(c);
  }
}
function statusOf(c){
  const a=A[c.id];
  if(a.reform)return{k:'reform',date:a.reform.date,why:a.reform.type};
  const cy=a.cycles[a.cycles.length-1];
  if(!cy)return{k:'heifer',age:(TODAY-c.birth)/30.44};
  const ia=cy.ias[cy.ias.length-1];
  if(ia){
    const inf=IAINFO.get(ia.id);
    const ab=cy.other.some(o=>o.type==='avort'&&o.date>ia.date);
    if(inf.res==='pleine'&&!ab){const dried=cy.other.some(o=>o.type==='tarissement'&&o.date>ia.date);return{k:dried?'tarie':'gest',due:ia.date+282,ia,heifer:cy.calv===null}}
    if(inf.res==='attente')return{k:'insem',d:TODAY-ia.date,ia,rank:inf.rank};
    if(inf.res==='nondiag')return{k:'nondiag',d:TODAY-ia.date,ia,rank:inf.rank};
    return{k:'vide',fail:true,rank:inf.rank,calv:cy.calv,d:cy.calv!=null?TODAY-cy.calv:null};
  }
  if(cy.calv===null&&!c.heifer)return{k:'vide',calv:null,d:null,bought:c.boughtOn};
  if(cy.calv===null)return{k:'heifer',age:(TODAY-c.birth)/30.44};
  return{k:'vide',calv:cy.calv,d:TODAY-cy.calv};
}
function alertsOf(c){
  const s=A[c.id].status,out=[];
  if(s.k==='vide'){
    if(s.fail)out.push({k:'insem',txt:t('afterFail',s.rank),late:s.d!=null&&s.d>110});
    else if(s.d>=60)out.push({k:'insem',txt:t('postCalv',s.d),late:s.d>90});
  }
  if(s.k==='heifer'&&s.age>=15)out.push({k:'insem',txt:t('st_heifer')+' · '+t('ageM',Math.floor(s.age)),late:s.age>18});
  if(s.k==='insem'&&s.d>=18&&s.d<=24)out.push({k:'heat',txt:t('iaDays',s.rank,s.d)});
  if((s.k==='insem'&&s.d>=30)||s.k==='nondiag')out.push({k:'diag',txt:t('iaDays',s.rank,s.d),late:s.d>60});
  if(s.k==='gest'||s.k==='tarie'){const dd=s.due-TODAY;
    if(dd<=30)out.push({k:'calv',txt:t('dueOn',fmt(s.due)),late:dd<0});
    if(s.k==='gest'&&!s.heifer&&dd<=60)out.push({k:'dry',txt:t('dueOn',fmt(s.due)),late:dd<45});}
  return out;
}

/* ---------- Indicateurs ---------- */
function kpis({farms=null,tech=null},from,to){
  const inP=d=>d>=from&&d<=to,fs=farms?new Set(farms):null;
  let ia1n=0,ia1p=0,ian=0,iap=0,nia=0,c3n=0,c3=0,ab=0,ref=0,pop=0,el=0,det=0,prg=0;const lim=Math.min(to,TODAY-45);const iv1=[],ivf=[],ivv=[],age=[];
  for(const c of COWS){
    if(fs&&!fs.has(c.farm))continue;
    const a=A[c.id];
    if(!tech){if(!a.reform||a.reform.date>=from)pop++;if(a.reform&&inP(a.reform.date)&&a.reform.motif==='inf')ref++}
    for(const cy of a.cycles){
      if(!tech&&cy.calv!=null&&inP(cy.calv)){if(cy.prev!=null)ivv.push(cy.calv-cy.prev);if(cy.parity===1)age.push((cy.calv-c.birth)/30.44)}
      const i1=cy.ias[0];
      if(i1&&inP(i1.date)&&(!tech||i1.tech===tech)){c3n++;if(cy.ias.length>=3)c3++;if(!tech&&cy.calv!=null)iv1.push(i1.date-cy.calv)}
      for(const ia of cy.ias){
        if(!inP(ia.date)||(tech&&ia.tech!==tech))continue;
        const inf=IAINFO.get(ia.id);nia++;
        if(inf.res==='pleine'||inf.res==='vide'){ian++;
          if(inf.res==='pleine'){iap++;if(!tech&&cy.calv!=null)ivf.push(ia.date-cy.calv)}
          if(inf.rank===1){ia1n++;if(inf.res==='pleine')ia1p++}}
      }
      if(!tech)for(const o of cy.other)if(o.type==='avort'&&inP(o.date))ab++;
      if(!tech&&cy.calv!=null){const e0=cy.calv+60,pIA=cy.ias.find(i=>IAINFO.get(i.id).res==='pleine');
        const stop=Math.min(pIA?pIA.date:Infinity,cy.end??Infinity,a.reform?a.reform.date:Infinity);
        for(let q=from;q+20<=lim;q+=21){if(e0>q||stop<q)continue;el++;if(cy.ias.some(i=>i.date>=q&&i.date<=q+20))det++;if(pIA&&pIA.date>=q&&pIA.date<=q+20)prg++}}
    }
  }
  const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null,pct=(a,b)=>b?a/b*100:null;
  return{tria1:pct(ia1p,ia1n),n_tria1:ia1n,trall:pct(iap,ian),n_trall:ian,iaf:iap?ian/iap:null,n_iaf:iap,p3:pct(c3,c3n),n_p3:c3n,
    ivia1:mean(iv1),n_ivia1:iv1.length,p90:pct(iv1.filter(x=>x>90).length,iv1.length),n_p90:iv1.length,iviaf:mean(ivf),n_iviaf:ivf.length,
    ivv:mean(ivv),n_ivv:ivv.length,age1:mean(age),n_age1:age.length,avort:pct(ab,iap),n_avort:iap,refinf:pct(ref,pop),n_refinf:pop,nia,n_nia:nia,tgest:pct(prg,el),n_tgest:el,tdet:pct(det,el),n_tdet:el};
}
const KDEF={
  tgest:{u:'%',t:20,dir:1,d:0},tdet:{u:'%',t:50,dir:1,d:0},
  tria1:{u:'%',t:50,dir:1,d:0},trall:{u:'%',t:45,dir:1,d:0},iaf:{u:'',t:1.6,dir:-1,d:2},p3:{u:'%',t:15,dir:-1,d:0},
  ivia1:{u:'j',t:80,lo:60,dir:-1,d:0},iviaf:{u:'j',t:110,dir:-1,d:0},ivv:{u:'j',t:400,dir:-1,d:0},p90:{u:'%',t:15,dir:-1,d:0},
  age1:{u:'mois',t:27,lo:24,dir:-1,d:1},avort:{u:'%',t:5,dir:-1,d:1},refinf:{u:'%',t:8,dir:-1,d:1},nia:{u:'',d:0}};
function grade(k,v){const d=KDEF[k];if(v==null||d.t==null)return'na';
  if(d.dir>0)return v>=d.t?'good':v>=d.t*.88?'warn':'bad';
  if(d.lo!=null&&v<d.lo)return'warn';return v<=d.t?'good':v<=d.t*1.12?'warn':'bad'}
const unit=u=>u==='j'?t('u_j'):u==='mois'?t('u_mois'):u;
function objText(k){const d=KDEF[k];if(d.t==null)return'';const tv=nf(d.t,d.d===2?1:0),u=d.u==='%'?' %':' '+unit(d.u);
  return t('obj')+' '+(d.dir>0?'≥ '+tv:d.lo!=null?d.lo+'–'+tv:'≤ '+tv)+(d.u?u:'')}
function gauge(k,v){const d=KDEF[k];if(d.t==null||v==null)return'';const max=d.u==='%'&&d.dir>0?100:d.t*1.6;
  return `<div class="gauge"><b style="width:${(Math.min(v/max,1)*100).toFixed(1)}%"></b><i style="inset-inline-start:${(d.t/max*100).toFixed(1)}%"></i></div>`}
function tile(k,K){const v=K[k],d=KDEF[k];
  return `<div class="tile g-${grade(k,v)}"><div class="tile-top"><span class="ti">${ico(KICON[k])}</span><span class="tl">${t('k_'+k)}</span></div><div class="tv">${nf(v,d.d)}${v!=null&&d.u?`<span class="tu">${d.u==='%'?'%':unit(d.u)}</span>`:''}</div>${gauge(k,v)}<div class="tm">${objText(k)}${objText(k)?' · ':''}n = ${K['n_'+k]}</div></div>`}
function hero(K,tech){const r=52,c=2*Math.PI*r,f=Math.max(0,Math.min(K.tria1||0,100))/100;
  const st=tech?[[nf(K.trall,0)+' %',t('k_trall')],[nf(K.iaf,2),t('k_iaf')],[K.nia,t('k_nia')]]:[[nf(K.tgest,0)+' %',t('k_tgest')],[nf(K.ivv,0)+' '+t('u_j'),t('k_ivv')],[nf(K.iaf,2),t('k_iaf')]];
  return `<div class="hero"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--on-hero)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}"/></svg><div class="rv"><div><b>${nf(K.tria1,0)}<small> %</small></b><span>${t('k_tria1')}</span></div></div></div><div class="hero-stats">${st.map(([v,l])=>`<div class="hs"><b>${v}</b><span>${l}</span></div>`).join('')}</div></div>`}
function gchip(k,v){const d=KDEF[k];return `<span class="chip ${grade(k,v)}">${nf(v,d.d)}${v!=null&&d.u==='%'?' %':v!=null&&d.u?' '+unit(d.u):''}</span>`}

/* ---------- Profils et droits ---------- */
let role={type:'admin'};
if(!store.LIVE)try{const r=JSON.parse(localStorage.getItem('rt-role')||'null');if(r&&r.type)role=r}catch(e){}
let ME='';
let periodDays=365;
try{periodDays=+localStorage.getItem('rt-period')||365}catch(e){}
const range=()=>[TODAY-periodDays+1,TODAY];
function visFarms(){if(role.type==='nutri')return FARMS.filter(f=>nutriOk(role.id,f.id));if(role.type==='tech')return FARMS.filter(f=>f.tech===role.id||grantFor(role.id,f.id));if(role.type==='farm')return FARMS.filter(f=>f.id===role.id);return FARMS}
const canFarm=id=>visFarms().some(f=>f.id===id);
const activeCows=fid=>COWS.filter(c=>c.farm===fid&&!A[c.id].reform);

/* ---------- Icônes ---------- */
const P={
 cow:'<path d="M6 5.6C5.2 4.2 4 3.6 3.2 4"/><path d="M18 5.6c.8-1.4 2-2 2.8-1.6"/><path d="M6.8 8.2 3 9.4l3.7 1.4"/><path d="M17.2 8.2 21 9.4l-3.7 1.4"/><path d="M7.7 13.4 7 7.4Q12 4.8 17 7.4l-.7 6"/><rect x="6.8" y="13" width="10.4" height="7.4" rx="3.7"/><circle cx="10" cy="16.7" r=".7" fill="currentColor"/><circle cx="14" cy="16.7" r=".7" fill="currentColor"/><circle cx="9.9" cy="10" r=".6" fill="currentColor"/><circle cx="14.1" cy="10" r=".6" fill="currentColor"/>',
 syringe:'<path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/>',
 steth:'<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
 baby:'<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
 flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 drop:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
 alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
 farm:'<path d="M3 21V10l9-6 9 6v11"/><path d="M9 21v-6h6v6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.8c1.8.8 3 2.6 3.5 5.2"/>',
 chart:'<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-8"/><path d="M22 20H2"/>',
 todo:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 2 2 4-4"/><path d="M8 16h8"/>',
 plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8"/><path d="M8 12h8"/>',
 trend:'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
 login:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/>',
 tag:'<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r=".6" fill="currentColor"/>',
 cross:'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
 key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
 sms:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 milk:'<path d="M8 2h8"/><path d="M9 2v2.8a4 4 0 0 1-.7 2.2l-.6.9A4 4 0 0 0 7 10.2V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.8a4 4 0 0 0-.7-2.3l-.6-.9A4 4 0 0 1 15 4.8V2"/><path d="M7 15a6.5 6.5 0 0 1 5 0 6.5 6.5 0 0 0 5 0"/>',
 flask:'<path d="M10 2v7.5L4.2 19.2A1.5 1.5 0 0 0 5.5 21.5h13a1.5 1.5 0 0 0 1.3-2.3L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
 feed:'<path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z"/>',
 copy:'<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
};
const ico=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const IC={dash:ico('chart'),farms:ico('farm'),techs:ico('users'),todo:ico('todo'),entry:ico('plus'),perf:ico('trend'),inv:ico('layers'),bell:ico('bell'),milk:ico('milk'),key:ico('key'),feed:ico('feed')};
const KICON={tgest:'heart',tdet:'flame',tria1:'target',trall:'syringe',iaf:'repeat',p3:'layers',ivia1:'clock',iviaf:'hourglass',ivv:'calendar',p90:'alert',age1:'baby',avort:'alert',refinf:'logout',nia:'syringe'};
const EICON={ia:'syringe',diag:'steth',velage:'baby',chaleur:'flame',avort:'alert',tarissement:'drop',reforme:'logout',achat:'login',vente:'tag',mort:'cross',transfert:'truck',controle:'milk'};
const AICON={insem:'syringe',heat:'flame',diag:'steth',calv:'baby',dry:'drop'};
const CHEV='<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>';

/* ---------- Routage ---------- */
function navItems(){
  if(role.type==='admin')return[['tableau','nav_home','dash'],['elevages','nav_farms','farms'],['saisie','nav_entry','entry'],['lait','nav_milk','milk'],['techniciens','nav_techs','techs']];
  if(role.type==='tech')return[['a-faire','nav_todo','todo'],['elevages','nav_farms','farms'],['saisie','nav_entry','entry'],['lait','nav_milk','milk'],['technicien-'+role.id,'nav_perf','perf']];
  if(role.type==='nutri')return[['nutri','nav_farms','farms'],['lait','nav_milk','milk'],['nutrition','nu_short','key']];
  return[['elevage-'+role.id,'nav_herd','farms'],['inventaire','nav_inv','inv'],['saisie','nav_entry','entry'],['lait-'+role.id,'nav_milk','milk'],['a-faire','nav_todo','todo']];
}
const homeRoute=()=>navItems()[0][0];
let READY=false;
function route(){
  if(!READY)return;
  let h=(location.hash||'').replace('#','');if(!h)h=homeRoute();
  const m=h.match(/^([a-z-]+?)(?:-(\d+))?$/);const name=m?m[1]:h,id=m&&m[2]?+m[2]:null;
  let html;
  if(role.type==='nutri'&&!['nutri','lait','vache','alimentation','aliment','ration','nutrition'].includes(name)){location.replace('#'+homeRoute());return}
  if(name==='tableau'&&role.type==='admin')html=vDash();
  else if(name==='elevages'&&role.type!=='farm')html=vFarms();
  else if(name==='elevage'&&id&&canFarm(id))html=vFarm(id);
  else if(name==='vache'&&id&&COWMAP.has(id)&&canFarm(COWMAP.get(id).farm))html=vCow(id);
  else if(name==='techniciens'&&role.type==='admin')html=vTechs();
  else if(name==='technicien'&&id&&(role.type==='admin'||(role.type==='tech'&&role.id===id)))html=vTech(id);
  else if(name==='a-faire')html=vTodo();
  else if(name==='alertes')html=vAlerts();
  else if(name==='inventaire'&&(!id||canFarm(id)))html=vInv(id);
  else if(name==='rapport-inventaire'&&(!id||canFarm(id)))html=vReport(id);
  else if(name==='acces'&&role.type==='admin')html=vAccess();
  else if(name==='carte')html=vMap();
  else if(name==='lait'&&(!id||canFarm(id)))html=vMilk(id);
  else if(name==='fiche-elevage'&&role.type==='admin'&&(!id||FARMMAP.has(id)))html=vFarmForm(id);
  else if(name==='fiche-technicien'&&role.type==='admin'&&(!id||TECHMAP.has(id)))html=vTechForm(id);
  else if(name==='retrait-technicien'&&role.type==='admin'&&id&&isActive(TECHMAP.get(id)))html=vRetire(id);
  else if(name==='controle'&&id&&canFarm(id))html=vControl(id);
  else if(name==='livraison'&&id&&canFarm(id))html=vDeliv(id);
  else if(name==='alimentation'&&id&&canFarm(id))html=vAlim(id);
  else if(name==='aliment'&&id&&canFarm(id)&&canEditStock(id))html=vFeedForm(id);
  else if(name==='ration'&&id&&canFarm(id)&&canEditRation(id))html=vRationForm(id);
  else if(name==='nutrition'&&role.type!=='tech')html=vNutrition();
  else if(name==='nutri'&&role.type==='nutri')html=vNutriHome();
  else if(name==='fiche-conseiller'&&role.type==='admin'&&(!id||ADVISORS.some(a=>a.id===id)))html=vAdvForm(id);
  else if(name==='saisie')html=vEntry(id&&COWMAP.has(id)&&canFarm(COWMAP.get(id).farm)?id:null);
  else{location.replace('#'+homeRoute());return}
  document.getElementById('main').innerHTML='<div class="wrap">'+syncBanner()+html+'</div>';
  const top=navItems().map(x=>x[0]);
  document.getElementById('bellbtn').classList.toggle('on',name==='alertes');renderKey();document.getElementById('keybtn').classList.toggle('on',name==='acces');
  document.getElementById('nav').innerHTML='<div class="tabs-in">'+navItems().map(([r,l,ic])=>{
    const on=h===r||(r==='elevages'&&(name==='elevage'||name==='vache'||name==='fiche-elevage'))||(r==='inventaire'&&name==='rapport-inventaire')||(r==='techniciens'&&['technicien','fiche-technicien','retrait-technicien'].includes(name))||(r.startsWith('saisie')&&name==='saisie')||(role.type==='farm'&&r===top[0]&&name==='vache')||(r.startsWith('lait')&&['lait','controle','livraison'].includes(name))||(r==='nutri'&&['alimentation','aliment','ration','vache'].includes(name))||(r==='nutrition'&&name==='fiche-conseiller');
    return `<a class="tab${on?' on':''}${r.startsWith('saisie')?' fab':''}" href="#${r}"${on?' aria-current="page"':''}>${`<span class="pill">${IC[ic]}</span>`}<span>${t(l)}</span></a>`}).join('')+'</div>';
  if(name==='saisie')bindEntry();
  if(name==='elevages')bindSort();
  if(name==='alertes')bindAlerts();
  if(name==='inventaire')bindInv(id);
  if(name==='rapport-inventaire')bindReport();
  if(name==='acces')bindAccess();
  if(name==='carte')bindMap();
  if(name==='elevages'&&role.type==='tech')bindReq();
  if(name==='vache')bindExport(id);
  if(name==='lait'&&(id||visFarms().length===1))bindMilk(id||visFarms()[0].id);
  if(name==='controle')bindControl(id);
  if(name==='fiche-elevage')bindFarmForm(id);
  if(name==='fiche-technicien')bindTechForm(id);
  if(name==='retrait-technicien')bindRetire(id);
  if(name==='livraison')bindDeliv(id);
  if(name==='aliment')bindFeedForm(id);
  if(name==='ration')bindRationForm(id);
  if(name==='nutrition')bindNutrition();
  if(name==='fiche-conseiller')bindAdvForm(id);
  window.scrollTo(0,0);
}

/* ---------- Composants ---------- */
function monthlyChart(filter){
  const pts=[];const now=new Date(TODAY*864e5);let y=now.getUTCFullYear(),mo=now.getUTCMonth();
  for(let i=13;i>=2;i--){let mm=mo-i,yy=y;while(mm<0){mm+=12;yy--}
    const from=Date.UTC(yy,mm,1)/864e5,to=Date.UTC(yy,mm+1,1)/864e5-1;const K=kpis(filter,from,to);pts.push({m:mm,v:K.tria1,n:K.n_tria1})}
  const W=640,H=210,L=38,Rr=12,T=14,B=28,ymax=80,x=i=>L+i*(W-L-Rr)/11,yv=v=>T+(1-v/ymax)*(H-T-B);
  let g='';for(const v of [0,20,40,60,80]){g+=`<line x1="${L}" x2="${W-Rr}" y1="${yv(v)}" y2="${yv(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L-6}" y="${yv(v)+4}" text-anchor="end">${v} %</text>`}
  g+=`<line x1="${L}" x2="${W-Rr}" y1="${yv(50)}" y2="${yv(50)}" stroke="var(--good)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W-Rr}" y="${yv(50)-6}" text-anchor="end" style="fill:var(--good)">${t('obj')} 50 %</text>`;
  const ok=pts.map((p,i)=>({...p,i})).filter(p=>p.v!=null&&p.n>=3);
  if(ok.length>1){const d=ok.map((p,j)=>(j?'L':'M')+x(p.i).toFixed(1)+' '+yv(Math.min(p.v,ymax)).toFixed(1)).join(' ');
    g+=`<path d="${d} L${x(ok[ok.length-1].i).toFixed(1)} ${yv(0)} L${x(ok[0].i).toFixed(1)} ${yv(0)} Z" fill="var(--accent)" opacity=".1"/><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>`}
  ok.forEach((p,j)=>{const last=j===ok.length-1;g+=`<circle cx="${x(p.i)}" cy="${yv(Math.min(p.v,ymax))}" r="${last?4.5:3}" fill="${last?'var(--accent)':'var(--surface)'}" stroke="var(--accent)" stroke-width="2"><title>${nf(p.v,0)} % · n = ${p.n}</title></circle>`;
    if(last)g+=`<text x="${x(p.i)}" y="${yv(Math.min(p.v,ymax))-10}" text-anchor="end" style="fill:var(--ink);font-weight:600">${nf(p.v,0)} %</text>`});
  pts.forEach((p,i)=>{g+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${MONTHS[lang][p.m]}</text>`});
  return `<section><div class="sec-h"><h2>${t('monthly')}</h2></div><div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('monthly')}">${g}</svg></div><span class="note">${t('monthNote')}</span></section>`;
}
function statusLabel(s){return s.k==='reform'?t(s.why==='reforme'?'st_reform':'st_'+s.why):t('st_'+s.k)}
function statusChip(s){const cls={gest:'good',tarie:'good',insem:'info',nondiag:'warn',vide:'warn',heifer:'',reform:''}[s.k];return `<span class="chip ${cls}">${statusLabel(s)}</span>`}
function statusDetail(s){
  if(s.k==='gest'||s.k==='tarie')return t('dueOn',fmt(s.due));
  if(s.k==='insem'||s.k==='nondiag')return t('iaDays',s.rank,s.d);
  if(s.k==='vide')return s.fail?t('afterFail',s.rank):s.d==null?t('boughtOn',fmt(s.bought||TODAY)):t('postCalv',s.d);
  if(s.k==='heifer')return t('ageM',Math.floor(s.age));
  if(s.k==='reform')return fmt(s.date);return'';
}
const CATS=['gest','tar','ins','vi','vw','hr','hy'];
const CATCOL={gest:'var(--s-gest)',tar:'var(--s-tarie)',ins:'var(--s-insem)',vi:'var(--s-vide)',vw:'var(--s-heifer)',hr:'var(--warn)',hy:'var(--muted)'};
const CATICO={gest:'heart',tar:'drop',ins:'syringe',vi:'cow',vw:'clock',hr:'baby',hy:'baby'};
function catOf(c){const s=A[c.id].status;
  if(s.k==='reform')return null;if(s.k==='gest')return'gest';if(s.k==='tarie')return'tar';if(s.k==='insem'||s.k==='nondiag')return'ins';
  if(s.k==='heifer')return s.age>=15?'hr':'hy';
  if(s.k==='vide')return(s.fail||s.d==null||s.d>=60)?'vi':'vw';return null}
function countCats(fids){const N={};CATS.forEach(k=>N[k]=[]);for(const c of COWS){if(!fids.includes(c.farm))continue;const k=catOf(c);if(k)N[k].push(c)}return N}
function herdBar(fids,link){
  const N=countCats(fids),tot=CATS.reduce((a,k)=>a+N[k].length,0)||1;
  return `<section><div class="sec-h"><h2>${t('herdStatus')}</h2><a class="back" href="#${link}">${t('inv_open')} ${CHEV}</a></div><div class="statusbar">${CATS.map(k=>N[k].length?`<span style="width:${N[k].length/tot*100}%;background:${CATCOL[k]}" title="${t('cat_'+k)} : ${N[k].length}"></span>`:'').join('')}</div>
  <div class="legend">${CATS.map(k=>`<span><i style="background:${CATCOL[k]}"></i>${t('cat_'+k)} <b class="num">${N[k].length}</b></span>`).join('')}</div></section>`;
}
function vInv(fid){
  const farms=visFarms(),f=fid?FARMMAP.get(fid):(farms.length===1?farms[0]:null),fids=f?[f.id]:farms.map(x=>x.id);
  const N=countCats(fids),tot=CATS.reduce((a,k)=>a+N[k].length,0),pc=x=>tot?Math.round(x/tot*100):0;
  const preg=N.gest.length+N.tar.length,vides=N.vi.length+N.vw.length,heif=N.hr.length+N.hy.length;
  const sel=farms.length>1?`<div class="field" style="max-width:420px"><label for="inv-farm">${t('f_farm')}</label><select id="inv-farm"><option value="">${t('inv_all')}</option>${farms.map(x=>`<option value="${x.id}"${f&&x.id===f.id?' selected':''}>${esc(x.name)} · ${esc(x.breeder)}</option>`).join('')}</select></div>`:'';
  const many=!f;
  const cats=CATS.map(k=>{const L=N[k],w=tot?L.length/tot*100:0;
    return `<details class="cat"><summary><span class="ti" style="color:${CATCOL[k]}">${ico(CATICO[k])}</span><div class="li-main"><span class="li-t" style="white-space:normal">${t('cat_'+k)}</span><div class="gauge"><b style="width:${w.toFixed(1)}%;background:${CATCOL[k]}"></b></div></div><div class="cat-n"><b class="num">${L.length}</b><span class="note">${Math.round(w)} %</span></div></summary>
    <div class="list">${L.length?L.slice(0,40).map(c=>`<a class="li" href="#vache-${c.id}"><div class="li-main"><span class="li-t num">${esc(c.num)}</span><span class="li-s">${many?esc(FARMMAP.get(c.farm).name)+' · ':''}${esc(statusDetail(A[c.id].status))}</span></div>${CHEV}</a>`).join('')+(L.length>40?`<div class="empty">${t('m_more',L.length-40)}</div>`:''):`<div class="empty">${t('nothing')}</div>`}</div></details>`}).join('');
  let table='';
  if(many){const rows=farms.map(x=>{const n=countCats([x.id]);const tt=CATS.reduce((a,k)=>a+n[k].length,0);return{x,n,tt}});
    table=`<section><h2>${t('inv_byfarm')}</h2><div class="tablewrap"><table><thead><tr><th>${t('f_farm')}</th><th class="n">${t('total')}</th>${CATS.map(k=>`<th class="n" title="${t('cat_'+k)}"><span class="hdot" style="background:${CATCOL[k]}"></span>${t('cat_'+k).split(/[ ,(]/)[0]}</th>`).join('')}<th class="n">${t('pctPreg')}</th></tr></thead><tbody>
    ${rows.map(({x,n,tt})=>`<tr class="link" onclick="location.hash='inventaire-${x.id}'"><td><a href="#inventaire-${x.id}" style="font-weight:600">${esc(x.name)}</a></td><td class="n"><b>${tt}</b></td>${CATS.map(k=>`<td class="n">${n[k].length||'·'}</td>`).join('')}<td class="n">${tt?Math.round((n.gest.length+n.tar.length)/tt*100):0} %</td></tr>`).join('')}
    <tr class="tot"><td>${t('total')}</td><td class="n">${tot}</td>${CATS.map(k=>`<td class="n">${N[k].length}</td>`).join('')}<td class="n">${pc(preg)} %</td></tr></tbody></table></div></section>`}
  return `${f&&role.type!=='farm'?`<a class="back" href="#elevage-${f.id}">${lang==='ar'?'→':'←'} ${esc(f.name)}</a>`:''}
  <div class="head"><span class="eyebrow">${t('inv_at',fmt(TODAY))}</span><h1>${t('inv_title')}</h1><span class="sub">${f?esc(f.name)+' · '+esc(f.breeder):t('inv_all')+' · '+farms.length}</span></div>
  ${sel}
  <div class="summary four"><div class="sum"><span class="ti">${ico('cow')}</span><b>${tot}</b><span>${t('inv_total')}</span></div>
  <div class="sum k-gest"><span class="ti">${ico('heart')}</span><b>${preg}</b><span>${t('inv_preg')} · ${t('ofHerd',pc(preg))}</span></div>
  <div class="sum k-vide"><span class="ti">${ico('cow')}</span><b>${vides}</b><span>${t('inv_vides')} · ${t('ofHerd',pc(vides))}</span></div>
  <div class="sum k-heif"><span class="ti">${ico('baby')}</span><b>${heif}</b><span>${t('inv_heif')}</span></div></div>
  ${herdBarOnly(N,tot)}
  <section><h2>${t('inv_cats')}</h2><div class="card cats">${cats}</div></section>
  ${table}
  <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="#rapport-inventaire${f?'-'+f.id:''}">${ico('copy')} ${t('inv_pdf')}</a><button class="btn ghost" type="button" id="inv-csv">${ico('copy')} ${t('inv_csv')}</button></div>
  <p class="note" style="margin:0">${t('inv_note')}</p>`;
}
function herdBarOnly(N,tot){return `<div class="statusbar" style="height:18px">${CATS.map(k=>N[k].length?`<span style="width:${N[k].length/(tot||1)*100}%;background:${CATCOL[k]}" title="${t('cat_'+k)} : ${N[k].length}"></span>`:'').join('')}</div>`}
function invCSV(fid){
  const farms=visFarms(),f=fid?FARMMAP.get(fid):(farms.length===1?farms[0]:null),q=v=>{v=String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  let rows;
  if(f){rows=[[t('f_cow'),t('breed'),t('inv_cats'),'Détail']];for(const c of COWS){if(c.farm!==f.id)continue;const k=catOf(c);if(k)rows.push([c.num,c.breed,t('cat_'+k),statusDetail(A[c.id].status)])}}
  else{rows=[[t('f_farm'),t('breeder'),t('total')].concat(CATS.map(k=>t('cat_'+k)),[t('pctPreg')])];
    for(const x of farms){const n=countCats([x.id]),tt=CATS.reduce((a,k)=>a+n[k].length,0);rows.push([x.name,x.breeder,tt].concat(CATS.map(k=>n[k].length),[tt?Math.round((n.gest.length+n.tar.length)/tt*100):0]))}}
  return '﻿'+rows.map(r=>r.map(q).join(';')).join('\r\n');
}
/* ----- Inventaire imprimable (PDF) ----- */
function ageTxt(c){const m=Math.floor((TODAY-c.birth)/30.44);return m<24?t('ageM',m):t('rp_years',nf(m/12,1))}
function rpFarm(f){
  const N=countCats([f.id]),tot=CATS.reduce((a,k)=>a+N[k].length,0);
  const rows=CATS.flatMap(k=>N[k].slice().sort((a,b)=>a.num.localeCompare(b.num)).map(c=>({c,k})));
  return `<section class="rp-farm"><div class="rp-h"><div><h2>${esc(f.name)}</h2><div class="rp-sub">${t('breeder')} : ${esc(f.breeder)}${f.commune?' · '+esc(f.commune):''}${f.zone?' · '+esc(f.zone):''} · ${t('mainTech')} : ${esc((TECHMAP.get(f.tech)||{name:'—'}).name)}</div></div><div class="rp-tot"><b>${tot}</b><span>${t('inv_total')}</span></div></div>
  <div class="rp-sum">${CATS.map(k=>`<div><span><i style="background:${CATCOL[k]}"></i>${t('cs_'+k)}</span><b>${N[k].length}</b></div>`).join('')}</div>
  <table class="rp-t"><thead><tr><th>#</th><th>${t('f_cow')}</th><th>${t('breed')}</th><th>${t('rp_age')}</th><th>${t('ml_rank')}</th><th>${t('rp_cat')}</th><th>${t('rp_detail')}</th><th>${t('rp_lastCalv')}</th><th>${t('rp_due')}</th><th>${t('rp_milk')}</th></tr></thead><tbody>
  ${rows.map(({c,k},i)=>{const a=A[c.id],s=a.status,cy=a.cycles[a.cycles.length-1],L=inMilkNow(c),lt=L&&L.tests[L.tests.length-1];
    return `<tr><td>${i+1}</td><td class="num"><b>${esc(c.num)}</b></td><td>${esc(c.breed)}</td><td>${ageTxt(c)}</td><td>${cy&&cy.calv!=null?cy.parity:0}</td><td><i style="background:${CATCOL[k]}"></i>${t('cs_'+k)}</td><td>${s.due?'':esc(statusDetail(s))}</td><td>${cy&&cy.calv!=null?fmt(cy.calv):'—'}</td><td>${s.due?fmt(s.due):'—'}</td><td>${lt&&TODAY-lt.date<=60?nf(lt.kg,1):'—'}</td></tr>`}).join('')||`<tr><td colspan="10">${t('nothing')}</td></tr>`}</tbody></table></section>`}
function vReport(fid){
  const farms=visFarms(),one=fid?FARMMAP.get(fid):(farms.length===1?farms[0]:null),list=one?[one]:farms;
  const N=countCats(list.map(f=>f.id)),tot=CATS.reduce((a,k)=>a+N[k].length,0);
  const recap=one?'':`<section class="rp-recap"><h2>${t('rp_summary')} · ${list.length} ${t('nav_farms').toLowerCase()} · ${tot} ${t('cows')}</h2><table class="rp-t"><thead><tr><th>${t('f_farm')}</th><th>${t('breeder')}</th><th>${t('total')}</th>${CATS.map(k=>`<th>${t('cs_'+k)}</th>`).join('')}</tr></thead><tbody>
    ${list.map(f=>{const n=countCats([f.id]);return `<tr><td><b>${esc(f.name)}</b></td><td>${esc(f.breeder)}</td><td><b>${CATS.reduce((a,k)=>a+n[k].length,0)}</b></td>${CATS.map(k=>`<td>${n[k].length||'·'}</td>`).join('')}</tr>`}).join('')}
    <tr class="tot"><td colspan="2">${t('total')}</td><td>${tot}</td>${CATS.map(k=>`<td>${N[k].length}</td>`).join('')}</tr></tbody></table></section>`;
  return `<div class="noprint" style="display:flex;flex-direction:column;gap:10px"><a class="back" href="#inventaire${fid?'-'+fid:''}">${lang==='ar'?'→':'←'} ${t('inv_title')}</a>
    <button class="btn" type="button" id="rp-print">${ico('copy')} ${t('rp_print')}</button><span class="note">${t('rp_how')}</span></div>
  <div class="report"><div class="rp-top"><div><span class="rp-logo">${ico('cow')}</span><b>${t('app')}</b></div><div class="rp-date">${t('inv_at',fmt(TODAY))}</div></div>
    <h1>${t('rp_title')}${one?' · '+esc(one.name):' · '+t('inv_all')}</h1>
    ${recap}${list.map(rpFarm).join('')}
    <div class="rp-foot"><span>${t('rp_edited',fmt(TODAY))}${store.LIVE&&ME?' · '+esc(ME):''}</span><span>${t('rp_sign')} : ____________________</span></div><p class="rp-note">${t('inv_note')}</p></div>`}
function bindReport(){const b=document.getElementById('rp-print');if(b)b.onclick=()=>{try{window.print()}catch(e){toast(t('exp_fail'))}}}
function bindInv(fid){
  const s=document.getElementById('inv-farm');if(s)s.onchange=()=>{location.hash=s.value?'inventaire-'+s.value:'inventaire'};
  const b=document.getElementById('inv-csv');if(b)b.onclick=()=>offerFile('inventaire-'+(fid?'elevage-'+fid:'centre')+'-'+ymd(TODAY)+'.csv',invCSV(fid));
}
function alertGroups(fids,limit){
  const G={insem:[],heat:[],diag:[],calv:[],dry:[]};
  for(const c of COWS){if(!fids.includes(c.farm)||A[c.id].reform)continue;for(const a of alertsOf(c))G[a.k].push({c,a})}
  const many=fids.length>1;
  return Object.keys(G).map(k=>{const L=G[k].sort((x,y)=>(y.a.late?1:0)-(x.a.late?1:0));
    const shown=limit?L.slice(0,limit):L;
    return `<div class="groups-i"><div class="gh k-${k}"><span class="ti">${ico(AICON[k])}</span>${t('a_'+k)} <span class="count">${L.length}</span></div><div class="card list" style="margin-top:8px">${shown.length?shown.map(({c,a})=>`<a class="li" href="#vache-${c.id}"><span class="av ${A[c.id].status.k}">${ico('cow')}</span><div class="li-main"><span class="li-t num">${esc(c.num)}</span><span class="li-s">${many?esc(FARMMAP.get(c.farm).name)+' · ':''}${esc(a.txt)}</span></div><div class="li-end">${a.late?`<span class="chip bad">${t('late')}</span>`:''}${CHEV}</div></a>`).join(''):`<div class="empty">${t('nothing')}</div>`}${limit&&L.length>limit?`<a class="li" href="#a-faire"><span class="li-main" style="color:var(--accent);font-weight:600">${t('openAll')} (${L.length})</span>${CHEV}</a>`:''}</div></div>`}).join('');
}
const KORDER=['tgest','tdet','tria1','trall','iaf','p3','ivia1','iviaf','ivv','p90','age1','avort','refinf'];

/* ---------- Vues ---------- */
const GART=`<svg class="g-art" viewBox="0 0 190 131" aria-hidden="true"><defs><clipPath id="gcow"><path d="M60 300C60 270 90 255 130 255L400 255C425 255 438 240 452 222L462 205L470 226C490 222 510 232 522 250L552 290C560 304 552 318 536 318L506 315C492 315 484 324 478 338L466 368C458 388 444 396 426 396L420 456L426 560L394 560L386 466C330 478 220 478 160 466L146 560L114 560L110 456C82 436 66 400 62 360L46 440L34 440L52 330Z"/></clipPath></defs><circle class="sun" cx="150" cy="34" r="18" fill="#FFE6A3"/><path d="M0 92Q50 70 100 84T190 76V131H0Z" fill="rgba(255,255,255,.22)"/><path d="M0 110Q60 94 120 106T190 102V131H0Z" fill="rgba(255,255,255,.32)"/><g transform="translate(30 6) scale(.18)"><g clip-path="url(#gcow)"><rect x="0" y="180" width="600" height="400" fill="#FFFDF8"/><ellipse cx="190" cy="320" rx="70" ry="50" fill="#1F4A3A"/><ellipse cx="330" cy="400" rx="55" ry="44" fill="#1F4A3A"/><ellipse cx="470" cy="240" rx="30" ry="22" fill="#1F4A3A"/></g><circle cx="500" cy="262" r="9" fill="#1F4A3A"/><ellipse cx="540" cy="306" rx="16" ry="11" fill="#F2B8A8"/></g><g transform="translate(118 64) scale(.1)"><path d="M60 300C60 270 90 255 130 255L400 255C425 255 438 240 452 222L462 205L470 226C490 222 510 232 522 250L552 290C560 304 552 318 536 318L506 315C492 315 484 324 478 338L466 368C458 388 444 396 426 396L420 456L426 560L394 560L386 466C330 478 220 478 160 466L146 560L114 560L110 456C82 436 66 400 62 360L46 440L34 440L52 330Z" fill="#7A3D12"/></g></svg>`;
function greet(title,sub){return `<div class="greet"><div class="g-txt"><span class="g-hi">${t('hello')} · ${fmt(TODAY)}</span><h1>${title}</h1><span class="g-sub">${sub}</span></div>${GART}</div>`}
function vDash(){
  const fids=FARMS.map(f=>f.id),[from,to]=range(),K=kpis({},from,to);
  const nc=COWS.filter(c=>!A[c.id].reform).length;
  const per=FARMS.map(f=>({f,K:kpis({farms:[f.id]},from,to)})).filter(x=>x.K.n_tria1>=8).sort((a,b)=>a.K.tria1-b.K.tria1).slice(0,5);
  const cnt={insem:0,diag:0,calv:0};for(const c of COWS){if(A[c.id].reform)continue;for(const a of alertsOf(c))if(cnt[a.k]!=null)cnt[a.k]++}
  return `${greet(t('all'),t('farmsN',FARMS.length,nc,TECHS.length)+' · '+t('p'+(periodDays===365?12:periodDays===180?6:3)))}${store.LIVE?'':`<span class="note" style="margin:-10px 0 0">${t('mockFull')}</span>`}
  ${hero(K)}
  <div class="summary">${['insem','diag','calv'].map(k=>`<a class="sum k-${k}" href="#a-faire"><span class="ti">${ico(AICON[k])}</span><b>${cnt[k]}</b><span>${t('a_'+k)}</span></a>`).join('')}</div>
  ${nutriBanner()}${milkCard(fids,'lait')}
  <a class="btn ghost" href="#carte" style="align-self:flex-start">${ico('pin')} ${t('map_open')}</a>
  <section><h2>${t('indicators')}</h2><div class="tiles">${KORDER.map(k=>tile(k,K)).join('')}</div><p class="note" style="margin:0">${t('kn_tgest')}</p></section>
  ${monthlyChart({})}
  ${herdBar(fids,'inventaire')}
  <section><h2>${t('mvt')}</h2>${mvtSummary(movements(null,from,to).filter(x=>x.e.type!=='transfert'))}</section>
  <section><div class="sec-h"><h2>${t('watch')}</h2></div><span class="note">${t('watchNote')}</span><div class="card list">${per.map(({f,K})=>`<a class="li" href="#elevage-${f.id}"><span class="av ${grade('tria1',K.tria1)}">${ico('farm')}</span><div class="li-main"><span class="li-t">${esc(f.name)}</span><span class="li-s">${esc(f.breeder)} · ${esc(TECHMAP.get(f.tech).name)}</span></div><div class="li-end">${gchip('tria1',K.tria1)}${CHEV}</div></a>`).join('')}</div></section>`;
}
let farmSort='tria1_asc';
try{farmSort=localStorage.getItem('rt-sort')||'tria1_asc'}catch(e){}
function vFarms(){
  const [from,to]=range();
  let rows=visFarms().map(f=>({f,K:kpis({farms:[f.id]},from,to),n:activeCows(f.id).length}));
  const cmp={tria1_asc:(a,b)=>(a.K.tria1??999)-(b.K.tria1??999),tria1_desc:(a,b)=>(b.K.tria1??-1)-(a.K.tria1??-1),ivv:(a,b)=>(b.K.ivv??0)-(a.K.ivv??0),name:(a,b)=>a.f.name.localeCompare(b.f.name)};
  rows.sort(cmp[farmSort]||cmp.tria1_asc);
  const title=role.type==='tech'?t('nav_farms')+' · '+esc(TECHMAP.get(role.id).name):t('nav_farms');
  return `<div class="head"><h1>${title}</h1><span class="sub">${rows.length} · ${rows.reduce((a,r)=>a+r.n,0)} ${t('cows')}</span></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${role.type==='admin'?`<a class="btn" href="#fiche-elevage">${ico('plus')} ${t('ff_add')}</a>`:''}<a class="btn ghost" href="#carte">${ico('pin')} ${t('map_open')}</a></div>
  <div class="field" style="max-width:320px"><label for="sort">${t('sort')}</label><select id="sort">${['tria1_asc','tria1_desc','ivv','name'].map(s=>`<option value="${s}"${s===farmSort?' selected':''}>${t('s_'+s)}</option>`).join('')}</select></div>
  <div class="card list">${rows.map(({f,K,n})=>`<a class="li" href="#elevage-${f.id}"><span class="av ${grade('tria1',K.tria1)}">${ico('farm')}</span><div class="li-main"><span class="li-t">${esc(f.name)}</span><span class="li-s">${esc(f.breeder)} · ${esc(f.commune)} · ${n} ${t('cows')}${role.type==='admin'?' · '+esc(TECHMAP.get(f.tech).name):''}</span>${role.type==='tech'&&f.tech!==role.id?`<span class="chip info" style="align-self:flex-start;margin-top:3px;max-width:100%;white-space:normal">${ico('key')} ${t('acc_temp',grantFor(role.id,f.id).until!=null?t('until',fmt(grantFor(role.id,f.id).until)):t('noLimit'))}</span>`:''}</div><div class="li-end" style="flex-direction:column;align-items:flex-end;gap:3px">${gchip('tria1',K.tria1)}<span class="chip ${grade('ivv',K.ivv)}">IVV ${nf(K.ivv,0)}</span></div>${CHEV}</a>`).join('')}</div>
  ${role.type==='tech'?vReq():''}`;
}
function bindSort(){const s=document.getElementById('sort');if(s)s.onchange=()=>{farmSort=s.value;try{localStorage.setItem('rt-sort',farmSort)}catch(e){}route()}}
function vFarm(id){
  const f=FARMMAP.get(id),[from,to]=range(),K=kpis({farms:[id]},from,to),cows=activeCows(id);
  const back=role.type==='farm'?'':`<a class="back" href="#elevages">${lang==='ar'?'→':'←'} ${t('nav_farms')}</a>`;
  const ordK={vide:0,nondiag:1,insem:2,heifer:3,gest:4,tarie:5};
  const list=cows.slice().sort((a,b)=>ordK[A[a.id].status.k]-ordK[A[b.id].status.k]||a.num.localeCompare(b.num));
  return `${back}${role.type==='farm'?greet(esc(f.breeder),esc(f.name)+' · '+cows.length+' '+t('cows')):''}<div class="head"><span class="eyebrow">${role.type==='farm'?t('myFarm'):esc(f.commune)+' · '+esc(f.zone)}</span><h1>${esc(f.name)}</h1>
  <dl class="kv"><dt>${t('breeder')}</dt><dd>${esc(f.breeder)}</dd><dt>${t('mainTech')}</dt><dd>${esc(TECHMAP.get(f.tech).name)}</dd><dt>${t('effectif')}</dt><dd class="num">${cows.length} ${t('cows')}</dd><dt>${t('location')}</dt><dd>${esc(f.commune||'—')}${f.lat!=null&&f.lng!=null?` · <span class="num">${(+f.lat).toFixed(4)}, ${(+f.lng).toFixed(4)}</span><div class="locbtns"><a class="chip info" href="https://www.google.com/maps/dir/?api=1&amp;destination=${f.lat},${f.lng}" target="_blank" rel="noopener">${ico('pin')} ${t('route')}</a><a class="chip info" href="#carte" data-focus="${f.id}">${ico('chart')} ${t('map_open')}</a></div>`:''}</dd></dl>${role.type==='admin'?`<a class="btn ghost" href="#fiche-elevage-${f.id}" style="align-self:flex-start">${ico('copy')} ${t('ff_editBtn')}</a>`:''}</div>
  ${hero(K)}
  ${role.type!=='tech'?nutriBanner():''}${milkCard([id],'lait-'+id)}
  ${alimCard(id)}
  ${herdBar([id],'inventaire-'+id)}
  <section><h2>${t('indicators')}</h2><div class="tiles">${KORDER.map(k=>tile(k,K)).join('')}</div><p class="note" style="margin:0">${t('kn_tgest')}</p></section>
  <section><h2>${t('tasks')}</h2><div class="groups">${alertGroups([id],4)}</div></section>
  ${mvtSection(id)}
  <section><h2>${t('animals')} <span class="count">${cows.length}</span></h2><div class="card list">${list.map(c=>{const s=A[c.id].status;return `<a class="li" href="#vache-${c.id}"><span class="av ${s.k}">${ico('cow')}</span><div class="li-main"><span class="li-t num">${esc(c.num)}</span><span class="li-s">${esc(c.breed)} · ${esc(statusDetail(s))}</span></div><div class="li-end">${statusChip(s)}${CHEV}</div></a>`}).join('')}</div></section>`;
}
function movements(fid,from,to){
  const out=[];
  for(const e of BASE_EVENTS.concat(USER)){
    if(e.date<from||e.date>to)continue;
    const c=COWMAP.get(e.cow);if(!c)continue;
    if(e.type==='transfert'){if(!e.ext&&(fid==null||e.to===fid))out.push({e,c,dir:'in'});if(fid==null||e.from===fid)out.push({e,c,dir:'out'});continue}
    if(!['achat','vente','mort','reforme'].includes(e.type))continue;
    if(fid!=null&&c.farm!==fid)continue;
    out.push({e,c,dir:e.type==='achat'?'in':'out'});
  }
  return out.sort((a,b)=>b.e.date-a.e.date);
}
function mvtCounts(M){const n=ty=>M.filter(x=>x.e.type===ty).length;return{ach:n('achat'),ven:n('vente'),mor:n('mort'),ref:n('reforme')}}
function mvtSummary(M){const C=mvtCounts(M);const ic={ach:'login',ven:'tag',mor:'cross',ref:'logout'};
  return `<div class="summary four">${['ach','ven','mor','ref'].map(k=>`<div class="sum k-${k}"><span class="ti">${ico(ic[k])}</span><b>${C[k]}</b><span>${t('mv_'+k)}</span></div>`).join('')}</div>`}
function mvtSection(fid){const [from,to]=range();const M=movements(fid,from,to);
  return `<section><h2>${t('mvt')}</h2>${mvtSummary(M)}<div class="card list">${M.length?M.slice(0,8).map(({e,c,dir})=>`<a class="li" href="#vache-${c.id}"><span class="eb t-${e.type}">${ico(EICON[e.type])}</span><div class="li-main"><span class="li-t"><span class="num">${esc(c.num)}</span> · ${t('e_'+e.type)}</span><span class="li-s">${fmt(e.date)}${e.type==='transfert'?' · '+(e.ext?esc(e.extName)+' · '+t('tr_ext'):esc(FARMMAP.get(dir==='in'?e.from:e.to).name)):''}</span></div><div class="li-end"><span class="chip ${dir==='in'?'good':'warn'}">${dir==='in'?t('mv_in1'):t('mv_out1')}</span>${CHEV}</div></a>`).join(''):`<div class="empty">${t('mv_none')}</div>`}</div></section>`}
function nextAction(c){const s=A[c.id].status;
  if(s.k==='reform')return t('next_none');
  if(s.k==='vide')return s.fail||s.d==null||s.d>=50?t('next_insem'):t('next_wait');
  if(s.k==='heifer')return s.age>=15?t('next_insem'):t('next_heifer');
  if(s.k==='insem')return s.d<25?t('next_heat'):t('next_diag');
  if(s.k==='nondiag')return t('next_diag');
  const dd=s.due-TODAY;if(s.k==='gest'&&!s.heifer&&dd<=75)return t('next_dry',fmt(s.due));return t('next_calv',fmt(s.due));
}
function evLine(e,c){
  const f=FARMMAP.get(c.farm);let tags='',sub=[];
  if(e.type==='ia'){const inf=IAINFO.get(e.id);if(inf){tags+=`<span class="chip info">${t('rankIA',inf.rank)}</span>`;tags+=`<span class="chip ${inf.res==='pleine'?'good':inf.res==='vide'?'bad':''}">${t('res_'+inf.res)}</span>`}
    sub.push(esc(e.bull));if(!e.tech&&e.techName)sub.push(t('by',esc(e.techName)));if(e.tech){sub.push(t('by',esc(TECHMAP.get(e.tech).name))+(e.tech!==f.tech?' ('+t('replace')+')':''))}}
  if(e.type==='diag'){tags+=`<span class="chip ${e.res==='pleine'?'good':'bad'}">${t('r_'+e.res)}</span>`;sub.push(t('m_'+e.meth))}
  if(e.type==='velage'){sub.push(t('ez_'+(e.ease||'n')));if(e.sex)sub.push(t('f_calf')+' : '+t('sx_'+e.sex))}
  if(e.type==='reforme')sub.push(t('mo_'+e.motif));
  if(e.type==='achat'){if(e.prov)sub.push(esc(e.prov));if(e.price)sub.push(e.price.toLocaleString('fr-FR')+' '+t('dh'))}
  if(e.type==='vente'){if(e.dest)sub.push(t('d_'+e.dest));if(e.buyer)sub.push(esc(e.buyer));if(e.price)sub.push(e.price.toLocaleString('fr-FR')+' '+t('dh'))}
  if(e.type==='mort'&&e.cause)sub.push(t('c_'+e.cause));
  if(e.type==='controle'){const y=milk.dayYield(e);if(y.kg!=null)sub.push(nf(y.kg,1)+' '+t('ml_kgd')+(y.method==='AT'?' (×2)':''));if(e.fat!=null)sub.push(t('ml_tb')+' '+nf(+e.fat,2));if(e.prot!=null)sub.push(t('ml_tp')+' '+nf(+e.prot,2));if(e.scc!=null)sub.push(t('ml_scc')+' '+fmtN(+e.scc)+' ×1000')}
  if(e.type==='transfert')sub.push(esc(FARMMAP.get(e.from).name)+(lang==='ar'?' ← ':' → ')+(e.ext?esc(e.extName)+(e.extRegion?' ('+esc(e.extRegion)+')':'')+' · '+t('tr_ext'):esc(FARMMAP.get(e.to).name)));
  if(e.imported)tags+=`<span class="chip info">${t('imported')}</span>`;
  if(e.user)tags+=`<span class="chip warn">${t('yourEntry')}</span>`;
  return `<div class="ev${e.user?' user':''}"><span class="eb t-${e.type}">${ico(EICON[e.type])}</span><div style="min-width:0"><div class="ev-t">${t('e_'+e.type)} ${tags}</div>${sub.length?`<div class="ev-s">${sub.join(' · ')}</div>`:''}</div><div class="ev-d">${fmt(e.date)}</div></div>`;
}
function vCow(id){
  const c=COWMAP.get(id),f=FARMMAP.get(c.farm),a=A[id],s=a.status;
  const cy=a.cycles[a.cycles.length-1],lact=cy&&cy.calv!=null?cy.parity:0;
  if(role.type==='nutri')return `<a class="back" href="#lait-${f.id}">${lang==='ar'?'→':'←'} ${t('ml_title')}</a><div class="head"><span class="eyebrow">${esc(f.name)}</span><h1 class="num">${esc(c.num)}</h1>
  <dl class="kv"><dt>${t('breed')}</dt><dd>${esc(c.breed)}</dd><dt>${t('born')}</dt><dd class="num">${fmt(c.birth)}</dd><dt>${t('lact')}</dt><dd>${lact?t('lactN',lact):t('st_heifer')}</dd></dl></div>${cowMilk(c)}`;
  return `<a class="back" href="#elevage-${f.id}">${lang==='ar'?'→':'←'} ${esc(f.name)}</a>
  <div class="head"><span class="eyebrow">${esc(f.name)}</span><h1 class="num">${esc(c.num)}</h1>
  <dl class="kv"><dt>${t('breed')}</dt><dd>${esc(c.breed)}</dd><dt>${t('born')}</dt><dd class="num">${fmt(c.birth)}</dd><dt>${t('lact')}</dt><dd>${lact?t('lactN',lact):t('st_heifer')}</dd></dl></div>
  <div class="status-card"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="av ${s.k}">${ico('cow')}</span>${statusChip(s)}<span class="sub">${esc(statusDetail(s))}</span></div>
  <div><span class="eyebrow">${t('nextAction')}</span><div style="font-weight:500">${nextAction(c)}</div></div>
  ${s.k!=='reform'?`<a class="btn" href="#saisie-${c.id}">${IC.entry.replace('<svg','<svg width="20" height="20"')} ${t('addEvent')}</a>`:''}</div>
  ${cowMilk(c)}
  <section><h2>${t('history')}</h2><div class="card timeline">${a.evs.slice().reverse().map(e=>evLine(e,c)).join('')}</div></section>
  <section id="export"><h2>${t('exp_title')}</h2>${s.k==='reform'&&s.why==='transfert'?`<div class="chip warn" style="align-self:flex-start;white-space:normal">${t('exp_after')}</div>`:''}<p class="note" style="margin:0">${t('exp_note')}</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="exp-json">${ico('logout')} ${t('exp_json')}</button><button class="btn ghost" type="button" id="exp-csv">${ico('copy')} ${t('exp_csv')}</button></div></section>`;
}
function vTechs(){
  const [from,to]=range();
  const rows=activeTechs().map(x=>({x,K:kpis({tech:x.id},from,to),nf:FARMS.filter(f=>f.tech===x.id).length})).sort((a,b)=>(b.K.tria1??0)-(a.K.tria1??0));
  const gone=TECHS.filter(x=>!isActive(x));
  const ini=n=>n.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join('');
  return `<div class="head"><h1>${t('ranking')}</h1><span class="sub">${t('p'+(periodDays===365?12:periodDays===180?6:3))}</span></div>
  <div class="card list">${rows.map(({x,K,nf:n},i)=>`<a class="li" href="#technicien-${x.id}"><span class="av round ${grade('tria1',K.tria1)}">${ini(x.name)}</span><div class="li-main"><span class="li-t">${i<3?`<span class="medal m${i+1}">${i+1}</span>`:''}${esc(x.name)}</span><span class="li-s">${esc(x.zone)} · ${n} ${t('farmsServed').toLowerCase()} · ${K.nia} IA · ${t('k_iaf')} ${nf(K.iaf,2)}</span><div class="g-${grade('tria1',K.tria1)}">${gauge('tria1',K.tria1)}</div></div><div class="li-end" style="flex-direction:column;align-items:flex-end;gap:3px">${gchip('tria1',K.tria1)}<span class="note">n = ${K.n_tria1}</span>${K.n_tria1<30?`<span class="chip warn">${t('lowN')}</span>`:''}</div>${CHEV}</a>`).join('')}</div>
  <p class="note" style="margin:0">${t('rankNote')}</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn ghost" href="#acces">${ico('key')} ${t('acc_manage')}</a><a class="btn ghost" href="#fiche-technicien">${ico('plus')} ${t('ft_new')}</a></div>
  ${gone.length?`<section><h2>${t('ft_retired')} <span class="count">${gone.length}</span></h2><div class="card list">${gone.map(x=>`<div class="li"><span class="av round">${ini(x.name)}</span><div class="li-main"><a class="li-t" href="#technicien-${x.id}">${esc(x.name)}</a><span class="li-s">${esc(x.zone||'')}</span></div><button class="btn ghost" type="button" data-react="${x.id}">${t('ft_react')}</button></div>`).join('')}</div></section>`:''}
  ${monthlyChart({})}`;
}
function vTech(id){
  const x=TECHMAP.get(id),[from,to]=range(),K=kpis({tech:id},from,to);
  const farms=FARMS.filter(f=>f.tech===id);
  const per=farms.map(f=>{const all=kpis({farms:[f.id]},from,to);const mine=kpisTechFarm(id,f.id,from,to);return{f,mine}}).sort((a,b)=>(a.mine.tria1??999)-(b.mine.tria1??999));
  const back=role.type==='admin'?`<a class="back" href="#techniciens">${lang==='ar'?'→':'←'} ${t('nav_techs')}</a>`:'';
  return `${back}<div class="head"><span class="eyebrow">${role.type==='tech'?t('tech_myres'):t('techLabel')} · ${esc(x.zone)}</span><h1>${esc(x.name)}</h1><span class="sub">${farms.length} ${t('farmsServed').toLowerCase()} · ${t('p'+(periodDays===365?12:periodDays===180?6:3))}</span><span class="sub">${ico('pin')} ${t('base')} : ${esc(x.baseTown)} · ${(()=>{const l=lastPos(id);return l?t('lastSeen',esc(l.farm.name),fmt(l.date)):''})()}</span></div>
  ${role.type==='admin'?`<div style="display:flex;gap:8px;flex-wrap:wrap">${isActive(x)?`<a class="btn ghost" href="#fiche-technicien-${id}">${ico('copy')} ${t('ff_editBtn')}</a><a class="btn ghost danger-txt" href="#retrait-technicien-${id}">${ico('logout')} ${t('ft_retire')}</a>`:`<span class="chip warn">${t('ft_isRetired')}</span><button class="btn ghost" type="button" data-react="${id}">${t('ft_react')}</button>`}</div>`:''}
  ${hero(K,true)}
  <section><h2>${t('indicators')}</h2><div class="tiles">${['nia','tria1','trall','iaf','p3'].map(k=>tile(k,K)).join('')}</div></section>
  ${monthlyChart({tech:id})}
  <section><h2>${t('perFarm')}</h2><div class="tablewrap"><table><thead><tr><th>${t('f_farm')}</th><th class="n">${t('k_nia')}</th><th class="n">${t('k_tria1')}</th><th class="n">${t('k_iaf')}</th></tr></thead><tbody>
  ${per.map(({f,mine})=>`<tr class="link" onclick="location.hash='elevage-${f.id}'"><td><a href="#elevage-${f.id}" style="font-weight:600">${esc(f.name)}</a><div class="note">${esc(f.breeder)}</div></td><td class="n">${mine.nia}</td><td class="n">${gchip('tria1',mine.tria1)} <span class="note">n = ${mine.n_tria1}</span></td><td class="n">${nf(mine.iaf,2)}</td></tr>`).join('')}</tbody></table></div></section>`;
}
function kpisTechFarm(tech,farm,from,to){
  // IA d'un technicien dans un élevage donné
  const inP=d=>d>=from&&d<=to;let ia1n=0,ia1p=0,ian=0,iap=0,nia=0;
  for(const c of COWS){if(c.farm!==farm)continue;for(const cy of A[c.id].cycles)for(const ia of cy.ias){if(ia.tech!==tech||!inP(ia.date))continue;nia++;const inf=IAINFO.get(ia.id);
    if(inf.res==='pleine'||inf.res==='vide'){ian++;if(inf.res==='pleine')iap++;if(inf.rank===1){ia1n++;if(inf.res==='pleine')ia1p++}}}}
  return{nia,tria1:ia1n?ia1p/ia1n*100:null,n_tria1:ia1n,iaf:iap?ian/iap:null};
}
function vTodo(){
  const fids=visFarms().map(f=>f.id);
  const who=role.type==='tech'?esc(TECHMAP.get(role.id).name):role.type==='farm'?esc(FARMMAP.get(role.id).name):t('all');
  return `${role.type==='tech'?greet(who,t('tasks')):`<div class="head"><span class="eyebrow">${fmt(TODAY)}</span><h1>${t('tasks')}</h1><span class="sub">${who}</span></div>`}<div class="groups">${alertGroups(fids,role.type==='admin'?6:0)}</div>`;
}

/* ---------- Alertes SMS / WhatsApp ---------- */
const AKINDS=['insem','heat','diag','calv','dry'];
let AL={ch:'wa',hour:'07:00',tech:true,farm:true,admin:true,types:{insem:true,heat:true,diag:true,calv:true,dry:true,kpi:true}};
try{const x=JSON.parse(localStorage.getItem('rt-alerts')||'null');if(x&&x.types)AL=x}catch(e){}
const saveAL=()=>{try{localStorage.setItem('rt-alerts',JSON.stringify(AL))}catch(e){}};
let alRcp=null;
function collectAlerts(fids){const G={insem:[],heat:[],diag:[],calv:[],dry:[]};
  for(const c of COWS){if(!fids.includes(c.farm)||A[c.id].reform)continue;for(const a of alertsOf(c))G[a.k].push(c)}return G}
const EMO={insem:'💉',heat:'🔥',diag:'🩺',calv:'🐄',dry:'💧'};
function rcpList(){
  if(role.type==='tech')return[{k:'tech',id:role.id}];
  if(role.type==='farm')return[{k:'farm',id:role.id}];
  return[{k:'admin'}].concat(activeTechs().map(x=>({k:'tech',id:x.id})),FARMS.map(f=>({k:'farm',id:f.id})));
}
const rcpKey=r=>r.k+(r.id?'-'+r.id:'');
function rcpName(r){return r.k==='admin'?t('al_admin_rcp'):r.k==='tech'?TECHMAP.get(r.id).name:FARMMAP.get(r.id).breeder+' · '+FARMMAP.get(r.id).name}
function buildMsg(r){
  const wa=AL.ch==='wa',L=[],b=x=>wa?'*'+x+'*':x;
  L.push(b(t('app'))+' · '+fmt(TODAY));
  if(r.k==='admin'){
    const K=kpis({},TODAY-364,TODAY);
    L.push(t('m_week',t('p12')));L.push('');
    for(const k of ['tgest','tria1','iaf','ivv','ivia1']){const d=KDEF[k];const g=grade(k,K[k]);
      L.push((wa?(g==='good'?'✅ ':g==='warn'?'🟠 ':'🔴 '):'- ')+t('k_'+k)+' : '+nf(K[k],d.d)+(d.u==='%'?' %':d.u?' '+unit(d.u):'')+' ('+objText(k)+')')}
    const low=FARMS.map(f=>({f,K:kpis({farms:[f.id]},TODAY-364,TODAY)})).filter(x=>x.K.n_tria1>=8&&x.K.tria1<35).sort((a,b)=>a.K.tria1-b.K.tria1);
    if(low.length){L.push('');L.push(t('m_low'));low.slice(0,5).forEach(x=>L.push((wa?'• ':'- ')+x.f.name+' '+nf(x.K.tria1,0)+' %'));if(low.length>5)L.push(t('m_more',low.length-5))}
  }else{
    const fids=r.k==='tech'?FARMS.filter(f=>f.tech===r.id).map(f=>f.id):[r.id];
    const who=r.k==='tech'?TECHMAP.get(r.id).name.split(' ')[0]:FARMMAP.get(r.id).breeder.split(' ')[0];
    L.push(t('m_hello',who));
    const G=collectAlerts(fids);let any=false;
    for(const k of AKINDS){if(!AL.types[k]||!G[k].length)continue;any=true;L.push('');
      L.push((wa?EMO[k]+' ':'')+b(t('a_'+k))+' : '+G[k].length);
      if(wa){const byF={};for(const c of G[k])(byF[c.farm]=byF[c.farm]||[]).push(c.num);
        const fk=Object.keys(byF);for(const fid of fk.slice(0,3)){const nums=byF[fid];L.push('• '+(fids.length>1?FARMMAP.get(+fid).name+' : ':'')+nums.slice(0,3).join(', ')+(nums.length>3?' '+t('m_more',nums.length-3):''))}
        if(fk.length>3)L.push('• '+t('m_moreFarms',fk.length-3))}}
    if(!any){L.push('');L.push(t('m_none'))}
  }
  L.push('');L.push(t('m_open'));
  return L.join('\n');
}
function smsCount(m){const uni=/[^\x00-\x7Fàéèùìò]/.test(m);const n=[...m].length;return[n,uni?(n<=70?1:Math.ceil(n/67)):(n<=160?1:Math.ceil(n/153))]}
function rcpEnabled(r){return r.k==='admin'?AL.admin&&AL.types.kpi:r.k==='tech'?AL.tech:AL.farm}
function vAlerts(){
  const list=rcpList();if(!alRcp||!list.some(r=>rcpKey(r)===alRcp))alRcp=rcpKey(list[0]);
  const ck=(id,on,label,icon,cls)=>`<label class="checkrow" for="${id}"><input type="checkbox" id="${id}"${on?' checked':''}>${icon?`<span class="ti ${cls||''}">${ico(icon)}</span>`:''}<span>${label}</span></label>`;
  const admin=role.type==='admin';
  return `<div class="head"><h1>${t('al_title')}</h1><span class="sub">${t('al_sub')}</span></div>
  <section><h2>${t('al_settings')}</h2><div class="card" style="padding:14px;display:flex;flex-direction:column;gap:16px">
    <div class="field"><span class="lab">${t('al_channel')}</span><div class="typegrid two">
      <input type="radio" name="al-ch" id="al-ch-wa" value="wa"${AL.ch==='wa'?' checked':''}><label for="al-ch-wa"><span class="eb t-wa">${ico('chat')}</span>${t('ch_wa')}</label>
      <input type="radio" name="al-ch" id="al-ch-sms" value="sms"${AL.ch==='sms'?' checked':''}><label for="al-ch-sms"><span class="eb t-ia">${ico('sms')}</span>${t('ch_sms')}</label></div></div>
    <div class="field"><label for="al-hour">${t('al_hour')}</label><select id="al-hour">${['06:00','07:00','08:00','12:00','18:00'].map(h=>`<option${h===AL.hour?' selected':''}>${h}</option>`).join('')}</select></div>
    ${admin?`<div class="field"><span class="lab">${t('al_who')}</span><div class="checks">${ck('al-w-tech',AL.tech,t('who_tech',TECHS.length),'users','acc')}${ck('al-w-farm',AL.farm,t('who_farm',FARMS.length),'farm','good')}${ck('al-w-admin',AL.admin,t('who_admin'),'chart','warn')}</div></div>`:''}
    <div class="field"><span class="lab">${t('al_types')}</span><div class="checks">${AKINDS.map(k=>ck('al-t-'+k,AL.types[k],t('a_'+k),AICON[k],'k-'+k)).join('')}${admin?ck('al-t-kpi',AL.types.kpi,t('k_kpiweek'),'target','warn'):''}</div></div>
  </div></section>
  <section><h2>${t('al_preview')}</h2>
    ${list.length>1?`<div class="field"><label for="al-rcp">${t('al_for')}</label><select id="al-rcp">${list.map(r=>`<option value="${rcpKey(r)}"${rcpKey(r)===alRcp?' selected':''}>${esc(rcpName(r))}</option>`).join('')}</select></div>`:''}
    <div id="al-prev"></div>
  </section>
  <p class="note" style="margin:0">${t('al_how')}</p>`;
}
function renderPreview(){
  const r=rcpList().find(x=>rcpKey(x)===alRcp);const box=document.getElementById('al-prev');if(!r||!box)return;
  const m=buildMsg(r),[n,seg]=smsCount(m),wa=AL.ch==='wa';
  const html=esc(m).replace(/\*(.+?)\*/g,wa?'<b>$1</b>':'*$1*');
  box.innerHTML=`<div class="phone ${wa?'is-wa':'is-sms'}"><div class="phone-h"><span class="eb ${wa?'t-wa':'t-ia'}">${ico(wa?'chat':'sms')}</span><div><b>${t('app')}</b><div class="note">${wa?t('ch_wa'):t('ch_sms')} · ${AL.hour}</div></div></div>
    ${rcpEnabled(r)?'':`<div class="chip warn" style="align-self:flex-start">${t('al_off')}</div>`}
    <div class="bubble" id="al-text" dir="auto">${html}<span class="time">${AL.hour}</span></div>
    ${wa?'':`<div class="note" style="text-align:center">${t('al_chars',n,seg)}</div>`}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" type="button" id="al-copy">${ico('copy')} ${t('al_copy')}</button>
  ${wa?`<a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">${ico('chat')} ${t('al_wa')}</a>`:''}</div>`;
  document.getElementById('al-copy').onclick=()=>{
    const sel=()=>{const rg=document.createRange();rg.selectNodeContents(document.getElementById('al-text'));const s=getSelection();s.removeAllRanges();s.addRange(rg)};
    try{navigator.clipboard.writeText(m).then(()=>toast(t('al_copied')),sel)}catch(e){sel()}};
}
function bindAlerts(){
  const upd=()=>{saveAL();renderPreview()};
  document.querySelectorAll('input[name=al-ch]').forEach(x=>x.onchange=()=>{AL.ch=x.value;upd()});
  document.getElementById('al-hour').onchange=e=>{AL.hour=e.target.value;upd()};
  for(const w of ['tech','farm','admin']){const el=document.getElementById('al-w-'+w);if(el)el.onchange=()=>{AL[w]=el.checked;upd()}}
  for(const k of AKINDS.concat(['kpi'])){const el=document.getElementById('al-t-'+k);if(el)el.onchange=()=>{AL.types[k]=el.checked;upd()}}
  const rs=document.getElementById('al-rcp');if(rs)rs.onchange=()=>{alRcp=rs.value;renderPreview()};
  renderPreview();
}

/* ---------- Export / import de la fiche animal ---------- */
const EXP_FIELDS=['res','meth','ease','sex','motif','cause','dest','price','bull','buyer','prov','extName','extRegion','extContact'];
function cowExport(c){
  const a=A[c.id],f=FARMMAP.get(c.farm);
  const events=a.evs.map(e=>{const o={date:ymd(e.date),type:e.type};
    for(const k of EXP_FIELDS)if(e[k]!=null&&e[k]!=='')o[k]=e[k];
    if(e.tech)o.techName=TECHMAP.get(e.tech).name;else if(e.techName)o.techName=e.techName;
    if(e.type==='ia'){const inf=IAINFO.get(e.id);if(inf){o.rank=inf.rank;o.result=inf.res}}
    if(e.type==='transfert'){o.fromFarm=FARMMAP.get(e.from).name;if(e.ext)o.external=true;else o.toFarm=FARMMAP.get(e.to).name}
    return o});
  const lactations=a.cycles.filter(cy=>cy.calv!=null).map(cy=>{const p=cy.ias.find(i=>IAINFO.get(i.id).res==='pleine');
    return{calving:ymd(cy.calv),lactation:cy.parity,inseminations:cy.ias.length,calvingToFirstIA:cy.ias[0]?cy.ias[0].date-cy.calv:null,calvingToFertileIA:p?p.date-cy.calv:null,calvingInterval:cy.prev!=null?cy.calv-cy.prev:null}});
  return{format:'repro-troupeaux/animal',version:1,exportedOn:ymd(TODAY),
    animal:{number:c.num,breed:c.breed,birthDate:ymd(c.birth),lactationsBefore:c.lact0,heifer:!!c.heifer,status:statusLabel(a.status),farm:f.name,breeder:f.breeder,region:f.zone},
    events,lactations};
}
function cowCSV(c){
  const a=A[c.id],q=v=>{v=v==null?'':String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const rows=[[t('f_date'),t('f_type'),'IA',t('f_res'),t('f_tech'),t('f_bull'),'Détail']];
  for(const e of a.evs){const inf=e.type==='ia'?IAINFO.get(e.id):null;
    const det=[e.meth&&t('m_'+e.meth),e.ease&&t('ez_'+e.ease),e.sex&&t('f_calf')+' '+t('sx_'+e.sex),e.motif&&t('mo_'+e.motif),e.cause&&t('c_'+e.cause),e.dest&&t('d_'+e.dest),e.buyer,e.prov,e.price&&e.price+' DH',
      e.type==='transfert'&&(FARMMAP.get(e.from).name+' -> '+(e.ext?e.extName+(e.extRegion?' ('+e.extRegion+')':''):FARMMAP.get(e.to).name))].filter(Boolean).join(' · ');
    rows.push([fmt(e.date),t('e_'+e.type),inf?inf.rank:'',inf?t('res_'+inf.res):(e.res?t('r_'+e.res):''),e.tech?TECHMAP.get(e.tech).name:(e.techName||''),e.bull||'',det])}
  return '﻿'+rows.map(r=>r.map(q).join(';')).join('\r\n');
}
function offerFile(filename,data){
  try{const type=filename.endsWith('.json')?'application/json':'text/csv';const url=URL.createObjectURL(new Blob([data],{type:type+';charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast(t('exp_saved'))}
  catch(e){copyFallback(data)}
}
function copyFallback(data){try{navigator.clipboard.writeText(data).then(()=>toast(t('exp_copied')),()=>toast(t('exp_fail')))}catch(e){toast(t('exp_fail'))}}
function bindExport(id){
  const c=COWMAP.get(id);if(!c)return;const base='fiche-'+c.num.replace(/\s+/g,'')+'-'+ymd(TODAY);
  const j=document.getElementById('exp-json'),v=document.getElementById('exp-csv');
  if(j)j.onclick=()=>offerFile(base+'.json',JSON.stringify(cowExport(c),null,2));
  if(v)v.onclick=()=>offerFile(base+'.csv',cowCSV(c));
}
async function importCow(obj,farmId,entryDate){
  if(!obj||obj.format!=='repro-troupeaux/animal'||!obj.animal||!Array.isArray(obj.events))throw new Error('format');
  const an=obj.animal,S=(v,n)=>String(v==null?'':v).slice(0,n),okDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
  const nc={id:Math.max(...COWS.map(x=>x.id))+1,farm:farmId,farm0:farmId,num:S(an.number,40)||'?',breed:S(an.breed,40),heifer:!!an.heifer,bought:true,boughtOn:entryDate,
    lact0:Math.max(0,Math.min(15,parseInt(an.lactationsBefore)||0)),birth:okDate(an.birthDate)?dn(an.birthDate):entryDate-900,user:true};
  const allowed=['velage','chaleur','ia','diag','avort','tarissement'],en={res:['pleine','vide'],meth:['echo','palper'],ease:['n','a','c'],sex:['m','f']};
  let n=0;const evs=[];
  for(const o of obj.events){if(!o||!allowed.includes(o.type)||!okDate(o.date))continue;const d=dn(o.date);if(d>entryDate)continue;
    const e={id:'u'+Date.now()+'-'+n,user:true,imported:true,cow:nc.id,type:o.type,date:d};
    for(const k in en)if(en[k].includes(o[k]))e[k]=o[k];
    if(o.bull)e.bull=S(o.bull,60);if(o.techName)e.techName=S(o.techName,60);
    evs.push(e);n++}
  if(nc.lact0===0&&evs.some(e=>e.type==='velage'))nc.heifer=true;
  const origin=[S(an.farm,60),S(an.region,40)].filter(Boolean).join(' · ');
  evs.push({id:'u'+Date.now()+'-a',user:true,cow:nc.id,type:'achat',date:entryDate,prov:t('transferExt',origin||'?')});
  if(store.LIVE){
    const row=await store.createAnimal(nc);const id=+row.id;Object.assign(nc,store.mapCow(row,TODAY));
    for(const e of evs){e.cow=id;e.id=newId();delete e.user;BASE_EVENTS.push(e);store.addEvent(e,farmId)}
    COWS.push(nc);COWMAP.set(nc.id,nc);store.flush().then(afterSync);
  }else{USER_COWS.push(nc);saveUserCows();COWS.push(nc);COWMAP.set(nc.id,nc);USER.push(...evs);saveUser()}
  return{cow:nc,n};
}

/* ---------- Accès des techniciens ---------- */
function renderKey(){const k=document.getElementById('keybtn');if(!k)return;k.hidden=role.type!=='admin'||!READY;const n=GRANTS.filter(g=>g.status==='pending').length+centrePending().length;
  k.innerHTML=ico('key')+(n?`<span class="badge">${n}</span>`:'');k.setAttribute('aria-label',t('acc_title'))}
function durSel(id){return `<select id="${id}">${[[7,'d7'],[30,'d30'],[90,'d90'],[0,'d0']].map(([d,k])=>`<option value="${d}"${d===30?' selected':''}>${t(k)}</option>`).join('')}</select>`}
function gChip(g){const st=gState(g),cls={pending:'warn',active:'good',refused:'bad',revoked:'',expired:''}[st];return `<span class="chip ${cls}">${t('gs_'+st)}</span>`}
function gLine(g,actions){const x=TECHMAP.get(g.tech)||{name:'#'+g.tech},f=farmInfo(g.farm);
  const when=gState(g)==='active'?(g.until!=null?t('until',fmt(g.until)):t('noLimit')):g.status==='pending'?t('asked',fmt(g.asked)):fmt(g.asked);
  return `<div class="li" style="flex-wrap:wrap"><span class="av round">${x.name.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join('')}</span><div class="li-main"><span class="li-t" style="white-space:normal">${esc(x.name)} ${lang==='ar'?'←':'→'} ${esc(f.name)}</span><span class="li-s">${t('rs_'+g.reason)} · ${when} · ${t('mainTech')} : ${esc(TECHMAP.get(f.tech).name)}</span></div><div class="li-end">${gChip(g)}</div>${actions||''}</div>`}
function vAccess(){
  const pend=GRANTS.filter(g=>g.status==='pending'),act=GRANTS.filter(g=>gState(g)==='active'),hist=GRANTS.filter(g=>!['pending','active'].includes(gState(g)));
  return `<div class="head"><h1>${t('acc_title')}</h1><span class="sub">${t('acc_sub')}</span></div>
  <a class="btn ghost" href="#nutrition" style="align-self:flex-start">${ico('feed')} ${t('nu_access')}${centrePending().length?` <span class="count">${centrePending().length}</span>`:''}</a>
  <section><h2>${t('acc_rules')}</h2><div class="card list">
    <div class="li"><span class="av good">${ico('farm')}</span><div class="li-main"><span class="li-t" style="white-space:normal;font-weight:500">${t('rule_farm')}</span></div></div>
    <div class="li"><span class="av insem">${ico('users')}</span><div class="li-main"><span class="li-t" style="white-space:normal;font-weight:500">${t('rule_tech')}</span></div></div>
    <div class="li"><span class="av warn">${ico('chart')}</span><div class="li-main"><span class="li-t" style="white-space:normal;font-weight:500">${t('rule_admin')}</span></div></div></div></section>
  <section><h2>${t('acc_pending')} <span class="count">${pend.length}</span></h2><div class="card list">${pend.length?pend.map(g=>gLine(g,`<div class="acts"><label class="note" for="dur-${g.id}">${t('dur')}</label>${durSel('dur-'+g.id)}<button class="btn" type="button" data-act="ok" data-id="${g.id}">${t('acc_ok')}</button><button class="btn danger" type="button" data-act="no" data-id="${g.id}">${t('acc_no')}</button></div>`)).join(''):`<div class="empty">${t('acc_none')}</div>`}</div></section>
  <section><h2>${t('acc_give')}</h2><div class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px">
    <div class="field"><label for="acc-tech">${t('techLabel')}</label><select id="acc-tech">${activeTechs().map(x=>`<option value="${x.id}">${esc(x.name)} · ${esc(x.zone)}</option>`).join('')}</select></div>
    <div class="field"><label for="acc-farm">${t('f_farm')}</label><select id="acc-farm"></select></div>
    <div class="field"><label for="acc-dur">${t('dur')}</label>${durSel('acc-dur')}</div>
    <div class="field"><span class="lab">${t('reason')}</span>${seg('acc-rs',[['rempl',t('rs_rempl')],['renfort',t('rs_renfort')],['suivi',t('rs_suivi')]],'rempl')}</div>
    <button class="btn" type="button" id="acc-add">${ico('key')} ${t('acc_ok')}</button></div></section>
  <section><h2>${t('acc_active')} <span class="count">${act.length}</span></h2><div class="card list">${act.length?act.map(g=>gLine(g,`<div class="acts"><button class="btn danger" type="button" data-act="rev" data-id="${g.id}">${t('acc_rev')}</button></div>`)).join(''):`<div class="empty">${t('acc_noActive')}</div>`}</div></section>
  ${hist.length?`<section><h2>${t('acc_hist')}</h2><div class="card list">${hist.slice().reverse().map(g=>gLine(g)).join('')}</div></section>`:''}`;
}
function fillAccFarms(){const tech=+document.getElementById('acc-tech').value;
  document.getElementById('acc-farm').innerHTML=FARMS.filter(f=>f.tech!==tech&&!grantFor(tech,f.id)).map(f=>`<option value="${f.id}">${esc(f.name)} · ${esc(f.zone)} (${esc(TECHMAP.get(f.tech).name)})</option>`).join('')}
function bindAccess(){
  fillAccFarms();document.getElementById('acc-tech').onchange=fillAccFarms;
  const done=m=>{saveGrants();toast(m);route()};
  const live=async(fn,m)=>{if(!navigator.onLine){toast(t('needNet'));return}try{await fn();GRANTS=await store.loadGrants();done(m)}catch(x){toast(t('saveErr',x&&x.message||''))}};
  document.getElementById('acc-add').onclick=()=>{const farm=+document.getElementById('acc-farm').value;if(!farm)return;const d=+document.getElementById('acc-dur').value;const r=document.querySelector('input[name=acc-rs]:checked');
    const g={id:'g'+Date.now(),tech:+document.getElementById('acc-tech').value,farm,from:TODAY,until:d?TODAY+d:null,status:'active',reason:r?r.value:'rempl',asked:TODAY};
    if(store.LIVE)return live(()=>store.insertGrant(g),t('acc_granted'));GRANTS.push(g);done(t('acc_granted'))};
  document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const g0=GRANTS.find(x=>x.id===b.dataset.id);if(!g0)return;const g=store.LIVE?Object.assign({},g0):g0;let m;
    if(b.dataset.act==='ok'){const d=+document.getElementById('dur-'+g.id).value;g.status='active';g.from=TODAY;g.until=d?TODAY+d:null;m=t('acc_granted')}
    if(b.dataset.act==='no'){g.status='refused';m=t('acc_refusedT')}
    if(b.dataset.act==='rev'){g.status='revoked';g.until=TODAY-1;m=t('acc_revokedT')}
    if(!m)return;if(store.LIVE)return live(()=>store.updateGrant(g.id,g),m);done(m)});
}
function vReq(){
  const mine=GRANTS.filter(g=>g.tech===role.id).slice().reverse(),others=DIR.filter(f=>f.tech!==role.id&&!grantFor(role.id,f.id));
  return `<section><h2>${t('req_title')}</h2><p class="note" style="margin:0">${t('req_note')}</p><div class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px">
    <div class="field"><label for="req-farm">${t('f_farm')}</label><select id="req-farm">${others.map(f=>`<option value="${f.id}">${esc(f.name)} · ${esc(f.zone)}</option>`).join('')}</select></div>
    <div class="field"><span class="lab">${t('reason')}</span>${seg('req-rs',[['rempl',t('rs_rempl')],['renfort',t('rs_renfort')],['suivi',t('rs_suivi')]],'rempl')}</div>
    <div id="req-err" class="err" hidden></div>
    <button class="btn" type="button" id="req-send">${ico('key')} ${t('req_send')}</button></div>
    ${mine.length?`<h2 style="margin-top:6px">${t('req_mine')}</h2><div class="card list">${mine.map(g=>gLine(g)).join('')}</div>`:''}</section>`;
}
function bindReq(){const b=document.getElementById('req-send');if(!b)return;
  b.onclick=()=>{const farm=+document.getElementById('req-farm').value;if(!farm)return;
    if(GRANTS.some(g=>g.tech===role.id&&g.farm===farm&&g.status==='pending')){const e=document.getElementById('req-err');e.textContent=t('req_dup');e.hidden=false;return}
    const r=document.querySelector('input[name=req-rs]:checked');const g={id:'g'+Date.now(),tech:role.id,farm,from:null,until:null,status:'pending',reason:r?r.value:'rempl',asked:TODAY};
    if(store.LIVE){if(!navigator.onLine){toast(t('needNet'));return}store.insertGrant(g).then(store.loadGrants).then(G=>{GRANTS=G;toast(t('req_sent'));route()}).catch(x=>toast(t('saveErr',x&&x.message||'')));return}
    GRANTS.push(g);saveGrants();toast(t('req_sent'));route()}}

/* ---------- Carte ---------- */
const MAP={lng0:-9.95,lng1:-4.6,lat0:31.35,lat1:35.95,k:200,cos:Math.cos(33.6*Math.PI/180)};
const PX=(lat,lng)=>[(lng-MAP.lng0)*MAP.k*MAP.cos,(MAP.lat1-lat)*MAP.k];
const COAST=[[35.79,-5.81],[35.45,-6.05],[35.2,-6.15],[34.85,-6.3],[34.26,-6.66],[34.02,-6.84],[33.7,-7.36],[33.6,-7.62],[33.25,-8.5],[32.85,-8.95],[32.3,-9.24],[31.85,-9.6],[31.5,-9.77],[31.35,-9.95],[31.35,-4.6],[35.25,-4.6],[35.55,-5.2],[35.9,-5.35]];
const CITIES=[['Tanger',35.76,-5.83],['Kénitra',34.26,-6.58],['Rabat',34.02,-6.84],['Casablanca',33.57,-7.59],['El Jadida',33.25,-8.5],['Meknès',33.89,-5.55],['Fès',34.03,-5.0],['Béni Mellal',32.34,-6.36],['Safi',32.3,-9.24]];
let mapZone='all',mapTech=0,mapShowTech=true,mapSel=null;
function lastPos(tid){let best=null;for(const e of BASE_EVENTS.concat(USER)){if(e.type!=='ia'||e.tech!==tid)continue;if(!best||e.date>best.date)best=e}
  if(!best)return null;const c=COWMAP.get(best.cow),f=c&&FARMMAP.get(c.farm);return f&&f.lat!=null?{date:best.date,farm:f}:null}
function mapFarms(){return visFarms().filter(f=>f.lat!=null&&f.lng!=null&&(!mapTech||f.tech===mapTech||(role.type!=='admin'))&&(mapZone==='all'||f.zone===mapZone))}
function mapTechs(){if(!mapShowTech||role.type==='farm')return[];const L=role.type==='tech'?TECHS.filter(x=>x.id===role.id):activeTechs();return L.filter(x=>x.lat!=null&&x.lng!=null&&(!mapTech||x.id===mapTech)&&(mapZone==='all'||x.zone===mapZone))}
function viewBox(){const fs=mapFarms();
  if(mapZone==='all'&&role.type==='admin'&&!mapTech){const[w,h]=PX(MAP.lat0,MAP.lng1);return[0,0,w,h]}
  const pts=fs.map(f=>PX(f.lat,f.lng)).concat(mapTechs().map(x=>PX(x.lat,x.lng)));if(!pts.length){const[w,h]=PX(MAP.lat0,MAP.lng1);return[0,0,w,h]}
  let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
  const pad=Math.max(25,(x1-x0)*.15,(y1-y0)*.15);x0-=pad;x1+=pad;y0-=pad;y1+=pad;
  const w=Math.max(x1-x0,(y1-y0)*1.1),h=Math.max(y1-y0,w*.75),cx=(x0+x1)/2,cy=(y0+y1)/2;return[cx-w/2,cy-h/2,w,h]}
function mapSVG(){
  const vb=viewBox(),u=vb[2]/600,col=id=>`var(--c${id})`;
  const land=COAST.map(([a,b],i)=>(i?'L':'M')+PX(a,b).map(v=>v.toFixed(1)).join(' ')).join(' ')+'Z';
  let g=`<rect x="-500" y="-500" width="2000" height="2000" fill="var(--sea)"/><path d="${land}" fill="var(--land)" stroke="var(--line)" stroke-width="${1.2*u}"/>`;
  for(const[n,a,b]of CITIES){const[x,y]=PX(a,b);g+=`<circle cx="${x}" cy="${y}" r="${2.2*u}" fill="var(--muted)"/><text x="${x+4*u}" y="${y-4*u}" font-size="${10*u}" fill="var(--muted)">${n}</text>`}
  for(const f of mapFarms()){const[x,y]=PX(f.lat,f.lng),sel=mapSel==='f'+f.id;
    g+=`<g class="mk" data-k="f${f.id}" tabindex="0" role="button" aria-label="${esc(f.name)}"><circle cx="${x}" cy="${y}" r="${(sel?9:6.5)*u}" fill="${col(f.tech)}" stroke="var(--surface)" stroke-width="${2*u}"/></g>`}
  for(const x of mapTechs()){const[px,py]=PX(x.lat,x.lng),ini=x.name.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join(''),sel=mapSel==='t'+x.id,r=(sel?13:11)*u;
    g+=`<g class="mk" data-k="t${x.id}" tabindex="0" role="button" aria-label="${esc(x.name)}"><rect x="${px-r}" y="${py-r}" width="${2*r}" height="${2*r}" rx="${4*u}" fill="var(--surface)" stroke="${col(x.id)}" stroke-width="${2.5*u}"/><text x="${px}" y="${py+3.8*u}" text-anchor="middle" font-size="${10.5*u}" font-weight="700" fill="${col(x.id)}">${ini}</text></g>`}
  return `<svg viewBox="${vb.map(v=>v.toFixed(1)).join(' ')}" role="img" aria-label="${t('map_title')}">${g}</svg>`}
function mapInfo(){
  if(!mapSel)return `<div class="empty">${t('map_hint')}</div>`;
  if(mapSel[0]==='f'){const f=FARMMAP.get(+mapSel.slice(1));if(!f||!canFarm(f.id))return'';const [from,to]=range(),K=kpis({farms:[f.id]},from,to),x=TECHMAP.get(f.tech);
    return `<div class="li" style="flex-wrap:wrap"><span class="av" style="color:var(--c${f.tech})">${ico('farm')}</span><div class="li-main"><span class="li-t">${esc(f.name)}</span><span class="li-s">${esc(f.breeder)} · ${esc(f.commune)} · ${activeCows(f.id).length} ${t('cows')}</span><span class="li-s">${esc(x.name)} · ${t('distBase',Math.round(km(x,f)))}</span></div><div class="li-end">${gchip('tria1',K.tria1)}</div>
    <div class="acts"><a class="btn" href="#elevage-${f.id}">${t('openFarm')}</a><a class="btn ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination=${f.lat},${f.lng}" target="_blank" rel="noopener">${ico('pin')} ${t('route')}</a></div></div>`}
  const x=TECHMAP.get(+mapSel.slice(1));if(!x||!(role.type==='admin'||(role.type==='tech'&&role.id===x.id)))return `<div class="empty">${t('map_hint')}</div>`;const l=lastPos(x.id);
  return `<div class="li" style="flex-wrap:wrap"><span class="av round" style="color:var(--c${x.id})">${x.name.split(' ').filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join('')}</span><div class="li-main"><span class="li-t">${esc(x.name)}</span><span class="li-s">${t('base')} : ${esc(x.baseTown)} · ${esc(x.zone)}</span>${l?`<span class="li-s">${t('lastSeen',esc(l.farm.name),fmt(l.date))}</span>`:''}</div>
  ${role.type==='admin'||role.id===x.id?`<div class="acts"><a class="btn ghost" href="#technicien-${x.id}">${t('openFarm')}</a></div>`:''}</div>`}
function vMap(){
  const zones=[...new Set(visFarms().map(f=>f.zone))];
  return `<div class="head"><h1>${t('map_title')}</h1><span class="sub">${visFarms().length} ${t('nav_farms').toLowerCase()}</span></div>
  <div class="mapctl">${zones.length>1?`<div class="seg">${[['all',t('map_all')]].concat(zones.map(z=>[z,z])).map(([v,l])=>`<input type="radio" name="mz" id="mz-${v}" value="${v}"${v===mapZone?' checked':''}><label for="mz-${v}">${esc(l)}</label>`).join('')}</div>`:''}
  ${role.type==='admin'?`<div class="field" style="max-width:300px"><label for="mt">${t('map_filter')}</label><select id="mt"><option value="0">${t('map_all')}</option>${TECHS.map(x=>`<option value="${x.id}"${x.id===mapTech?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div>`:''}
  ${role.type!=='farm'?`<label class="checkrow" for="ms" style="max-width:320px"><input type="checkbox" id="ms"${mapShowTech?' checked':''}><span>${t('map_techs')}</span></label>`:''}</div>
  <div class="mapbox" id="mapbox">${mapSVG()}</div>
  <div class="legend">${(role.type==='admin'?TECHS:TECHS.filter(x=>visFarms().some(f=>f.tech===x.id))).map(x=>`<span><i style="background:var(--c${x.id});border-radius:50%"></i>${esc(x.name)}</span>`).join('')}<span><i style="border:2px solid var(--muted);background:var(--surface)"></i>${t('legendTech')}</span></div>
  <div class="card list" id="mapinfo">${mapInfo()}</div>
  <p class="note" style="margin:0">${t('map_note')}</p>`}
function bindMap(){
  const redraw=()=>{document.getElementById('mapbox').innerHTML=mapSVG();document.getElementById('mapinfo').innerHTML=mapInfo()};
  document.querySelectorAll('input[name=mz]').forEach(r=>r.onchange=()=>{mapZone=r.value;redraw()});
  const mt=document.getElementById('mt');if(mt)mt.onchange=()=>{mapTech=+mt.value;redraw()};
  const ms=document.getElementById('ms');if(ms)ms.onchange=()=>{mapShowTech=ms.checked;redraw()};
  const box=document.getElementById('mapbox');
  const pickMk=ev=>{const m=ev.target.closest('.mk');if(!m)return;mapSel=m.dataset.k;redraw();document.getElementById('mapinfo').scrollIntoView({block:'nearest'})};
  box.onclick=pickMk;box.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pickMk(ev)}};
}
document.addEventListener('click',ev=>{const a=ev.target.closest('[data-focus]');if(a){mapSel='f'+a.dataset.focus;mapZone='all';mapTech=0}});

/* ---------- Saisie ---------- */
const BULLS=['ALTAÏR · Holstein','BRONCO · Holstein','CÉLESTE · Holstein sexée','DIABOLO · Montbéliarde','ÉTOILE · Montbéliarde','FENNEC · Holstein'];
function bullList(){const n=new Map();for(const e of BASE_EVENTS)if(e.type==='ia'&&e.bull)n.set(e.bull,(n.get(e.bull)||0)+1);return[...n.entries()].sort((a,b)=>b[1]-a[1]).slice(0,30).map(x=>x[0])}
const REPRO_ALL=['ia','diag','velage','chaleur','avort','tarissement'],REPRO_FARM=['velage','chaleur','avort','tarissement'];
const MVT_ALL=['achat','vente','mort','reforme','transfert'],MVT_FARM=['achat','vente','mort','reforme'];
let entryState={farm:null,cow:null,type:null};
function vEntry(cowId){
  const farms=visFarms();
  if(!farms.length)return `<div class="head"><h1>${t('entryTitle')}</h1></div><p class="note">${t('noFarms')}</p>`;
  if(cowId){const c=COWMAP.get(cowId);entryState={farm:c.farm,cow:cowId,type:entryState.type}}
  if(!entryState.farm||!farms.some(f=>f.id===entryState.farm))entryState.farm=farms[0].id;
  const rep=role.type==='farm'?REPRO_FARM:REPRO_ALL,mv=role.type==='farm'?MVT_FARM:MVT_ALL,types=rep.concat(mv);
  const tg=list=>`<div class="typegrid" role="radiogroup">${list.map(ty=>`<input type="radio" name="type" id="ty-${ty}" value="${ty}"${ty===entryState.type?' checked':''}><label for="ty-${ty}"><span class="eb t-${ty}">${ico(EICON[ty])}</span>${t('e_'+ty)}</label>`).join('')}</div>`;
  if(!types.includes(entryState.type))entryState.type=types[0];
  return `<div class="head"><h1>${t('entryTitle')}</h1><span class="note">${t(store.LIVE?'entryNoteLive':'entryNote')}</span></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn ghost" href="#controle-${entryState.farm}">${ico('flask')} ${t('ml_ctlBtn')}</a><a class="btn ghost" href="#livraison-${entryState.farm}">${ico('truck')} ${t('ml_delBtn')}</a></div>
  <form id="entry" novalidate>
    ${farms.length>1?`<div class="field"><label for="f-farm">${t('f_farm')}</label><select id="f-farm">${farms.map(f=>`<option value="${f.id}"${f.id===entryState.farm?' selected':''}>${esc(f.name)} · ${esc(f.breeder)}</option>`).join('')}</select></div>`:`<input type="hidden" id="f-farm" value="${farms[0].id}">`}
    <div class="field"><span class="lab">${t('f_type')}</span><span class="typegroup">${t('grp_repro')}</span>${tg(rep)}<span class="typegroup">${t('grp_mvt')}</span>${tg(mv)}</div>
    <div class="field" id="f-cow-wrap"><label for="f-cow">${t('f_cow')}</label><select id="f-cow"></select></div>
    <div class="field"><label for="f-date">${t('f_date')}</label><input type="date" id="f-date" value="${ymd(TODAY)}" max="${ymd(TODAY)}"></div>
    <div id="f-extra" style="display:flex;flex-direction:column;gap:14px"></div>
    <div id="f-err" class="err" hidden></div>
    <button class="btn" type="submit">${t('save')}</button>
  </form>
  ${USER.length?`<button class="btn danger" type="button" id="reset">${t('reset')} (${USER.length})</button>`:''}`;
}
function seg(name,opts,sel){return `<div class="seg">${opts.map(([v,l])=>`<input type="radio" name="${name}" id="${name}-${v}" value="${v}"${v===sel?' checked':''}><label for="${name}-${v}">${l}</label>`).join('')}</div>`}
function extraFields(){
  const ty=entryState.type,f=FARMMAP.get(entryState.farm);
  if(ty==='ia'){const def=role.type==='tech'?role.id:f.tech;
    return `<div class="field"><label for="f-tech">${t('f_tech')}</label><select id="f-tech">${TECHS.filter(x=>role.type==='tech'?x.id===role.id:isActive(x)).map(x=>`<option value="${x.id}"${x.id===def?' selected':''}>${esc(x.name)}${x.id===f.tech?'':' ('+t('replace')+')'}</option>`).join('')}</select></div>
    <div class="field"><label for="f-bull">${t('f_bull')}</label>${store.LIVE?`<input type="text" id="f-bull" list="bulls" autocomplete="off"><datalist id="bulls">${bullList().map(b=>`<option value="${esc(b)}">`).join('')}</datalist>`:`<select id="f-bull">${BULLS.map(b=>`<option>${esc(b)}</option>`).join('')}</select>`}</div>`}
  if(ty==='diag')return `<div class="field"><span class="lab">${t('f_res')}</span>${seg('res',[['pleine',t('r_pleine')],['vide',t('r_vide')]],'pleine')}</div><div class="field"><span class="lab">${t('f_meth')}</span>${seg('meth',[['echo',t('m_echo')],['palper',t('m_palper')]],'echo')}</div>`;
  if(ty==='velage')return `<div class="field"><span class="lab">${t('f_ease')}</span>${seg('ease',[['n',t('ez_n')],['a',t('ez_a')],['c',t('ez_c')]],'n')}</div><div class="field"><span class="lab">${t('f_calf')}</span>${seg('sex',[['f',t('sx_f')],['m',t('sx_m')]],'f')}</div>`;
  if(ty==='reforme')return `<div class="field"><span class="lab">${t('f_motif')}</span>${seg('motif',[['inf',t('mo_inf')],['mal',t('mo_mal')],['prod',t('mo_prod')]],'inf')}</div>`;
  if(ty==='achat')return `<div class="importbox"><span class="ti">${ico('login')}</span><div style="display:flex;flex-direction:column;gap:8px;min-width:0"><b>${t('imp_title')}</b><label class="btn ghost" for="f-import">${t('imp_btn')}</label><input type="file" id="f-import" class="vh" accept=".json,application/json"></div></div>
    <div class="field"><label for="f-num">${t('f_num')}</label><input type="text" id="f-num" placeholder="MA 123456" autocomplete="off"></div>
    <div class="field"><label for="f-breed">${t('breed')}</label><select id="f-breed">${['Holstein','Montbéliarde','Croisée','Fleckvieh'].map(b=>`<option>${b}</option>`).join('')}</select></div>
    <div class="field"><label for="f-birth">${t('f_birth')}</label><input type="date" id="f-birth" value="${ymd(TODAY-900)}" max="${ymd(TODAY)}"></div>
    <div class="field"><label for="f-lact">${t('f_lact')}</label><select id="f-lact">${[0,1,2,3,4,5,6].map(n=>`<option value="${n}"${n===1?' selected':''}>${n===0?t('st_heifer')+' (0)':n}</option>`).join('')}</select></div>
    <div class="field"><label for="f-prov">${t('f_prov')}</label><input type="text" id="f-prov" autocomplete="off"></div>
    <div class="field"><label for="f-price">${t('f_price')}</label><input type="number" id="f-price" inputmode="numeric" min="0" step="500"></div>`;
  if(ty==='vente')return `<div class="field"><span class="lab">${t('f_dest')}</span>${seg('dest',[['elev',t('d_elev')],['souk',t('d_souk')],['abat',t('d_abat')]],'elev')}</div>
    <div class="field"><label for="f-buyer">${t('f_buyer')}</label><input type="text" id="f-buyer" autocomplete="off"></div>
    <div class="field"><label for="f-price">${t('f_price')}</label><input type="number" id="f-price" inputmode="numeric" min="0" step="500"></div>`;
  if(ty==='mort')return `<div class="field"><span class="lab">${t('f_cause')}</span>${seg('cause',[['mal',t('c_mal')],['acc',t('c_acc')],['velage',t('c_velage')],['inc',t('c_inc')]],'mal')}</div>`;
  if(ty==='transfert')return `<div class="field"><span class="lab">${t('tr_scope')}</span>${seg('scope',[['int',t('tr_int')],['ext',t('tr_ext')]],'int')}</div>
    <div class="field" id="tr-int"><label for="f-to">${t('f_to')}</label><select id="f-to">${FARMS.filter(x=>x.id!==entryState.farm).map(x=>`<option value="${x.id}">${esc(x.name)} · ${esc(x.breeder)} · ${esc(x.zone)}</option>`).join('')}</select></div>
    <div id="tr-ext" hidden style="display:flex;flex-direction:column;gap:14px">
      <div class="field"><label for="f-extName">${t('f_extName')}</label><input type="text" id="f-extName" autocomplete="off"></div>
      <div class="field"><label for="f-extRegion">${t('f_extRegion')}</label><input type="text" id="f-extRegion" autocomplete="off"></div>
      <div class="field"><label for="f-extContact">${t('f_extContact')}</label><input type="text" id="f-extContact" inputmode="tel" autocomplete="off"></div>
      <p class="note" style="margin:0">${t('exp_after')}</p></div>`;
  return'';
}
function fillCows(){
  const sel=document.getElementById('f-cow');const cows=activeCows(entryState.farm).sort((a,b)=>a.num.localeCompare(b.num));
  if(!cows.some(c=>c.id===entryState.cow))entryState.cow=cows[0]?cows[0].id:null;
  sel.innerHTML=cows.map(c=>`<option value="${c.id}"${c.id===entryState.cow?' selected':''}>${esc(c.num)} · ${statusLabel(A[c.id].status)}</option>`).join('');
}
function bindEntry(){
  const ff=document.getElementById('f-farm'),fc=document.getElementById('f-cow');
  const showCow=()=>{document.getElementById('f-cow-wrap').hidden=entryState.type==='achat'};
  fillCows();showCow();document.getElementById('f-extra').innerHTML=extraFields();
  if(ff.tagName==='SELECT')ff.onchange=()=>{entryState.farm=+ff.value;entryState.cow=null;fillCows();document.getElementById('f-extra').innerHTML=extraFields()};
  fc.onchange=()=>{entryState.cow=+fc.value};
  const fx=document.getElementById('f-extra');
  fx.addEventListener('change',ev=>{
    if(ev.target.name==='scope'){const ext=ev.target.value==='ext';document.getElementById('tr-ext').hidden=!ext;document.getElementById('tr-int').hidden=ext}
    if(ev.target.id==='f-import'){const file=ev.target.files&&ev.target.files[0];if(!file)return;const err=document.getElementById('f-err');
      if(store.LIVE&&!navigator.onLine){err.textContent=t('needNet');err.hidden=false;ev.target.value='';return}
      file.text().then(async txt=>{const dv=document.getElementById('f-date').value;const r=await importCow(JSON.parse(txt),entryState.farm,dv?Math.min(dn(dv),TODAY):TODAY);
        analyze();toast(t('imp_done',r.cow.num,r.n));location.hash='vache-'+r.cow.id}).catch(()=>{err.textContent=t('imp_bad');err.hidden=false;ev.target.value=''})}
  });
  document.querySelectorAll('input[name=type]').forEach(r=>r.onchange=()=>{entryState.type=r.value;showCow();document.getElementById('f-extra').innerHTML=extraFields()});
  document.getElementById('entry').onsubmit=async ev=>{
    ev.preventDefault();
    const sub=ev.target.querySelector('button[type=submit]');if(sub&&sub.disabled)return;
    const err=document.getElementById('f-err');const dv=document.getElementById('f-date').value;
    if(!dv||dn(dv)>TODAY){err.textContent=t('errDate');err.hidden=false;return}
    const ty=entryState.type,val=n=>{const r=document.querySelector(`input[name=${n}]:checked`);return r?r.value:null};
    const gv=id=>{const el=document.getElementById(id);return el?el.value.trim():''};
    let cow=+fc.value;
    if(ty==='achat'){const num=gv('f-num');if(!num){err.textContent=t('errNum');err.hidden=false;return}
      const lact=+gv('f-lact'),nc={id:Math.max(0,...COWS.map(c=>c.id))+1,farm:entryState.farm,farm0:entryState.farm,num,breed:gv('f-breed'),heifer:lact===0,bought:true,boughtOn:dn(dv),lact0:lact,birth:gv('f-birth')?dn(gv('f-birth')):null,user:true};
      if(store.LIVE){
        if(!navigator.onLine){err.textContent=t('needNet');err.hidden=false;return}
        try{if(sub)sub.disabled=true;const row=await store.createAnimal(nc);Object.assign(nc,store.mapCow(row,TODAY));delete nc.user}
        catch(x){if(sub)sub.disabled=false;err.textContent=x&&x.code==='23505'?t('dupTag'):t('saveErr',x&&x.message||'');err.hidden=false;return}
      }else{if(nc.birth==null)nc.birth=TODAY-900;USER_COWS.push(nc);saveUserCows()}
      if(nc.birth==null)nc.birth=TODAY-900;
      COWS.push(nc);COWMAP.set(nc.id,nc);cow=nc.id}
    const ext=ty==='transfert'&&val('scope')==='ext';
    if(ty==='transfert'&&!ext&&!gv('f-to')){err.textContent=t('errTo');err.hidden=false;return}
    if(ext&&!gv('f-extName')){err.textContent=t('errExt');err.hidden=false;return}
    const e={id:store.LIVE?newId():'u'+Date.now(),user:true,cow,type:ty,date:dn(dv)};
    if(ty==='achat'){e.prov=gv('f-prov');e.price=+gv('f-price')||null}
    if(ty==='vente'){e.dest=val('dest');e.buyer=gv('f-buyer');e.price=+gv('f-price')||null}
    if(ty==='mort')e.cause=val('cause');
    if(ty==='transfert'){e.from=COWMAP.get(cow).farm;if(ext){e.ext=true;e.extName=gv('f-extName');e.extRegion=gv('f-extRegion');e.extContact=gv('f-extContact')}else e.to=+gv('f-to')}
    if(ty==='ia'){e.tech=+document.getElementById('f-tech').value;e.bull=document.getElementById('f-bull').value}
    if(ty==='diag'){e.res=val('res');e.meth=val('meth');e.tech=role.type==='tech'?role.id:FARMMAP.get(COWMAP.get(cow).farm).tech}
    if(ty==='velage'){e.ease=val('ease');e.sex=val('sex')}
    if(ty==='reforme')e.motif=val('motif');
    if(store.LIVE){const fid=ty==='achat'?entryState.farm:COWMAP.get(cow).farm;delete e.user;BASE_EVENTS.push(e);store.addEvent(e,fid).then(afterSync)}else{USER.push(e);saveUser()}
    analyze();
    toast(ty==='achat'?t('newCow',COWMAP.get(cow).num):t('saved',t('e_'+ty),COWMAP.get(cow).num));
    if(ty==='transfert'&&!e.ext&&!canFarm(e.to)){location.hash='elevage-'+e.from;return}
    location.hash='vache-'+cow;
  };
  const rb=document.getElementById('reset');
  if(rb){let armed=false;rb.onclick=()=>{if(!armed){armed=true;rb.textContent=t('resetConfirm',USER.length);return}USER=[];saveUser();USER_COWS=[];saveUserCows();location.reload()}}
}
let tt;function toast(m){const el=document.getElementById('toast');el.textContent=m;el.hidden=false;clearTimeout(tt);tt=setTimeout(()=>el.hidden=true,2600)}

/* ---------- Production laitière (livraisons, contrôle laitier, lactations ICAR) ---------- */
const fmtN=(v,d=0)=>v==null||!isFinite(v)?'—':(+v).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const allMilk=()=>MILK.concat(USER_MILK);
// Regroupe les saisies d'une vache au même jour : la pesée puis, plus tard, les résultats du laboratoire
function mergeTests(list){const by=new Map();
  for(const e of list){const o=by.get(e.date)||{date:e.date,ids:[]};for(const f of ['am','pm','kg','fat','prot','scc'])if(e[f]!=null&&e[f]!=='')o[f]=+e[f];o.ids.push(e.id);by.set(e.date,o)}
  return [...by.values()].sort((a,b)=>a.date-b.date)}
function lactsOf(c){
  if(MCACHE.has(c.id))return MCACHE.get(c.id);
  const a=A[c.id],out=[];
  for(const cy of a.cycles){if(cy.calv==null)continue;
    const dry=cy.other.find(o=>o.type==='tarissement'&&o.date>cy.calv);
    let end=dry?dry.date:cy.end!=null?cy.end-1:null;
    if(a.reform&&a.reform.date>=cy.calv&&(end==null||a.reform.date<end))end=a.reform.date;
    const L=milk.lactation(cy.calv,end,mergeTests(cy.other.filter(o=>o.type==='controle')),TODAY);L.parity=cy.parity;out.push(L)}
  MCACHE.set(c.id,out);return out}
// Dernier jour de traite pris en compte : tarissement, ou aujourd'hui (une lactation sans tarissement saisi s'arrête à 400 j sans contrôle récent)
function lactEnd(L){if(L.end!=null)return L.end;if(L.last&&TODAY-L.last.date<=60)return TODAY;return Math.min(TODAY,L.calv+400)}
function inMilkNow(c){if(A[c.id].reform)return null;const Ls=lactsOf(c),L=Ls[Ls.length-1];return L&&L.end==null&&lactEnd(L)>=TODAY?L:null}
function monthBounds(k){const d=new Date(TODAY*864e5);const a=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()-k,1)/864e5,b=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()-k+1,1)/864e5-1;return{a,b:Math.min(b,TODAY),m:new Date(a*864e5).getUTCMonth(),y:new Date(a*864e5).getUTCFullYear()}}
const monthName=M=>MONTHS[lang][M.m]+' '+M.y;
function monthStats(fids,k){const M=monthBounds(k),fs=new Set(fids);let est=0,cd=0;
  for(const c of COWS){if(!fs.has(c.farm))continue;for(const L of lactsOf(c)){if(L.calv>M.b)continue;if(L.n)est+=L.between(M.a-L.calv,M.b-L.calv+1);const hi=Math.min(M.b,lactEnd(L)),lo=Math.max(M.a,L.calv);if(hi>=lo)cd+=hi-lo+1}}
  const del=milk.deliveredBetween(allMilk().filter(d=>fs.has(d.farm)),M.a,M.b);
  return{...M,k,del,est:est/milk.KG_PER_L,cd,perCow:cd?del/cd:null}}
function lastSession(fids){
  if(fids.length>1){const S=fids.map(f=>lastSession([f])).filter(Boolean);if(!S.length)return null;const rows=S.flatMap(x=>x.rows);
    const avg=f=>{const v=rows.map(r=>r.x[f]).filter(v=>v!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};const sc=rows.filter(r=>r.x.scc!=null);
    return{date:Math.max(...S.map(x=>x.date)),from:Math.min(...S.map(x=>x.date)),rows,n:rows.length,kg:avg('kg'),fat:avg('fat'),prot:avg('prot'),ecm:avg('ecm'),high:sc.length?sc.filter(r=>r.x.scc>milk.SCC_HIGH).length/sc.length*100:null,nScc:sc.length}}
  const fs=new Set(fids);let last=null;const rows=[];
  for(const c of COWS){if(!fs.has(c.farm)||A[c.id].reform)continue;for(const L of lactsOf(c))for(const x of L.tests)if(x.date<=TODAY&&(last==null||x.date>last))last=x.date}
  if(last==null||TODAY-last>75)return null;
  for(const c of COWS){if(!fs.has(c.farm)||A[c.id].reform)continue;for(const L of lactsOf(c)){const x=L.tests.filter(x=>x.date>=last-6&&x.date<=last).pop();if(x)rows.push({c,L,x})}}
  const avg=f=>{const v=rows.map(r=>r.x[f]).filter(v=>v!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  const sc=rows.filter(r=>r.x.scc!=null);
  return{date:last,rows,n:rows.length,kg:avg('kg'),fat:avg('fat'),prot:avg('prot'),ecm:avg('ecm'),high:sc.length?sc.filter(r=>r.x.scc>milk.SCC_HIGH).length/sc.length*100:null,nScc:sc.length}}
function herd305(fids){const fs=new Set(fids),L5=[];
  for(const c of COWS){if(!fs.has(c.farm))continue;for(const L of lactsOf(c)){if(!L.m305||L.m305.kind!=='real')continue;const close=L.end!=null&&L.end<L.calv+305?L.end:L.calv+305;if(close>TODAY||TODAY-close>365)continue;L5.push(L)}}
  const avg=f=>{const v=L5.map(L=>L.m305[f]).filter(v=>v!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  return{n:L5.length,milk:avg('milk'),fatP:avg('fatP'),protP:avg('protP'),ecm:avg('ecm')}}
function milkAlerts(fids){const fs=new Set(fids),G={scc2:[],keto:[],acid:[],noctl:[]};
  for(const c of COWS){if(!fs.has(c.farm))continue;const L=inMilkNow(c);if(!L)continue;
    const T=L.tests,x=T[T.length-1],y=T[T.length-2];
    if(x&&y&&x.scc>milk.SCC_HIGH&&y.scc>milk.SCC_HIGH)G.scc2.push({c,txt:fmtN(y.scc)+' → '+fmtN(x.scc)+' ×1000'});
    if(x&&x.fat&&x.prot&&TODAY-x.date<=45){const r=x.fat/x.prot;if(r>1.5&&x.dim<=100)G.keto.push({c,txt:t('ml_FP')+' '+nf(r,2)+' · '+x.dim+' '+t('u_j')});else if(r<1)G.acid.push({c,txt:t('ml_FP')+' '+nf(r,2)})}
    const dim=TODAY-L.calv;if(dim>=20&&(!x||TODAY-x.date>45))G.noctl.push({c,txt:x?fmt(x.date):t('ml_dimL')+' : '+dim})}
  return G}
function milkChart(S){
  const W=640,H=220,Lm=52,Rr=10,T=14,B=30,max=Math.max(1,...S.map(p=>Math.max(p.del,p.est)))*1.12;
  const step=[100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000].find(s=>max/s<=5)||1e6;
  const bw=(W-Lm-Rr)/S.length,x=i=>Lm+i*bw+bw/2,y=v=>T+(1-v/max)*(H-T-B);
  let g='';for(let v=0;v<=max;v+=step)g+=`<line x1="${Lm}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${Lm-6}" y="${y(v)+4}" text-anchor="end">${v>=1000?fmtN(v/1000)+' k':v}</text>`;
  S.forEach((p,i)=>{if(p.del>0)g+=`<rect x="${(x(i)-bw*.32).toFixed(1)}" y="${y(p.del).toFixed(1)}" width="${(bw*.64).toFixed(1)}" height="${(y(0)-y(p.del)).toFixed(1)}" rx="3" fill="var(--accent)" opacity="${p.k===0?.4:.85}"><title>${monthName(p)} : ${fmtN(p.del)} ${t('ml_L')}</title></rect>`;
    g+=`<text x="${x(i)}" y="${H-10}" text-anchor="middle">${MONTHS[lang][p.m]}</text>`});
  const pe=S.map((p,i)=>({p,i})).filter(o=>o.p.est>0);
  if(pe.length>1)g+=`<path d="${pe.map((o,j)=>(j?'L':'M')+x(o.i).toFixed(1)+' '+y(o.p.est).toFixed(1)).join(' ')}" fill="none" stroke="var(--c2)" stroke-width="2.2" stroke-dasharray="6 4"/>`+pe.map(o=>`<circle cx="${x(o.i)}" cy="${y(o.p.est)}" r="3" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"><title>${monthName(o.p)} : ${fmtN(o.p.est)} ${t('ml_L')}</title></circle>`).join('');
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('ml_chart')}">${g}</svg></div>
  <div class="legend"><span><i style="background:var(--accent)"></i>${t('ml_lgDel')}</span><span><i style="background:var(--c2)"></i>${t('ml_lgEst')}</span></div>`}
const sum4=items=>`<div class="summary four">${items.map(([ic,v,l,cls])=>`<div class="sum ${cls||'k-milk'}"><span class="ti">${ico(ic)}</span><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
const sccChip=v=>v==null?'—':`<span class="chip ${v>milk.SCC_HIGH?'bad':'good'}">${fmtN(v)}</span>`;
function milkHead(fids){const cur=monthStats(fids,0),prev=monthStats(fids,1);
  const nl=COWS.filter(c=>fids.includes(c.farm)&&inMilkNow(c)).length;
  return sum4([['milk',fmtN(cur.del)+' <small>'+t('ml_L')+'</small>',t('ml_cur',monthName(cur))+' · '+t('ml_curTo',fmt(TODAY))],['calendar',fmtN(prev.del)+' <small>'+t('ml_L')+'</small>',t('ml_cur',monthName(prev))],
    ['trend',nf(prev.perCow,1),t('ml_perCow',monthName(prev))],['cow',nl,t('ml_inMilk')]])}
function sessionBlock(fids,showFarm){const s=lastSession(fids);
  if(!s)return `<section><h2>${t('ml_last')}</h2><div class="card"><div class="empty">${t('ml_noCtl')}</div></div></section>`;
  const rows=s.rows.slice().sort((a,b)=>b.x.kg-a.x.kg);
  return `<section><div class="sec-h"><h2>${t('ml_last')}</h2><span class="note">${s.from!=null&&s.from!==s.date?t('ml_period',fmt(s.from),fmt(s.date)):t('ml_lastOn',fmt(s.date))}</span></div>
  ${sum4([['users',s.n,t('ml_nTested')],['milk',nf(s.kg,1),t('ml_avgKg')],['drop',nf(s.fat,2)+' / '+nf(s.prot,2),t('ml_tb')+' / '+t('ml_tp')+' %'],['alert',s.high==null?'—':nf(s.high,0)+' %',t('ml_sccHigh'),s.high>20?'k-bad':'k-milk']])}
  ${showFarm?'':`<div class="tablewrap"><table><thead><tr><th>${t('ml_cow')}</th><th class="n">${t('ml_dim')}</th><th class="n">${t('ml_milk')}</th><th class="n">${t('ml_tb')}</th><th class="n">${t('ml_tp')}</th><th class="n">${t('ml_scc')}</th></tr></thead><tbody>
  ${rows.map(({c,x})=>`<tr class="link" onclick="location.hash='vache-${c.id}'"><td><a class="num" href="#vache-${c.id}" style="font-weight:600">${esc(c.num)}</a>${x.method==='AT'?' <span class="chip warn">×2</span>':''}</td><td class="n">${x.dim}</td><td class="n"><b>${nf(x.kg,1)}</b></td><td class="n">${nf(x.fat,2)}</td><td class="n">${nf(x.prot,2)}</td><td class="n">${sccChip(x.scc)}</td></tr>`).join('')}</tbody></table></div>`}</section>`}
function alertBlock(fids){const G=milkAlerts(fids),many=fids.length>1,IC2={scc2:'alert',keto:'flame',acid:'drop',noctl:'clock'},CL={scc2:'k-heat',keto:'k-diag',acid:'k-diag',noctl:'k-insem'};
  return `<section><h2>${t('ml_alerts')}</h2><div class="groups">${Object.keys(G).map(k=>`<div class="groups-i"><div class="gh ${CL[k]}"><span class="ti">${ico(IC2[k])}</span>${t('al_'+k)} <span class="count">${G[k].length}</span></div><div class="card list" style="margin-top:8px">${G[k].length?G[k].slice(0,6).map(({c,txt})=>`<a class="li" href="#vache-${c.id}"><span class="av ${A[c.id].status.k}">${ico('cow')}</span><div class="li-main"><span class="li-t num">${esc(c.num)}</span><span class="li-s">${many?esc(FARMMAP.get(c.farm).name)+' · ':''}${esc(txt)}</span></div>${CHEV}</a>`).join('')+(G[k].length>6?`<div class="empty">${t('m_more',G[k].length-6)}</div>`:''):`<div class="empty">${t('nothing')}</div>`}</div></div>`).join('')}</div></section>`}
function herdBlock(fids){const H=herd305(fids);
  return `<div class="sec-h"><h3 style="margin:0">${t('ml_herd305')}</h3></div>${sum4([['milk',fmtN(H.milk)+' <small>'+t('ml_kgU')+'</small>',t('ml_305')+' · '+t('ml_milk')],['drop',nf(H.fatP,2)+' %',t('ml_fat')],['drop',nf(H.protP,2)+' %',t('ml_prot')],['trend',fmtN(H.ecm)+' <small>'+t('ml_kgU')+'</small>','ECM 305 j']])}<span class="note">${t('ml_herd305n',H.n)}</span>`}
function vMilk(fid){
  const farms=visFarms();if(!fid&&farms.length===1)fid=farms[0].id;
  if(fid)return vMilkFarm(fid);
  const fids=farms.map(f=>f.id),S=[];for(let k=11;k>=0;k--)S.push(monthStats(fids,k));
  const rows=farms.map(f=>{const p=monthStats([f.id],1),s=lastSession([f.id]),H=herd305([f.id]);return{f,p,s,H}}).sort((a,b)=>(b.p.perCow??-1)-(a.p.perCow??-1));
  const prevName=monthName(monthBounds(1));
  return `<div class="head"><span class="eyebrow">${role.type==='tech'?esc(TECHMAP.get(role.id).name):t('inv_all')}</span><h1>${t('ml_title')}</h1><span class="sub">${farms.length} ${t('nav_farms').toLowerCase()}</span></div>
  ${milkHead(fids)}
  <section><h2>${t('ml_chart')}</h2>${milkChart(S)}<span class="note">${t('ml_gapNote')}</span></section>
  <section><h2>${t('ml_lacts')}</h2>${herdBlock(fids)}</section>
  ${sessionBlock(fids,true)}
  <section><h2>${t('inv_byfarm')}</h2><div class="tablewrap"><table><thead><tr><th>${t('f_farm')}</th><th class="n">${t('ml_delOf',MONTHS[lang][monthBounds(1).m])}</th><th class="n">${t('ml_vl')}</th><th class="n">${t('ml_avg305')}</th><th class="n">${t('ml_scc')} &gt; 200</th></tr></thead><tbody>
  ${rows.map(({f,p,s,H})=>`<tr class="link" onclick="location.hash='lait-${f.id}'"><td><a href="#lait-${f.id}" style="font-weight:600">${esc(f.name)}</a><div class="note">${esc(f.breeder)}</div></td><td class="n">${fmtN(p.del)}</td><td class="n"><b>${nf(p.perCow,1)}</b></td><td class="n">${fmtN(H.milk)}</td><td class="n">${s&&s.high!=null?`<span class="chip ${s.high>20?'bad':s.high>10?'warn':'good'}">${nf(s.high,0)} %</span>`:'—'}</td></tr>`).join('')}</tbody></table></div><span class="note">${t('ml_vl')} : ${t('ml_perCow',prevName)}</span></section>
  ${alertBlock(fids)}
  <p class="note">${t('ml_methods')}</p>`;
}
function vMilkFarm(id){
  const f=FARMMAP.get(id),S=[];for(let k=11;k>=0;k--)S.push(monthStats([id],k));
  const cur=COWS.filter(c=>c.farm===id).map(c=>({c,L:inMilkNow(c)})).filter(x=>x.L).sort((a,b)=>((b.L.m305&&b.L.m305.milk)||0)-((a.L.m305&&a.L.m305.milk)||0));
  const dels=allMilk().filter(d=>d.farm===id).sort((a,b)=>b.to-a.to||b.from-a.from).slice(0,8);
  const NU=role.type==='nutri',back=role.type==='farm'?'':`<a class="back" href="#${NU?'alimentation':'elevage'}-${id}">${lang==='ar'?'→':'←'} ${NU?t('nu_title'):esc(f.name)}</a>`;
  return `${back}<div class="head"><span class="eyebrow">${esc(f.name)} · ${esc(f.breeder)}</span><h1>${t('ml_title')}</h1></div>
  ${NU?'':`<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="#controle-${id}">${ico('flask')} ${t('ml_ctlBtn')}</a><a class="btn ghost" href="#livraison-${id}">${ico('truck')} ${t('ml_delBtn')}</a></div>`}
  ${milkHead([id])}
  <section><h2>${t('ml_chart')}</h2>${milkChart(S)}<span class="note">${t('ml_gapNote')}</span></section>
  ${sessionBlock([id])}
  <section><h2>${t('ml_lacts')}</h2>${herdBlock([id])}
  <div class="sec-h"><h3 style="margin:0">${t('ml_cur305')} <span class="count">${cur.length}</span></h3><button class="btn ghost" type="button" id="ml-csv">${ico('copy')} ${t('ml_csv')}</button></div>
  <div class="tablewrap"><table><thead><tr><th>${t('ml_cow')}</th><th class="n">${t('ml_rank')}</th><th class="n">${t('ml_dim')}</th><th class="n">${t('ml_cum')}</th><th class="n">${t('ml_305')}</th><th class="n">${t('ml_peak')}</th></tr></thead><tbody>
  ${cur.map(({c,L})=>`<tr class="link" onclick="location.hash='vache-${c.id}'"><td><a class="num" href="#vache-${c.id}" style="font-weight:600">${esc(c.num)}</a></td><td class="n">${L.parity}</td><td class="n">${L.dimNow}</td><td class="n">${L.total?fmtN(L.total.milk):'—'}</td><td class="n">${L.m305?`<b>${fmtN(L.m305.milk)}</b>${L.m305.kind==='proj'?`<div class="note">${t('ml_proj')}</div>`:''}`:'—'}</td><td class="n">${L.peak?nf(L.peak.kg,1):'—'}</td></tr>`).join('')}</tbody></table></div></section>
  ${alertBlock([id])}
  <section><div class="sec-h"><h2>${t('ml_dels')}</h2><a class="back" href="#livraison-${id}">${t('ml_delBtn')} ${CHEV}</a></div><div class="card list">${dels.length?dels.map(d=>`<div class="li"><span class="eb t-controle">${ico('truck')}</span><div class="li-main"><span class="li-t">${fmtN(d.litres)} ${t('ml_L')}</span><span class="li-s">${d.from===d.to?fmt(d.from):t('ml_period',fmt(d.from),fmt(d.to))}${d.note?' · '+esc(d.note):''}</span></div></div>`).join(''):`<div class="empty">${t('ml_noDel')}</div>`}</div></section>
  <p class="note">${t('ml_methods')}</p>`;
}
function bindMilk(id){const b=document.getElementById('ml-csv');if(!b)return;b.onclick=()=>{
  const L=[['boucle','race','lactation','velage','tarissement','jours_lactation','controles','lait_cumul_kg','lait_305j_kg','type_305j','mg_305j_kg','mp_305j_kg','tb_pct','tp_pct','ecm_305j_kg','pic_kg','jour_pic'].join(';')];
  for(const c of COWS){if(c.farm!==id)continue;for(const x of lactsOf(c)){const m=x.m305||{};L.push([c.num,c.breed,x.parity,ymd(x.calv),x.end!=null?ymd(x.end):'',x.dimNow,x.n,x.total?x.total.milk.toFixed(0):'',m.milk!=null?m.milk.toFixed(0):'',m.kind||'',m.fat!=null?m.fat.toFixed(1):'',m.prot!=null?m.prot.toFixed(1):'',m.fatP!=null?m.fatP.toFixed(2):'',m.protP!=null?m.protP.toFixed(2):'',m.ecm!=null?m.ecm.toFixed(0):'',x.peak?x.peak.kg.toFixed(1):'',x.peak?x.peak.dim:''].join(';'))}}
  offerFile('lactations-'+FARMMAP.get(id).name.replace(/[^\w-]+/g,'_')+'-'+ymd(TODAY)+'.csv','﻿'+L.join('\r\n'))}}

/* ----- Saisie du contrôle laitier (tout le troupeau en une fois) ----- */
let ctlState={date:null,mode:'2'};
function vControl(id){
  const f=FARMMAP.get(id),list=COWS.filter(c=>c.farm===id&&!A[c.id].reform).map(c=>({c,L:inMilkNow(c)})).filter(x=>x.L).sort((a,b)=>a.c.num.localeCompare(b.c.num));
  if(ctlState.date==null||ctlState.date>TODAY)ctlState.date=TODAY;
  const two=ctlState.mode==='2';
  return `<a class="back" href="#lait-${id}">${lang==='ar'?'→':'←'} ${t('ml_title')}</a>
  <div class="head"><span class="eyebrow">${esc(f.name)}</span><h1>${t('ml_ctlTitle')}</h1><span class="note">${t('ml_ctlNote')}</span></div>
  <form id="ctl" novalidate>
    <div class="field"><label for="c-date">${t('f_date')}</label><input type="date" id="c-date" value="${ymd(ctlState.date)}" max="${ymd(TODAY)}"></div>
    <div class="field"><span class="lab">${t('ml_mode')}</span>${seg('cmode',[['2',t('ml_m2')],['1',t('ml_m1')]],ctlState.mode)}</div>
    <div class="importbox"><span class="ti">${ico('flask')}</span><div style="display:flex;flex-direction:column;gap:8px;min-width:0"><b>${t('ml_lab')}</b><label class="btn ghost" for="c-lab">${t('ml_labBtn')}</label><input type="file" id="c-lab" class="vh" accept=".csv,.txt,text/csv"><span class="note">${t('ml_labNote')}</span></div></div>
    ${list.length?`<div class="ctl-list">${list.map(({c,L})=>{const lt=L.tests[L.tests.length-1];return `<div class="ctlrow card" data-cow="${c.id}"><div class="ctl-h"><b class="num">${esc(c.num)}</b><span class="note">${t('ml_dim')} ${TODAY-L.calv}${lt?' · '+t('ml_lastKg',nf(lt.kg,1)):''}</span></div>
      <div class="ctl-g">${two?`<label>${t('ml_am')}<input name="am" inputmode="decimal" autocomplete="off"></label><label>${t('ml_pm')}<input name="pm" inputmode="decimal" autocomplete="off"></label>`:`<label>${t('ml_kg')}<input name="kg" inputmode="decimal" autocomplete="off"></label>`}
      <label>${t('ml_fatF')}<input name="fat" inputmode="decimal" autocomplete="off"></label><label>${t('ml_protF')}<input name="prot" inputmode="decimal" autocomplete="off"></label><label>${t('ml_sccF')}<input name="scc" inputmode="numeric" autocomplete="off"></label></div></div>`}).join('')}</div>`:`<p class="note">${t('ml_noLact')}</p>`}
    <div id="c-err" class="err" hidden></div>
    ${list.length?`<button class="btn" type="submit">${t('ml_save')}</button>`:''}
  </form>`;
}
const LIM={am:[0,60],pm:[0,60],kg:[0,90],fat:[1.5,9],prot:[1.5,6],scc:[1,30000]};
const pnum=s=>{s=String(s||'').trim().replace(',','.');return s===''?null:+s};
function bindControl(id){
  const form=document.getElementById('ctl'),err=document.getElementById('c-err'),di=document.getElementById('c-date');
  const fill=()=>{const d=dn(di.value);form.querySelectorAll('.ctlrow').forEach(r=>{const c=COWMAP.get(+r.dataset.cow);let ex=null;for(const L of lactsOf(c))for(const x of L.tests)if(x.date===d)ex=x;
    r.querySelectorAll('input').forEach(i=>{const v=ex?ex[i.name]:null;i.value=v==null?'':String(v).replace('.',',');i.dataset.orig=i.value})})};
  fill();
  di.onchange=()=>{if(di.value)ctlState.date=Math.min(dn(di.value),TODAY);fill()};
  form.querySelectorAll('input[name=cmode]').forEach(r=>r.onchange=()=>{ctlState.mode=r.value;route()});
  document.getElementById('c-lab').onchange=ev=>{const file=ev.target.files&&ev.target.files[0];if(!file)return;file.text().then(txt=>{
    const lines=txt.replace(/^﻿/,'').split(/\r?\n/).filter(l=>l.trim());if(!lines.length)throw 0;
    const sep=(lines[0].match(/;/g)||[]).length>=(lines[0].match(/,/g)||[]).length?';':lines[0].includes('\t')?'\t':',';
    const H=lines[0].split(sep).map(h=>h.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''));
    const col=re=>H.findIndex(h=>re.test(h));
    const ci={num:col(/boucle|numero|num|animal|tag|identif/),fat:col(/^tb|mg|grasse|fat|butyr/),prot:col(/^tp|mp|prot/),scc:col(/cell|ccs|scc|ccis/),kg:col(/^lait|^kg|milk|quantit/)};
    if(ci.num<0){err.textContent=t('ml_labBad');err.hidden=false;return}
    const norm=s=>String(s).toUpperCase().replace(/[^0-9A-Z]/g,''),rows=new Map();form.querySelectorAll('.ctlrow').forEach(r=>rows.set(norm(COWMAP.get(+r.dataset.cow).num),r));
    let n=0,u=0;for(const l of lines.slice(1)){const v=l.split(sep);const r=rows.get(norm(v[ci.num]||''))||[...rows.entries()].find(([k])=>k.endsWith(norm(v[ci.num]||'#')))?.[1];
      if(!r){u++;continue}n++;for(const k of ['fat','prot','scc','kg']){if(ci[k]<0)continue;const raw=(v[ci[k]]||'').trim();if(!raw)continue;const inp=r.querySelector(`input[name=${k==='kg'&&ctlState.mode==='2'?'__':k}]`);if(inp)inp.value=raw.replace('.',',')}}
    err.hidden=true;toast(t('ml_labDone',n,u));ev.target.value=''}).catch(()=>{err.textContent=t('ml_labBad');err.hidden=false;ev.target.value=''})};
  form.onsubmit=ev=>{ev.preventDefault();err.hidden=true;
    if(!di.value||dn(di.value)>TODAY){err.textContent=t('errDate');err.hidden=false;return}
    const d=dn(di.value),out=[];
    for(const r of form.querySelectorAll('.ctlrow')){const c=COWMAP.get(+r.dataset.cow),e={};let changed=false;
      for(const i of r.querySelectorAll('input')){if(i.value.trim()===(i.dataset.orig||''))continue;const v=pnum(i.value);if(v==null)continue;const lim=LIM[i.name];
        if(isNaN(v)||v<lim[0]||v>lim[1]){err.textContent=t('ml_errV',c.num,i.value);err.hidden=false;i.focus();return}e[i.name]=v;changed=true}
      if(changed)out.push({c,e})}
    if(!out.length){err.textContent=t('ml_none');err.hidden=false;return}
    for(const {c,e} of out){const ev2={id:store.LIVE?newId():'u'+Date.now()+'-'+c.id,user:true,cow:c.id,type:'controle',date:d,...e};
      if(store.LIVE){delete ev2.user;BASE_EVENTS.push(ev2);store.addEvent(ev2,c.farm).then(afterSync)}else USER.push(ev2)}
    saveUser();analyze();toast(t('ml_savedN',out.length));location.hash='lait-'+id};
}

/* ----- Saisie d'une livraison ----- */
let delMode='day';
function vDeliv(id){const f=FARMMAP.get(id),dels=allMilk().filter(d=>d.farm===id).sort((a,b)=>b.to-a.to||b.from-a.from).slice(0,15);
  const M=monthBounds(1);
  return `<a class="back" href="#lait-${id}">${lang==='ar'?'→':'←'} ${t('ml_title')}</a>
  <div class="head"><span class="eyebrow">${esc(f.name)}</span><h1>${t('ml_delTitle')}</h1><span class="note">${t('ml_delNote')}</span></div>
  <form id="dlv" novalidate>
    <div class="field"><span class="lab">${t('f_type')}</span>${seg('dmode',[['day',t('ml_dDay')],['per',t('ml_dPer')]],delMode)}</div>
    ${delMode==='day'?`<div class="field"><label for="d-from">${t('f_date')}</label><input type="date" id="d-from" value="${ymd(TODAY)}" max="${ymd(TODAY)}"></div>`:
    `<div class="field"><label for="d-from">${t('ml_from')}</label><input type="date" id="d-from" value="${ymd(M.a)}" max="${ymd(TODAY)}"></div><div class="field"><label for="d-to">${t('ml_to')}</label><input type="date" id="d-to" value="${ymd(M.b)}" max="${ymd(TODAY)}"></div>`}
    <div class="field"><label for="d-l">${t('ml_litres')}</label><input type="text" id="d-l" inputmode="decimal" autocomplete="off"></div>
    <div class="field"><label for="d-note">${t('ml_note')}</label><input type="text" id="d-note" autocomplete="off"></div>
    <div id="d-err" class="err" hidden></div><button class="btn" type="submit">${t('save')}</button></form>
  <section><h2>${t('ml_dels')}</h2><div class="card list">${dels.length?dels.map(d=>`<div class="li"><span class="eb t-controle">${ico('truck')}</span><div class="li-main"><span class="li-t">${fmtN(d.litres)} ${t('ml_L')}</span><span class="li-s">${d.from===d.to?fmt(d.from):t('ml_period',fmt(d.from),fmt(d.to))}${d.note?' · '+esc(d.note):''}</span></div></div>`).join(''):`<div class="empty">${t('ml_noDel')}</div>`}</div></section>`}
function bindDeliv(id){const form=document.getElementById('dlv'),err=document.getElementById('d-err');
  form.querySelectorAll('input[name=dmode]').forEach(r=>r.onchange=()=>{delMode=r.value;route()});
  form.onsubmit=ev=>{ev.preventDefault();const fv=document.getElementById('d-from').value,tv=delMode==='day'?fv:document.getElementById('d-to').value;
    const from=fv?dn(fv):null,to=tv?dn(tv):null,l=pnum(document.getElementById('d-l').value),note=document.getElementById('d-note').value.trim();
    const bad=m=>{err.textContent=t(m);err.hidden=false};
    if(from==null||to==null||to<from||to>TODAY)return bad(to!=null&&to>TODAY?'errDate':'ml_errP');
    if(l==null||isNaN(l)||l<=0||l>200000)return bad('ml_errL');
    if(allMilk().some(d=>d.farm===id&&d.from<=to&&d.to>=from&&(delMode==='per'||d.from!==d.to)))return bad('ml_errOv');
    const row={id:store.LIVE?newId():'um'+Date.now(),farm:id,from,to,litres:l,note:note||null};
    if(store.LIVE){MILK.push(row);store.addMilk(row).then(afterSync)}else{USER_MILK.push(row);saveUserMilk()}
    toast(t('ml_delSaved',fmtN(l,l%1?1:0)));location.hash='lait-'+id}}

/* ----- Fiche vache : production ----- */
function cowMilk(c){const Ls=lactsOf(c);if(!Ls.length)return'';
  const L=Ls[Ls.length-1],prev=Ls.slice(0,-1).reverse();
  const flags=(L.m305&&L.m305.kind==='proj'&&L.n<6?`<div class="note">${t('ml_projFew',L.n)}</div>`:'')+L.flags.map(f=>`<div class="chip warn" style="white-space:normal;align-self:flex-start">${t('ml_flag_'+f)}</div>`).join('');
  const m=L.m305;
  const stats=L.n?sum4([['milk',L.last?nf(L.last.kg,1)+' <small>'+t('ml_kgd')+'</small>':'—',t('ml_lastOn',fmt(L.last.date))],['layers',fmtN(L.total.milk)+' <small>'+t('ml_kgU')+'</small>',t('ml_cum')+' · '+L.total.days+' '+t('u_j')],
    ['target',m?fmtN(m.milk)+' <small>'+t('ml_kgU')+'</small>':'—',t('ml_305')+(m?' · '+t(m.kind==='proj'?'ml_proj':'ml_real'):'')],['trend',nf(L.peak.kg,1)+' <small>'+t('ml_kgd')+'</small>',t('ml_peak')+' · '+t('ml_dim')+' '+L.peak.dim]]):'';
  return `<section id="lait"><div class="sec-h"><h2>${t('ml_title')}</h2><a class="back" href="#controle-${c.farm}">${t('ml_ctlBtn')} ${CHEV}</a></div>
  <div><h3 style="margin:0">${L.end==null?t('ml_lastLact'):t('ml_lactN',L.parity)}</h3><span class="note">${t('ml_lactN',L.parity)} · ${t('ml_calvOn',fmt(L.calv))}${L.end!=null?' · '+t('ml_dried',fmt(L.end)):''}</span></div>
  ${L.n?stats+(m&&m.fatP!=null?`<div class="note">${t('ml_tb')} ${nf(m.fatP,2)} % · ${t('ml_tp')} ${nf(m.protP,2)} % · ECM ${fmtN(m.ecm)} ${t('ml_kgU')}</div>`:'')+flags+lactCurve(L)+testsTable(L):`<div class="card"><div class="empty">${t('ml_noData')}</div></div>`}
  ${prev.length?`<h3 style="margin:6px 0 0">${t('ml_prevLacts')}</h3><div class="card list">${prev.map(x=>`<div class="li"><span class="eb t-controle">${ico('milk')}</span><div class="li-main"><span class="li-t">${t('ml_lactN',x.parity)} · ${x.m305?fmtN(x.m305.milk)+' '+t('ml_kgU')+' / '+t('ml_305'):'—'}</span><span class="li-s">${t('ml_calvOn',fmt(x.calv))}${x.m305&&x.m305.fatP!=null?' · '+t('ml_tb')+' '+nf(x.m305.fatP,2)+' · '+t('ml_tp')+' '+nf(x.m305.protP,2):''}${x.n?' · '+x.n+' '+t('ml_tests').toLowerCase():''}</span></div></div>`).join('')}</div>`:''}
  </section>`}
function lactCurve(L){const W=640,H=200,Lm=36,Rr=10,T=12,B=28,X=Math.max(305,L.dimNow,L.last?L.last.dim:0),Y=Math.max(10,...L.tests.map(x=>x.kg))*1.15;
  const x=d=>Lm+d/X*(W-Lm-Rr),y=v=>T+(1-v/Y)*(H-T-B);let g='';
  for(let v=0;v<=Y;v+=10)g+=`<line x1="${Lm}" x2="${W-Rr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${Lm-5}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
  for(let d=0;d<=X;d+=50)g+=`<text x="${x(d)}" y="${H-9}" text-anchor="middle">${d}</text>`;
  g+=`<line x1="${x(305)}" x2="${x(305)}" y1="${T}" y2="${y(0)}" stroke="var(--muted)" stroke-dasharray="3 4"/><text x="${x(305)-4}" y="${T+10}" text-anchor="end">305 j</text>`;
  if(L.projFn){const cv=L.projFn;let d='';for(let s=5;s<=Math.min(X,L.end!=null?L.end-L.calv:305);s+=5)d+=(d?'L':'M')+x(s).toFixed(1)+' '+y(Math.min(Y,cv(s))).toFixed(1);g+=`<path d="${d}" fill="none" stroke="var(--c2)" stroke-width="2" stroke-dasharray="6 4"/>`}
  g+=`<path d="${L.tests.map((p,i)=>(i?'L':'M')+x(p.dim).toFixed(1)+' '+y(p.kg).toFixed(1)).join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.2"/>`+L.tests.map(p=>`<circle cx="${x(p.dim)}" cy="${y(p.kg)}" r="3.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"><title>${fmt(p.date)} · ${nf(p.kg,1)} kg</title></circle>`).join('');
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('ml_curve')}">${g}</svg></div><div class="legend"><span><i style="background:var(--accent)"></i>${t('ml_lgTests')}</span>${L.curve?`<span><i style="background:var(--c2)"></i>${t('ml_lgFit')}</span>`:''}<span>${t('ml_dimL')}</span></div>`}
function testsTable(L){return `<div class="card cats"><details class="cat"><summary><span class="ti">${ico('flask')}</span><div class="li-main"><span class="li-t">${t('ml_tests')}</span></div><div class="cat-n"><b class="num">${L.n}</b></div></summary>
  <div class="tablewrap" style="border:0;box-shadow:none"><table><thead><tr><th>${t('f_date')}</th><th class="n">${t('ml_dim')}</th><th class="n">${t('ml_milk')}</th><th class="n">${t('ml_tb')}</th><th class="n">${t('ml_tp')}</th><th class="n">${t('ml_scc')}</th></tr></thead><tbody>
  ${L.tests.slice().reverse().map(x=>`<tr><td class="num">${fmt(x.date)}</td><td class="n">${x.dim}</td><td class="n"><b>${nf(x.kg,1)}</b>${x.method==='AT'?' ×2':''}</td><td class="n">${nf(x.fat,2)}</td><td class="n">${nf(x.prot,2)}</td><td class="n">${sccChip(x.scc)}</td></tr>`).join('')}</tbody></table></div></details></div>`}
function milkCard(fids,link){const prev=monthStats(fids,1),H=herd305(fids),s=lastSession(fids);
  return `<a class="milkcard card" href="#${link}"><span class="ti">${ico('milk')}</span><div class="li-main"><span class="li-t">${t('ml_title')}</span><span class="li-s">${t('ml_cur',monthName(prev))} : <b>${fmtN(prev.del)} ${t('ml_L')}</b> · ${nf(prev.perCow,1)} ${t('ml_vl')} · ${t('ml_avg305')} ${fmtN(H.milk)} ${t('ml_kgU')}${s&&s.high!=null?' · '+t('ml_scc')+' > 200 : '+nf(s.high,0)+' %':''}</span></div>${CHEV}</a>`}

/* ---------- Centre : créer ou modifier un élevage, un technicien ---------- */
const saveUserRefs=()=>{if(store.LIVE)return;try{localStorage.setItem('rt-user-refs',JSON.stringify({farms:USER_FARMS,techs:USER_TECHS}))}catch(e){}};
function upsertRef(list,map,x){const i=list.findIndex(y=>y.id===x.id);if(i>=0)list[i]=Object.assign(list[i],x);else list.push(x);map.set(x.id,list.find(y=>y.id===x.id))}
function vFarmForm(id){
  const f=id?FARMMAP.get(id):null,zones=[...new Set(FARMS.map(x=>x.zone).concat(TECHS.map(x=>x.zone)).filter(Boolean))].sort();
  const back=f?`<a class="back" href="#elevage-${f.id}">${lang==='ar'?'→':'←'} ${esc(f.name)}</a>`:`<a class="back" href="#elevages">${lang==='ar'?'→':'←'} ${t('nav_farms')}</a>`;
  const v=k=>f&&f[k]!=null?esc(f[k]):'';
  return `${back}<div class="head"><h1>${t(f?'ff_edit':'ff_new')}</h1><span class="note">${t('ff_note')}</span></div>
  <form id="ff" novalidate>
    <div class="field"><label for="ff-name">${t('ff_name')} *</label><input type="text" id="ff-name" value="${v('name')}" placeholder="${t('ff_nameEx')}" autocomplete="off"></div>
    <div class="field"><label for="ff-breeder">${t('breeder')} *</label><input type="text" id="ff-breeder" value="${v('breeder')}" autocomplete="off"></div>
    <div class="field"><label for="ff-phone">${t('ff_phone')}</label><input type="text" id="ff-phone" inputmode="tel" value="${v('phone')}" placeholder="06 12 34 56 78" autocomplete="off"></div>
    <div class="field"><label for="ff-commune">${t('commune')}</label><input type="text" id="ff-commune" value="${v('commune')}" autocomplete="off"></div>
    <div class="field"><label for="ff-zone">${t('zone')}</label><input type="text" id="ff-zone" list="ff-zones" value="${v('zone')}" autocomplete="off"><datalist id="ff-zones">${zones.map(z=>`<option value="${esc(z)}">`).join('')}</datalist></div>
    <div class="field"><label for="ff-tech">${t('mainTech')} *</label>${activeTechs().length?`<select id="ff-tech">${TECHS.filter(x=>isActive(x)||(f&&f.tech===x.id)).map(x=>`<option value="${x.id}"${f&&f.tech===x.id?' selected':''}>${esc(x.name)}${x.zone?' · '+esc(x.zone):''}</option>`).join('')}</select>`:`<p class="note" style="margin:0">${t('ff_noTech')}</p>`}
      <a class="back" href="#fiche-technicien">${ico('plus')} ${t('ft_new')}</a></div>
    <div class="field"><span class="lab">${t('location')} (GPS)</span><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <input type="text" id="ff-lat" inputmode="decimal" placeholder="${t('ff_lat')}" value="${f&&f.lat!=null?f.lat:''}" style="flex:1;min-width:120px" autocomplete="off">
      <input type="text" id="ff-lng" inputmode="decimal" placeholder="${t('ff_lng')}" value="${f&&f.lng!=null?f.lng:''}" style="flex:1;min-width:120px" autocomplete="off"></div>
      <button class="btn ghost" type="button" id="ff-gps" style="align-self:flex-start">${ico('pin')} ${t('ff_gps')}</button><span class="note">${t('ff_gpsNote')}</span></div>
    <div id="ff-err" class="err" hidden></div>
    <button class="btn" type="submit">${t('save')}</button>
  </form>
  ${f?'':`<p class="note">${t('ff_after')}</p>`}`;
}
function bindFarmForm(id){
  const err=document.getElementById('ff-err'),g=k=>document.getElementById('ff-'+k).value.trim();
  document.getElementById('ff-gps').onclick=()=>{if(!navigator.geolocation){err.textContent=t('ff_gpsErr');err.hidden=false;return}
    navigator.geolocation.getCurrentPosition(p=>{document.getElementById('ff-lat').value=p.coords.latitude.toFixed(5);document.getElementById('ff-lng').value=p.coords.longitude.toFixed(5);err.hidden=true},
      ()=>{err.textContent=t('ff_gpsErr');err.hidden=false},{enableHighAccuracy:true,timeout:15000})};
  document.getElementById('ff').onsubmit=async ev=>{ev.preventDefault();const b=ev.target.querySelector('button[type=submit]');if(b.disabled)return;
    const bad=m=>{err.textContent=m;err.hidden=false};
    const ts=document.getElementById('ff-tech');
    if(!g('name'))return bad(t('ff_errName'));if(!g('breeder'))return bad(t('ff_errBreeder'));if(!ts)return bad(t('ff_noTech'));
    const lat=pnum(g('lat')),lng=pnum(g('lng'));
    if((lat==null)!==(lng==null)||(lat!=null&&(isNaN(lat)||isNaN(lng)||lat<20||lat>37||lng<-18||lng>0)))return bad(t('ff_errGps'));
    const x={id:id||null,name:g('name'),breeder:g('breeder'),phone:g('phone'),commune:g('commune'),zone:g('zone'),tech:+ts.value,lat,lng};
    const dup=FARMS.find(f=>f.id!==id&&f.name.toLowerCase()===x.name.toLowerCase()&&f.breeder.toLowerCase()===x.breeder.toLowerCase());if(dup)return bad(t('ff_errDup'));
    if(store.LIVE){if(!navigator.onLine)return bad(t('needNet'));b.disabled=true;
      try{Object.assign(x,store.mapFarm(await store.saveFarm(x)))}catch(e){b.disabled=false;return bad(t('saveErr',e&&e.message||''))}}
    else{if(!x.id)x.id=Math.max(0,...FARMS.map(f=>f.id))+1;const i=USER_FARMS.findIndex(f=>f.id===x.id);if(i>=0)USER_FARMS[i]=x;else USER_FARMS.push(x);saveUserRefs()}
    upsertRef(FARMS,FARMMAP,x);const d={id:x.id,name:x.name,zone:x.zone,tech:x.tech};const j=DIR.findIndex(y=>y.id===x.id);if(j>=0)DIR[j]=d;else DIR.push(d);DIRMAP.set(x.id,d);
    renderHeader();toast(t(id?'ff_saved':'ff_created',x.name));location.hash='elevage-'+x.id};
}
function vTechForm(id){const x=id?TECHMAP.get(id):null,v=k=>x&&x[k]?esc(x[k]):'';
  return `<a class="back" href="${x?'#technicien-'+id:'javascript:history.back()'}">${lang==='ar'?'→':'←'} ${x?esc(x.name):t('ff_back')}</a><div class="head"><h1>${t(x?'ft_edit':'ft_new')}</h1></div>
  <form id="ft" novalidate>
    <div class="field"><label for="ft-name">${t('ft_name')} *</label><input type="text" id="ft-name" value="${v('name')}" autocomplete="off"></div>
    <div class="field"><label for="ft-phone">${t('ff_phone')}</label><input type="text" id="ft-phone" inputmode="tel" value="${v('phone')}" placeholder="06 12 34 56 78" autocomplete="off"></div>
    <div class="field"><label for="ft-zone">${t('zone')}</label><input type="text" id="ft-zone" value="${v('zone')}" autocomplete="off"></div>
    <div class="field"><label for="ft-town">${t('ft_town')}</label><input type="text" id="ft-town" value="${v('baseTown')}" autocomplete="off"></div>
    <div id="ft-err" class="err" hidden></div><button class="btn" type="submit">${t('save')}</button></form>`}
function bindTechForm(id){const err=document.getElementById('ft-err'),g=k=>document.getElementById('ft-'+k).value.trim();
  document.getElementById('ft').onsubmit=async ev=>{ev.preventDefault();const b=ev.target.querySelector('button[type=submit]');if(b.disabled)return;
    if(!g('name')){err.textContent=t('ft_errName');err.hidden=false;return}
    const old=id?TECHMAP.get(id):null;
    const x={id:id||null,name:g('name'),phone:g('phone'),zone:g('zone'),baseTown:g('town')||g('zone'),lat:old?old.lat:null,lng:old?old.lng:null,active:true};
    if(store.LIVE){if(!navigator.onLine){err.textContent=t('needNet');err.hidden=false;return}b.disabled=true;
      try{Object.assign(x,store.mapTech(await store.saveTech(x)))}catch(e){b.disabled=false;err.textContent=t('saveErr',e&&e.message||'');err.hidden=false;return}}
    else{if(!x.id)x.id=Math.max(0,...TECHS.map(y=>y.id))+1;const i=USER_TECHS.findIndex(y=>y.id===x.id);if(i>=0)USER_TECHS[i]=Object.assign(USER_TECHS[i],x);else USER_TECHS.push(Object.assign({},old||{},x));saveUserRefs()}
    upsertRef(TECHS,TECHMAP,x);renderHeader();toast(t(id?'ft_saved':'ft_created',x.name));if(id)location.hash='technicien-'+id;else history.back()}}
function vRetire(id){const x=TECHMAP.get(id),farms=FARMS.filter(f=>f.tech===id),others=activeTechs().filter(y=>y.id!==id);
  return `<a class="back" href="#technicien-${id}">${lang==='ar'?'→':'←'} ${esc(x.name)}</a><div class="head"><h1>${t('ft_retTitle',esc(x.name))}</h1><span class="note">${t('ft_retNote')}</span></div>
  <form id="fr" class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px" novalidate>
    ${farms.length?(others.length?`<div class="field"><label for="fr-to">${t('ft_retFarms',farms.length)}</label><select id="fr-to">${others.map(y=>`<option value="${y.id}">${esc(y.name)}${y.zone?' · '+esc(y.zone):''}</option>`).join('')}</select></div>
      <div class="note">${farms.map(f=>esc(f.name)).join(' · ')}</div>`:`<p class="err" style="margin:0">${t('ft_retNoOther')}</p>`):`<p class="note" style="margin:0">${t('ft_retNone')}</p>`}
    <p class="note" style="margin:0">${t('ft_retAcc')}</p>
    <div id="fr-err" class="err" hidden></div>
    ${!farms.length||others.length?`<button class="btn danger" type="submit">${t('ft_retOk')}</button>`:''}</form>`}
function bindRetire(id){const form=document.getElementById('fr'),err=document.getElementById('fr-err');form.onsubmit=async ev=>{ev.preventDefault();const b=form.querySelector('button[type=submit]');if(!b||b.disabled)return;
  const sel=document.getElementById('fr-to'),to=sel?+sel.value:null,x=TECHMAP.get(id);let n=FARMS.filter(f=>f.tech===id).length;
  if(store.LIVE){if(!navigator.onLine){err.textContent=t('needNet');err.hidden=false;return}b.disabled=true;
    try{n=await store.retireTech(id,to)}catch(e){b.disabled=false;err.textContent=t('saveErr',e&&e.message||'');err.hidden=false;return}}
  for(const f of FARMS)if(f.tech===id){f.tech=to;const d=DIRMAP.get(f.id);if(d)d.tech=to;if(!store.LIVE){const i=USER_FARMS.findIndex(y=>y.id===f.id);if(i>=0)USER_FARMS[i].tech=to;else USER_FARMS.push({id:f.id,tech:to})}}
  for(const g of GRANTS)if(g.tech===id&&(g.status==='active'||g.status==='pending'))g.status='revoked';saveGrants();
  x.active=false;if(!store.LIVE){const i=USER_TECHS.findIndex(y=>y.id===id);if(i>=0)USER_TECHS[i].active=false;else USER_TECHS.push(Object.assign({},x));saveUserRefs()}
  renderHeader();toast(t('ft_retDone',x.name,n));location.hash='techniciens'}}
async function reactivate(id){const x=TECHMAP.get(id);
  if(store.LIVE){if(!navigator.onLine){toast(t('needNet'));return}try{await store.saveTech(Object.assign({},x,{active:true}))}catch(e){toast(t('saveErr',e&&e.message||''));return}}
  x.active=true;if(!store.LIVE){const i=USER_TECHS.findIndex(y=>y.id===id);if(i>=0)USER_TECHS[i].active=true;else USER_TECHS.push(Object.assign({},x));saveUserRefs()}
  renderHeader();toast(t('ft_reactDone',x.name));route()}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-react]');if(b&&role.type==='admin')reactivate(+b.dataset.react)});

/* ---------- Nutrition : conseillers / fournisseurs, autorisations, aliments, rations ---------- */
const saveNutri=()=>{if(store.LIVE)return;try{localStorage.setItem('rt-nutri',JSON.stringify({ADVISORS,NGR,FEEDS,RATIONS}))}catch(e){}};
const ADVMAP=()=>new Map(ADVISORS.map(a=>[a.id,a]));
const advName=id=>{const a=ADVISORS.find(x=>x.id===id);return a?a.name+(a.company?' · '+a.company:''):'#'+id};
function ngState(g){if(g.status==='refused'||g.status==='revoked')return g.status;if(g.until!=null&&g.until<TODAY)return'expired';return g.centreOk&&g.farmOk?'active':'pending'}
const nutriOk=(adv,farm)=>{const a=ADVISORS.find(x=>x.id===adv);return !!a&&a.active!==false&&NGR.some(g=>g.advisor===adv&&g.farm===farm&&ngState(g)==='active')};
const ngChip=g=>{const st=ngState(g),cls={pending:'warn',active:'good',refused:'bad',revoked:'',expired:''}[st];return `<span class="chip ${cls}">${t('gs_'+st)}</span>`};
const ngWaits=g=>ngState(g)!=='pending'?'':`<span class="note">${!g.centreOk&&!g.farmOk?t('nu_waitBoth'):!g.centreOk?t('nu_waitCentre'):t('nu_waitFarm')}</span>`;
const myFarmPending=()=>role.type==='farm'?NGR.filter(g=>g.farm===role.id&&ngState(g)==='pending'&&!g.farmOk):[];
const centrePending=()=>NGR.filter(g=>ngState(g)==='pending'&&!g.centreOk);
const NCAT_ICO={lact1:'milk',lact2:'milk',lact3:'milk',taries:'drop',genisses:'baby'};
function herdCats(fid){const out={};for(const k of nutri.CATS_N)out[k]={n:0,milk:[]};
  for(const c of COWS){if(c.farm!==fid||A[c.id].reform)continue;const L=inMilkNow(c);
    if(L){const dim=TODAY-L.calv,k=dim<100?'lact1':dim<200?'lact2':'lact3';out[k].n++;const lt=L.tests[L.tests.length-1];if(lt&&TODAY-lt.date<=60)out[k].milk.push(lt.kg)}
    else if(lactsOf(c).length||A[c.id].cycles.some(cy=>cy.calv!=null)||(c.lact0||0)>0)out.taries.n++;else out.genisses.n++}
  for(const k in out){const m=out[k].milk;out[k].avg=m.length?m.reduce((a,b)=>a+b,0)/m.length:null}
  return out}
const lastRation=(fid,cat)=>RATIONS.filter(r=>r.farm===fid&&r.category===cat).sort((a,b)=>(b.date-a.date)||(String(b.id)<String(a.id)?-1:1))[0];
const canEditRation=fid=>role.type==='admin'||(role.type==='nutri'&&nutriOk(role.id,fid));
const canEditStock=fid=>role.type!=='nutri'||nutriOk(role.id,fid);
function balanceLine(b,cat){const pct=v=>v==null?'—':nf(v,0)+' %',cls=v=>v==null?'':v<95?'bad':v>115?'warn':'good';
  return `<div class="nu-bal"><div><span>${t('nu_ms')}</span><b>${nf(b.A.dm,1)} / ${nf(b.N.dmi,1)} kg</b><span class="chip ${b.dmPct<85||b.dmPct>110?'warn':'good'}">${pct(b.dmPct)}</span></div>
  <div><span>UFL</span><b>${nf(b.A.ufl,1)} / ${nf(b.N.ufl,1)}</b><span class="chip ${cls(b.uflPct)}">${pct(b.uflPct)}</span></div>
  <div><span>PDI (g)</span><b>${fmtN(b.A.pdi)} / ${fmtN(b.N.pdi)}</b><span class="chip ${cls(b.pdiPct)}">${pct(b.pdiPct)}</span></div>
  ${nutri.LACT_CATS.includes(cat)?`<div><span>${t('nu_milkAllowed')}</span><b>${nf(b.milkE,1)} / ${nf(b.milkP,1)} kg</b><span class="note">${t('nu_eP')}</span></div>`:''}
  <div><span>${t('nu_conc')}</span><b>${nf(b.A.concPct,0)} %</b></div><div><span>${t('nu_cost')}</span><b>${b.A.cost?nf(b.A.cost,1)+' '+t('dh'):'—'}</b></div></div>
  ${b.flags.length?`<div style="display:flex;flex-direction:column;gap:4px">${b.flags.map(f=>`<span class="chip warn" style="white-space:normal;align-self:flex-start">${t('nf_'+f)}</span>`).join('')}</div>`:''}`}
function rationCard(fid,cat,H){const r=lastRation(fid,cat),h=H[cat];
  const head=`<div class="sec-h"><h3 style="margin:0;display:flex;gap:8px;align-items:center"><span class="eb t-controle">${ico(NCAT_ICO[cat])}</span>${t('nc_'+cat)} <span class="count">${h.n}</span></h3>${canEditRation(fid)?`<a class="back" href="#ration-${fid}" data-cat="${cat}">${t(r?'nu_edit':'nu_make')} ${CHEV}</a>`:''}</div>`;
  if(!r)return `<div class="card nu-card">${head}<div class="empty">${t('nu_noRation')}</div></div>`;
  const b=nutri.balance(cat,r.params,r.items);
  return `<div class="card nu-card">${head}<span class="note">${t('nu_by',esc(advName(r.advisor)),fmt(r.date))}${r.params.milk?' · '+t('nu_forMilk',nf(+r.params.milk,0)):''}</span>
  <table class="nu-t"><thead><tr><th>${t('nu_feed')}</th><th class="n">${t('nu_kgBrut')}</th><th class="n">${t('nu_kgMS')}</th></tr></thead><tbody>${r.items.map(i=>`<tr><td>${esc(i.feed)}</td><td class="n"><b>${nf(+i.kg,i.kg%1?1:0)}</b></td><td class="n">${nf(i.kg*(i.dm||0)/100,1)}</td></tr>`).join('')}</tbody></table>
  ${balanceLine(b,cat)}${r.note?`<p class="note" style="margin:0">${esc(r.note)}</p>`:''}</div>`}
function vAlim(fid){
  const f=FARMMAP.get(fid),H=herdCats(fid),rs=nutri.CATS_N.map(k=>lastRation(fid,k)).filter(Boolean);
  const counts={};for(const k of nutri.CATS_N)counts[k]=H[k].n;
  const stock=nutri.autonomy(FEEDS.filter(x=>x.farm===fid),rs,counts).sort((a,b)=>(a.days??1e9)-(b.days??1e9));
  const back=role.type==='nutri'?`<a class="back" href="#nutri">${lang==='ar'?'→':'←'} ${t('nu_myFarms')}</a>`:role.type==='farm'?'':`<a class="back" href="#elevage-${fid}">${lang==='ar'?'→':'←'} ${esc(f.name)}</a>`;
  const dayCost=rs.reduce((a,r)=>a+nutri.supply(r.items).cost*(counts[r.category]||0),0);
  return `${back}<div class="head"><span class="eyebrow">${esc(f.name)} · ${esc(f.breeder)}</span><h1>${t('nu_title')}</h1><span class="note">${t('nu_sub')}</span></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${role.type==='nutri'?`<a class="btn ghost" href="#lait-${fid}">${ico('milk')} ${t('ml_title')}</a>`:''}${role.type!=='tech'?`<a class="btn ghost" href="#nutrition">${ico('key')} ${t('nu_access')}</a>`:''}</div>
  <section><h2>${t('nu_herd')}</h2><div class="tablewrap"><table><thead><tr><th>${t('rp_cat')}</th><th class="n">${t('effectif')}</th><th class="n">${t('ml_avgKg')}</th><th class="n">${t('nu_costHead')}</th></tr></thead><tbody>
    ${nutri.CATS_N.map(k=>{const r=lastRation(fid,k);return `<tr><td>${t('nc_'+k)}</td><td class="n"><b>${H[k].n}</b></td><td class="n">${H[k].avg!=null?nf(H[k].avg,1):'—'}</td><td class="n">${r?nf(nutri.supply(r.items).cost,1):'—'}</td></tr>`}).join('')}
    <tr class="tot"><td>${t('nu_dayCost')}</td><td class="n">${nutri.CATS_N.reduce((a,k)=>a+H[k].n,0)}</td><td></td><td class="n">${dayCost?fmtN(dayCost)+' '+t('dh'):'—'}</td></tr></tbody></table></div></section>
  <section><h2>${t('nu_rations')}</h2>${nutri.CATS_N.map(k=>rationCard(fid,k,H)).join('')}</section>
  <section><div class="sec-h"><h2>${t('nu_stock')}</h2>${canEditStock(fid)?`<a class="btn" href="#aliment-${fid}" data-feed="">${ico('plus')} ${t('nu_addFeed')}</a>`:''}</div>
    <div class="card list">${stock.length?stock.map(s=>`<a class="li" href="#aliment-${fid}" data-feed="${esc(s.id)}"><span class="eb t-controle">${ico(s.kind==='concentre'?'layers':s.kind==='mineral'?'flask':'feed')}</span><div class="li-main"><span class="li-t">${esc(s.name)}</span><span class="li-s">${fmtN(s.qty)} kg${s.perDay?' · '+t('nu_perDay',fmtN(s.perDay)):''}${s.dm?' · MS '+nf(s.dm,0)+' %':''}${s.ufl!=null?' · '+nf(s.ufl,2)+' UFL':''}${s.price?' · '+nf(s.price,2)+' '+t('dh')+'/kg':''}</span></div><div class="li-end">${s.days!=null?`<span class="chip ${s.days<15?'bad':s.days<30?'warn':'good'}">${t('nu_days',fmtN(s.days))}</span>`:''}${CHEV}</div></a>`).join(''):`<div class="empty">${t('nu_noStock')}</div>`}</div>
    <span class="note">${t('nu_daysNote')}</span></section>
  <p class="note">${t('nu_method')}</p>`}
let feedEdit=null,ratCat='lact1',ratDraft=null;
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('[data-feed],[data-cat]');if(!a)return;if(a.dataset.feed!=null)feedEdit=a.dataset.feed||null;if(a.dataset.cat){ratCat=a.dataset.cat;ratDraft=null}},true);
function vFeedForm(fid){const f=FARMMAP.get(fid),x=feedEdit?FEEDS.find(y=>y.id===feedEdit&&y.farm===fid):null,v=k=>x&&x[k]!=null?esc(String(x[k])):'';
  return `<a class="back" href="#alimentation-${fid}">${lang==='ar'?'→':'←'} ${t('nu_title')}</a><div class="head"><span class="eyebrow">${esc(f.name)}</span><h1>${t(x?'nu_editFeed':'nu_addFeed')}</h1></div>
  <form id="fd" novalidate>
    ${x?'':`<div class="field"><label for="fd-lib">${t('nu_lib')}</label><select id="fd-lib"><option value="">—</option>${nutri.FEED_LIB.map((l,i)=>`<option value="${i}">${esc(l[lang]||l.fr)}</option>`).join('')}</select><span class="note">${t('nu_libNote')}</span></div>`}
    <div class="field"><label for="fd-name">${t('nu_feed')} *</label><input type="text" id="fd-name" value="${v('name')}" autocomplete="off"></div>
    <div class="field"><span class="lab">${t('f_type')}</span>${seg('fdk',[['fourrage',t('nk_fourrage')],['concentre',t('nk_concentre')],['mineral',t('nk_mineral')],['autre',t('nk_autre')]],x?x.kind:'fourrage')}</div>
    <div class="field"><label for="fd-qty">${t('nu_qty')} *</label><input type="text" id="fd-qty" inputmode="decimal" value="${v('qty')}" autocomplete="off"></div>
    <div class="ctl-g"><label>${t('nu_dm')}<input id="fd-dm" inputmode="decimal" value="${v('dm')}" autocomplete="off"></label><label>UFL / kg MS<input id="fd-ufl" inputmode="decimal" value="${v('ufl')}" autocomplete="off"></label>
      <label>PDIN (g/kg MS)<input id="fd-pdin" inputmode="decimal" value="${v('pdin')}" autocomplete="off"></label><label>PDIE (g/kg MS)<input id="fd-pdie" inputmode="decimal" value="${v('pdie')}" autocomplete="off"></label>
      <label>${t('nu_price')}<input id="fd-price" inputmode="decimal" value="${v('price')}" autocomplete="off"></label></div>
    <div id="fd-err" class="err" hidden></div><button class="btn" type="submit">${t('save')}</button>
    ${x?`<button class="btn danger" type="button" id="fd-del">${t('nu_delFeed')}</button>`:''}</form>`}
function bindFeedForm(fid){const err=document.getElementById('fd-err'),g=k=>document.getElementById('fd-'+k).value.trim();
  const lib=document.getElementById('fd-lib');if(lib)lib.onchange=()=>{const l=nutri.FEED_LIB[+lib.value];if(!l)return;const put=(k,v)=>{document.getElementById('fd-'+k).value=String(v).replace('.',',')};
    put('name',l[lang]||l.fr);put('dm',l.dm);put('ufl',l.ufl);put('pdin',l.pdin);put('pdie',l.pdie);const r=document.getElementById('fdk-'+l.kind);if(r)r.checked=true};
  const save=async del=>{const x=feedEdit?FEEDS.find(y=>y.id===feedEdit):null,kind=(document.querySelector('input[name=fdk]:checked')||{}).value||'fourrage';
    const o={id:x?x.id:null,farm:fid,name:g('name'),kind,qty:pnum(g('qty')),dm:pnum(g('dm')),ufl:pnum(g('ufl')),pdin:pnum(g('pdin')),pdie:pnum(g('pdie')),price:pnum(g('price')),updated:TODAY,del};
    if(!del){if(!o.name){err.textContent=t('nu_errName');err.hidden=false;return}if(o.qty==null||isNaN(o.qty)||o.qty<0){err.textContent=t('nu_errQty');err.hidden=false;return}
      if(o.dm!=null&&(isNaN(o.dm)||o.dm<=0||o.dm>100)){err.textContent=t('nu_errDm');err.hidden=false;return}}
    if(store.LIVE){if(!navigator.onLine){err.textContent=t('needNet');err.hidden=false;return}try{Object.assign(o,store.mapFeed(await store.saveFeed(o)))}catch(e){err.textContent=t('saveErr',e&&e.message||'');err.hidden=false;return}}
    else if(!o.id)o.id='fu'+Date.now();
    const i=FEEDS.findIndex(y=>y.id===o.id);if(del){if(i>=0)FEEDS.splice(i,1)}else if(i>=0)FEEDS[i]=o;else FEEDS.push(o);
    saveNutri();feedEdit=null;toast(t(del?'nu_feedDel':'nu_feedSaved',o.name||x.name));location.hash='alimentation-'+fid};
  document.getElementById('fd').onsubmit=ev=>{ev.preventDefault();save(false)};const d=document.getElementById('fd-del');if(d)d.onclick=()=>save(true)}
function feedOptions(fid){const st=FEEDS.filter(x=>x.farm===fid),names=new Set(st.map(x=>x.name.toLowerCase()));
  return st.map(x=>({name:x.name,kind:x.kind,dm:x.dm,ufl:x.ufl,pdin:x.pdin,pdie:x.pdie,price:x.price,stock:true})).concat(nutri.FEED_LIB.filter(l=>!names.has((l[lang]||l.fr).toLowerCase())&&!names.has(l.fr.toLowerCase())).map(l=>({name:l[lang]||l.fr,kind:l.kind,dm:l.dm,ufl:l.ufl,pdin:l.pdin,pdie:l.pdie,price:null,stock:false})))}
function vRationForm(fid){const f=FARMMAP.get(fid),H=herdCats(fid),opts=feedOptions(fid);
  if(!ratDraft||ratDraft.farm!==fid||ratDraft.category!==ratCat){const r=lastRation(fid,ratCat),def=nutri.LACT_CATS.includes(ratCat)?{pv:600,milk:H[ratCat].avg!=null?Math.round(H[ratCat].avg):({lact1:28,lact2:22,lact3:15})[ratCat],tb:3.9,tp:3.2}:ratCat==='taries'?{pv:650}:{pv:350,gmq:.7};
    ratDraft={farm:fid,category:ratCat,params:r?{...r.params}:def,items:r?r.items.map(i=>({...i})):[],note:r?r.note:''}}
  const P=ratDraft.params,lact=nutri.LACT_CATS.includes(ratCat);
  const pin=(k,l)=>`<label>${l}<input data-p="${k}" inputmode="decimal" value="${P[k]!=null?String(P[k]).replace('.',','):''}" autocomplete="off"></label>`;
  return `<a class="back" href="#alimentation-${fid}">${lang==='ar'?'→':'←'} ${t('nu_title')}</a><div class="head"><span class="eyebrow">${esc(f.name)}</span><h1>${t('nu_rationOf',t('nc_'+ratCat))}</h1><span class="note">${t('nu_rationNote',H[ratCat].n)}</span></div>
  <form id="ra" novalidate>
    <div class="field"><label for="ra-cat">${t('rp_cat')}</label><select id="ra-cat">${nutri.CATS_N.map(k=>`<option value="${k}"${k===ratCat?' selected':''}>${t('nc_'+k)} (${H[k].n})</option>`).join('')}</select></div>
    <div class="ctl-g">${pin('pv',t('nu_pv'))}${lact?pin('milk',t('nu_milkT'))+pin('tb',t('ml_fatF'))+pin('tp',t('ml_protF')):ratCat==='genisses'?pin('gmq',t('nu_gmq')):''}</div>
    ${lact&&H[ratCat].avg!=null?`<span class="note">${t('nu_milkHint',nf(H[ratCat].avg,1))}</span>`:''}
    <div class="field"><span class="lab">${t('nu_items')}</span><div id="ra-items" class="nu-items">${ratDraft.items.map((i,n)=>`<div class="nu-row" data-i="${n}"><select data-f="feed">${opts.map(o=>`<option${o.name===i.feed?' selected':''}>${esc(o.name)}</option>`).join('')}${opts.some(o=>o.name===i.feed)?'':`<option selected>${esc(i.feed)}</option>`}</select><input data-f="kg" inputmode="decimal" value="${String(i.kg).replace('.',',')}" aria-label="${t('nu_kgBrut')}"><span class="note">kg</span><button type="button" class="btn ghost nu-x" data-del="${n}" aria-label="${t('nu_delFeed')}">✕</button></div>`).join('')}</div>
      <button class="btn ghost" type="button" id="ra-add" style="align-self:flex-start">${ico('plus')} ${t('nu_addItem')}</button><span class="note">${t('nu_itemsNote')}</span></div>
    <div id="ra-bal" class="card" style="padding:12px;display:flex;flex-direction:column;gap:8px"></div>
    <div class="field"><label for="ra-note">${t('ml_note')}</label><textarea id="ra-note" rows="3" style="width:100%;font:inherit;padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)">${esc(ratDraft.note||'')}</textarea></div>
    <div id="ra-err" class="err" hidden></div><button class="btn" type="submit">${t('nu_saveRation')}</button></form>`}
function bindRationForm(fid){const opts=feedOptions(fid),form=document.getElementById('ra'),err=document.getElementById('ra-err');
  const sync=()=>{form.querySelectorAll('input[data-p]').forEach(i=>{const v=pnum(i.value);ratDraft.params[i.dataset.p]=v==null||isNaN(v)?null:v});
    ratDraft.items=[...form.querySelectorAll('.nu-row')].map(r=>{const name=r.querySelector('[data-f=feed]').value,o=opts.find(x=>x.name===name)||ratDraft.items[+r.dataset.i]||{};const kg=pnum(r.querySelector('[data-f=kg]').value);
      return{feed:name,kind:o.kind,kg:kg==null||isNaN(kg)?0:kg,dm:o.dm,ufl:o.ufl,pdin:o.pdin,pdie:o.pdie,price:o.price}});
    ratDraft.note=document.getElementById('ra-note').value;
    document.getElementById('ra-bal').innerHTML=`<b>${t('nu_balance')}</b>`+balanceLine(nutri.balance(ratCat,ratDraft.params,ratDraft.items),ratCat)};
  sync();form.addEventListener('input',sync);form.addEventListener('change',sync);
  document.getElementById('ra-cat').onchange=e=>{ratCat=e.target.value;ratDraft=null;route()};
  document.getElementById('ra-add').onclick=()=>{sync();const o=opts[0];ratDraft.items.push({feed:o.name,kind:o.kind,kg:1,dm:o.dm,ufl:o.ufl,pdin:o.pdin,pdie:o.pdie,price:o.price});route()};
  form.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{sync();ratDraft.items.splice(+b.dataset.del,1);route()});
  form.onsubmit=async ev=>{ev.preventDefault();sync();const items=ratDraft.items.filter(i=>i.kg>0);
    if(!items.length){err.textContent=t('nu_errItems');err.hidden=false;return}
    if(items.some(i=>i.dm==null)){err.textContent=t('nu_errDmItem');err.hidden=false;return}
    const r={id:'ru'+Date.now(),farm:fid,advisor:role.type==='nutri'?role.id:null,category:ratCat,items,params:ratDraft.params,note:ratDraft.note.trim(),date:TODAY};
    if(store.LIVE){if(!navigator.onLine){err.textContent=t('needNet');err.hidden=false;return}try{Object.assign(r,store.mapRation(await store.saveRation(r)))}catch(e){err.textContent=t('saveErr',e&&e.message||'');err.hidden=false;return}}
    RATIONS.push(r);saveNutri();ratDraft=null;toast(t('nu_rationSaved',t('nc_'+r.category)));location.hash='alimentation-'+fid}}
function vNutriHome(){const a=ADVISORS.find(x=>x.id===role.id)||{name:'',company:''},farms=visFarms(),mine=NGR.filter(g=>g.advisor===role.id);
  return `${greet(esc(a.name),esc(a.company||'')+' · '+t(a.kind==='fournisseur'?'ak_fournisseur':'ak_conseil'))}
  <section><h2>${t('nu_myFarms')} <span class="count">${farms.length}</span></h2><div class="card list">${farms.length?farms.map(f=>{const H=herdCats(f.id),p=monthStats([f.id],1),nr=nutri.CATS_N.filter(k=>lastRation(f.id,k)).length;
    return `<a class="li" href="#alimentation-${f.id}"><span class="av good">${ico('farm')}</span><div class="li-main"><span class="li-t">${esc(f.name)}</span><span class="li-s">${esc(f.breeder)} · ${t('ml_lactNow',H.lact1.n+H.lact2.n+H.lact3.n)} · ${nf(p.perCow,1)} ${t('ml_vl')} · ${t('nu_nRations',nr)}</span></div>${CHEV}</a>`}).join(''):`<div class="empty">${t('nu_none')}</div>`}</div></section>
  <section><h2>${t('nu_requests')}</h2><div class="card list">${mine.filter(g=>ngState(g)!=='active').length?mine.filter(g=>ngState(g)!=='active').map(g=>`<div class="li"><span class="av">${ico('key')}</span><div class="li-main"><span class="li-t">${esc(farmInfo(g.farm).name)}</span><span class="li-s">${t('asked',fmt(g.asked))}</span>${ngWaits(g)}</div>${ngChip(g)}</div>`).join(''):`<div class="empty">${t('nothing')}</div>`}</div>
  <a class="btn" href="#nutrition" style="align-self:flex-start;margin-top:8px">${ico('key')} ${t('nu_reqBtn')}</a></section>
  <p class="note">${t('nu_rulesNutri')}</p>`}
function ngLine(g,acts){const f=farmInfo(g.farm);return `<div class="li" style="align-items:flex-start"><span class="av">${ico('users')}</span><div class="li-main" style="gap:4px"><span class="li-t" style="white-space:normal">${esc(advName(g.advisor))}</span><span class="li-s" style="white-space:normal">${esc(f.name)} · ${t('asked',fmt(g.asked))}${g.until!=null?' · '+t('until',fmt(g.until)):''}</span>
  <span style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${ngChip(g)}<span class="chip ${g.centreOk?'good':''}">${t('nu_centre')} ${g.centreOk?'✓':'…'}</span><span class="chip ${g.farmOk?'good':''}">${t('breeder')} ${g.farmOk?'✓':'…'}</span></span>${acts||''}</div></div>`}
function vNutrition(){
  const rules=`<section><h2>${t('acc_rules')}</h2><p class="note" style="margin:0">${t('nu_rules')}</p></section>`;
  if(role.type==='nutri'){const mine=NGR.filter(g=>g.advisor===role.id),open=new Set(mine.filter(g=>['pending','active'].includes(ngState(g))).map(g=>g.farm));
    return `<div class="head"><h1>${t('nu_access')}</h1></div>${rules}
    <section><h2>${t('nu_reqBtn')}</h2><div class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px"><div class="field"><label for="nu-farm">${t('f_farm')}</label><select id="nu-farm">${DIR.filter(f=>!open.has(f.id)).map(f=>`<option value="${f.id}">${esc(f.name)}${f.zone?' · '+esc(f.zone):''}</option>`).join('')}</select></div>
      <button class="btn" type="button" id="nu-req">${t('req_send')}</button><span class="note">${t('nu_reqNote')}</span></div></section>
    <section><h2>${t('req_mine')}</h2><div class="card list">${mine.length?mine.slice().reverse().map(g=>ngLine(g,ngState(g)==='active'||ngState(g)==='pending'?`<div class="acts"><button class="btn ghost" type="button" data-ng="no" data-id="${g.id}">${t('nu_giveUp')}</button></div>`:'')).join(''):`<div class="empty">${t('nothing')}</div>`}</div></section>`}
  const mine=role.type==='farm'?NGR.filter(g=>g.farm===role.id):NGR,needMe=g=>ngState(g)==='pending'&&(role.type==='admin'?!g.centreOk:!g.farmOk);
  const pend=mine.filter(needMe),act=mine.filter(g=>ngState(g)==='active'),other=mine.filter(g=>!needMe(g)&&ngState(g)!=='active');
  const farmSel=role.type==='admin'?`<div class="field"><label for="nu-ifarm">${t('f_farm')}</label><select id="nu-ifarm">${FARMS.map(f=>`<option value="${f.id}">${esc(f.name)} · ${esc(f.breeder)}</option>`).join('')}</select></div>`:'';
  return `<div class="head"><h1>${t('nu_access')}</h1><span class="sub">${t('nu_accessSub')}</span></div>${rules}
  <section><h2>${t('acc_pending')} <span class="count">${pend.length}</span></h2><div class="card list">${pend.length?pend.map(g=>ngLine(g,`<div class="acts"><button class="btn" type="button" data-ng="ok" data-id="${g.id}">${t('acc_ok')}</button><button class="btn ghost" type="button" data-ng="no" data-id="${g.id}">${t('acc_no')}</button></div>`)).join(''):`<div class="empty">${t('acc_none')}</div>`}</div></section>
  <section><h2>${t('acc_active')}</h2><div class="card list">${act.length?act.map(g=>ngLine(g,`<div class="acts"><a class="btn ghost" href="#alimentation-${g.farm}">${t('nu_title')}</a><button class="btn ghost" type="button" data-ng="no" data-id="${g.id}">${t('acc_rev')}</button></div>`)).join(''):`<div class="empty">${t('acc_noActive')}</div>`}</div></section>
  <section><h2>${t('nu_invite')}</h2><div class="card" style="padding:14px;display:flex;flex-direction:column;gap:12px">
    <div class="field"><label for="nu-adv">${t('nu_advisor')}</label><select id="nu-adv">${ADVISORS.filter(a=>a.active!==false).map(a=>`<option value="${a.id}">${esc(a.name)}${a.company?' · '+esc(a.company):''} (${t('ak_'+a.kind)})</option>`).join('')}</select></div>
    ${farmSel}<div class="field"><label for="nu-dur">${t('dur')}</label>${durSel('nu-dur')}</div>
    <button class="btn" type="button" id="nu-inv">${t('acc_give')}</button><span class="note">${t(role.type==='admin'?'nu_invNoteA':'nu_invNoteF')}</span></div></section>
  ${role.type==='admin'?`<section><div class="sec-h"><h2>${t('nu_advisors')}</h2><a class="back" href="#fiche-conseiller">${ico('plus')} ${t('nu_newAdv')}</a></div><div class="card list">${ADVISORS.map(a=>`<a class="li" href="#fiche-conseiller-${a.id}"><span class="av round">${ico('users')}</span><div class="li-main"><span class="li-t">${esc(a.name)}</span><span class="li-s">${esc(a.company||'')} · ${t('ak_'+a.kind)}${a.phone?' · '+esc(a.phone):''}</span></div>${a.active===false?`<span class="chip warn">${t('ft_isRetired')}</span>`:''}${CHEV}</a>`).join('')||`<div class="empty">${t('nothing')}</div>`}</div></section>`:''}
  ${other.length?`<section><h2>${t('acc_hist')}</h2><div class="card list">${other.slice().reverse().map(g=>ngLine(g)).join('')}</div></section>`:''}`}
function bindNutrition(){
  const after=async()=>{if(store.LIVE){try{NGR=await store.loadNutriGrants()}catch(e){}}saveNutri();renderKey();route()};
  const fail=e=>toast(t('saveErr',e&&e.message||''));
  document.querySelectorAll('[data-ng]').forEach(b=>b.onclick=async()=>{const g=NGR.find(x=>String(x.id)===b.dataset.id),ok=b.dataset.ng==='ok';if(!g)return;
    if(store.LIVE){if(!navigator.onLine)return toast(t('needNet'));try{await store.nutriDecide(g.id,ok)}catch(e){return fail(e)}}
    else{if(ok){if(role.type==='admin')g.centreOk=true;else g.farmOk=true}else g.status=g.centreOk&&g.farmOk?'revoked':(role.type==='nutri'?'revoked':'refused')}
    toast(t(ok?'acc_granted':'acc_revokedT'));after()});
  const rq=document.getElementById('nu-req');if(rq)rq.onclick=async()=>{const farm=+document.getElementById('nu-farm').value;if(!farm)return;
    if(store.LIVE){if(!navigator.onLine)return toast(t('needNet'));try{await store.nutriRequest(farm)}catch(e){return fail(e)}}
    else NGR.push({id:'n'+Date.now(),advisor:role.id,farm,centreOk:false,farmOk:false,status:'open',until:null,asked:TODAY});
    toast(t('req_sent'));after()};
  const iv=document.getElementById('nu-inv');if(iv)iv.onclick=async()=>{const adv=+document.getElementById('nu-adv').value,fs=document.getElementById('nu-ifarm'),farm=fs?+fs.value:role.id,d=+document.getElementById('nu-dur').value,until=d?TODAY+d:null;if(!adv)return;
    if(store.LIVE){if(!navigator.onLine)return toast(t('needNet'));try{await store.nutriInvite(adv,farm,until)}catch(e){return fail(e)}}
    else{let g=NGR.find(x=>x.advisor===adv&&x.farm===farm&&x.status==='open');if(!g){g={id:'n'+Date.now(),advisor:adv,farm,centreOk:false,farmOk:false,status:'open',until,asked:TODAY};NGR.push(g)}if(role.type==='admin')g.centreOk=true;else g.farmOk=true}
    toast(t('acc_granted'));after()}}
function vAdvForm(id){const a=id?ADVISORS.find(x=>x.id===id):null,v=k=>a&&a[k]?esc(a[k]):'';
  return `<a class="back" href="#nutrition">${lang==='ar'?'→':'←'} ${t('nu_access')}</a><div class="head"><h1>${t(a?'nu_editAdv':'nu_newAdv')}</h1><span class="note">${t('nu_advNote')}</span></div>
  <form id="av" novalidate><div class="field"><label for="av-name">${t('ft_name')} *</label><input type="text" id="av-name" value="${v('name')}" autocomplete="off"></div>
    <div class="field"><label for="av-company">${t('nu_company')}</label><input type="text" id="av-company" value="${v('company')}" autocomplete="off"></div>
    <div class="field"><span class="lab">${t('f_type')}</span>${seg('avk',[['conseil',t('ak_conseil')],['fournisseur',t('ak_fournisseur')]],a?a.kind:'conseil')}</div>
    <div class="field"><label for="av-phone">${t('ff_phone')}</label><input type="text" id="av-phone" inputmode="tel" value="${v('phone')}" autocomplete="off"></div>
    ${a?`<label class="checkrow" for="av-active"><input type="checkbox" id="av-active"${a.active!==false?' checked':''}><span>${t('nu_advActive')}</span></label>`:''}
    <div id="av-err" class="err" hidden></div><button class="btn" type="submit">${t('save')}</button></form>`}
function bindAdvForm(id){document.getElementById('av').onsubmit=async ev=>{ev.preventDefault();const err=document.getElementById('av-err'),g=k=>document.getElementById('av-'+k).value.trim();
  if(!g('name')){err.textContent=t('ft_errName');err.hidden=false;return}
  const ac=document.getElementById('av-active'),x={id:id||null,name:g('name'),company:g('company'),phone:g('phone'),kind:(document.querySelector('input[name=avk]:checked')||{}).value||'conseil',active:ac?ac.checked:true};
  if(store.LIVE){if(!navigator.onLine){err.textContent=t('needNet');err.hidden=false;return}try{Object.assign(x,store.mapAdvisor(await store.saveAdvisor(x)))}catch(e){err.textContent=t('saveErr',e&&e.message||'');err.hidden=false;return}}
  else if(!x.id)x.id=Math.max(0,...ADVISORS.map(a=>a.id))+1;
  const i=ADVISORS.findIndex(a=>a.id===x.id);if(i>=0)ADVISORS[i]=x;else ADVISORS.push(x);saveNutri();renderHeader();toast(t('ft_created',x.name));location.hash='nutrition'}}
function alimCard(fid){const rs=nutri.CATS_N.filter(k=>lastRation(fid,k)).length,act=NGR.filter(g=>g.farm===fid&&ngState(g)==='active');
  return `<a class="milkcard card" href="#alimentation-${fid}"><span class="ti">${ico('feed')}</span><div class="li-main"><span class="li-t">${t('nu_title')}</span><span class="li-s">${t('nu_nRations',rs)} · ${t('nu_stockN',FEEDS.filter(x=>x.farm===fid).length)}${act.length?' · '+act.map(g=>esc(advName(g.advisor))).join(', '):''}</span></div>${CHEV}</a>`}
function nutriBanner(){const p=role.type==='farm'?myFarmPending():role.type==='admin'?centrePending():[];if(!p.length)return'';
  return `<a class="card milkcard" href="#nutrition" style="border-inline-start-color:var(--warn)"><span class="ti" style="background:var(--warn-soft);color:var(--warn)">${ico('key')}</span><div class="li-main"><span class="li-t" style="white-space:normal">${t('nu_banner',p.length)}</span><span class="li-s">${p.slice(0,3).map(g=>esc(advName(g.advisor))+(role.type==='admin'?' → '+esc(farmInfo(g.farm).name):'')).join(' · ')}</span></div>${CHEV}</a>`}


/* ---------- En-tête ---------- */
function renderHeader(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.getElementById('logo').innerHTML=ico('cow');const bb=document.getElementById('bellbtn');bb.innerHTML=ico('bell');bb.setAttribute('aria-label',t('al_title'));renderKey();document.getElementById('brand').textContent=t('app');document.getElementById('mock').textContent=t('mock');
  document.getElementById('langbtn').textContent=lang==='ar'?'FR':'عربي';
  document.getElementById('langbtn').setAttribute('aria-label',lang==='ar'?'Français':'العربية');
  document.getElementById('lbl-role').textContent=t('role');document.getElementById('lbl-period').textContent=t('period');document.getElementById('role').setAttribute('aria-label',t('role'));document.getElementById('period').setAttribute('aria-label',t('period'));
  const cur=role.type==='admin'?'admin':role.type+'-'+role.id;
  document.getElementById('role').innerHTML=`<option value="admin">${t('r_adminS')}</option><optgroup label="${t('r_tech')}">${activeTechs().map(x=>`<option value="tech-${x.id}">${esc(x.name)} · ${esc(x.zone)}</option>`).join('')}</optgroup><optgroup label="${t('r_farm')}">${FARMS.map(f=>`<option value="farm-${f.id}">${esc(f.breeder)} · ${esc(f.name)}</option>`).join('')}</optgroup><optgroup label="${t('r_nutri')}">${ADVISORS.filter(a=>a.active!==false).map(a=>`<option value="nutri-${a.id}">${esc(a.name)} · ${esc(a.company||'')}</option>`).join('')}</optgroup>`;
  document.getElementById('role').value=cur;
  if(store.LIVE){const rs=document.getElementById('role');rs.innerHTML=`<option>${esc(ME||t(role.type==='admin'?'r_adminS':role.type==='tech'?'techLabel':role.type==='nutri'?'ak_conseil':'myFarm'))}</option>`;rs.disabled=true;
    document.getElementById('mock').hidden=true;const ob=document.getElementById('outbtn');ob.hidden=false;ob.innerHTML=ico('logout');ob.setAttribute('aria-label',t('logout'));ob.title=t('logout')}
  document.getElementById('period').innerHTML=[[90,'p3'],[180,'p6'],[365,'p12']].map(([d,k])=>`<option value="${d}"${d===periodDays?' selected':''}>${t(k)}</option>`).join('');
}
document.getElementById('role').onchange=e=>{const v=e.target.value;role=v==='admin'?{type:'admin'}:{type:v.split('-')[0],id:+v.split('-')[1]};try{localStorage.setItem('rt-role',JSON.stringify(role))}catch(_){}entryState={farm:null,cow:null,type:null};mapZone='all';mapTech=0;mapSel=null;location.hash=homeRoute();route()};
document.getElementById('period').onchange=e=>{periodDays=+e.target.value;try{localStorage.setItem('rt-period',periodDays)}catch(_){}route()};
document.getElementById('langbtn').onclick=()=>{lang=lang==='ar'?'fr':'ar';try{localStorage.setItem('rt-lang',lang)}catch(_){}renderHeader();if(READY)route();else if(store.LIVE)renderLogin()};
window.addEventListener('hashchange',route);

/* ---------- Démarrage, connexion, synchronisation ---------- */
function newId(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)}
function syncBanner(){if(!store.LIVE)return'';const n=store.pendingCount(),f=store.failedCount();const off=!navigator.onLine;
  if(!off&&!n&&!f)return'';
  return `<div class="syncbar${f?' bad':''}" role="status">${ico(off?'cloud':'clock')}<span>${off?t('offline')+' ':''}${n?t('pendingN',n):''}${f?' '+t('failedN',f):''}</span></div>`}
function afterSync(r){if(r&&r.sent)toast(t('synced',r.sent));if(READY)route()}
function shell(on){document.getElementById('nav').hidden=!on;document.querySelector('.row2').hidden=!on;document.getElementById('bellbtn').hidden=!on;if(!on)document.getElementById('keybtn').hidden=true}
function renderLogin(msg){
  READY=false;shell(false);renderHeader();document.getElementById('outbtn').hidden=true;
  document.getElementById('main').innerHTML=`<div class="wrap"><div class="greet"><div class="g-txt"><span class="g-hi">${t('hello')}</span><h1>${t('app')}</h1><span class="g-sub">${t('login_sub')}</span></div>${GART}</div>
  <form id="login" class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px" novalidate>
    <div class="field"><label for="l-id">${t('f_login')}</label><input type="text" id="l-id" inputmode="tel" autocomplete="username" required></div>
    <div class="field"><label for="l-pw">${t('f_pw')}</label><input type="password" id="l-pw" autocomplete="current-password" required></div>
    <div id="l-err" class="err"${msg?'':' hidden'}>${msg?esc(msg):''}</div>
    <button class="btn" type="submit">${ico('key')} ${t('login_btn')}</button></form></div>`;
  document.getElementById('login').onsubmit=async ev=>{ev.preventDefault();const err=document.getElementById('l-err'),b=ev.target.querySelector('button');
    if(!navigator.onLine){err.textContent=t('login_net');err.hidden=false;return}
    b.disabled=true;err.hidden=true;try{await store.signIn(document.getElementById('l-id').value,document.getElementById('l-pw').value);await boot()}
    catch(x){b.disabled=false;err.textContent=t('login_err');err.hidden=false}};
}
function renderMsg(msg,retry){READY=false;shell(false);renderHeader();
  document.getElementById('main').innerHTML=`<div class="wrap"><div class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px"><p style="margin:0">${esc(msg)}</p>
  ${retry?`<button class="btn" type="button" id="m-retry">${t('retry')}</button>`:''}<button class="btn ghost" type="button" id="m-out">${ico('logout')} ${t('logout')}</button></div></div>`;
  const r=document.getElementById('m-retry');if(r)r.onclick=()=>boot();document.getElementById('m-out').onclick=logout}
function applyLive(d){role=d.role;ME=d.name;GRANTS=d.GRANTS;setData(d)}
function start(){READY=true;shell(true);analyze();renderHeader();const h=(location.hash||'').replace('#','');if(!h)history.replaceState(null,'','#'+homeRoute());route()}
let lastLoad=0;
async function boot(){
  const c=store.cached(TODAY);
  if(c){applyLive(c);start()}
  if(!navigator.onLine){if(!c)renderMsg(t('loadErr'),true);return}
  try{await store.flush();const d=await store.load(TODAY);lastLoad=Date.now();applyLive(d);start()}
  catch(x){console.warn('chargement',x);if(x&&x.code==='noprofile'){renderMsg(t('noProfile'),true);return}if(!c)renderMsg(t('loadErr'),true)}
}
async function logout(){await store.signOut();role={type:'admin'};ME='';location.hash='';renderLogin()}
document.getElementById('outbtn').onclick=logout;
async function init(){
  if(!store.LIVE){setData(generateDemo(TODAY));READY=true;analyze();renderHeader();route();return}
  shell(false);
  window.addEventListener('online',()=>{if(READY)store.flush().then(afterSync)});
  window.addEventListener('offline',()=>{if(READY)route()});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&READY&&navigator.onLine&&Date.now()-lastLoad>120000)boot()});
  let s=null;try{s=await store.session()}catch(e){}
  if(!s){renderLogin();return}
  await boot();
}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
init();
