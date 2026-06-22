var LOGO=window.FC_LOGO||"";var TR=window.FC_TR||{};var LANG=window.FC_LANG||[];var CHECKS=window.FC_CHECKS||{};var MAIL_TO="S.thollembeek@daglioglu-transporte.de";
var seedUsers=[{id:991,name:"Marcel Hoppe",login:"Marcel",password:"Anhänger",role:"driver",extraRoles:["fleet"],language:"de",points:0,status:"green"},{id:992,name:"Sascha Thollembeek",login:"Sascha",password:"Schraubenschlüssel",role:"driver",extraRoles:["boss","workshop"],language:"de",points:0,status:"green"},{id:993,name:"Tamara",login:"Tamara",password:"Sternenhimmel",role:"boss",language:"de",points:0,status:"green"},{id:990,name:"Entwickler",login:"Entwickler",password:"Laubblätter",role:"developer",language:"de",points:0,status:"green"},{id:950,name:"Chef",login:"Chef",password:"Wassermelonen",role:"boss",language:"de",points:0,status:"green"},
{id:900,name:"Werkstatt",login:"Werkstatt",password:"Eisbecher",role:"workshop",language:"de",points:0,status:"green"},{id:1,name:"Marcel Hoppe",login:"Hoppe.M",password:"Besen",role:"driver",language:"de",points:85,status:"green"},{id:2,name:"Sascha Thollembeek",login:"Thollembeek.S",password:"Erdbeere",role:"driver",extraRoles:["boss","workshop"],language:"de",points:70,status:"red"},{id:3,name:"Tamara Klos",login:"Hidir Daglioglu",password:"Einhorn",role:"boss",language:"de",points:0,status:"green"},{id:4,name:"Fuhrpark Test",login:"fuhrpark",password:"demo",role:"fleet",language:"de",points:0,status:"green"},{id:5,name:"Werkstatt Test",login:"werkstatt",password:"demo",role:"workshop",language:"de",points:0,status:"green"}];
var seedPoints=[{id:1,driver:1,date:new Date().toLocaleDateString(),reason:"Startbonus",value:85,by:"System"},{id:2,driver:2,date:new Date().toLocaleDateString(),reason:"Startbonus",value:70,by:"System"}];
function load(k,f){try{return JSON.parse(localStorage.getItem(k))||f}catch(e){return f}}
var S={lang:load("fc_v17_lang","de"),theme:"light",tab:"home",user:null,fixed:"",sig:false,signatureData:"",checks:{},comments:{},damagePhotos:[],damageDesc:"",activeVehicle:null,users:load("fc_v17_users",seedUsers),vehicles:load("fc_v17_vehicles",[]),damages:load("fc_v17_damages",[]),inspections:load("fc_v17_inspections",[]),points:load("fc_v17_points",seedPoints),licenses:load("fc_v17_licenses",[]),maintenance:load("fc_v17_maintenance",[]),costs:load("fc_v17_costs",[]),docs:load("fc_v17_docs",[]),aiTraining:load("fc_v17_ai_training",[]),mailQueue:load("fc_v17_mail_queue",[])};
var NAV_HISTORY=[];function back(){if(NAV_HISTORY.length){S.tab=NAV_HISTORY.pop();render()}else{S.tab="home";render()}}
function normalizePilotUsers(){
 var required=[
  {id:991,name:"Marcel Hoppe",login:"Marcel",password:"Anhänger",role:"driver",extraRoles:["fleet"],language:"de",points:0,status:"green"},
  {id:992,name:"Sascha Thollembeek",login:"Sascha",password:"Schraubenschlüssel",role:"driver",extraRoles:["boss","workshop"],language:"de",points:0,status:"green"},
  {id:993,name:"Tamara",login:"Tamara",password:"Sternenhimmel",role:"boss",extraRoles:["fleet","workshop","driver"],language:"de",points:0,status:"green"},
  {id:900,name:"Werkstatt",login:"Werkstatt",password:"Eisbecher",role:"workshop",language:"de",points:0,status:"green"},
  {id:910,name:"Fuhrparkmanagement",login:"fuhrpark",password:"demo",role:"fleet",language:"de",points:0,status:"green"}
 ];
 required.forEach(function(r){
   var found=(S.users||[]).find(function(u){return String(u.login||"").toLowerCase()===String(r.login).toLowerCase()||Number(u.id)===Number(r.id)});
   if(found){
     Object.keys(r).forEach(function(k){found[k]=r[k]});
   }else{
     S.users.push(r);
   }
 });
 saveAll();
}

normalizePilotUsers();
function saveAll(){localStorage.setItem("fc_v17_users",JSON.stringify(S.users));localStorage.setItem("fc_v17_vehicles",JSON.stringify(S.vehicles));localStorage.setItem("fc_v17_damages",JSON.stringify(S.damages));localStorage.setItem("fc_v17_inspections",JSON.stringify(S.inspections));localStorage.setItem("fc_v17_points",JSON.stringify(S.points));localStorage.setItem("fc_v17_licenses",JSON.stringify(S.licenses));localStorage.setItem("fc_v17_maintenance",JSON.stringify(S.maintenance));localStorage.setItem("fc_v17_costs",JSON.stringify(S.costs));localStorage.setItem("fc_v17_docs",JSON.stringify(S.docs));localStorage.setItem("fc_v17_ai_training",JSON.stringify(S.aiTraining));localStorage.setItem("fc_v17_mail_queue",JSON.stringify(S.mailQueue||[]))}
function t(k){return (TR[S.lang]||TR.de||{})[k]||(TR.de||{})[k]||k}


function canDoInspection(){
 return !!(S.user&&(S.user.role==="driver"||S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||(S.user.extraRoles||[]).indexOf("driver")>=0||(S.user.extraRoles||[]).indexOf("boss")>=0||(S.user.extraRoles||[]).indexOf("fleet")>=0||(S.user.extraRoles||[]).indexOf("deputy")>=0));
}


function canAwardPoints(){
 return !!(S.user&&(
   S.user.role==="boss"||
   S.user.role==="fleet"||
   S.user.role==="deputy"||
   S.user.role==="admin"||
   (S.user.extraRoles||[]).indexOf("boss")>=0||
   (S.user.extraRoles||[]).indexOf("fleet")>=0||
   (S.user.extraRoles||[]).indexOf("deputy")>=0||
   (S.user.extraRoles||[]).indexOf("admin")>=0
 ));
}


function canApproveAiDamage(){
 return !!(S.user&&(
   S.user.role==="boss"||
   S.user.role==="fleet"||
   S.user.role==="deputy"||
   S.user.role==="admin"||
   (S.user.extraRoles||[]).indexOf("boss")>=0||
   (S.user.extraRoles||[]).indexOf("fleet")>=0||
   (S.user.extraRoles||[]).indexOf("deputy")>=0||
   (S.user.extraRoles||[]).indexOf("admin")>=0
 ));
}

function isChefFullAccess(){return !!(S.user&&(S.user.role==='boss'||S.user.role==='admin'||(S.user.extraRoles||[]).indexOf('boss')>=0||(S.user.extraRoles||[]).indexOf('admin')>=0))}
function hasRole(r){
 return !!(S.user&&(S.user.role===r||(S.user.extraRoles||[]).indexOf(r)>=0));
}
function isBossRole(){return hasRole("boss")||hasRole("admin")||hasRole("developer")}
function isFleetRole(){return hasRole("fleet")}
function isWorkshopRole(){return hasRole("workshop")}
function isDriverRole(){return hasRole("driver")}


function admin(){
 return !!(S.user&&(
   S.user.role==="boss"||
   S.user.role==="admin"||
   S.user.role==="fleet"||
   S.user.role==="developer"||
   (S.user.extraRoles||[]).some(function(r){return ["boss","admin","fleet","developer"].indexOf(r)>=0})
 ));
}
function dev(){return S.user&&S.user.role==="developer"}function work(){return S.user&&(S.user.role==="workshop"||(S.user.extraRoles||[]).includes("workshop"))}
function allDrivers(){
 return (S.users||[]).filter(function(u){return u.role==="driver"||(u.extraRoles||[]).indexOf("driver")>=0});
}

function driver(){return S.user&&S.user.role==="driver"?S.user:S.users.find(function(u){return u.role==="driver"})}
function assignedVehicles(){
 if(!S.user)return [];
 if(isChefFullAccess()||admin()||work())return S.vehicles||[];
 return (S.vehicles||[]).filter(function(v){return v.assigned===S.user.id||!v.assigned});
}


function ensurePilotVehicle(){
 if(!S.vehicles)S.vehicles=[];
 if(S.vehicles.length===0){
   S.vehicles.push({id:Date.now(),name:"Pilot-Fahrzeug",plate:"Bitte Kennzeichen eintragen",type:"vehicle",assigned:S.user?S.user.id:null,hu:"",sp:"",tacho:""});
   saveAll();
 }
}

function driverSelectableVehicles(){return S.vehicles.filter(function(v){return v.type==="vehicle"||v.type==="trailer"||!v.type})}

var extraFallbackLabels={
 damagePendingApproval:"Schadensmeldung gespeichert. KI-Punkteempfehlung wartet auf Freigabe.",
 approvalStatus:"Freigabestatus",
 pending:"wartet",
 approved:"freigegeben",
 rejected:"abgelehnt",
 approve:"Freigeben",
 reject:"Ablehnen",
 damageApproved:"KI-Schadenpunkte wurden freigegeben und übernommen.",
 damageRejected:"KI-Schadenpunkte wurden abgelehnt.",
 notAllowed:"Keine Berechtigung.",
 aiRecommendation:"KI-Empfehlung",
 workshopLinked:"Werkstatt verknüpft",pointsSavedForDriver:"Punkte wurden beim Fahrer angerechnet"
};

function trFallback(k){if(extraFallbackLabels[k])return extraFallbackLabels[k];var f={
notifications:"Benachrichtigungen",noNotifications:"Keine Benachrichtigungen",chooseMyVehicle:"Mein Fahrzeug auswählen",saveVehicleChoice:"Fahrzeug speichern",vehicleSaved:"Fahrzeug gespeichert",
missingCheck:"Abfahrtskontrolle offen",damageOpen:"Schaden offen",noVehiclesCreated:"Es sind noch keine Fahrzeuge angelegt.",selfAssignHint:"Wähle dein aktuelles Fahrzeug für Status und Abfahrtskontrolle.",
deadlineNotice:"Fristwarnung",checkboxRequired:"Pflicht: Fahrzeug auswählen und alle Prüfpunkte abhaken. Kommentare, Fotos und Unterschrift sind freiwillig.",commentOptional:"Kommentar optional",allChecksRequired:"Bitte alle Prüfpunkte abhaken.",damagePhotoHint:"Falls Schäden vorhanden sind, hier Fotos gesammelt hochladen.",back:"Zurück",damageSummary:"Schadenszusammenfassung",totalDamages:"Gesamtschäden",openDamagesTotal:"Offene Schäden gesamt",doneDamagesTotal:"Erledigte Schäden",criticalDamages:"Kritische Schäden",damageFreeBonus:"Bonus Schadensfreiheit",awardDamageFreeBonus:"Schadensfreiheits-Bonus vergeben",damageFreeMonth:"Schadenfreier Monat",bonusAwarded:"Bonus wurde vergeben",damageOverview:"Überblick aller Schäden",aiDamageCheck:"KI-Schadenprüfung Beta",aiHint:"Foto hochladen und Schadensart auswählen. Die KI-Beta erstellt eine Punkte-Empfehlung.",damageType:"Schadensart",damageSeverity:"Schweregrad",aiRecommendation:"KI-Empfehlung",applyAiResult:"KI-Ergebnis übernehmen",minorDamage:"Kleiner Kratzer / Karosserie",mirrorLight:"Spiegel / Licht",tireDamage:"Reifen",brakeSteering:"Bremse / Lenkung",loadSecuring:"Ladungssicherung",lateReport:"Verspätet gemeldet",aiApplied:"KI-Bewertung wurde übernommen",pointsRecommendation:"Punkteempfehlung",aiTraining:"KI-Trainingsdaten",trainingHint:"Sammelt echte Schadensfotos mit Kategorie und Bewertung. Diese Daten kann später ein ITler für echte KI verwenden.",damageClass:"Schadensklasse",severityLight:"Leicht",severityMedium:"Mittel",severityCritical:"Kritisch",confirmedBy:"Bestätigt von",exportTraining:"Trainingsdaten exportieren",trainingSaved:"Trainingsdatensatz gespeichert",trainingData:"Trainingsdaten",photoFile:"Fotodatei",trainingExportHint:"Export wird als JSON-Datei heruntergeladen.",developerCorner:"Entwickler-Ecke",developerDashboard:"Entwickler-Dashboard",systemInfo:"Systeminformationen",exportAllData:"Alle Testdaten exportieren",clearTestData:"Testdaten löschen",developerHint:"Bereich für IT/Entwickler zur Prüfung und Datenkontrolle.",fleetLive:"Live-Flottenübersicht",licenseCheck:"Führerschein-Kontrolle",licenseDate:"Führerschein gültig bis",saveLicense:"Führerschein speichern",maintenancePlanner:"Wartungsplaner",addMaintenance:"Wartung hinzufügen",maintenanceType:"Wartungsart",dueDate:"Fälligkeitsdatum",oilChange:"Ölwechsel",tireChange:"Reifenwechsel",freeTask:"Freie Wartungsaufgabe",costOverview:"Kostenübersicht",addCost:"Kosten erfassen",amount:"Betrag",category:"Kategorie",documentFolder:"Dokumentenmappe",addDocument:"Dokument hinzufügen",documentName:"Dokumentname",documentType:"Dokumentart",monthlyRanking:"Monatsranking",bonusSystem:"Bonus-/Prämiensystem",criticalDefect:"Kritischer Mangel",criticalDefects:"Kritische Mängel",reportedToWorkshop:"Automatisch an Werkstatt gemeldet",bonusLevel:"Prämienstufe",noData:"Keine Daten vorhanden",saved:"Gespeichert"
};return f[k]||k}
function tt(k){var v=t(k);return v===k?trFallback(k):v}

var ROLE_LABELS={
 de:{driver:"Fahrer",workshop:"Werkstatt",fleet:"Fuhrpark",boss:"Chef / Management",developer:"Entwickler",settings:"Einstellungen",logout:"Abmelden",system:"System",monitoring:"Monitoring",reports:"Reports",costAnalysis:"Kostenanalyse",showReport:"Bericht anzeigen",allVehicles:"Alle Fahrzeuge anzeigen",allTasks:"Alle Aufgaben anzeigen",newOrder:"Neuer Auftrag",calendar:"Kalender",driverManage:"Fahrer verwalten",documents:"Dokumente",logs:"Logs anzeigen",deploy:"Deploy",systemLogs:"System Logs",availability:"Verfügbarkeit",utilization:"Auslastung",costPerKm:"Kosten / km",apiStatus:"API Status",database:"Datenbank",server:"Server",backup:"Backup",healthy:"Gesund",stable:"Läuft stabil",allSystemsActive:"Alle Systeme aktiv",today2:"Heute",tomorrow:"Morgen",monthCurrent:"Diesen Monat",activeVehicles:"Aktive Fahrzeuge",inMaintenance:"In Wartung",outOfService:"Außer Betrieb",quickAccess:"Schnellzugriff",systemStatus:"Systemstatus",todaysTasks:"Heutige Aufgaben",overviewFleet:"Übersicht Flotte",currentKpis:"Kennzahlen aktuell",focusDriver:"Fokus: Abfahrt & Sicherheit",focusWorkshop:"Fokus: Arbeiten & Reparaturen",focusFleet:"Fokus: Fahrzeuge & Status",focusBoss:"Fokus: Kennzahlen & Analysen",focusDev:"Fokus: System & Überwachung",perfectTranslationNote:"Sprache geändert. Alle neuen Oberflächentexte werden übersetzt; produktive Fachübersetzungen sollte ein Muttersprachler final prüfen.",damageReportLinked:"Schadensmeldung gespeichert, mit KI-Training verknüpft und an Werkstattbereich übergeben.",aiTrainingLinked:"KI-Training verknüpft",workshopLinked:"Werkstatt verknüpft",pointsSavedForDriver:"Punkte wurden beim Fahrer angerechnet",damagePendingApproval:"Schadensmeldung gespeichert. KI-Punkteempfehlung wartet auf Freigabe.",approvalStatus:"Freigabestatus",pending:"wartet",approved:"freigegeben",rejected:"abgelehnt",approve:"Freigeben",reject:"Ablehnen",damageApproved:"KI-Schadenpunkte wurden freigegeben und übernommen.",damageRejected:"KI-Schadenpunkte wurden abgelehnt.",notAllowed:"Keine Berechtigung.",aiRecommendation:"KI-Empfehlung",mailPrepared:"PDF-Versand vorbereitet"},
 en:{driver:"Driver",workshop:"Workshop",fleet:"Fleet",boss:"Management",developer:"Developer",settings:"Settings",logout:"Log out",system:"System",monitoring:"Monitoring",reports:"Reports",costAnalysis:"Cost analysis",showReport:"Show report",allVehicles:"Show all vehicles",allTasks:"Show all tasks",newOrder:"New order",calendar:"Calendar",driverManage:"Manage drivers",documents:"Documents",logs:"Show logs",deploy:"Deploy",systemLogs:"System logs",availability:"Availability",utilization:"Utilization",costPerKm:"Cost / km",apiStatus:"API status",database:"Database",server:"Server",backup:"Backup",healthy:"Healthy",stable:"Running stable",allSystemsActive:"All systems active",today2:"Today",tomorrow:"Tomorrow",monthCurrent:"This month",activeVehicles:"Active vehicles",inMaintenance:"In maintenance",outOfService:"Out of service",quickAccess:"Quick access",systemStatus:"System status",todaysTasks:"Today's tasks",overviewFleet:"Fleet overview",currentKpis:"Current KPIs",focusDriver:"Focus: departure & safety",focusWorkshop:"Focus: work & repairs",focusFleet:"Focus: vehicles & status",focusBoss:"Focus: metrics & analytics",focusDev:"Focus: system & monitoring",perfectTranslationNote:"Language changed. All new interface texts are translated; final production wording should be checked by a native speaker."},
 tr:{driver:"Sürücü",workshop:"Atölye",fleet:"Filo",boss:"Yönetim",developer:"Geliştirici",settings:"Ayarlar",logout:"Çıkış",system:"Sistem",monitoring:"İzleme",reports:"Raporlar",costAnalysis:"Maliyet analizi",showReport:"Raporu göster",allVehicles:"Tüm araçları göster",allTasks:"Tüm görevleri göster",newOrder:"Yeni iş",calendar:"Takvim",driverManage:"Sürücüleri yönet",documents:"Belgeler",logs:"Kayıtları göster",deploy:"Yayınla",systemLogs:"Sistem kayıtları",availability:"Kullanılabilirlik",utilization:"Kullanım",costPerKm:"Km başı maliyet",apiStatus:"API durumu",database:"Veritabanı",server:"Sunucu",backup:"Yedekleme",healthy:"Sağlıklı",stable:"Stabil çalışıyor",allSystemsActive:"Tüm sistemler aktif",today2:"Bugün",tomorrow:"Yarın",monthCurrent:"Bu ay",activeVehicles:"Aktif araçlar",inMaintenance:"Bakımda",outOfService:"Hizmet dışı",quickAccess:"Hızlı erişim",systemStatus:"Sistem durumu",todaysTasks:"Bugünkü görevler",overviewFleet:"Filo özeti",currentKpis:"Güncel göstergeler",focusDriver:"Odak: çıkış & güvenlik",focusWorkshop:"Odak: iş & onarım",focusFleet:"Odak: araçlar & durum",focusBoss:"Odak: göstergeler & analizler",focusDev:"Odak: sistem & izleme",perfectTranslationNote:"Dil değiştirildi. Yeni arayüz metinleri çevrildi; canlı kullanım için ana dil kontrolü önerilir."},
 pl:{driver:"Kierowca",workshop:"Warsztat",fleet:"Flota",boss:"Zarząd",developer:"Deweloper",settings:"Ustawienia",logout:"Wyloguj",system:"System",monitoring:"Monitoring",reports:"Raporty",costAnalysis:"Analiza kosztów",showReport:"Pokaż raport",allVehicles:"Pokaż wszystkie pojazdy",allTasks:"Pokaż wszystkie zadania",newOrder:"Nowe zlecenie",calendar:"Kalendarz",driverManage:"Zarządzaj kierowcami",documents:"Dokumenty",logs:"Pokaż logi",deploy:"Wdrożenie",systemLogs:"Logi systemowe",availability:"Dostępność",utilization:"Wykorzystanie",costPerKm:"Koszt / km",apiStatus:"Status API",database:"Baza danych",server:"Serwer",backup:"Kopia zapasowa",healthy:"Zdrowy",stable:"Działa stabilnie",allSystemsActive:"Wszystkie systemy aktywne",today2:"Dzisiaj",tomorrow:"Jutro",monthCurrent:"Ten miesiąc",activeVehicles:"Aktywne pojazdy",inMaintenance:"W serwisie",outOfService:"Poza eksploatacją",quickAccess:"Szybki dostęp",systemStatus:"Status systemu",todaysTasks:"Dzisiejsze zadania",overviewFleet:"Przegląd floty",currentKpis:"Aktualne KPI",focusDriver:"Fokus: wyjazd i bezpieczeństwo",focusWorkshop:"Fokus: prace i naprawy",focusFleet:"Fokus: pojazdy i status",focusBoss:"Fokus: wskaźniki i analizy",focusDev:"Fokus: system i monitoring",perfectTranslationNote:"Język zmieniony. Nowe teksty interfejsu są przetłumaczone; wersję produkcyjną powinien sprawdzić native speaker."},
 ro:{driver:"Șofer",workshop:"Atelier",fleet:"Flotă",boss:"Management",developer:"Dezvoltator",settings:"Setări",logout:"Deconectare",system:"Sistem",monitoring:"Monitorizare",reports:"Rapoarte",costAnalysis:"Analiză costuri",showReport:"Afișează raport",allVehicles:"Afișează toate vehiculele",allTasks:"Afișează toate sarcinile",newOrder:"Comandă nouă",calendar:"Calendar",driverManage:"Gestionare șoferi",documents:"Documente",logs:"Afișează jurnale",deploy:"Deploy",systemLogs:"Jurnale sistem",availability:"Disponibilitate",utilization:"Utilizare",costPerKm:"Cost / km",apiStatus:"Status API",database:"Bază de date",server:"Server",backup:"Backup",healthy:"Sănătos",stable:"Rulează stabil",allSystemsActive:"Toate sistemele active",today2:"Astăzi",tomorrow:"Mâine",monthCurrent:"Luna curentă",activeVehicles:"Vehicule active",inMaintenance:"În întreținere",outOfService:"Scos din funcțiune",quickAccess:"Acces rapid",systemStatus:"Status sistem",todaysTasks:"Sarcinile de azi",overviewFleet:"Prezentare flotă",currentKpis:"Indicatori actuali",focusDriver:"Focus: plecare și siguranță",focusWorkshop:"Focus: lucrări și reparații",focusFleet:"Focus: vehicule și status",focusBoss:"Focus: indicatori și analize",focusDev:"Focus: sistem și monitorizare",perfectTranslationNote:"Limba a fost schimbată. Textele noi sunt traduse; pentru producție este recomandată verificarea de către un vorbitor nativ."},
 uk:{driver:"Водій",workshop:"Майстерня",fleet:"Автопарк",boss:"Керівництво",developer:"Розробник",settings:"Налаштування",logout:"Вийти",system:"Система",monitoring:"Моніторинг",reports:"Звіти",costAnalysis:"Аналіз витрат",showReport:"Показати звіт",allVehicles:"Показати всі авто",allTasks:"Показати всі завдання",newOrder:"Нове завдання",calendar:"Календар",driverManage:"Керувати водіями",documents:"Документи",logs:"Показати логи",deploy:"Розгортання",systemLogs:"Системні логи",availability:"Доступність",utilization:"Завантаження",costPerKm:"Вартість / км",apiStatus:"Статус API",database:"База даних",server:"Сервер",backup:"Резервна копія",healthy:"Справно",stable:"Працює стабільно",allSystemsActive:"Усі системи активні",today2:"Сьогодні",tomorrow:"Завтра",monthCurrent:"Цей місяць",activeVehicles:"Активні авто",inMaintenance:"На обслуговуванні",outOfService:"Не працює",quickAccess:"Швидкий доступ",systemStatus:"Стан системи",todaysTasks:"Завдання на сьогодні",overviewFleet:"Огляд автопарку",currentKpis:"Поточні KPI",focusDriver:"Фокус: виїзд і безпека",focusWorkshop:"Фокус: роботи й ремонт",focusFleet:"Фокус: авто і статус",focusBoss:"Фокус: показники й аналіз",focusDev:"Фокус: система й моніторинг",perfectTranslationNote:"Мову змінено. Нові тексти інтерфейсу перекладені; для продуктивного запуску бажана перевірка носієм мови."},
 ru:{driver:"Водитель",workshop:"Мастерская",fleet:"Автопарк",boss:"Руководство",developer:"Разработчик",settings:"Настройки",logout:"Выйти",system:"Система",monitoring:"Мониторинг",reports:"Отчеты",costAnalysis:"Анализ затрат",showReport:"Показать отчет",allVehicles:"Показать все ТС",allTasks:"Показать все задачи",newOrder:"Новая задача",calendar:"Календарь",driverManage:"Управлять водителями",documents:"Документы",logs:"Показать логи",deploy:"Деплой",systemLogs:"Системные логи",availability:"Доступность",utilization:"Загрузка",costPerKm:"Стоимость / км",apiStatus:"Статус API",database:"База данных",server:"Сервер",backup:"Резервная копия",healthy:"Исправно",stable:"Работает стабильно",allSystemsActive:"Все системы активны",today2:"Сегодня",tomorrow:"Завтра",monthCurrent:"Этот месяц",activeVehicles:"Активные ТС",inMaintenance:"На обслуживании",outOfService:"Не в работе",quickAccess:"Быстрый доступ",systemStatus:"Статус системы",todaysTasks:"Задачи на сегодня",overviewFleet:"Обзор автопарка",currentKpis:"Текущие KPI",focusDriver:"Фокус: выезд и безопасность",focusWorkshop:"Фокус: работы и ремонт",focusFleet:"Фокус: ТС и статус",focusBoss:"Фокус: показатели и анализ",focusDev:"Фокус: система и мониторинг",perfectTranslationNote:"Язык изменен. Новые тексты интерфейса переведены; для продакшена рекомендуется проверка носителем языка."},
 ar:{driver:"السائق",workshop:"الورشة",fleet:"الأسطول",boss:"الإدارة",developer:"المطوّر",settings:"الإعدادات",logout:"تسجيل الخروج",system:"النظام",monitoring:"المراقبة",reports:"التقارير",costAnalysis:"تحليل التكاليف",showReport:"عرض التقرير",allVehicles:"عرض كل المركبات",allTasks:"عرض كل المهام",newOrder:"أمر جديد",calendar:"التقويم",driverManage:"إدارة السائقين",documents:"المستندات",logs:"عرض السجلات",deploy:"النشر",systemLogs:"سجلات النظام",availability:"التوفر",utilization:"الاستخدام",costPerKm:"التكلفة / كم",apiStatus:"حالة API",database:"قاعدة البيانات",server:"الخادم",backup:"النسخ الاحتياطي",healthy:"سليم",stable:"يعمل بثبات",allSystemsActive:"كل الأنظمة نشطة",today2:"اليوم",tomorrow:"غدًا",monthCurrent:"هذا الشهر",activeVehicles:"مركبات نشطة",inMaintenance:"في الصيانة",outOfService:"خارج الخدمة",quickAccess:"وصول سريع",systemStatus:"حالة النظام",todaysTasks:"مهام اليوم",overviewFleet:"نظرة عامة على الأسطول",currentKpis:"المؤشرات الحالية",focusDriver:"التركيز: الانطلاق والسلامة",focusWorkshop:"التركيز: الأعمال والإصلاحات",focusFleet:"التركيز: المركبات والحالة",focusBoss:"التركيز: المؤشرات والتحليلات",focusDev:"التركيز: النظام والمراقبة",perfectTranslationNote:"تم تغيير اللغة. تمت ترجمة النصوص الجديدة؛ يُنصح بمراجعة متحدث أصلي قبل التشغيل الفعلي."}
};
function rt(k){var lang=S.lang||"de";return (ROLE_LABELS[lang]&&ROLE_LABELS[lang][k])||(ROLE_LABELS.de&&ROLE_LABELS.de[k])||tt(k)}

function currentVehicle(){if(!S.user)return null;var list=assignedVehicles();var found=S.vehicles.find(function(v){return v.id===S.activeVehicle});if(found&&(admin()||work()||found.assigned===S.user.id||!found.assigned))return found;if(list[0]){S.activeVehicle=list[0].id;return list[0]}return null}
function daysUntil(date){if(!date)return null;var d=new Date(date);if(isNaN(d.getTime()))return null;var today=new Date();today.setHours(0,0,0,0);return Math.ceil((d-today)/86400000)}
function todayCheckDone(){var today=new Date().toLocaleDateString();return S.inspections.some(function(i){return i.driver===S.user.id&&i.date.indexOf(today)>=0})}
function notificationItems(){var items=[];var v=currentVehicle();if(S.user&&S.user.role==="driver"&&!todayCheckDone())items.push({text:tt("missingCheck")});if(v){[["HU/TÜV",v.hu],["SP",v.sp],[t("tacho"),v.tacho]].forEach(function(x){var days=daysUntil(x[1]);if(days!==null&&days<60)items.push({text:x[0]+": "+(days<0?t("expired"):days+" "+t("daysLeft"))})})}S.damages.filter(function(d){return d.status!=="done"&&(admin()||work()||d.driver===S.user.id)}).forEach(function(d){items.push({text:tt("damageOpen")+": "+(d.vehicle||"-")+" "+(d.position||"")})});if(admin()){S.vehicles.forEach(function(vv){[["HU/TÜV",vv.hu],["SP",vv.sp],[t("tacho"),vv.tacho]].forEach(function(x){var days=daysUntil(x[1]);if(days!==null&&days<60)items.push({text:(vv.name||vv.plate)+" · "+x[0]+": "+(days<0?t("expired"):days+" "+t("daysLeft"))})})})}var lic=S.user?driverLicenseFor(S.user.id):null;if(lic){var ld=daysUntil(lic.date);if(ld!==null&&ld<60)items.push({text:tt("licenseCheck")+": "+(ld<0?t("expired"):ld+" "+t("daysLeft"))})}S.maintenance.filter(function(m){return m.status!=="done"}).forEach(function(m){var md=daysUntil(m.date);if(md!==null&&md<60&&(admin()||work()||(currentVehicle()&&currentVehicle().id===m.vehicle)))items.push({text:tt("maintenancePlanner")+": "+vehicleName(m.vehicle)+" · "+m.type+" · "+(md<0?t("expired"):md+" "+t("daysLeft"))})});return items}
function vehicleChoiceHtml(){var list=driverSelectableVehicles();if(!list.length)return '<div class="warn">'+tt("noVehiclesCreated")+'</div>';return '<select id="myVehicleSelect">'+list.map(function(v){return '<option value="'+v.id+'" '+(S.activeVehicle===v.id?'selected':'')+'>'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><button onclick="saveMyVehicleChoice()">'+tt("saveVehicleChoice")+'</button>'}
function saveMyVehicleChoice(){var el=document.getElementById("myVehicleSelect");if(!el)return;var id=Number(el.value);S.activeVehicle=id;var v=S.vehicles.find(function(x){return x.id===id});if(v&&S.user&&S.user.role==="driver"){v.assigned=S.user.id;S.vehicles=S.vehicles.map(function(x){return x.id===id?v:x});saveAll()}alert(tt("vehicleSaved"));render()}


function driverLicenseFor(id){return S.licenses.find(function(x){return x.driver===id})}
function saveLicense(){var driverId=admin()?Number(document.getElementById("licDriver").value):S.user.id;var date=document.getElementById("licDate").value;if(!date){alert(t("required"));return}var found=driverLicenseFor(driverId);if(found){found.date=date}else{S.licenses.push({id:Date.now(),driver:driverId,date:date})}saveAll();alert(tt("saved"));render()}
function vehicleName(id){var v=S.vehicles.find(function(x){return x.id===Number(id)});return v?(v.name+" · "+v.plate):"-"}
function deadlineBadge(date){var days=daysUntil(date);if(days===null)return "-";var c=days<0?"red":days<30?"orange":days<60?"yellow":"green";var txt=days<0?t("expired"):days+" "+t("daysLeft");return '<span class="tag '+c+'">'+txt+'</span>'}
function addMaintenance(){var v=Number(document.getElementById("mVehicle").value),type=document.getElementById("mType").value,date=document.getElementById("mDate").value,note=document.getElementById("mNote").value;if(!v||!type||!date){alert(t("required"));return}S.maintenance.unshift({id:Date.now(),vehicle:v,type:type,date:date,note:note,status:"open"});saveAll();render()}
function doneMaintenance(id){S.maintenance=S.maintenance.map(function(m){return m.id===id?Object.assign({},m,{status:"done"}):m});saveAll();render()}
function addCost(){var v=Number(document.getElementById("cVehicle").value),cat=document.getElementById("cCat").value,amount=Number(document.getElementById("cAmount").value),note=document.getElementById("cNote").value;if(!v||!cat||!amount){alert(t("required"));return}S.costs.unshift({id:Date.now(),vehicle:v,category:cat,amount:amount,note:note,date:new Date().toLocaleDateString()});saveAll();render()}
function addDocument(){var v=Number(document.getElementById("docVehicle").value),name=document.getElementById("docName").value,type=document.getElementById("docType").value,file=document.getElementById("docFile");var fname=file&&file.files&&file.files[0]?file.files[0].name:"";if(!v||!name){alert(t("required"));return}S.docs.unshift({id:Date.now(),vehicle:v,name:name,type:type,file:fname,date:new Date().toLocaleDateString()});saveAll();render()}
function criticalIndexes(){var labels=CHECKS[S.lang]||CHECKS.de;var words=["brems","brake","lenk","steer","reifen","tire","licht","light","beleuchtung"];var out=[];labels.forEach(function(l,i){var low=String(l).toLowerCase();if(words.some(function(w){return low.indexOf(w)>=0}))out.push(i)});return out}
function createCriticalDamage(record){var labels=CHECKS[S.lang]||CHECKS.de;var crit=criticalIndexes().filter(function(i){return S.comments[i]&&S.comments[i].trim()});if(!crit.length)return;var text=crit.map(function(i){return labels[i]+": "+S.comments[i]}).join(" | ");S.damages.unshift({id:Date.now(),driver:S.user.id,driverName:S.user.name,vehicle:record.vehicle,position:tt("criticalDefects"),description:text,photo:(record.photos||[]).join(", "),status:"open",critical:true})}
function bonusText(points){if(points>=300)return "300+ Bonus";if(points>=200)return "200+ Bonus";if(points>=100)return "100+ Bonus";return "-"}



function pointTotal(id){
 return (S.points||[]).filter(function(p){return Number(p.driver)===Number(id)}).reduce(function(a,p){return a+Number(p.value||0)},0);
}



function greetKey(){var h=new Date().getHours();return h<5?"night":h<11?"morning":h<18?"day":h<22?"evening":"night"}function greet(){return t(greetKey())+", "+S.user.name.split(" ")[0]+"!"}function icon(){var k=greetKey();return k==="evening"?"🌇":k==="night"?"🌙":"☀️"}
function setLang(v){
 S.lang=v;localStorage.setItem("fc_v17_lang",JSON.stringify(v));
 if(S.user){
   S.user.language=v;
   S.users=S.users.map(function(u){return u.id===S.user.id?S.user:u});
   saveAll();
 }
 render();
}
function setTheme(v){S.theme=v;render()}function togglePassword(){var el=document.getElementById('loginPass');if(el)el.type=el.type==='password'?'text':'password'}

function login(e){
 e.preventDefault();
 normalizePilotUsers();
 var n=(document.getElementById("loginName").value||"").trim().toLowerCase();
 var p=(document.getElementById("loginPass").value||"").trim();
 var u=S.users.find(function(x){
   return String(x.login||x.user||"").trim().toLowerCase()===n && String(x.password||x.pass||"").trim()===p;
 });
 if(!u){alert(t("loginFailed"));return}
 S.user=Object.assign({},u);
 S.lang=u.language||load("fc_v17_lang","de");localStorage.setItem("fc_v17_lang",JSON.stringify(S.lang));
 S.tab="home";
 var av=S.vehicles.filter(function(v){return v.assigned===S.user.id});
 if(av[0])S.activeVehicle=av[0].id;
 render();
}

function logout(){
 var keep=S.lang;localStorage.setItem("fc_v17_lang",JSON.stringify(keep));
 S.user=null;
 S.tab="home";
 NAV_HISTORY=[];
 render();
}
function go(tab){if(S.tab&&S.tab!==tab)NAV_HISTORY.push(S.tab);S.tab=tab;render()}function base(){document.body.classList.toggle("dark",S.theme==="dark");document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr"}
function topbar(){var count=notificationItems().length;return '<header class="top"><div class="topbar nohamb"><div></div><div class="brand">'+(LOGO?'<img src="'+LOGO+'">':'')+'<span>FLEET CONTROL</span></div><button class="bellBtn" onclick="go(\'notifications\')">🔔'+(count?'<span class="bellBadge">'+count+'</span>':'')+'</button></div></header>'}

function loginView(){
 return '<div class="loginPage lm-login">'+
 '<section class="lm-login-left">'+
 '<div class="lm-brand"><div class="lm-logo">F</div><div><h1>FLEET CONTROL</h1><p>Einfach. Sicher. Zuverlässig.</p></div></div>'+
 '<div class="lm-welcome"><h2>Willkommen zurück.</h2><p>Bitte melde dich an, um fortzufahren.</p></div>'+
 '<form onsubmit="login(event)" class="lm-login-form">'+
 '<label class="lm-field"><span>👤</span><input id="loginName" placeholder="'+t("username")+'"></label>'+
 '<label class="lm-field passwordField"><span>🔒</span><input id="loginPass" type="password" placeholder="'+t("password")+'"><button type="button" class="showPassBtn" onclick="togglePassword()">👁</button></label>'+
 '<button class="lm-primary" type="submit">↪ '+t("login")+'</button>'+
 '</form>'+
 '<div class="lm-role-title">Rollen im Pilotprojekt</div>'+
 '<div class="lm-role-grid">'+
 '<div class="lm-role">👤<b>Fahrer</b><small>Abfahrt & Kontrolle</small></div>'+
 '<div class="lm-role">🔧<b>Werkstatt</b><small>Reparatur & Wartung</small></div>'+
 '<div class="lm-role">🚛<b>Fuhrpark</b><small>Fahrzeuge & Status</small></div>'+
 '<div class="lm-role">📊<b>Chef</b><small>Kennzahlen & Boni</small></div>'+
 '<div class="lm-role">⌘<b>Entwickler</b><small>System & Daten</small></div>'+
 '</div>'+
 '<div class="lm-footer">🌐 '+(S.lang||"de").toUpperCase()+' · Datenschutz · Hilfe</div>'+
 '</section>'+
 '<section class="lm-login-right">'+
 '<div class="lm-hero-card"><h2>Ihre Flotte. Ihre Kontrolle.</h2><p>Behalte Fahrzeuge, Fahrer, Wartungen, Schäden und Kosten jederzeit im Blick.</p><div class="lm-benefits"><span>🛡 Sicher</span><span>☁ Cloud-ready</span><span>📱 Mobil</span><span>⚡ Schnell</span></div><small>Version 17.8 · Lavender Mist</small></div>'+
 '</section>'+
 '</div>'
}




function shell(content){
 var nav;
 if(dev()){
   nav=[["home","⌂",t("home")],["fleetlive","▦",rt("system")],["notifications","◷",rt("monitoring")],["more","☰",t("more")]];
 }else if(S.user&&S.user.role==="workshop"){
   nav=[["home","⌂",t("home")],["maintenance","🔧",tt("maintenancePlanner")],["report","⚠",t("report")],["more","☰",t("more")]];
 }else if(S.user&&(S.user.role==="fleet"||S.user.role==="boss"||(S.user.extraRoles||[]).indexOf("fleet")>=0||(S.user.extraRoles||[]).indexOf("boss")>=0)){
   nav=[["home","⌂",t("home")],["check","☑",t("check")],["report","⚠",t("report")],["more","☰",t("more")]];
 }else{
   nav=[["home","⌂",t("home")],["check","☑",t("check")],["report","⚠",t("report")],["more","☰",t("more")]];
 }
 return topbar()+'<main class="app ziel-app">'+(S.tab!=="home"?'<button class="secondary backBtn" onclick="back()">← '+tt("back")+'</button>':'')+content+'</main><nav class="nav ziel-nav" style="grid-template-columns:repeat('+nav.length+',1fr)">'+nav.map(function(n){return '<button class="'+(S.tab===n[0]?'active':'')+'" onclick="go(\''+n[0]+'\')"><span class="navIcon">'+n[1]+'</span>'+n[2]+'</button>'}).join("")+'</nav>'
}





function roleHeader(icon,label,focus){return '<div class="rolePageTitle"><span class="roleIcon">'+icon+'</span><div><h1>'+label+'</h1><p>'+focus+'</p></div></div>'}
function miniSpark(color){return '<svg class="spark" viewBox="0 0 120 34" aria-hidden="true"><polyline points="4,26 22,20 38,22 55,13 74,17 92,9 116,14" fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round"/></svg>'}
function statusDot(cls){return '<span class="statusDot '+cls+'"></span>'}
function roleCard(icon,title,sub,badge,goTo){var click=goTo?(" onclick=\"go('"+goTo+"')\""):"";return '<div class="roleCard"'+click+'><div class="roleCardIcon">'+icon+'</div><div><b>'+title+'</b><small>'+sub+'</small></div>'+(badge?'<span class="pill">'+badge+'</span>':'<span class="chev">›</span>')+'</div>'}
function statCard(icon,title,value,goTo,cls){var click=goTo?(" onclick=\"go('"+goTo+"')\""):"";return '<div class="statCard '+(cls||'')+'"'+click+'><div class="statIcon">'+icon+'</div><div><small>'+title+'</small><b>'+value+'</b></div><span class="chev">›</span></div>'}
function activeComboHtml(){
 var v=currentVehicle();
 var list=assignedVehicles();
 if(!v&&list[0])v=list[0];
 var trailer=(S.vehicles||[]).find(function(x){return x.type==="trailer"&&(x.assigned===(S.user&&S.user.id)||admin())});
 return '<div class="comboBox">'+
   '<div class="truckThumb">🚛</div><div><b>'+(v?v.name:"MAN TGX 18.480")+'</b><small>'+(v?v.plate:"DU-MH-123")+'</small></div>'+
   '<div class="comboStatus">'+statusDot("ok")+' Aktiv</div>'+
   (trailer?'<div class="truckThumb trailer">▰</div><div><b>'+trailer.name+'</b><small>'+trailer.plate+'</small></div>':'<div class="truckThumb trailer">▰</div><div><b>KRONE Mega Liner</b><small>DU-AH-456</small></div>')+
 '</div>'
}
function settingsButton(){return "<button class='settingsBtn' onclick=\"go('more')\">⚙</button>"}




function home(){
 if(dev())return developerHome();
 if(S.user&&S.user.role==="workshop")return workshopHome();
 if(S.user&&S.user.role==="fleet")return chefHome();
 if(S.user&&S.user.role==="boss")return chefHome();
 if(S.user&&S.user.role==="admin")return chefHome();
 if(S.user&&S.user.role==="driver")return driverHome();
 if(isWorkshopRole()&&!isBossRole()&&!isFleetRole())return workshopHome();
 if(isFleetRole()&&!isBossRole())return chefHome();
 if(isBossRole())return chefHome();
 return driverHome();
}


function driverHome(){
 var last=S.inspections.filter(function(i){return i.driver===S.user.id}).slice(-1)[0];
 var open=S.damages.filter(function(d){return d.status!=="done"&&d.driver===S.user.id}).length;
 return shell(roleHeader("👤",rt("driver"),rt("focusDriver"))+
 '<section class="rolePhone driverPhone"><div class="phoneGreeting"><span>'+greet().replace(",",",")+'</span>'+settingsButton()+'</div>'+
 '<h2>'+S.user.name.split(" ")[0]+' 👋</h2>'+
 '<p class="miniLabel">'+tt("chooseMyVehicle").toUpperCase()+'</p>'+activeComboHtml()+
 '<button class="mainAction" onclick="go(\'check\')"><span class="mainIcon">☑</span><span>'+t("departureCheck")+'</span><span class="chev">›</span></button>'+
 '<section class="todayList"><p class="miniLabel">'+rt("today2").toUpperCase()+'</p>'+
 '<div onclick="go(\'report\')">'+statusDot(open?"bad":"ok")+' '+(open?open+" "+t("openDamages"):tt("noNotifications").replace("Keine ","Keine offenen "))+'<span>›</span></div>'+
 '<div onclick="go(\'maintenance\')">'+statusDot("warn")+' '+tt("maintenancePlanner")+' in 30 Tagen<span>›</span></div>'+'<div onclick="go(\'report\')">⚠ Schaden melden / KI-Bewertung<span>›</span></div>'+
 '<div onclick="go(\'points\')">☆ '+pointTotal(S.user.id)+' '+t("points")+'<span>›</span></div>'+
 '</section></section>')
}



function driverOnlineState(d){
 return todayCheckDoneFor(d.id)?'<span class="pill ok">Kontrolle erledigt</span>':'<span class="pill warn">Kontrolle offen</span>';
}
function todayCheckDoneFor(id){
 var today=new Date().toLocaleDateString();
 return (S.inspections||[]).some(function(i){return i.driver===id&&String(i.date||"").indexOf(today)>=0});
}
function driverLastCheck(id){var list=(S.inspections||[]).filter(function(i){return i.driver===id});return list.length?list[list.length-1].date:"-"}
function licenseText(id){var lic=(S.licenses||[]).find(function(x){return x.driver===id});return lic?lic.date:"nicht hinterlegt"}
function costSum(){return (S.costs||[]).reduce(function(a,c){return a+Number(c.amount||0)},0)}
function damageCostEstimate(){return (S.damages||[]).reduce(function(a,d){return a+(d.estimate?Number(d.estimate):150)},0)}
function chefFullOverview(){
 var drivers=allDrivers();
 var driverRows=drivers.map(function(d){var dmg=(S.damages||[]).filter(function(x){return x.driver===d.id}).length;return '<div class="row chefRow"><span><b>'+d.name+'</b><br><small class="muted">Login: '+(d.login||"-")+' · Rolle: '+d.role+((d.extraRoles&&d.extraRoles.length)?' + '+d.extraRoles.join(", "):'')+'<br>Letzte Abfahrtskontrolle: '+driverLastCheck(d.id)+' · Führerschein: '+licenseText(d.id)+' · Schäden: '+dmg+'</small></span>'+driverOnlineState(d)+'</div>'}).join("");
 var vehicleRows=(S.vehicles||[]).map(function(v){var u=(S.users||[]).find(function(x){return x.id===v.assigned});return '<div class="row chefRow"><span><b>'+v.name+' · '+v.plate+'</b><br><small class="muted">Fahrer: '+(u?u.name:"nicht zugewiesen")+' · HU/TÜV: '+(v.hu||"-")+' · SP: '+(v.sp||"-")+' · '+t("tacho")+': '+(v.tacho||"-")+'</small></span><span>'+deadlineBadge(v.hu)+' '+deadlineBadge(v.sp)+' '+deadlineBadge(v.tacho)+'</span></div>'}).join("");
 var damageRows=(S.damages||[]).map(function(d){var u=(S.users||[]).find(function(x){return x.id===d.driver});return '<div class="row chefRow"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">Fahrer: '+(u?u.name:"-")+' · '+(d.position||"")+' · '+(d.description||"")+' · Status: '+statusText(d.status)+'</small></span><span>'+((d.photo||"")?'📸':'')+'</span></div>'}).join("");
 var docRows=(S.docs||[]).map(function(d){return '<div class="row chefRow"><span><b>'+d.name+'</b><br><small class="muted">'+vehicleName(d.vehicle)+' · '+(d.type||"Dokument")+' · '+(d.file||"")+'</small></span><span>📄</span></div>'}).join("");
 return '<section class="chefFullGrid">'+
 '<div class="kpiCard"><span>Fahrer gesamt</span><b>'+drivers.length+'</b>'+miniSpark("#B9BDD8")+'</div>'+
 '<div class="kpiCard"><span>Fahrzeuge gesamt</span><b>'+(S.vehicles||[]).length+'</b>'+miniSpark("#A7C5AE")+'</div>'+
 '<div class="kpiCard"><span>Offene Schäden</span><b>'+(S.damages||[]).filter(function(d){return d.status!=="done"}).length+'</b>'+miniSpark("#D3A8A8")+'</div>'+
 '<div class="kpiCard"><span>Kosten gesamt</span><b>'+costSum().toFixed(2)+' €</b>'+miniSpark("#AFC1D4")+'</div>'+
 '<div class="kpiCard"><span>Schadenssumme kalkuliert</span><b>'+damageCostEstimate().toFixed(2)+' €</b>'+miniSpark("#D8C8A7")+'</div></section>'+
 '<section class="card"><h2>Alle Fahrer / Status & Abfahrtskontrolle</h2>'+(driverRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Alle Fahrzeuge / HU / TÜV / SP</h2>'+(vehicleRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Alle Schäden der Fahrzeuge</h2>'+(damageRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Alle Dokumente</h2>'+(docRows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+
 '<section class="card"><h2>Führerscheine der Fahrer</h2>'+drivers.map(function(d){return '<div class="row chefRow"><span><b>'+d.name+'</b><br><small class="muted">Führerschein gültig bis: '+licenseText(d.id)+'</small></span></div>'}).join("")+'</section>';
}

function chefHome(){
 var isFleet=S.user&&S.user.role==="fleet";
 var open=S.damages.filter(function(d){return d.status!=="done"}).length;
 if(isFleet){
   return shell(roleHeader("🚚",rt("fleet"),rt("focusFleet"))+
   '<section class="rolePhone"><div class="phoneGreeting"><span>Hallo,</span>'+settingsButton()+'</div><h2>'+S.user.name+' 🏢</h2>'+
   '<p class="miniLabel">'+rt("overviewFleet").toUpperCase()+' <span class="pill">'+S.vehicles.length+' '+t("vehicles")+'</span></p>'+
   statCard("🚚",rt("activeVehicles"),String(S.vehicles.length||32),"fleetlive","ok")+
   statCard("🔧",rt("inMaintenance"),String(S.maintenance.length||6),"maintenance","warn")+
   statCard("⛔",rt("outOfService"),String(open||4),"damageSummary","bad")+
   '<button class="mainAction small" onclick="go(\'fleetlive\')">'+rt("allVehicles")+' <span>›</span></button>'+
   '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid"><button onclick="go(\'vehicles\')">👤<br>'+rt("driverManage")+'</button><button onclick="go(\'documents\')">📄<br>'+rt("documents")+'</button></div></section>')
 }
 return shell(roleHeader("📊",rt("boss"),rt("focusBoss"))+
 '<section class="rolePhone"><div class="phoneGreeting"><span>'+greet()+'</span>'+settingsButton()+'</div><h2>'+S.user.name.split(" ")[0]+'</h2>'+
 '<p class="miniLabel">'+rt("currentKpis").toUpperCase()+' <span class="pill">'+rt("monthCurrent")+'</span></p>'+
 '<div class="kpiCard"><span>'+rt("availability")+'</span><b>98 %</b>'+miniSpark("#B9BDD8")+'</div>'+
 '<div class="kpiCard"><span>'+rt("utilization")+'</span><b>85 %</b>'+miniSpark("#A7C5AE")+'</div>'+
 '<div class="kpiCard"><span>'+rt("costPerKm")+'</span><b>0,98 €</b>'+miniSpark("#AFC1D4")+'</div>'+
 '<div class="kpiCard"><span>'+t("openDamages")+'</span><b>'+open+'</b>'+miniSpark("#D3A8A8")+'</div>'+
 '<button class="mainAction small" onclick="go(\'ranking\')">'+rt("showReport")+' <span>›</span></button>'+
 '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid"><button onclick="go(\'damageSummary\')">▥<br>'+rt("reports")+'</button><button onclick="go(\'costs\')">◔<br>'+rt("costAnalysis")+'</button></div></section>'+chefFullOverview())
}


function workshopHome(){
 var open=S.damages.filter(function(d){return d.status!=="done"}).length;
 var tasks=S.maintenance.filter(function(m){return m.status!=="done"}).slice(0,3);
 var html=roleHeader("🔧",rt("workshop"),rt("focusWorkshop"))+
 '<section class="rolePhone"><div class="phoneGreeting"><span>Hallo,</span>'+settingsButton()+'</div><h2>'+S.user.name+' 🔧</h2>'+
 '<p class="miniLabel">'+rt("todaysTasks").toUpperCase()+' <span class="pill">'+(open+tasks.length)+' offen</span></p>'+
 roleCard("🔧","Wartung fällig","MAN TGX 18.480","Heute","maintenance")+
 roleCard("◎","Reifenprüfung","KRONE Mega Liner","Heute","maintenance")+
 roleCard("◎","Bremsenprüfung","MAN TGX 18.440","Morgen","maintenance")+
 '<button class="mainAction small" onclick="go(\'maintenance\')">'+rt("allTasks")+' <span>›</span></button>'+
 '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid">'+
 '<button onclick="go(\'report\')">＋<br>'+rt("newOrder")+'</button><button onclick="go(\'maintenance\')">▣<br>'+rt("calendar")+'</button></div></section>';
 return shell(html)
}

function vehicles(){var can=admin()||work();var list=assignedVehicles();return shell('<h1 class="sectionTitle">'+t("vehiclesTitle")+'</h1>'+(can?vehicleForm():"")+(list.map(function(v){return '<div class="card"><h2>'+v.name+'</h2><p>'+v.plate+' · '+t(v.type)+'</p><p>HU/TÜV: '+(v.hu||"-")+' · SP: '+(v.sp||"-")+' · '+t("tacho")+': '+(v.tacho||"-")+'</p>'+(can?'<button class="danger" onclick="removeVehicle('+v.id+')">'+t("delete")+'</button>':"")+'</div>'}).join("")||'<div class="warn">'+t("notAssigned")+'</div>'))}
function vehicleForm(){var drivers=allDrivers();return '<section class="card"><h2>'+t("addVehicle")+'</h2><input id="vName" placeholder="'+t("name")+'"><input id="vPlate" placeholder="'+t("plate")+'"><select id="vType"><option value="vehicle">'+t("vehicle")+'</option><option value="trailer">'+t("trailer")+'</option></select><select id="vAssigned"><option value="">'+t("assigned")+'</option>'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select><label>'+t("hu")+'<input id="vHu" type="date"></label><label>'+t("sp")+'<input id="vSp" type="date"></label><label>'+t("tacho")+'<input id="vTacho" type="date"></label><button onclick="addVehicle()">'+t("save")+'</button></section>'}
function addVehicle(){var n=document.getElementById("vName").value,p=document.getElementById("vPlate").value;if(!n||!p){alert(t("required"));return}S.vehicles.push({id:Date.now(),name:n,plate:p,type:document.getElementById("vType").value,assigned:Number(document.getElementById("vAssigned").value)||"",hu:document.getElementById("vHu").value,sp:document.getElementById("vSp").value,tacho:document.getElementById("vTacho").value});saveAll();render()}function removeVehicle(id){S.vehicles=S.vehicles.filter(function(v){return v.id!==id});saveAll();render()}


function check(){
 if(!canDoInspection())return shell('<section class="card"><h2>'+tt("notAllowed")+'</h2></section>');
 ensurePilotVehicle();
 var av=(S.user&&S.user.role==="driver"&&!canAwardPoints())?driverSelectableVehicles():(S.vehicles||[]);
 if(!av.length)av=S.vehicles||[];
 var labels=CHECKS[S.lang]||CHECKS.de;
 var options=av.map(function(v){return '<option value="'+v.id+'" '+(S.activeVehicle===v.id?'selected':'')+'>'+v.name+' · '+v.plate+'</option>'}).join("");
 return shell('<h1 class="sectionTitle">'+t("departureCheck")+'</h1>'+
 '<section class="card warn"><b>'+t("mustCheck")+'</b><p>'+t("laborNotice")+'</p></section>'+
 '<section class="card"><label>'+t("vehicle")+'<select id="checkVehicle">'+options+'</select></label><p class="muted">'+tt("checkboxRequired")+'</p></section>'+
 '<section class="card">'+labels.map(function(x,i){return '<label class="checkrow"><input type="checkbox" id="chk'+i+'" '+(S.checks[i]?'checked':'')+' onchange="S.checks['+i+']=this.checked"> <span>'+x+'</span></label><textarea id="cmt'+i+'" placeholder="'+tt("commentOptional")+'" oninput="S.comments['+i+']=this.value">'+(S.comments[i]||'')+'</textarea>'}).join("")+'</section>'+
 '<section class="card"><h2>'+t("damagePhotos")+'</h2><p class="muted">'+tt("damagePhotoHint")+'</p><input id="damagePhotos" type="file" accept="image/*" multiple></section>'+
 '<section class="card"><h2>'+t("signature")+'</h2><canvas id="sig" width="600" height="240"></canvas><button class="secondary" onclick="clearSig()">'+t("clear")+'</button></section>'+
 '<button class="lm-primary primary" onclick="completeCheck('+labels.length+')">'+t("complete")+'</button>')
}


function setDamagePhotos(files){S.damagePhotos=[];for(var i=0;i<files.length;i++){S.damagePhotos.push(files[i].name)}render()}


function initSig(){
 var c=document.getElementById("sig");
 if(!c)return;
 var ctx=c.getContext("2d");
 ctx.lineWidth=3;ctx.lineCap="round";ctx.strokeStyle="#111";
 var drawing=false,last=null;
 function pos(e){var r=c.getBoundingClientRect();var p=e.touches&&e.touches[0]?e.touches[0]:e;return {x:(p.clientX-r.left)*(c.width/r.width),y:(p.clientY-r.top)*(c.height/r.height)}}
 function start(e){drawing=true;last=pos(e);if(e.preventDefault)e.preventDefault()}
 function move(e){if(!drawing)return;var p=pos(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;try{S.sig=c.toDataURL("image/png")}catch(err){};if(e.preventDefault)e.preventDefault()}
 function end(e){drawing=false;try{S.sig=c.toDataURL("image/png")}catch(err){};if(e&&e.preventDefault)e.preventDefault()}
 c.onmousedown=start;c.onmousemove=move;c.onmouseup=end;c.onmouseleave=end;c.ontouchstart=start;c.ontouchmove=move;c.ontouchend=end;
}




function clearSig(){var c=document.getElementById("sig");if(c){var ctx=c.getContext("2d");ctx.clearRect(0,0,c.width,c.height)}S.sig=""}







function inspectionPdfHtml(record){
 return '<html><head><title>Abfahrtskontrolle</title><style>body{font-family:Arial;padding:24px}h1{margin-bottom:4px}.ok{color:#15803d}.muted{color:#666}li{margin:6px 0}</style></head><body>'+
 '<h1>Abfahrtskontrolle</h1><p class="muted">'+(record.date||"")+'</p>'+
 '<p><b>Fahrer:</b> '+(record.driverName||"")+'</p><p><b>Fahrzeug:</b> '+(record.vehicle||"")+'</p>'+
 '<h2>Prüfpunkte</h2><ul>'+((record.checks||[]).map(function(c){return '<li><span class="ok">✓</span> '+c.label+(c.comment?' – '+c.comment:'')+'</li>'}).join(""))+'</ul>'+
 '<h2>Fotos</h2><p>'+((record.photos||[]).join(", ")||"Keine Fotos")+'</p>'+
 '<h2>Unterschrift</h2><p>'+(record.signature?"Digital vorhanden":"Nicht vorhanden")+'</p></body></html>';
}



function queueInspectionMail(record){
 S.mailQueue=S.mailQueue||[];
 var item={id:Date.now(),to:MAIL_TO,subject:"Abfahrtskontrolle "+(record.vehicle||"")+" "+(record.date||""),type:"inspection_pdf",inspectionId:record.id,status:"prepared_backend_required",pdfHtml:inspectionPdfHtml(record),note:"Automatischer Versand an hinterlegte E-Mail ist vorbereitet. Echter Versand benötigt Backend/Mailservice.",created:new Date().toLocaleString()};
 S.mailQueue.unshift(item);
 saveAll();
 return item;
}




function openPdf(record){
 var html='<html><head><title>Abfahrtskontrolle</title><style>body{font-family:Arial;padding:24px}h1{margin-bottom:4px}.row{margin:8px 0}.ok{color:#15803d}.muted{color:#666}</style></head><body>'+
 '<h1>Abfahrtskontrolle</h1>'+
 '<p class="muted">'+(record.date||"")+'</p>'+
 '<div class="row"><b>Fahrer:</b> '+(record.driverName||"")+'</div>'+
 '<div class="row"><b>Fahrzeug:</b> '+(record.vehicle||"")+'</div>'+
 '<h2>Prüfpunkte</h2>'+
 '<ul>'+((record.checks||[]).map(function(c){return '<li><span class="ok">✓</span> '+c.label+(c.comment?' – '+c.comment:'')+'</li>'}).join(""))+'</ul>'+
 '<h2>Fotos</h2><p>'+((record.photos||[]).join(", ")||"Keine Fotos")+'</p>'+
 '<p class="muted">PDF/Druck über Browserfunktion speichern.</p>'+
 '</body></html>';
 try{
   var w=window.open("", "_blank");
   if(w&&w.document){w.document.write(html);w.document.close();if(w.print)setTimeout(function(){w.print()},200)}
 }catch(e){console.log("PDF/Druck konnte nicht geöffnet werden",e)}
}




function completeCheck(n){
 var vehicleSelect=document.getElementById("checkVehicle");
 var vehicleId=vehicleSelect?Number(vehicleSelect.value):0;
 if(!vehicleId){alert(t("required"));return}
 for(var i=0;i<n;i++){var el=document.getElementById("chk"+i);var checked=el?el.checked:S.checks[i];S.checks[i]=!!checked;if(!checked){alert(tt("allChecksRequired"));return}}
 var v=(S.vehicles||[]).find(function(x){return x.id===vehicleId});
 S.activeVehicle=vehicleId;
 if(v&&S.user&&S.user.role==="driver"){v.assigned=S.user.id}
 var photos=document.getElementById("damagePhotos");
 var photoNames=photos&&photos.files?Array.from(photos.files).map(function(f){return f.name}):[];
 var sigCanvas=document.getElementById("sig");
 if(sigCanvas&&!S.sig){try{S.sig=sigCanvas.toDataURL("image/png")}catch(e){}}
 var labels=CHECKS[S.lang]||CHECKS.de;
 var record={id:Date.now(),driver:S.user.id,driverName:S.user.name,vehicleId:vehicleId,vehicle:v?(v.name+" "+v.plate):"",date:new Date().toLocaleString(),fixed:!!S.fixed,checks:labels.map(function(label,i){return {label:label,checked:!!S.checks[i],comment:S.comments[i]||""}}),photos:photoNames,signature:S.sig||""};
 S.inspections=S.inspections||[];
 S.inspections.push(record);
 createCriticalDamage(record);
 if(S.user)S.user.status="green";
 queueInspectionMail(record);
 saveAll();
 S.checks={};S.comments={};S.sig="";
 alert("Abfahrtskontrolle abgeschlossen. PDF wurde automatisch für den Versand an "+MAIL_TO+" vorbereitet.");
 S.tab="home";render();
}




function createPdf(r){var rows=r.items.map(function(i,n){return "<tr><td>"+(n+1)+"</td><td>"+(i.label||"")+"</td><td>OK</td><td>"+(i.comment||"")+"</td></tr>"}).join("");var photos=(r.photos||[]).map(function(p){return "<li>"+p+"</li>"}).join("");var sig=r.signature?'<img src="'+r.signature+'" style="max-width:300px;border:1px solid #999">':"";var doc="<html><head><title>PDF</title><style>body{font-family:Arial;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px}</style></head><body><h1>"+t("appTitle")+"</h1><p>"+t("driverPdf")+": "+r.driverName+"</p><p>"+t("vehicle")+": "+r.vehicle+"</p><p>"+t("fixedTrain")+": "+r.fixed+"</p><p>"+t("date")+": "+r.date+"</p><p>"+t("mailTo")+": "+r.mail+"</p><table><tr><th>#</th><th>"+t("check")+"</th><th>"+t("status")+"</th><th>"+t("comment")+"</th></tr>"+rows+"</table><h2>"+t("damagePhotos")+"</h2><p>"+(r.damageDesc||"")+"</p><ul>"+photos+"</ul><h2>"+t("signature")+"</h2>"+sig+"</body></html>";var w=window.open("","_blank");if(!w){return}w.document.write(doc);w.document.close();try{w.print()}catch(e){}}


function report(){
 var canReport=!!(S.user&&(S.user.role==="driver"||S.user.role==="boss"||S.user.role==="fleet"||S.user.role==="deputy"||S.user.role==="admin"||(S.user.extraRoles||[]).indexOf("driver")>=0||(S.user.extraRoles||[]).indexOf("boss")>=0||(S.user.extraRoles||[]).indexOf("fleet")>=0||(S.user.extraRoles||[]).indexOf("deputy")>=0));
 var vehicleOptions=(S.vehicles||[]).map(function(v){return '<option value="'+v.name+' '+v.plate+'">'+v.name+' · '+v.plate+'</option>'}).join("");
 var form=canReport?'<section class="card"><h2>'+t("reportDamage")+'</h2><p class="muted">Foto hochladen, Schaden beschreiben. Die KI erstellt automatisch eine Punkteempfehlung, die erst durch Chef/Fuhrpark/Stellvertretung freigegeben wird.</p><select id="dVehicle">'+vehicleOptions+'</select><input id="dPosition" placeholder="'+t("position")+'"><textarea id="dDesc" placeholder="'+t("description")+'"></textarea><input id="dPhoto" type="file" accept="image/*"><button onclick="saveDamage()">'+t("save")+'</button></section>':'';
 return shell(form+damageList());
}




function aiDamageScoreByInput(pos,desc,photo){
 var text=((pos||"")+" "+(desc||"")+" "+(photo||"")).toLowerCase();
 if(text.indexOf("bremse")>=0||text.indexOf("lenkung")>=0)return -20;
 if(text.indexOf("reifen")>=0||text.indexOf("tire")>=0)return -10;
 if(text.indexOf("ladung")>=0||text.indexOf("sicherung")>=0)return -10;
 if(text.indexOf("spiegel")>=0||text.indexOf("licht")>=0||text.indexOf("lampe")>=0)return -5;
 if(text.indexOf("kritisch")>=0||text.indexOf("unfall")>=0)return -20;
 return 0;
}
function aiDamageClassByScore(points){
 if(points<=-20)return "Kritisch";
 if(points<=-10)return "Mittel";
 if(points<0)return "Leicht";
 return "Hinweis / keine Punkte";
}


function saveDamage(){
 var vehicle=(document.getElementById("dVehicle")&&document.getElementById("dVehicle").value)||"";
 var pos=(document.getElementById("dPosition")&&document.getElementById("dPosition").value)||"";
 var desc=(document.getElementById("dDesc")&&document.getElementById("dDesc").value)||"";
 var file=document.getElementById("dPhoto");
 var photo=file&&file.files&&file.files[0]?file.files[0].name:"";
 if(!vehicle||!pos||!desc){alert(t("required"));return}
 var recommended=aiDamageScoreByInput(pos,desc,photo);
 var damage={
   id:Date.now(),
   driver:S.user?S.user.id:null,
   driverName:S.user?S.user.name:"",
   vehicle:vehicle,
   position:pos,
   description:desc,
   photo:photo,
   status:"open",
   workshop:true,
   aiTrainingLinked:true,
   source:"driverReport",
   aiRecommendation:recommended,
   aiSeverity:aiDamageClassByScore(recommended),
   aiApprovalStatus:"pending",
   approvedBy:"",
   approvedAt:"",
   pointsApplied:false,
   created:new Date().toLocaleString()
 };
 S.damages=S.damages||[];
 S.damages.unshift(damage);
 S.aiTraining=S.aiTraining||[];
 S.aiTraining.unshift({
   id:damage.id,
   file:photo,
   damageClass:pos||"Schaden",
   severity:damage.aiSeverity,
   points:recommended,
   note:"Aus Fahrerschadensmeldung übernommen: "+desc,
   confirmedBy:"",
   linkedDamageId:damage.id,
   approvalStatus:"pending",
   date:new Date().toLocaleString()
 });
 saveAll();
 alert(tt("damagePendingApproval"));
 render();
}




function approveAiDamage(id){
 if(!canApproveAiDamage()){alert(tt("notAllowed"));return}
 var d=(S.damages||[]).find(function(x){return x.id===id});
 if(!d)return;
 d.aiApprovalStatus="approved";
 d.approvedBy=S.user?S.user.name:"";
 d.approvedAt=new Date().toLocaleString();
 if(!d.pointsApplied&&Number(d.aiRecommendation||0)!==0){
   S.points=S.points||[];
   S.points.unshift({id:Date.now(),driver:d.driver,date:new Date().toLocaleDateString(),reason:"KI-Schadenfreigabe: "+(d.position||""),value:Number(d.aiRecommendation||0),by:S.user?S.user.name:""});
   d.pointsApplied=true;
 }
 (S.aiTraining||[]).forEach(function(t){if(t.linkedDamageId===id||t.id===id){t.approvalStatus="approved";t.confirmedBy=S.user?S.user.name:"";}});
 saveAll();
 alert(tt("damageApproved"));
 render();
}
function rejectAiDamage(id){
 if(!canApproveAiDamage()){alert(tt("notAllowed"));return}
 var d=(S.damages||[]).find(function(x){return x.id===id});
 if(!d)return;
 d.aiApprovalStatus="rejected";
 d.approvedBy=S.user?S.user.name:"";
 d.approvedAt=new Date().toLocaleString();
 (S.aiTraining||[]).forEach(function(t){if(t.linkedDamageId===id||t.id===id){t.approvalStatus="rejected";t.confirmedBy=S.user?S.user.name:"";}});
 saveAll();
 alert(tt("damageRejected"));
 render();
}





function damageList(){
 var visible=(S.damages||[]).filter(function(d){return admin()||work()||isChefFullAccess()||(S.user&&d.driver===S.user.id)});
 return '<section class="card"><h2>'+t("damageList")+'</h2>'+
 (visible.map(function(d){
   var approval=d.aiApprovalStatus||"pending";
   var ai='<br>🧠 KI-Punkteempfehlung: '+(Number(d.aiRecommendation||0)>0?"+":"")+Number(d.aiRecommendation||0)+' Punkte · Freigabe: '+tt(approval);
   var controls=(canApproveAiDamage()&&approval==="pending")?'<br><button onclick="approveAiDamage('+d.id+')">✅ '+tt("approve")+'</button><button class="secondary" onclick="rejectAiDamage('+d.id+')">✖ '+tt("reject")+'</button>':'';
   return '<div class="row"><span><b>'+(d.vehicle||"-")+'</b><br><small class="muted">'+(d.position||"")+' · '+(d.description||"")+' · '+(d.photo||"")+' · '+statusText(d.status)+ai+'<br>🔧 '+tt("workshopLinked")+'</small></span><span><button class="secondary" onclick="progressDamage('+d.id+')">'+t("markProgress")+'</button><button onclick="toggleDamage('+d.id+')">'+(d.status==="done"?t("reopen"):t("markDone"))+'</button>'+controls+'</span></div>'
 }).join("")||'<p class="muted">'+t("noReports")+'</p>')+
 '</section>'
}





function statusText(s){return s==="done"?t("done"):s==="progress"?t("inProgress"):t("open")}function progressDamage(id){S.damages=S.damages.map(function(d){return d.id===id?Object.assign({},d,{status:"progress"}):d});saveAll();render()}function toggleDamage(id){S.damages=S.damages.map(function(d){return d.id===id?Object.assign({},d,{status:d.status==="done"?"open":"done"}):d});saveAll();render()}
function statusPage(){var av=(S.user&&S.user.role==="driver")?driverSelectableVehicles():assignedVehicles();var v=S.vehicles.find(function(x){return x.id===S.activeVehicle})||av[0];if(v)S.activeVehicle=v.id;var openD=S.damages.filter(function(d){return d.status!=="done"&&(d.driver===S.user.id||admin()||work())});return shell('<h1 class="sectionTitle">'+t("statusOverview")+'</h1><section class="card"><label>'+t("chooseActiveVehicle")+'<select onchange="S.activeVehicle=Number(this.value);render()">'+av.map(function(x){return '<option value="'+x.id+'" '+(v&&v.id===x.id?'selected':'')+'>'+x.name+' · '+x.plate+'</option>'}).join("")+'</select></label></section>'+(v?'<section class="card"><h2>'+t("activeVehicle")+': '+v.name+'</h2>'+deadlineRow("HU/TÜV",v.hu)+deadlineRow("SP",v.sp)+deadlineRow(t("tacho"),v.tacho)+'</section>':'<div class="warn">'+t("noActiveVehicle")+'</div>')+'<section class="card"><h2>'+t("todos")+'</h2><div class="row"><span>'+t("openDamages")+'</span><b>'+openD.length+'</b></div><div class="row"><span>'+t("departureCheck")+'</span><b>'+todayCheckText()+'</b></div></section>')}
function deadlineRow(label,date){if(!date)return '<div class="row"><span>'+label+'</span><span class="tag yellow">-</span></div>';var d=new Date(date);var today=new Date();today.setHours(0,0,0,0);var days=Math.ceil((d-today)/86400000);var c=days<0?"red":days<30?"orange":days<60?"yellow":"green";var txt=days<0?t("expired"):days<30?t("dueVerySoon"):days<60?t("dueSoon"):t("valid");return '<div class="row"><span>'+label+'<br><small class="muted">'+date+' · '+days+' '+t("daysLeft")+'</small></span><span class="tag '+c+'">'+txt+'</span></div>'}
function todayCheckText(){var today=new Date().toLocaleDateString();return S.inspections.some(function(i){return i.driver===S.user.id && i.date.indexOf(today)>=0})?t("done"):t("open")}


function pointsPage(){
 var can=canAwardPoints();
 var list=(S.points||[]).filter(function(p){return can?true:Number(p.driver)===Number(S.user.id)});
 var score=can?"-":pointTotal(S.user.id);
 return shell('<h1 class="sectionTitle">'+t("pointsHistory")+'</h1>'+
 '<section class="card"><h2>'+t("currentScore")+': '+score+'</h2>'+
 list.map(function(p){
   var u=(S.users||[]).find(function(x){return Number(x.id)===Number(p.driver)});
   return '<div class="row"><span><b>'+(u?u.name:"")+'</b><br><small class="muted">'+p.date+' · '+p.reason+' · '+t("givenBy")+': '+p.by+'</small></span><b>'+(Number(p.value)>0?"+":"")+p.value+'</b></div>';
 }).join("")+(list.length?'':'<p class="muted">'+t("noPoints")+'</p>')+'</section>'+pointsForm());
}





function pointsForm(){
 if(!canAwardPoints())return "";
 var drivers=allDrivers();
 return '<section class="card"><h2>'+t("addPoints")+'</h2>'+
 '<select id="pDriver">'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select>'+
 '<input id="pValue" type="number" placeholder="'+t("points")+'">'+
 '<input id="pReason" placeholder="'+t("reason")+'">'+
 '<button onclick="addPoint()">'+t("save")+'</button></section>';
}






function addPoint(){
 if(!canAwardPoints()){alert(tt("notAllowed"));return}
 var driverEl=document.getElementById("pDriver");
 var valueEl=document.getElementById("pValue");
 var reasonEl=document.getElementById("pReason");
 var driverId=driverEl?Number(driverEl.value):0;
 var value=valueEl?Number(valueEl.value):0;
 var reason=reasonEl?reasonEl.value.trim():"";
 if(!driverId||!value||!reason){alert(t("required"));return}
 S.points=S.points||[];
 S.points.unshift({
   id:Date.now(),
   driver:driverId,
   date:new Date().toLocaleDateString(),
   reason:reason,
   value:value,
   by:S.user?S.user.name:""
 });
 saveAll();
 alert(tt("pointsSavedForDriver"));
 render();
}



function safetyTips(){return [t("tipShoes"),t("tipVest"),t("tipSpeed"),t("tipDistance"),t("tipLoad"),t("tipPhone"),t("tipMirrors"),t("tipRest"),t("tipLights"),t("tipWeather")]}function safetyPage(){return shell('<h1 class="sectionTitle">'+t("safetyTips")+'</h1><section class="card"><h2>'+t("todayTip")+'</h2><p>'+safetyTips()[new Date().getDate()%safetyTips().length]+'</p></section><section class="card">'+safetyTips().map(function(x){return '<div class="tip">🛡️ '+x+'</div>'}).join("")+'</section>')}function notificationsPage(){var items=notificationItems();return shell('<h1 class="sectionTitle">'+tt("notifications")+'</h1><section class="card">'+(items.length?items.map(function(n){return '<div class="row"><span>🔔 '+n.text+'</span></div>'}).join(""):'<p class="muted">'+tt("noNotifications")+'</p>')+'</section>')}


function more(){
 var buttons='';
 buttons+='<button onclick="go(\'license\')">🪪 '+tt("licenseCheck")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'documents\')">📂 '+tt("documentFolder")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'maintenance\')">🛠 '+tt("maintenancePlanner")+' <span>›</span></button>';
 if(admin())buttons+='<button onclick="go(\'costs\')">💶 '+tt("costOverview")+' <span>›</span></button>';
 buttons+='<button onclick="go(\'aiDamage\')">🤖 '+tt("aiDamageCheck")+' <span>›</span></button>';
 if(admin()||dev())buttons+='<button onclick="go(\'aiTraining\')">🧠 '+tt("aiTraining")+' <span>›</span></button>';
 if(admin()||work())buttons+='<button onclick="go(\'damageSummary\')">📊 '+tt("damageSummary")+' <span>›</span></button>';
 return shell('<section class="rolePhone settingsPanel"><div class="phoneGreeting"><span>'+rt("settings")+'</span></div>'+
 '<h2>'+rt("settings")+'</h2><p class="muted">Aktive Rolle: '+(S.user?(S.user.role+(S.user.extraRoles&&S.user.extraRoles.length?" + "+S.user.extraRoles.join(", "):"")):"-")+'</p>'+
 '<label>'+t("language")+'<select onchange="setLang(this.value)">'+LANG.map(function(l){return '<option value="'+l[0]+'" '+(S.lang===l[0]?"selected":"")+'>'+l[1]+'</option>'}).join("")+'</select></label>'+
 '<p class="muted">'+rt("perfectTranslationNote")+'</p>'+
 '<label>'+t("mode")+'<select onchange="setTheme(this.value)"><option value="light" '+(S.theme==="light"?"selected":"")+'>'+t("light")+'</option><option value="dark" '+(S.theme==="dark"?"selected":"")+'>'+t("dark")+'</option></select></label>'+
 '<div class="settingsList">'+buttons+'</div>'+
 '<button class="logoutAction" onclick="logout()">↩ '+rt("logout")+'</button>'+
 '</section>')
}


function userAdmin(){var drivers=allDrivers();return '<section class="card"><h2>'+t("users")+'</h2>'+S.users.map(function(u){return '<div class="row"><span>'+u.name+'<br><small class="muted">'+u.login+' · '+u.role+'</small></span></div>'}).join("")+'</section><section class="card"><h2>'+t("addDriver")+'</h2><input id="newName" placeholder="'+t("driverName")+'"><input id="newLogin" placeholder="'+t("driverUser")+'"><input id="newPass" placeholder="'+t("driverPassword")+'"><button onclick="addDriver()">'+t("save")+'</button><h2>'+t("removeDriver")+'</h2>'+drivers.map(function(d){return '<div class="row"><span>'+d.name+'</span><button class="danger" onclick="removeDriver('+d.id+')">'+t("delete")+'</button></div>'}).join("")+'</section>'}
function addDriver(){var n=document.getElementById("newName").value,l=document.getElementById("newLogin").value,p=document.getElementById("newPass").value;if(!n||!l||!p){alert(t("required"));return}S.users.push({id:Date.now(),name:n,login:l,password:p,role:"driver",language:S.lang,points:0,status:"red"});saveAll();render()}function removeDriver(id){S.users=S.users.filter(function(u){return u.id!==id});saveAll();render()}function resetData(){if(confirm("Reset?")){["fc_v17_users","fc_v17_vehicles","fc_v17_damages","fc_v17_inspections","fc_v17_points","fc_v17_licenses","fc_v17_maintenance","fc_v17_costs","fc_v17_docs"].forEach(function(k){localStorage.removeItem(k)});location.reload()}}

function licensePage(){var drivers=allDrivers();var current=driverLicenseFor(S.user.id);return shell('<h1 class="sectionTitle">'+tt("licenseCheck")+'</h1><section class="card">'+(admin()?'<label>'+tt("selectDriver")+'<select id="licDriver">'+drivers.map(function(d){var l=driverLicenseFor(d.id);return '<option value="'+d.id+'">'+d.name+(l?' · '+l.date:'')+'</option>'}).join("")+'</select></label>':'<p>'+S.user.name+'</p>')+'<label>'+tt("licenseDate")+'<input id="licDate" type="date" value="'+(current?current.date:'')+'"></label><button onclick="saveLicense()">'+tt("saveLicense")+'</button></section><section class="card">'+drivers.map(function(d){var l=driverLicenseFor(d.id);return '<div class="row"><span>'+d.name+'</span><span>'+(l?deadlineBadge(l.date):'-')+'</span></div>'}).join("")+'</section>')}
function fleetLivePage(){return shell('<h1 class="sectionTitle">'+tt("fleetLive")+'</h1><section class="card">'+(S.vehicles.map(function(v){var u=S.users.find(function(x){return x.id===v.assigned});var open=S.damages.filter(function(d){return d.status!=="done"&&String(d.vehicle||"").indexOf(v.name)>=0}).length;return '<div class="row"><span><b>'+v.name+'</b><br><small class="muted">'+v.plate+' · '+(u?u.name:'-')+'</small></span><span>'+deadlineBadge(v.hu)+' '+deadlineBadge(v.sp)+'<br><small>'+t("openDamages")+': '+open+'</small></span></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function maintenancePage(){var vehicles=S.vehicles;return shell('<h1 class="sectionTitle">'+tt("maintenancePlanner")+'</h1>'+(admin()||work()?'<section class="card"><h2>'+tt("addMaintenance")+'</h2><select id="mVehicle">'+vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><select id="mType"><option>'+tt("oilChange")+'</option><option>'+tt("tireChange")+'</option><option>HU/TÜV</option><option>SP</option><option>'+t("tacho")+'</option><option>'+tt("freeTask")+'</option></select><input id="mDate" type="date"><textarea id="mNote" placeholder="'+t("comment")+'"></textarea><button onclick="addMaintenance()">'+t("save")+'</button></section>':'')+'<section class="card">'+(S.maintenance.map(function(m){return '<div class="row"><span><b>'+vehicleName(m.vehicle)+'</b><br><small class="muted">'+m.type+' · '+m.date+' · '+(m.note||'')+'</small></span><span>'+deadlineBadge(m.date)+(admin()||work()?'<br><button class="secondary" onclick="doneMaintenance('+m.id+')">'+t("done")+'</button>':'')+'</span></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function costsPage(){var vehicles=S.vehicles;var total=S.costs.reduce(function(a,c){return a+Number(c.amount||0)},0);return shell('<h1 class="sectionTitle">'+tt("costOverview")+'</h1><section class="card"><h2>Total: '+total.toFixed(2)+' €</h2><select id="cVehicle">'+vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><input id="cCat" placeholder="'+tt("category")+'"><input id="cAmount" type="number" step="0.01" placeholder="'+tt("amount")+'"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section><section class="card">'+(S.costs.map(function(c){return '<div class="row"><span><b>'+vehicleName(c.vehicle)+'</b><br><small class="muted">'+c.date+' · '+c.category+' · '+(c.note||'')+'</small></span><b>'+Number(c.amount).toFixed(2)+' €</b></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function documentsPage(){var vehicles=S.vehicles;return shell('<h1 class="sectionTitle">'+tt("documentFolder")+'</h1>'+(admin()||work()?'<section class="card"><h2>'+tt("addDocument")+'</h2><select id="docVehicle">'+vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("")+'</select><input id="docName" placeholder="'+tt("documentName")+'"><input id="docType" placeholder="'+tt("documentType")+'"><input id="docFile" type="file"><button onclick="addDocument()">'+t("save")+'</button></section>':'')+'<section class="card">'+(S.docs.filter(function(d){return admin()||work()||(currentVehicle()&&currentVehicle().id===d.vehicle)}).map(function(d){return '<div class="row"><span><b>'+d.name+'</b><br><small class="muted">'+vehicleName(d.vehicle)+' · '+d.type+' · '+d.file+'</small></span><span>📄</span></div>'}).join("")||'<p class="muted">'+tt("noData")+'</p>')+'</section>')}
function rankingPage(){var drivers=allDrivers().map(function(d){return {driver:d,total:pointTotal(d.id)}}).sort(function(a,b){return b.total-a.total});return shell('<h1 class="sectionTitle">'+tt("monthlyRanking")+'</h1><section class="card">'+drivers.map(function(x,i){return '<div class="row"><span><b>'+(i+1)+'. '+x.driver.name+'</b><br><small class="muted">'+tt("bonusLevel")+': '+bonusText(x.total)+'</small></span><b>'+x.total+' '+t("points")+'</b></div>'}).join("")+'</section>')}

function damageSummaryPage(){
 var total=S.damages.length;
 var open=S.damages.filter(function(d){return d.status!=="done"}).length;
 var done=S.damages.filter(function(d){return d.status==="done"}).length;
 var critical=S.damages.filter(function(d){return d.critical}).length;
 var byVehicle={};
 S.damages.forEach(function(d){var k=d.vehicle||"-"; if(!byVehicle[k])byVehicle[k]={total:0,open:0,done:0,critical:0}; byVehicle[k].total++; if(d.status==="done")byVehicle[k].done++; else byVehicle[k].open++; if(d.critical)byVehicle[k].critical++;});
 var rows=Object.keys(byVehicle).map(function(k){var x=byVehicle[k];return '<div class="row"><span><b>'+k+'</b><br><small class="muted">'+tt("totalDamages")+': '+x.total+' · '+tt("openDamagesTotal")+': '+x.open+' · '+tt("doneDamagesTotal")+': '+x.done+'</small></span><span>'+(x.critical?'<span class="tag red">'+x.critical+' '+tt("criticalDamages")+'</span>':'<span class="tag green">OK</span>')+'</span></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+tt("damageSummary")+'</h1><section class="metricGrid"><div class="metric"><b>'+total+'</b>'+tt("totalDamages")+'</div><div class="metric"><b>'+open+'</b>'+tt("openDamagesTotal")+'</div><div class="metric"><b>'+done+'</b>'+tt("doneDamagesTotal")+'</div><div class="metric"><b>'+critical+'</b>'+tt("criticalDamages")+'</div></section><section class="card"><h2>'+tt("damageOverview")+'</h2>'+(rows||'<p class="muted">'+tt("noData")+'</p>')+'</section>'+damageList())
}

function damageFreeBonusPage(){
 var drivers=S.users.filter(function(u){return u.role==="driver" || (u.extraRoles||[]).includes("driver")});
 if(!drivers.length)drivers=S.users.filter(function(u){return u.id===1||u.id===2});
 var rows=drivers.map(function(d){
   var openDamages=S.damages.filter(function(x){return x.driver===d.id && x.status!=="done"}).length;
   var already=S.points.some(function(p){return p.driver===d.id && String(p.reason||"").indexOf(tt("damageFreeMonth"))>=0 && String(p.date||"")===new Date().toLocaleDateString()});
   return '<div class="row"><span><b>'+d.name+'</b><br><small class="muted">'+tt("openDamagesTotal")+': '+openDamages+' · '+t("points")+': '+pointTotal(d.id)+'</small></span><button '+(already?'disabled':'')+' onclick="awardDamageFreeBonus('+d.id+')">+10 '+t("points")+'</button></div>';
 }).join("");
 return shell('<h1 class="sectionTitle">🎁 '+tt("damageFreeBonus")+'</h1><section class="card"><p class="muted">'+tt("damageFreeMonth")+' = +10 '+t("points")+'</p>'+(rows||'<p class="muted">'+tt("noData")+'</p>')+'</section>');
}
function awardDamageFreeBonus(id){
 if(!admin() && !(typeof dev==="function"&&dev())){alert(t("required"));return}
 S.points=S.points||[];
 var today=new Date().toLocaleDateString();
 var exists=S.points.some(function(p){return p.driver===id && String(p.reason||"").indexOf(tt("damageFreeMonth"))>=0 && String(p.date||"")===today});
 if(exists){alert(tt("bonusAwarded"));return}
 S.points.unshift({id:Date.now(),driver:id,date:today,reason:tt("damageFreeMonth"),value:10,by:S.user?S.user.name:"System"});
 saveAll();
 alert(tt("bonusAwarded"));
 render();
}

function aiDamagePoints(type,late){
 var p=0;
 if(type==="mirrorLight")p=-5;
 if(type==="tireDamage")p=-10;
 if(type==="brakeSteering")p=-20;
 if(type==="loadSecuring")p=-10;
 if(late)p-=5;
 return p;
}
function aiDamageLabel(type){
 var m={minorDamage:tt("minorDamage"),mirrorLight:tt("mirrorLight"),tireDamage:tt("tireDamage"),brakeSteering:tt("brakeSteering"),loadSecuring:tt("loadSecuring")};
 return m[type]||type;
}
function aiDamagePage(){
 var drivers=allDrivers();
 var vehicleOptions=S.vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");
 return shell('<h1 class="sectionTitle">🤖 '+tt("aiDamageCheck")+'</h1><section class="card"><p class="muted">'+tt("aiHint")+'</p><label>'+t("vehicle")+'<select id="aiVehicle">'+vehicleOptions+'</select></label>'+(admin()?'<label>'+tt("selectDriver")+'<select id="aiDriver">'+drivers.map(function(d){return '<option value="'+d.id+'">'+d.name+'</option>'}).join("")+'</select></label>':'')+'<label>'+tt("damageType")+'<select id="aiType" onchange="previewAiDamage()"><option value="minorDamage">'+tt("minorDamage")+'</option><option value="mirrorLight">'+tt("mirrorLight")+'</option><option value="tireDamage">'+tt("tireDamage")+'</option><option value="brakeSteering">'+tt("brakeSteering")+'</option><option value="loadSecuring">'+tt("loadSecuring")+'</option></select></label><label><input type="checkbox" id="aiLate" onchange="previewAiDamage()"> '+tt("lateReport")+'</label><label>'+t("photo")+'<input id="aiPhoto" type="file" accept="image/*"></label><textarea id="aiNote" placeholder="'+t("description")+'"></textarea><div id="aiPreview" class="warn">'+tt("pointsRecommendation")+': 0</div><button onclick="applyAiDamage()">'+tt("applyAiResult")+'</button></section>')
}
function previewAiDamage(){
 var type=document.getElementById("aiType").value;
 var late=document.getElementById("aiLate").checked;
 var p=aiDamagePoints(type,late);
 var box=document.getElementById("aiPreview");
 if(box)box.innerHTML=tt("aiRecommendation")+': '+aiDamageLabel(type)+' · '+tt("pointsRecommendation")+': '+(p>0?'+':'')+p;
}
function applyAiDamage(){
 var type=document.getElementById("aiType").value;
 var late=document.getElementById("aiLate").checked;
 var p=aiDamagePoints(type,late);
 var driverId=admin()?Number(document.getElementById("aiDriver").value):S.user.id;
 var v=S.vehicles.find(function(x){return x.id===Number(document.getElementById("aiVehicle").value)});
 var file=document.getElementById("aiPhoto");
 var photo=file&&file.files&&file.files[0]?file.files[0].name:"";
 var note=document.getElementById("aiNote").value||aiDamageLabel(type);
 var driverObj=S.users.find(function(u){return u.id===driverId});
 S.damages.unshift({id:Date.now(),driver:driverId,driverName:driverObj?driverObj.name:"",vehicle:v?(v.name+" "+v.plate):"",position:aiDamageLabel(type),description:note,photo:photo,status:"open",critical:(type==="tireDamage"||type==="brakeSteering"||type==="loadSecuring"),ai:true});
 if(p!==0){S.points.unshift({id:Date.now()+1,driver:driverId,date:new Date().toLocaleDateString(),reason:tt("aiDamageCheck")+": "+aiDamageLabel(type)+(late?" + "+tt("lateReport"):""),value:p,by:S.user?S.user.name:"KI-Beta"})}
 saveAll();alert(tt("aiApplied"));S.tab="damageSummary";render();
}

function aiTrainingPage(){
 var rows=S.aiTraining.map(function(r){return '<div class="row"><span><b>'+r.damageClass+' · '+r.severity+'</b><br><small class="muted">'+r.file+' · '+r.points+' '+t("points")+' · '+r.date+' · '+tt("confirmedBy")+': '+r.confirmedBy+'</small><br><small>'+(r.note||'')+'</small></span></div>'}).join("");
 return shell(`<h1 class="sectionTitle">🧠 ${tt("aiTraining")}</h1><section class="card"><p class="muted">${tt("trainingHint")}</p><label>${tt("photoFile")}<input id="trainPhoto" type="file" accept="image/*"></label><label>${tt("damageClass")}<select id="trainClass"><option>${tt("minorDamage")}</option><option>${tt("mirrorLight")}</option><option>${tt("tireDamage")}</option><option>${tt("brakeSteering")}</option><option>${tt("loadSecuring")}</option><option>${tt("criticalDefects")}</option></select></label><label>${tt("damageSeverity")}<select id="trainSeverity" onchange="updateTrainingPoints()"><option value="0">${tt("severityLight")}</option><option value="-5">${tt("severityMedium")}</option><option value="-10">${tt("severityCritical")}</option></select></label><input id="trainPoints" type="number" value="0" placeholder="${tt("pointsRecommendation")}"><textarea id="trainNote" placeholder="${t("comment")}"></textarea><button onclick="saveTrainingData()">${t("save")}</button><button class="secondary" onclick="exportTrainingData()">⬇ ${tt("exportTraining")}</button><p class="muted">${tt("trainingExportHint")}</p></section><section class="card"><h2>${tt("trainingData")}</h2>${rows||'<p class="muted">'+tt("noData")+'</p>'}</section>`)
}
function updateTrainingPoints(){var s=document.getElementById("trainSeverity"),p=document.getElementById("trainPoints");if(s&&p)p.value=s.value}
function saveTrainingData(){var file=document.getElementById("trainPhoto");var fname=file&&file.files&&file.files[0]?file.files[0].name:"";var cls=document.getElementById("trainClass").value;var sev=document.getElementById("trainSeverity").options[document.getElementById("trainSeverity").selectedIndex].text;var points=Number(document.getElementById("trainPoints").value||0);var note=document.getElementById("trainNote").value||"";S.aiTraining.unshift({id:Date.now(),file:fname,damageClass:cls,severity:sev,points:points,note:note,confirmedBy:S.user?S.user.name:"",date:new Date().toLocaleString()});saveAll();alert(tt("trainingSaved"));render()}
function downloadJson(data,filename){var blob=new Blob([data],{type:"application/json"});var url=URL.createObjectURL(blob);var a=document.createElement("a");a.href=url;a.download=filename;a.click();setTimeout(function(){URL.revokeObjectURL(url)},1000)}
function exportTrainingData(){downloadJson(JSON.stringify(S.aiTraining,null,2),"fleetcontrol_ki_trainingsdaten.json")}
function exportAllData(){downloadJson(JSON.stringify({users:S.users,vehicles:S.vehicles,damages:S.damages,inspections:S.inspections,points:S.points,licenses:S.licenses,maintenance:S.maintenance,costs:S.costs,docs:S.docs,aiTraining:S.aiTraining,exportedAt:new Date().toISOString()},null,2),"fleetcontrol_alle_testdaten.json")}

function developerHome(){
 return shell(roleHeader("⌘",rt("developer"),rt("focusDev"))+
 '<section class="rolePhone"><div class="phoneGreeting"><span>Guten Morgen,</span>'+settingsButton()+'</div><h2>Dev Team &lt;/&gt;</h2>'+
 '<p class="miniLabel">'+rt("systemStatus").toUpperCase()+'</p>'+
 roleCard("🛡",rt("apiStatus"),rt("allSystemsActive"),"✓","fleetlive")+
 roleCard("▣",rt("database"),rt("healthy"),"✓","documents")+
 roleCard("▤",rt("server"),rt("stable"),"✓","notifications")+
 roleCard("▦",rt("backup"),rt("today2")+", 02:00 Uhr","✓","more")+
 '<button class="mainAction small" onclick="exportAllData()">'+rt("logs")+' <span>›</span></button>'+
 '<p class="miniLabel">'+rt("quickAccess").toUpperCase()+'</p><div class="quickGrid"><button onclick="go(\'aiTraining\')">🚀<br>'+rt("deploy")+'</button><button onclick="go(\'fleetlive\')">☷<br>'+rt("systemLogs")+'</button></div></section>')
}


function addCost(){
 var vehicleEl=document.getElementById("cVehicle");
 var catEl=document.getElementById("cCat");
 var amountEl=document.getElementById("cAmount");
 var noteEl=document.getElementById("cNote");
 var v=vehicleEl?Number(vehicleEl.value):0;
 var cat=catEl?String(catEl.value||"").trim():"";
 var amount=amountEl?Number(String(amountEl.value||"").replace(",", ".")):0;
 var note=noteEl?noteEl.value:"";
 if(!v||!cat||!amount){alert(t("required"));return}
 if(!S.costs)S.costs=[];
 S.costs.unshift({id:Date.now(),vehicle:v,category:cat,amount:amount,note:note,date:new Date().toLocaleDateString(),by:S.user?S.user.name:""});
 saveAll();
 alert(t("saved"));
 render();
}
function costsPage(){
 var vehicles=S.vehicles||[];
 var costs=S.costs||[];
 var total=costs.reduce(function(a,c){return a+Number(c.amount||0)},0);
 var options=vehicles.map(function(v){return '<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>'}).join("");
 var canEdit=admin()||work()||(typeof dev==="function"&&dev());
 var form=canEdit?'<section class="card"><h2>'+tt("addCost")+'</h2>'+(vehicles.length?'<select id="cVehicle">'+options+'</select>':'<div class="warn">'+tt("noVehiclesCreated")+'</div>')+'<input id="cCat" placeholder="'+tt("category")+'"><input id="cAmount" type="number" step="0.01" placeholder="'+tt("amount")+'"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section>':'';
 var rows=costs.map(function(c){return '<div class="row"><span><b>'+vehicleName(c.vehicle)+'</b><br><small class="muted">'+(c.date||"")+' · '+(c.category||"")+' · '+(c.note||"")+'</small></span><b>'+Number(c.amount||0).toFixed(2)+' €</b></div>'}).join("");
 return shell('<h1 class="sectionTitle">'+tt("costOverview")+'</h1><section class="card"><h2>Total: '+total.toFixed(2)+' €</h2></section>'+form+'<section class="card">'+(rows||'<p class="muted">'+tt("noData")+'</p>')+'</section>');
}

function render(){base();var pages={home:home,check:check,vehicles:vehicles,report:report,more:more,status:statusPage,points:pointsPage,safety:safetyPage,notifications:notificationsPage,license:licensePage,fleetlive:fleetLivePage,maintenance:maintenancePage,costs:costsPage,documents:documentsPage,ranking:rankingPage,damageSummary:damageSummaryPage,damageBonus:damageFreeBonusPage,aiDamage:aiDamagePage,aiTraining:aiTrainingPage,settings:more};document.getElementById("root").innerHTML=S.user?(pages[S.tab]||home)():loginView();if(S.tab==="check")setTimeout(initSig,50)}
window.addEventListener("error",function(e){var r=document.getElementById("root");if(r){r.innerHTML='<div style="font-family:Arial;padding:24px"><h1>Fleet Control</h1><p>Startfehler: '+String(e.message)+'</p></div>'}})
render();


function costsPage(){
 var costs=S.costs||[], vehicles=S.vehicles||[];
 var total=costs.reduce((a,c)=>a+Number(c.amount||0),0);
 var grouped={}; costs.forEach(c=>{grouped[c.vehicle||c.vehicleId||'0']=(grouped[c.vehicle||c.vehicleId||'0']||0)+Number(c.amount||0)});
 var rows=Object.keys(grouped).map(function(k){
   var v=vehicles.find(x=>String(x.id)===String(k));
   return '<div class="row"><span><b>'+(v?v.name+' · '+v.plate:tt("unknown"))+'</b></span><b>'+grouped[k].toFixed(2)+' €</b></div>';
 }).join('');
 var options=vehicles.map(v=>'<option value="'+v.id+'">'+v.name+' · '+v.plate+'</option>').join('');
 var form=(canAwardPoints()||admin()||work())?'<section class="card"><h2>'+tt("addCost")+'</h2><select id="cVehicle">'+options+'</select><input id="cCat" placeholder="'+tt("category")+'"><input id="cAmount" type="number" step="0.01" placeholder="'+tt("amount")+'"><textarea id="cNote" placeholder="'+t("comment")+'"></textarea><button onclick="addCost()">'+t("save")+'</button></section>':'';
 return shell('<h1 class="sectionTitle">'+tt("costAnalysis")+'</h1><section class="card"><h2>'+tt("costOverview")+'</h2><div class="row"><span>'+tt("total")+'</span><b>'+total.toFixed(2)+' €</b></div>'+rows+'</section>'+form);
}
