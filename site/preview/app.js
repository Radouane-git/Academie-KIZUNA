(function () {
"use strict";
var PICTOS={"Conseil": "<path d=\"M24 7a12 12 0 0 1 7 21.7V33H17v-4.3A12 12 0 0 1 24 7Z\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"18\" y=\"33\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 42h8\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 18a6 6 0 0 1 5-5\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>", "Prof": "<path d=\"M8 11h32a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H22l-8 7v-7H8a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3Z\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 19h22M12 26h14\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Tampon": "<path d=\"M19 26v-6a5 5 0 1 1 10 0v6\" fill=\"#FF8A6E\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"26\" width=\"28\" height=\"8\" rx=\"2\" fill=\"#C62E3A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 41h28\" fill=\"none\" stroke=\"#C62E3A\" stroke-width=\"3\" stroke-linecap=\"round\"/>", "Parchemin": "<rect x=\"12\" y=\"9\" width=\"24\" height=\"30\" rx=\"2\" fill=\"#FFF4D6\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"9\" y=\"6\" width=\"30\" height=\"6\" rx=\"3\" fill=\"#E0A800\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"9\" y=\"36\" width=\"30\" height=\"6\" rx=\"3\" fill=\"#E0A800\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 19h14M17 25h14M17 31h9\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Liste": "<rect x=\"10\" y=\"9\" width=\"26\" height=\"32\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"6\" width=\"12\" height=\"6\" rx=\"2\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 20h8M15 27h8M15 34h6\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 17l-5 9h6l-4 9\" fill=\"none\" stroke=\"#FF6B4A\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Methode": "<rect x=\"10\" y=\"8\" width=\"28\" height=\"33\" rx=\"4\" fill=\"#C9B8FF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 19l3 3 5-6M15 32l3 3 5-6M27 19h6M27 32h6\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Difficile": "<path d=\"M5 41 19 17l7 11 5-7 12 20Z\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 17V7l8 3-8 3\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Avancement": "<path d=\"M7 41h34\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"27\" width=\"7\" height=\"14\" rx=\"1.5\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"20.5\" y=\"19\" width=\"7\" height=\"22\" rx=\"1.5\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"31\" y=\"10\" width=\"7\" height=\"31\" rx=\"1.5\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Horaires": "<rect x=\"9\" y=\"12\" width=\"30\" height=\"28\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M9 19 h30\" stroke=\"#0D3B45\" stroke-width=\"2.2\"/><rect x=\"9\" y=\"12\" width=\"30\" height=\"7\" rx=\"3\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M16 9 v6 M32 9 v6\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"13\" y=\"23\" width=\"7\" height=\"6\" rx=\"1.5\" fill=\"#9CC9C2\"/><rect x=\"23\" y=\"23\" width=\"7\" height=\"6\" rx=\"1.5\" fill=\"#FFC93C\"/><rect x=\"13\" y=\"31\" width=\"7\" height=\"6\" rx=\"1.5\" fill=\"#C9B8FF\"/><rect x=\"23\" y=\"31\" width=\"7\" height=\"6\" rx=\"1.5\" fill=\"#9CC9C2\"/>", "Devoir": "<path d=\"M10 38 l3-9 L31 11 l6 6 L19 35 Z\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 11 l3-3 a3 3 0 0 1 4 0 l2 2 a3 3 0 0 1 0 4 l-3 3 Z\" fill=\"#FF8FB1\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 38 l3-9 l6 6 Z\" fill=\"#F6E7C8\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 13 l4 2 M13 7 l2 4 M41 31 l-4 1\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/>", "Réviser": "<circle cx=\"22\" cy=\"26\" r=\"16\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"26\" r=\"10\" fill=\"#FFFFFF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"26\" r=\"4\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M22 26 L40 8\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M36 6 l5 1 1 5 -4 0 Z\" fill=\"#0D3B45\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Lecture": "<path d=\"M5 13 c6-3 13-3 19 1 v24 c-6-4-13-4-19-1 Z\" fill=\"#FFFFFF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M43 13 c-6-3-13-3-19 1 v24 c6-4 13-4 19-1 Z\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M10 19 h9 M10 24 h9 M29 19 h9 M29 24 h9\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M38 4 l1.2 2.8 3 .4 -2.2 2 .6 3 -2.6-1.4 -2.6 1.4 .6-3 -2.2-2 3-.4 Z\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Apprendre": "<path d=\"M24 8 a12 12 0 0 0-7 21.7 c1 1 1.5 2 1.5 3.3 h11 c0-1.3.5-2.3 1.5-3.3 A12 12 0 0 0 24 8 Z\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M19 38 h10 M20.5 42 h7\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M24 2 v2 M8 10 l2 1.5 M40 10 l-2 1.5 M4 22 h2.5 M44 22 h-2.5\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M21 24 l3-5 v6 l3-5\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/>", "Relire": "<path d=\"M38 20 a15 15 0 0 0-27-5\" stroke=\"#0E5E6F\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 28 a15 15 0 0 0 27 5\" stroke=\"#FF6B4A\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M6 9 l5 7 7-3 Z\" fill=\"#0E5E6F\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M42 39 l-5-7 -7 3 Z\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Sac": "<path d=\"M12 18 a12 12 0 0 1 24 0 v20 a4 4 0 0 1-4 4 H16 a4 4 0 0 1-4-4 Z\" fill=\"#0E5E6F\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M18 12 v-3 a6 6 0 0 1 12 0 v3\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"17\" y=\"27\" width=\"14\" height=\"10\" rx=\"3\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 31 h14\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Corvée": "<rect x=\"8\" y=\"20\" width=\"26\" height=\"18\" rx=\"5\" fill=\"#FFD166\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 27 h26\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"32\" r=\"1.6\" fill=\"#0D3B45\"/><circle cx=\"26\" cy=\"33\" r=\"1.6\" fill=\"#0D3B45\"/><circle cx=\"36\" cy=\"12\" r=\"5\" fill=\"#DDF3FF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"22\" r=\"3\" fill=\"#DDF3FF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"27\" cy=\"9\" r=\"3\" fill=\"#DDF3FF\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Rangement": "<path d=\"M6 17 l18-8 18 8 v19 l-18 8 -18-8 Z\" fill=\"#E9B872\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6 17 l18 8 18-8 M24 25 v19\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M15 13 l18 8 v6\" stroke=\"#C62E3A\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>", "Sport": "<rect x=\"4\" y=\"16\" width=\"7\" height=\"16\" rx=\"2\" fill=\"#16181D\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"37\" y=\"16\" width=\"7\" height=\"16\" rx=\"2\" fill=\"#16181D\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"11\" y=\"19\" width=\"5\" height=\"10\" rx=\"1.5\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"19\" width=\"5\" height=\"10\" rx=\"1.5\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 24 h16\" stroke=\"#0D3B45\" stroke-width=\"3\"/><path d=\"M14 8 l2 4 M24 6 v4 M34 8 l-2 4\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/>", "Loisir": "<path d=\"M14 16 h20 a9 9 0 0 1 9 9 v2 a7 7 0 0 1-12 5 l-3-3 h-8 l-3 3 a7 7 0 0 1-12-5 v-2 a9 9 0 0 1 9-9 Z\" fill=\"#FF8FB1\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M13 22 v8 M9 26 h8\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"33\" cy=\"23\" r=\"2\" fill=\"#0D3B45\"/><circle cx=\"37\" cy=\"28\" r=\"2\" fill=\"#0D3B45\"/>", "Repas": "<path d=\"M6 24 h36 a18 18 0 0 1-36 0 Z\" fill=\"#FF6B4A\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M12 24 c3-3 6 3 9 0 s6 3 9 0 s6 3 9 0\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M30 4 L22 22 M36 6 L26 22\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M14 10 c-2 3 2 4 0 7 M20 8 c-2 3 2 4 0 7\" stroke=\"#9CC9C2\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/>", "Coucher": "<path d=\"M30 40 A16 16 0 1 1 22 9 a12 12 0 0 0 16 21 A16 16 0 0 1 30 40 Z\" fill=\"#FFD166\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M34 6 h6 l-6 7 h6 M41 17 h4 l-4 5 h4\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/>", "Pouce": "<path d=\"M24 6L38 11V23C38 32 32 38 24 42C16 38 10 32 10 23V11Z\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 33V17M18 23l6-6 6 6\" fill=\"none\" stroke=\"#FF6B4A\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>", "Equipe": "<path d=\"M5 40a8 8 0 0 1 16 0Z\" fill=\"#FF8FB1\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M27 40a8 8 0 0 1 16 0Z\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 38a9 9 0 0 1 18 0Z\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"13\" cy=\"24\" r=\"5\" fill=\"#FF8FB1\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"24\" r=\"5\" fill=\"#9CC9C2\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"20\" r=\"6\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M16 9l2 3M24 6v4M32 9l-2 3\" fill=\"none\" stroke=\"#FF6B4A\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>", "Sortie": "<path d=\"M7 15h34v6a3 3 0 0 0 0 6v6H7v-6a3 3 0 0 0 0-6Z\" fill=\"#FF8FB1\" stroke=\"#0D3B45\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M31 15v18\" fill=\"none\" stroke=\"#0D3B45\" stroke-width=\"2\" stroke-dasharray=\"2 3\"/><path d=\"M19 18l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6Z\" fill=\"#FFC93C\" stroke=\"#0D3B45\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>"};
PICTOS["Parcours"]='<path d="M8 40c6-2 8-8 14-9s9 2 13-4 2-9 5-12" fill="none" stroke="#0D3B45" stroke-width="2.4" stroke-dasharray="4 3.5" stroke-linecap="round"/><circle cx="8" cy="40" r="4" fill="#FFC93C" stroke="#0D3B45" stroke-width="2"/><path d="M38 17V5" stroke="#0D3B45" stroke-width="2.4" stroke-linecap="round"/><path d="M38 5l8 3.5-8 3.5Z" fill="#FF6B4A" stroke="#0D3B45" stroke-width="2" stroke-linejoin="round"/>';
PICTOS["Equipe"]='<circle cx="15" cy="17" r="6" fill="#FF8A6E" stroke="#0D3B45" stroke-width="2.2"/><circle cx="33" cy="17" r="6" fill="#9CC9C2" stroke="#0D3B45" stroke-width="2.2"/><circle cx="24" cy="13" r="6.5" fill="#FFC93C" stroke="#0D3B45" stroke-width="2.2"/><path d="M5 38c1-7 5-11 10-11s9 4 10 11M23 38c1-7 5-11 10-11s9 4 10 11" fill="none" stroke="#0D3B45" stroke-width="2.2" stroke-linecap="round"/><path d="M13 40c1.5-9 6-14 11-14s9.5 5 11 14Z" fill="#0E5E6F" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/>';
var CFG = window.PLANNING_CONFIG || {};
var DEMO = /[?&]demo\b/.test(location.search) || !CFG.SUPABASE_URL;
var root = document.getElementById("root");
var sb = null;

var KINDS = {dev:["Devoirs","--k-dev",1],app:["Apprendre / réciter","--k-app",1],rev:["Réviser une éval","--k-rev",1],lec:["Lecture","--k-lec",1],rel:["Relire les leçons","--k-rel",0],cor:["Corvée","--k-cor",1],ran:["Rangement","--k-ran",1],org:["Sac & agenda","--k-org",1],rep:["Pause","--k-calm",0],repas:["Repas","--k-calm",0],act:["Activité","--k-calm",0],dodo:["Soirée","--k-calm",0],loi:["Loisir / sortie","--k-loi",1]};
var IDEA_KINDS=[["lecture","Lecture plaisir"],["sortie","Sortie"],["defi","Défi construction"],["echecs","Échecs"],["sport","Sport / plein air"],["autre","Autre"]];
var TIPS = [
 ["Une pause avant de s’y mettre","20 à 30 minutes de goûter et de repos sans écran en rentrant : le travail qui suit va plus vite.","general"],
 ["25 minutes de travail, 5 minutes de pause","Un minuteur posé sur le bureau aide à tenir le rythme et à éviter de traîner.","dev,rev"],
 ["Apprendre le soir, réciter le matin","Le sommeil fixe la mémoire, et la récitation du petit-déjeuner vérifie que c’est su.","app"],
 ["Travailler en binôme","Quand deux enfants ont les mêmes devoirs, ils s’interrogent l’un l’autre : expliquer est la meilleure façon d’apprendre.","rev,app"],
 ["Les évaluations se préparent sur 3 jours","Jour 1 : la fiche. Jour 2 : les exercices. Jour 3 : se faire interroger. Le matin même : 10 minutes de relecture, rien de nouveau.","rev"],
 ["Se tester plutôt que relire","Relire donne l’impression de savoir. Cacher le cours et essayer de le redire, ou refaire un exercice sans la correction, montre ce qui est vraiment su.","rev,app"],
 ["Revoir plusieurs fois, en petits morceaux","Trois fois 10 minutes sur trois jours valent mieux qu’une heure la veille : on oublie moins.","rev,app"],
 ["Expliquer à quelqu’un","Si tu sais l’expliquer simplement à un frère, une sœur ou un parent, c’est que tu as compris.","rev,app"],
 ["Avant de lire, faire un repérage","Titre, sommaire, quatrième de couverture, premières lignes de chaque chapitre : deux minutes pour savoir où l’on va.","lec"],
 ["Lire avec un crayon","Noter en marge un mot, une question, un personnage : à la fin, le résumé s’écrit presque tout seul.","lec"],
 ["Commencer par le plus difficile","Quand on est encore frais, on avance plus vite sur ce qui résiste. Le facile vient ensuite.","dev"],
 ["Les soirs de sport, zéro devoir après","Tout est fait avant de partir. Au retour : douche, collation, coucher.","general"],
 ["Écrans coupés avant le coucher","Téléphones rechargés hors de la chambre : l’endormissement est plus rapide.","general"],
 ["Le rituel du dimanche","15 minutes pour regarder EcoleDirecte, vérifier le planning de la semaine et préparer les sacs.","general"]
];
var PARENT_TIPS = [
 ["Ni trop facile, ni trop difficile","Un enfant prend plaisir à apprendre quand son effort aboutit. Une mission souvent notée « très difficile » ? Découpez-la en petites étapes. Tout est « facile » ? Proposez un défi un peu plus grand.","diff","Pourquoi les enfants n’aiment pas l’école !"],
 ["« C’est dur » veut dire « il apprend »","Une difficulté n’est pas un échec si l’enfant a les bases pour la surmonter. Votre rôle : doser l’effort, l’aider à corriger ses erreurs, et lui rappeler que c’est ainsi qu’on progresse.","diff","Mets-toi ça dans la tête !"],
 ["Proposer de se tester plutôt que relire","Si les révisions se limitent à relire le cours, proposez une méthode plus active : questions, feuille blanche, explication à voix haute. C’est plus exigeant, et bien plus efficace.","meth","Mets-toi ça dans la tête !"],
 ["Pas d’étiquette « visuel » ou « auditif »","La recherche ne confirme pas les styles d’apprentissage. Adaptez plutôt la façon de présenter au contenu : une carte pour la géographie, l’écoute pour une langue, un schéma pour les sciences.","meth","Pourquoi les enfants n’aiment pas l’école !"],
 ["Un débutant n’est pas un expert","Un enfant voit d’abord les détails d’un problème, pas sa structure. Montrez-lui des exemples résolus et demandez-lui de comprendre et d’expliquer, pas de travailler comme un spécialiste.","meth","Pourquoi les enfants n’aiment pas l’école !"],
 ["Observer ce qui aide vraiment","Accompagner les devoirs s’apprend aussi : essayez une façon de faire, regardez si elle aide votre enfant, puis ajustez. Un seul petit objectif à la fois.","meth","Pourquoi les enfants n’aiment pas l’école !"],
 ["Féliciter l’effort, pas le talent","Dites « tu as bien révisé » plutôt que « tu es doué ». Félicité pour son travail, l’enfant ose les défis ; félicité pour son intelligence, il évite ce qui pourrait le mettre en échec.","notes","Mets-toi ça dans la tête !"],
 ["Ouvrir par une question","Avant d’expliquer, demandez « à ton avis, pourquoi ? ». Une bonne question donne envie de chercher et prépare la mémoire à retenir la réponse.","general","Pourquoi les enfants n’aiment pas l’école !"],
 ["Encourager les lectures variées","Les connaissances générales aident à comprendre tout ce qu’on lit. Romans, documentaires, journaux, visites : tout enrichit la culture qui sert ensuite en classe.","general","Pourquoi les enfants n’aiment pas l’école !"],
 ["Le soir : « qu’as-tu appris ? »","Demander le soir ce que l’enfant a appris fait réviser sans en avoir l’air. Écoutez, posez une question, sans corriger tout de suite.","general","Mets-toi ça dans la tête !"],
 ["Le sommeil passe avant tout","Un enfant reposé apprend plus vite et retient plus longtemps. Mieux vaut un devoir inachevé qu’une nuit écourtée, et des écrans coupés avant le coucher.","general","Apprendre à apprendre"]
];
var PARENT_CTX=[["general","Parents"],["diff","Points difficiles"],["meth","Méthodes de travail"],["notes","Retours des professeurs"]];
var MOMENTS=[["general","Organisation"],["dev","Devoirs"],["rev","Révisions"],["app","Leçons"],["lec","Lecture"]];
var TIP_SRC=[["prof","Conseil d’un professeur"],["livre","D’après un livre"],["famille","Conseil de la famille"]];

/* ------------------------------------------------------------ état */
var S = {fam:null, plans:[], done:{}, extras:[], ideas:[], ideasMissing:false, stamps:[], sensei:[], stampsMissing:false, books:[], booksMissing:false, cancels:[], cancelsMissing:false, edtOpen:false, focus:null, ideaOpen:false, ideasPropMissing:false, installEvt:null, standalone:false, diff:{}, rate:null, diffMissing:false, meth:{}, methOpen:null, methMissing:false, notes:[], notesMissing:false, editNote:null, editStamp:null, editSensei:null, tips:[], tipsMissing:false, editTip:null, tipFilter:"jour",lastBk:null,imp:null,sst:null,sUndo:null,gSel:null, bookOpen:false, sync:null, mfa:null, view:null, day:null, msg:{}, bulk:{text:"",items:null}};
/* Renommage (0.39) : ce que l'appareil gardait sous « kizuna-… » passe sous « kotsu-… » (copie hors ligne, coches en attente,
   brouillons, visites déjà vues, code parent). On écrit la nouvelle clé, on la relit, puis seulement on efface l'ancienne.
   Coches en attente : les deux listes sont réunies, la plus récente (l'ancienne appli) l'emporte. En préversion : simple copie, sans
   toucher à l'appli de la famille ni reprendre ses coches en attente. */
function renomme(st,copie){var ks=[];try{for(var i=0;i<st.length;i++)ks.push(st.key(i));}catch(e){return;}
 ks.forEach(function(k){var m=/^(@[^|]*\|)?kizuna-(.+)$/.exec(k||"");if(!m)return;var n=(m[1]||"")+"kotsu-"+m[2],q=m[2]==="queue";if(q&&copie)return;
  try{var o=st.getItem(k),v=o;
   if(q){var a=[],b=[];try{a=JSON.parse(st.getItem(n)||"[]")||[];}catch(e){}try{b=JSON.parse(o)||[];}catch(e){}v=JSON.stringify(a.filter(function(x){return !b.some(function(y){return y.id===x.id;});}).concat(b));}
   try{st.setItem(n,v);}catch(e){if(copie)return;st.removeItem(k);try{st.setItem(n,v);}catch(e2){st.setItem(k,o);return;}}   /* appareil plein : on libère la place d'abord, on remet si ça échoue */
   if(!copie&&st.getItem(n)===v)st.removeItem(k);}catch(e){}});}
["localStorage","sessionStorage"].forEach(function(s){try{renomme(window[s],/\/preview\//.test(location.pathname));}catch(e){}});
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function iso(d){var z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10);}
var TODAY = iso(new Date());
function addDays(s,n){var d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return iso(d);}
function dDiff(a,b){return Math.round((Date.parse(a+"T12:00:00")-Date.parse(b+"T12:00:00"))/86400000);}
function mins(t){var m=/(\d+)h(\d*)/.exec(t||"");return m?(+m[1])*60+(+(m[2]||0)):0;}
function fmtDate(s,opt){try{return new Date(s+"T12:00:00").toLocaleDateString("fr-FR",opt||{weekday:"short",day:"numeric",month:"short"});}catch(e){return s;}}

/* ------------------------------------------------------------ données */
/* 0.35.0 : children() = les enfants affichés ; un enfant archivé garde tout, mais n'apparaît plus */
function allKids(){return (S.fam&&S.fam.children)||[];}
function children(){return allKids().filter(function(c){return !c.archived;});}
function isArch(id){var c=child(id);return !!(c&&c.archived);}
function child(id){return allKids().filter(function(c){return c.id===id;})[0];}
function planOf(date){for(var i=0;i<S.plans.length;i++){var p=S.plans[i].data;if(p.days.some(function(d){return d.date===date;}))return S.plans[i];}return null;}
function curWeekIndex(){var p=planOf(TODAY);if(p)return S.plans.indexOf(p);for(var i=0;i<S.plans.length;i++){if(S.plans[i].data.days[0].date>TODAY)return i;}return S.plans.length-1;}
function weekIdx(){var p=planOf(S.day);return p?S.plans.indexOf(p):S.plans.length-1;}
function dayInfo(date){var p=planOf(date);if(!p)return null;return p.data.days.filter(function(d){return d.date===date;})[0];}
function ideaVue(x){return ideaOk(x)&&!isMis(x)&&!isArch(x.child);}
function ideaOk(x){return !x.status||x.status==="ok";}
function ideasFor(cid){return S.ideas.filter(function(x){return (x.child===cid||x.child==="tous")&&ideaOk(x)&&!isMis(x);});}
/* 0.38.0 : mission proposée par un enfant = une ligne « ideas » de type « mission-dev », « mission-app »… (title : consigne, detail : matière,
   date : jour où la faire, ou jour de l'épreuve). Elle n'entre dans « extras », donc dans le planning, qu'une fois acceptée par un parent. */
function isMis(x){return /^mission-/.test(x.kind||"");}
function misK(x){return String(x.kind).slice(8);}
var MIS_T=[["dev","Devoir à faire"],["app","Leçon à apprendre"],["lec","Lecture"],["rev","Évaluation"]];
function misOpts(k){return MIS_T.map(function(t){return '<option value="'+t[0]+'"'+(t[0]===k?" selected":"")+'>'+t[1]+'</option>';}).join("");}
function misLab(k){return (MIS_T.filter(function(t){return t[0]===k;})[0]||MIS_T[0])[1];}
function misPend(){return S.ideas.filter(function(x){return isMis(x)&&x.status==="proposee"&&!isArch(x.child);}).sort(function(a,b){return (a.date||"")<(b.date||"")?-1:(a.date||"")>(b.date||"")?1:0;});}
/* missions ajoutées à la main (0.22.4) : un bloc « x » du planning est relié à sa mission ;
   mission supprimée, déplacée ou modifiée => le bloc disparaît tout de suite, sans attendre la synchro */
function xNorm(t){return fold(t).replace(/[^a-z0-9]+/g," ").trim();}
function xDoDay(e){return e.kind==="rev"?e.due:addDays(e.due,-1);}
function xFor(cid){return S.extras.filter(function(e){return e.child===cid||e.child==="tous";});}
function extraOfBlock(cid,date,b){
 if(b.xid!=null)return xFor(cid).filter(function(e){return String(e.id)===String(b.xid);})[0]||null;
 var lab=xNorm(b.l),det=xNorm(b.d);
 var m=xFor(cid).filter(function(e){
  var sj=xNorm(e.subject),tx=xNorm(e.text),core=lab;
  if(sj&&core.indexOf(sj+" ")===0)core=core.slice(sj.length+1);
  if(e.kind==="rev")return b.k==="rev"&&(!sj||lab.indexOf(sj)===0)&&tx&&det.indexOf(tx.slice(0,25))>=0;
  if(!tx||!core)return false;
  return tx.indexOf(core.slice(0,25))===0||core.indexOf(tx.slice(0,25))===0;});
 return m.filter(function(e){return e.kind==="rev"?e.due>=date:xDoDay(e)===date;})[0]||m[0]||null;}
function xHidden(cid,date,b){
 if(!b.x)return false;
 var e=extraOfBlock(cid,date,b);
 if(!e)return true;
 if(b.xid!=null&&b.xdue&&e.due!==b.xdue)return true;
 // ancien bloc (sans identifiant) aujourd'hui ou plus tard : la synchro ne place une mission que le jour où la faire ;
 // une mission du même texte datée d'un autre jour (ex. celle de la semaine dernière) ne le garde donc pas affiché
 if(b.xid==null&&date>=TODAY&&(e.kind==="rev"?e.due<date:xDoDay(e)!==date))return true;
 return false;}
function blocksOf(cid,date){var p=planOf(date);var ch=p&&p.data.children[cid];var bl=((ch&&ch.blocks&&ch.blocks[date])||[]).filter(function(b){return !xHidden(cid,date,b);});
 ideasFor(cid).forEach(function(x){if(x.date===date)bl.push({t:x.time||"16h00",k:"loi",l:x.title,d:[x.detail,x.link].filter(Boolean).join(" · "),id:"idea|"+x.id});});
 oriExtras(cid,date,bl);
 return bl.sort(function(a,b){return mins(a.t)-mins(b.t);});}
function subs(a){return (a||[]).filter(function(x){return x&&String(x).trim();});}
function taskIds(cid,date){
 var ids=[];
 blocksOf(cid,date).forEach(function(b){
  if(b.k==="rel"&&b.rel){subs(b.rel.today).forEach(function(s){ids.push(b.rel.idp+"|t|"+s);});subs(b.rel.tomorrow).forEach(function(s){ids.push(b.rel.idp+"|d|"+s);});}
  else if(KINDS[b.k]&&KINDS[b.k][2]&&b.id)ids.push(b.id);
 });
 return ids;
}
function prog(cid,date){var ids=taskIds(cid,date);var n=ids.filter(function(i){return S.done[i];}).length;return {n:n,t:ids.length};}
function weekProg(cid,plan){var n=0,t=0;(plan?plan.data.days:[]).forEach(function(d){var p=prog(cid,d.date);n+=p.n;t+=p.t;});return {n:n,t:t};}
function pct(p){return p.t?Math.round(100*p.n/p.t):0;}
function dueFor(cid,date){
 var out=[];var p=planOf(date)||planOf(addDays(date,-1));
 if(p){var ch=p.data.children[cid]||{};
  ((ch.due||{})[date]||[]).forEach(function(x){out.push(x);});
  ((ch.due_ed||{})[date]||[]).forEach(function(x){if(out.indexOf(x)<0)out.push(x);});}
 S.extras.forEach(function(e){if((e.child===cid||e.child==="tous")&&e.due===date&&e.kind==="rev"){var l=(e.subject?e.subject+" : ":"")+e.text;if(!out.some(function(x){return xNorm(x).indexOf(xNorm(l).slice(0,40))>=0;}))out.push("Évaluation – "+l);}});
 return out;
}
function evalsFor(cid){
 var seen={},out=[];
 S.plans.forEach(function(p){var ch=p.data.children[cid]||{};(ch.evals||[]).concat(ch.evals_ed||[]).forEach(function(e){var k=e[0]+e[1];if(!seen[k]){seen[k]=1;out.push(e);}});});
 S.extras.forEach(function(e){if((e.child===cid||e.child==="tous")&&e.kind==="rev")out.push([e.due,(e.subject?e.subject+" : ":"")+e.text]);});
 var wk=planOf(S.day);
 return out.filter(function(e){var d=dDiff(e[0],S.day);var inWeek=wk&&wk.data.days.some(function(x){return x.date===e[0];});return inWeek||(d>=0&&d<=12);}).sort(function(a,b){return a[0]<b[0]?-1:1;});
}

/* ------------------------------------------------------------ persistance */
var TOUCHED={};/* coches faites sur cet appareil : end = heure de la réponse de la base */
/* 0.31.0 : bandeau « Annuler » quelques secondes après une coche, pour rattraper un mauvais toucher */
function showUndo(ids,label){clearTimeout(S.undoT);S.undo={ids:ids,label:label};S.undoT=setTimeout(function(){S.undo=null;var el=document.getElementById("undo");if(el)el.remove();},8000);}
function showUndoFn(label,fn){showUndo([],label);S.undo.fn=fn;}
function hideUndo(){clearTimeout(S.undoT);S.undo=null;}
function doneLabel(id){var c=child(curView()),out="";if(!c)return "";tasksOf(c.id,S.day).forEach(function(b){if(b.k==="rel"&&b.rel){if(relIds(b).indexOf(id)>=0)out=id.split("|").pop()+" relu";}else if(b.id===id)out=b.l;});return out;}
function undoBar(){if(!S.undo||S.focus||S.point)return "";return '<div class="undobar" id="undo" role="status"><span>✓ '+esc(S.undo.label)+'</span><button type="button" class="undo-btn" data-undo="1">Annuler</button></div>';}
function setDone(id,val,batch){
 if(val&&!batch){var ul=doneLabel(id);if(ul){showUndo([id],ul);S.ask=null;}}
 if(!val&&S.undo&&S.undo.ids.indexOf(id)>=0)hideUndo();
 if(val)S.done[id]=1;else delete S.done[id];
 if(!val)delete S.diff[id];
 if(val&&!S.focus&&!batch){var bk=null;var cv0=child(curView());if(cv0)blocksOf(cv0.id,S.day).forEach(function(x){if(x.id===id)bk=x;});if(bk&&RATEABLE[bk.k])S.rate=id;}
 var oc=child(curView());oc=isOri(oc)?oc:null;if(oc){S.rate=null;oriSync(oc.id,S.day,!val&&!/^chal\|/.test(id));}
 if(val){S.pop=id;try{if(navigator.vibrate)navigator.vibrate(15);}catch(e){}
  var vc=child(curView());if(vc&&!oc&&!S.focus){var mp=mprog(vc.id,S.day),left=mp.t-mp.n;
   if(mp.t&&left===0)cheer("Journée bouclée ! Tout est fait pour "+(S.day===TODAY?"aujourd’hui":"ce jour-là")+".");
   else if(mp.n&&mp.n%3===0)cheer("Bien joué ! Encore "+left+" mission"+(left>1?"s":"")+".");}}
 render();S.pop=null;
 putDone(id,val);
}
/* envoi d'une coche : base, file d'attente hors ligne ou stockage de la démo */
function putDone(id,val){
 if(DEMO){lsSet("planning-demo-done",JSON.stringify(S.done));lsSet("planning-demo-diff",JSON.stringify(S.diff));return;}
 if(S.offline||!sb||!navigator.onLine){queuePush(id,val);if(!S.offline)S.offline=new Date().toISOString();render();return;}
 var q=val?sb.from("checks").upsert({id:id,done:true,updated_at:new Date().toISOString()}):sb.from("checks").delete().eq("id",id);
 var mine=TOUCHED[id]={v:val,end:null};
 q.then(function(r){mine.end=Date.now();if(r.error){if(netErr(r.error.message)){queuePush(id,val);flash("global","Pas de réseau : la coche est gardée et partira au retour du réseau.");}else flash("global","Coche non enregistrée : "+r.error.message,true);}else saveSnap();});
}
function cheer(t){S.msg.global={t:t,e:false,cheer:true};clearTimeout(S.cheerT);S.cheerT=setTimeout(function(){if(S.msg.global&&S.msg.global.cheer){delete S.msg.global;softRender();}},3500);}
function flash(k,text,err){S.msg[k]={t:text,e:!!err};render();setTimeout(function(){delete S.msg[k];softRender();},6000);}

function loadAll(){
 if(DEMO){
  return fetch("../demo.json").then(function(r){return r.json();}).then(function(d){
   d=oriShift(d);if(S.demoVide)return;S.fam=d.settings.famille;S.plans=d.plans.sort(function(a,b){return a.week_start<b.week_start?-1:1;});
   try{S.done=JSON.parse(lsGet("planning-demo-done")||"{}");}catch(e){S.done={};}try{S.diff=JSON.parse(lsGet("planning-demo-diff")||"{}");}catch(e){S.diff={};}try{S.meth=JSON.parse(lsGet("planning-demo-meth")||"{}");}catch(e){S.meth={};}
   S.sync=/[?&]ed-ferme\b/.test(location.search)?{status:"ok",ran_at:TODAY+"T07:02:00",details:{ed:"ferme_vacances",ed_erreur:"EDError",devoirs_lus_le:addDays(TODAY,-4)}}:d.sync;S.ideas=d.ideas||[];S.stamps=d.stamps||[];S.sensei=d.sensei||[];S.books=d.books||[];S.cancels=d.cancellations||[];S.notes=d.teacher_notes||[];S.tips=d.tips||[];S.reading=d.reading||[];S.extras=d.extras||[];S.challenges=d.challenges||[];oriDemo(d);S.syncOk=/[?&]synchro-ancienne\b/.test(location.search)?{ran_at:new Date(Date.now()-30*3600e3).toISOString(),status:"ok"}:null;demoExtras();rLoad();start();
  });
 }
 return Promise.all([
  sb.from("settings").select("*"),
  sb.from("plans").select("*").order("week_start"),
  selectChecks(),
  selectAll("extras").then(function(r){if(!r.error)r.data.sort(function(a,b){return a.due<b.due?-1:a.due>b.due?1:0;});return r;}),
  sb.from("sync_log").select("*").order("ran_at",{ascending:false}).limit(1),
  sb.from("ideas").select("*").order("created_at"),
  sb.from("stamps").select("*").order("created_at"),
  sb.from("sensei_messages").select("*").order("created_at"),
  sb.from("books").select("*").order("finished",{ascending:false}),
  sb.from("cancellations").select("*").gte("date",addDays(TODAY,-14)),
  sb.from("teacher_notes").select("*").order("date",{ascending:false}),
  sb.from("tips").select("*").order("created_at",{ascending:false}),
  sb.from("reading").select("*").order("created_at",{ascending:false}),
  sb.from("challenges").select("*").order("created_at",{ascending:false}),
  sb.from("sync_log").select("ran_at,status").eq("status","ok").order("ran_at",{ascending:false}).limit(1)
 ]).then(function(r){
  S.syncOk=(!r[14].error&&r[14].data&&r[14].data[0])||null;
  S.challengesMissing=!!r[13].error;S.challenges=r[13].error?[]:(r[13].data||[]);
  S.readingMissing=!!r[12].error;S.reading=r[12].error?[]:(r[12].data||[]);rLoad();
  S.tipsMissing=!!r[11].error;S.tips=r[11].error?[]:(r[11].data||[]);
  S.notesMissing=!!r[10].error;S.notes=r[10].error?[]:(r[10].data||[]);
  S.cancelsMissing=!!r[9].error;S.cancels=r[9].error?[]:(r[9].data||[]);
  S.booksMissing=!!r[8].error;S.books=r[8].error?[]:(r[8].data||[]);
  S.ideasMissing=!!r[5].error;S.ideas=r[5].error?[]:(r[5].data||[]);
  S.stampsMissing=!!(r[6].error||r[7].error);S.stamps=r[6].error?[]:(r[6].data||[]);S.sensei=r[7].error?[]:(r[7].data||[]);
  var err=r.slice(0,5).filter(function(x){return x.error;})[0];
  if(err){if(netErr(err.error.message)&&goOffline())return;renderError("Lecture impossible : "+err.error.message);return;}
  var set={};r[0].data.forEach(function(x){set[x.key]=x.value;});
  S.fam=set.famille||null;S.lock=set.parent_lock||null;S.lastBk=(set.derniere_sauvegarde&&set.derniere_sauvegarde.at)||null;S.plans=r[1].data||[];
  readChecks(r[2].data);
  S.extras=r[3].data||[];S.sync=r[4].data[0]||null;
  S.offline=null;S.vide=false;
  if(!S.fam){return sb.rpc("current_family").then(function(q){   /* réglages absents : famille toute neuve, ou compte sans famille ? */
   if(!q.error&&!q.data){noFamily();return;}
   if(!q.error){S.vide=true;S.fam={children:[]};}
   start();});}
  flushQueue().then(function(n){if(n>0)refreshChecks();});
  start();saveSnap();
 });
}
function subscribe(){
 if(DEMO||S.offline||!sb||S.subscribed)return;S.subscribed=true;
 try{
  sb.channel("checks").on("postgres_changes",{event:"*",schema:"public",table:"checks"},function(p){
   if(p.eventType==="DELETE"){delete S.done[p.old.id];delete S.diff[p.old.id];delete S.meth[p.old.id];}else if(p.new&&p.new.id){S.done[p.new.id]=1;if(p.new.difficulty)S.diff[p.new.id]=p.new.difficulty;if(p.new.method||p.new.minutes)S.meth[p.new.id]={m:(p.new.method||"").split(",").filter(Boolean),min:p.new.minutes||null};}
   softRender();
  }).subscribe();
 }catch(e){}
 document.addEventListener("visibilitychange",function(){if(!document.hidden)refreshChecks();});
 setInterval(refreshChecks,60000);
}
/* La base ne rend qu'un nombre limité de lignes par demande (1 000) : on lit par paquets, dans l'ordre des identifiants, jusqu'au paquet vide. */
function selectAll(table,cols){var all=[];
 function page(after){var q=sb.from(table).select(cols||"*").order("id").limit(1000);if(after!=null)q=q.gt("id",after);
  return q.then(function(r){if(r.error)return r;if(!r.data.length)return {data:all,error:null};all=all.concat(r.data);return page(r.data[r.data.length-1].id);});}
 return page(null);}
function selectChecks(){
 return selectAll("checks","id,difficulty,method,minutes").then(function(r){if(!r.error){S.methMissing=false;S.diffMissing=false;return r;}S.methMissing=true;
  return selectAll("checks","id,difficulty").then(function(r2){if(!r2.error){S.diffMissing=false;return r2;}S.diffMissing=true;return selectAll("checks","id");});});}
function readChecks(rows){S.done={};S.diff={};S.meth={};(rows||[]).forEach(function(x){S.done[x.id]=1;if(x.difficulty)S.diff[x.id]=x.difficulty;if(x.method||x.minutes)S.meth[x.id]={m:(x.method||"").split(",").filter(Boolean),min:x.minutes||null};});}
function refreshChecks(){if(S.offline||!sb)return;var began=Date.now();selectChecks().then(function(r){if(!r.error){readChecks(r.data);Object.keys(TOUCHED).forEach(function(id){var m=TOUCHED[id];if(m.end!==null&&m.end<began)return;if(m.v)S.done[id]=1;else{delete S.done[id];delete S.diff[id];}});queueGet().forEach(function(q){if(q.v)S.done[q.id]=1;else delete S.done[q.id];});softRender();saveSnap();}});}
function softRender(){var a=document.activeElement;if(a&&root.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!a.classList.contains("chk"))return;var y=window.scrollY;render();if(Math.abs(window.scrollY-y)>1)window.scrollTo(0,y);}

/* ------------------------------------------------------------ sauvegarde (0.17) */
var BK_TABLES=["checks","extras","ideas","stamps","sensei_messages","books","cancellations","teacher_notes","tips","reading","challenges"];
function bkMark(txt){
 if(S.offline){flash("backup",txt+" Vous êtes hors ligne : elle ne contient que la copie de cet appareil. Refaites-la quand le réseau sera revenu.");return;}
 var at=new Date().toISOString();if(DEMO){S.lastBk=at;flash("backup",txt);return;}
 sb.from("settings").upsert({key:"derniere_sauvegarde",value:{at:at},updated_at:at}).then(function(r){if(r.error)flash("backup",txt+" Sa date n’a pas pu être notée.");else{S.lastBk=at;flash("backup",txt);}});}
/* rappel au-delà de 3 mois ; jamais de sauvegarde notée : seulement si l'Académie sert depuis plus de 3 mois */
function bkLate(){if(S.offline||!S.plans.length)return false;return dDiff(TODAY,S.lastBk?S.lastBk.slice(0,10):S.plans[0].week_start)>92;}
function doBackup(){
 var fin=function(d){var blob=new Blob([JSON.stringify(d,null,1)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="kotsu-sauvegarde-"+TODAY+".json";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);
  var n=0;Object.keys(d.tables).forEach(function(k){n+=d.tables[k].length;});bkMark("Sauvegarde téléchargée : "+d.plans.length+" semaines et "+n+" lignes de données.");};
 if(DEMO||S.offline){var ck={};Object.keys(S.done).forEach(function(k){ck[k]=1;});fin({format:"kotsu-sauvegarde",version:1,at:new Date().toISOString(),settings:{famille:S.fam},plans:S.plans,checks:ck,tables:{extras:S.extras,ideas:S.ideas,stamps:S.stamps,books:S.books,teacher_notes:S.notes,tips:S.tips,reading:S.reading||[]}});return;}
 flash("backup","Préparation de la sauvegarde…");
 Promise.all([sb.from("settings").select("*"),sb.from("plans").select("*")].concat(BK_TABLES.map(function(t){return selectAll(t);}))).then(function(r){
  if(r[0].error||r[1].error){flash("backup","Erreur : "+(r[0].error||r[1].error).message,true);return;}
  var set={};r[0].data.forEach(function(x){set[x.key]=x.value;});var tb={},ck={};
  BK_TABLES.forEach(function(t,i){var x=r[i+2];tb[t]=x.error?[]:(x.data||[]);});
  tb.checks.forEach(function(x){ck[x.id]=1;});
  fin({format:"kotsu-sauvegarde",version:1,at:new Date().toISOString(),settings:set,plans:r[1].data,checks:ck,tables:tb});
 }).catch(function(e){flash("backup","Erreur : "+e.message,true);});}

/* ------------------------------------------------------------ hors ligne (0.17) */
var SNAP="kotsu-snap",QUEUE="kotsu-queue";
function saveSnap(){if(DEMO||S.offline)return;try{var ck=Object.keys(S.done).map(function(id){var r={id:id};if(S.diff[id])r.difficulty=S.diff[id];if(S.meth[id]){r.method=S.meth[id].m.join(",");r.minutes=S.meth[id].min;}return r;});
 localStorage.setItem(SNAP,JSON.stringify({at:new Date().toISOString(),fam:S.fam,lock:S.lock,lastBk:S.lastBk,plans:S.plans,checks:ck,extras:S.extras,sync:S.sync,syncOk:S.syncOk||null,ideas:S.ideas,stamps:S.stamps,sensei:S.sensei,books:S.books,cancels:S.cancels,notes:S.notes,tips:S.tips,reading:S.reading}));}catch(e){}}
function loadSnap(){var d=null;try{d=JSON.parse(localStorage.getItem(SNAP)||"null");}catch(e){}if(!d||!d.plans)return false;
 S.fam=d.fam;S.lock=d.lock||null;S.lastBk=d.lastBk||null;S.plans=d.plans;readChecks(d.checks);S.extras=d.extras||[];S.sync=d.sync||null;S.syncOk=d.syncOk||null;S.ideas=d.ideas||[];S.stamps=d.stamps||[];S.sensei=d.sensei||[];S.books=d.books||[];S.cancels=d.cancels||[];S.notes=d.notes||[];S.tips=d.tips||[];S.reading=d.reading||[];
 queueGet().forEach(function(q){if(q.v)S.done[q.id]=1;else delete S.done[q.id];});
 S.offline=d.at;rLoad();return true;}
function goOffline(){if(!loadSnap())return false;start();return true;}
function queueGet(){try{return JSON.parse(localStorage.getItem(QUEUE)||"[]");}catch(e){return [];}}
function queuePush(id,v){var q=queueGet().filter(function(x){return x.id!==id;});q.push({id:id,v:v?1:0});try{localStorage.setItem(QUEUE,JSON.stringify(q));}catch(e){}}
function flushQueue(){var q=queueGet();if(!q.length||!sb)return Promise.resolve(0);
 return q.reduce(function(pr,x){return pr.then(function(){return (x.v?sb.from("checks").upsert({id:x.id,done:true,updated_at:new Date().toISOString()}):sb.from("checks").delete().eq("id",x.id)).then(function(r){if(r.error)throw r.error;});});},Promise.resolve())
  .then(function(){try{localStorage.removeItem(QUEUE);}catch(e){}return q.length;}).catch(function(){return -1;});}
function netErr(m){return !navigator.onLine||/fetch|network|load failed|réseau/i.test(String(m||""));}
function offBar(){if(!S.offline)return "";var q=queueGet().length;var d=new Date(S.offline);
 return '<p class="offbar" role="status"><b>Hors ligne.</b> Données du '+esc(d.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}))+' à '+d.getHours()+'h'+("0"+d.getMinutes()).slice(-2)+'. Les coches et le carnet de lecture sont gardés sur cet appareil'+(q?' ('+q+' en attente)':'')+' et partiront au retour du réseau. Les autres changements attendront.</p>';}
window.addEventListener("online",function(){if(DEMO||!sb)return;flushQueue().then(function(){if(S.offline){S.offline=null;loadAll();}else rRetry();});});

/* ------------------------------------------------------------ navigation */
function defaultDay(){
 if(planOf(TODAY))return TODAY;
 if(!S.plans.length)return TODAY;
 var last=S.plans[S.plans.length-1].data.days;var first=S.plans[0].data.days;
 return TODAY<first[0].date?first[0].date:last[last.length-1].date;
}
function curView(){var h=(location.hash||"").replace("#","").split("/")[0];var ok=children().map(function(c){return c.id;}).concat(["parents","conseils","parametres","accueil"]);return ok.indexOf(h)>=0?h:"accueil";}
function start(){
 var saved=null,on=null;try{saved=sessionStorage.getItem("planning-day");on=sessionStorage.getItem("planning-day-on");}catch(e){}
 S.day=(saved&&on===TODAY&&planOf(saved))?saved:defaultDay();
 render();subscribe();
}
function saveDay(d){try{sessionStorage.setItem("planning-day",d);sessionStorage.setItem("planning-day-on",TODAY);}catch(e){}}
function setDay(d){S.day=d;saveDay(d);render();}
function newDay(){var n=iso(new Date());if(n===TODAY)return false;var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return false;try{sessionStorage.removeItem("planning-day");}catch(e){}location.reload();return true;}
document.addEventListener("visibilitychange",function(){if(!document.hidden)newDay();});
setInterval(newDay,60000);

/* ------------------------------------------------------------ rendu (Académie KOTSU) */
var THEMES={
 "Lagon":{bg:"#0E5E6F",acc:"#FF6B4A",txt:"#FFFFFF"},
 "Sakura":{bg:"#C2366C",acc:"#FFD166",txt:"#FFFFFF"},
 "Améthyste":{bg:"#5B3FA8",acc:"#FF8FB1",txt:"#FFFFFF"},
 "Graphite":{bg:"#3A4250",acc:"#FF6B4A",txt:"#FFFFFF"},
 "Jade":{bg:"#14806D",acc:"#9FF5E1",txt:"#FFFFFF"},
 "Ombre":{bg:"#16181D",acc:"#E9C46A",txt:"#FFFFFF"},
 "Brasier":{bg:"#C62E3A",acc:"#FFC93C",txt:"#FFFFFF"},
 "Émeraude":{bg:"#1E7A4E",acc:"#F2C94C",txt:"#FFFFFF"},
 "Éclair":{bg:"#F2B705",acc:"#16181D",txt:"#2B2100"}
};
var DIFF=[null,["Très facile","#2E9E6B","#fff"],["Facile","#6FA83A","#fff"],["Moyen","#F2B705","#2B2100"],["Difficile","#E8792A","#fff"],["Très difficile","#D63A3A","#fff"]];
var RATEABLE={dev:1,app:1,rev:1,lec:1};
function diffBadge(n,big){var d=DIFF[n];if(!d)return "";return '<span class="dbadge'+(big?" big":"")+'" style="background:'+d[1]+';color:'+d[2]+'" title="Difficulté : '+n+'/5 ('+d[0]+')" aria-label="Difficulté '+n+' sur 5">'+n+'</span>';}
function rateRow(id,title,extra){return '<div class="raterow" role="group" aria-label="Difficulté"><span class="rr-q">C’était comment ?</span>'+(title?'<span class="rr-t">'+esc(title)+'</span>':'')+(extra||'')+'<div class="rr-btns">'+[1,2,3,4,5].map(function(n){var d=DIFF[n];return '<button class="rr" data-rate="'+esc(id)+'" data-n="'+n+'" style="--dc:'+d[1]+';--dt:'+d[2]+'" aria-pressed="'+(S.diff[id]===n)+'"><b>'+n+'</b><small>'+d[0]+'</small></button>';}).join("")+'</div><button class="linkbtn rr-skip" data-rate="'+esc(id)+'" data-n="0">Passer</button></div>';}
function setDiff(id,n){
 if(n)S.diff[id]=n;else delete S.diff[id];
 if(DEMO){lsSet("planning-demo-diff",JSON.stringify(S.diff));return;}
 sb.from("checks").upsert({id:id,done:true,difficulty:n||null,updated_at:new Date().toISOString()}).then(function(r){if(r.error){S.diffMissing=true;S.diffMissing=true;render();}});
}
function lumHex(h){h=h.replace("#","");var c=[0,2,4].map(function(i){var v=parseInt(h.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function shieldFg(t){return lumHex(t.acc)<.25?"#FFE58A":"#082A31";}
/* couleur du profil utilisée comme texte sur fond clair (liens, jour en cours) : la couleur de texte du héros si le fond du héros est clair (Éclair) */
function childFg(t){return lumHex(t.bg)>.35?t.txt:t.bg;}
var DEFAULT_THEMES=["Lagon","Sakura","Améthyste","Émeraude","Brasier","Éclair"];
function themeName(c){if(isOri(c))return ORI_PAP[oriPaper(c)][4];if(!c)return (S.fam&&S.fam.parents_theme)||"Graphite";var i=allKids().indexOf(c);return (c.theme&&THEMES[c.theme])?c.theme:DEFAULT_THEMES[i%DEFAULT_THEMES.length];}
function theme(c){return THEMES[themeName(c)];}
var SH="clip-path:polygon(50% 0,100% 14%,100% 58%,50% 100%,0 58%,0 14%)";
/* Logo (choix du 26/12) : carré corail, cadre blanc, コツ blanc à ombre Lagon nette. En petit (44 px et moins), sans le cadre. */
function logo(size){size=size||44;var g=size>44,k=function(x){return Math.round(size*x*10)/10;},o=k(g?.018:.03);
 return '<span class="logo" aria-hidden="true" style="width:'+size+'px;height:'+size+'px;border-radius:'+k(.235)+'px"><span style="font-size:'+k(g?.27:.4)+'px;text-shadow:'+o+'px '+o+'px 0 #0E5E6F'+(g?';width:'+k(.695)+'px;height:'+k(.695)+'px;border:'+Math.max(2,k(.043))+'px solid #fff;border-radius:'+k(.14)+'px':'')+'">コツ</span></span>';}
function stampHtml(size,kj){size=size||52;return '<span class="stamp" style="width:'+size+'px;height:'+size+'px"><span style="font-size:'+Math.round(size*.48)+'px">'+(kj||"絆")+'</span></span>';}
var PICTO_OF={dev:"Devoir",rev:"Réviser",lec:"Lecture",app:"Apprendre",rel:"Relire",org:"Sac",cor:"Corvée",ran:"Rangement",repas:"Repas",dodo:"Coucher",loi:"Loisir"};
function pictoName(b){
 if(b.k==="act")return /taekwondo|hand|match|vtt|foot|judo|basket|sport|natation|danse|piscine/i.test(b.l)?"Sport":"Loisir";
 if(b.k==="rep")return /go[uû]ter|collation/i.test(b.l)?"Repas":null;
 return PICTO_OF[b.k]||null;}
function picto(name,size){if(!name||!PICTOS[name])return '<span class="pic none" style="width:'+size+'px"></span>';return '<span class="pic" style="width:'+size+'px;height:'+size+'px"><svg width="'+Math.round(size*.68)+'" height="'+Math.round(size*.68)+'" viewBox="0 0 48 48" aria-hidden="true">'+PICTOS[name]+'</svg></span>';}
function rankOf(b,date){
 if(b.k==="rev")return (/aujourd/i.test(b.d||"")||/relire la fiche/i.test(b.l))?"S":"A";
 if(b.k==="dev")return "B";
 if(b.k==="lec"||b.k==="app"||b.k==="rel")return "C";
 if(b.k==="cor"||b.k==="ran"||b.k==="org")return "D";
 return null;}
function rankHtml(r){return r?'<span class="rank r'+r+'" aria-label="Rang '+r+'">'+r+'</span>':"";}

/* --- progression : niveau, série, badges --- */
function allDoneByKind(cid){
 var out={tot:0,lec:0,rev:0,maison:0};
 S.plans.forEach(function(p){var ch=p.data.children[cid];if(!ch||!ch.blocks)return;
  Object.keys(ch.blocks).forEach(function(d){ch.blocks[d].forEach(function(b){
   if(b.id&&S.done[b.id]&&KINDS[b.k]&&KINDS[b.k][2]){out.tot++;if(b.k==="lec")out.lec++;if(b.k==="rev")out.rev++;if(b.k==="cor"||b.k==="ran")out.maison++;}
   if(b.k==="rel"&&b.rel){(b.rel.today||[]).concat(b.rel.tomorrow||[]).forEach(function(){});}
  });});});
 return out;}
function streak(cid){
 var n=0,d=TODAY,first=true;
 for(var i=0;i<60;i++){
  var p=prog(cid,d);
  if(p.t===0){d=addDays(d,-1);continue;}
  if(pct(p)>=80)n++;else if(!first)break;
  first=false;d=addDays(d,-1);
  if(!planOf(d))break;}
 return n;}
function stampsFor(cid){return S.stamps.filter(function(x){return x.child===cid;}).sort(function(a,b){return a.created_at<b.created_at?1:-1;});}
function card(cid){
 var k=allDoneByKind(cid),st=streak(cid),badges=[];
 if(st>=2)badges.push(st+" jours de suite");
 if(k.lec>=15||booksFor(cid).length>=3)badges.push("Lecteur");
 var pg=pagesOf(booksFor(cid));if(pg>=1000)badges.push(fmtN(Math.floor(pg/1000)*1000)+" pages lues");
 if(k.rev>=10)badges.push("Stratège");
 if(k.maison>=15)badges.push("Pilier de la maison");
 if(stampsFor(cid).length)badges.push("Tamponné");
 return {level:1+Math.floor(k.tot/40),next:40-(k.tot%40),badges:badges,streak:st};}
/* --- 0.22 : grades de l'Académie (préversion) --- */
var GRADES=[["Recrue",0],["Apprenti",3],["Aspirant",7],["Confirmé",12],["Élite",18],["Maître",25]];
var TENUE=80;
var VAC_TIPS=[["Vacances : garde le rythme","Vingt minutes par jour suffisent : relire une leçon, refaire quelques exercices, lire. À la rentrée, tout sera encore frais."],["Un peu chaque jour","Choisis un moment fixe, le matin par exemple, pour ton petit travail de vacances. Ensuite, la journée est libre."],["Lire en vacances","Un livre qui te fait envie, quelques pages chaque jour : c’est l’entraînement le plus agréable."],["Préparer la rentrée","Le dernier week-end, vérifie ton sac, ton agenda et ce qu’il y a à rendre."]];
function schoolStart(){var d=new Date(TODAY+"T12:00:00");var y=d.getMonth()>=8?d.getFullYear():d.getFullYear()-1;return y+"-09-01";}
function schoolYearLabel(){var y=+schoolStart().slice(0,4);return y+"-"+(y+1);}
function classOf(c){var m=/·\s*([^·]+)$/.exec((c&&c.meta)||"");return m?m[1].trim():"";}
function weekNeutral(p){return !!(p&&p.data&&p.data.neutral);}
function offOf(date){var p=planOf(date);return p&&p.data.off?p.data.off[date]||null:null;}
function weeksHeld(cid){var st=schoolStart(),n=0;S.plans.forEach(function(p){var ds=p.data.days;if(!ds||!ds.length||weekNeutral(p))return;if(ds[0].date<st||ds[ds.length-1].date>=TODAY)return;var w=weekProg(cid,p);if(w.t&&pct(w)>=TENUE)n++;});return n;}
function gradeBonus(c){return Math.max(0,+(c&&c.grade_bonus)||0);}
function gradeOf(cid){var c=child(cid),held=weeksHeld(cid),bonus=gradeBonus(c),tot=held+bonus,i=0;GRADES.forEach(function(g,j){if(tot>=g[1])i=j;});var nx=GRADES[i+1]||null;var cw=planOf(TODAY);var wp=cw?weekProg(cid,cw):{n:0,t:0};
 return {i:i,name:GRADES[i][0],held:held,bonus:bonus,tot:tot,next:nx,left:nx?nx[1]-tot:0,week:wp,weekPct:pct(wp),cls:classOf(c),neutral:weekNeutral(cw)};}
var GRADE_KANJI=["新","学","志","確","精","師"],INSN=0;
function insignia(i,t,cls){i=Math.min(i,GRADES.length-1);var dark=lumHex(t.acc)>=.5,ink=dark?"#082A31":"#FFFFFF",n=++INSN,P="52,3 100,18 100,68 52,115 4,68 4,18",h='';
 h+='<defs><clipPath id="insc'+n+'"><polygon points="'+P+'"/></clipPath><pattern id="insp'+n+'" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="'+ink+'" stroke-width="1.2" opacity=".16"/></pattern></defs>';
 h+='<polygon points="'+P+'" fill="'+t.acc+'"'+(i===5?' stroke="#FFD166" stroke-width="6" stroke-linejoin="round"':'')+'/>';
 h+='<g clip-path="url(#insc'+n+')"><rect width="104" height="118" fill="url(#insp'+n+')"/>';
 var nr=i<2?0:4+i*4;for(var r=0;r<nr;r++)h+='<line x1="86" y1="10" x2="86" y2="-150" stroke="#fff" stroke-width="5" opacity=".13" transform="rotate('+Math.round(-150+r*120/Math.max(1,nr-1))+' 86 10)"/>';
 h+='<polygon points="'+P+'" fill="none" stroke="#000" stroke-width="7" opacity=".16"/></g>';
 if(i>=1)h+='<polygon points="52,12 92,24.5 92,64 52,104 12,64 12,24.5" fill="none" stroke="'+ink+'" stroke-width="2.4" opacity=".65" stroke-linejoin="round"/>';
 var ns=i>=3?i-2:0;for(var k=0;k<ns;k++)h+='<path d="M0 -8l2.4 4.9 5.4.8-3.9 3.8.9 5.4L0 4.3l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8Z" fill="#FFD166" stroke="#082A31" stroke-width="1.6" stroke-linejoin="round" transform="translate('+(52+(k-(ns-1)/2)*17)+' 27)"/>';
 return '<span class="ins2'+(cls?" "+cls:"")+'" role="img" aria-label="Grade : '+GRADES[i][0]+'"><svg viewBox="0 0 104 118" aria-hidden="true">'+h+'</svg><span class="ins-k" aria-hidden="true" style="color:'+ink+';opacity:'+(dark?.36:.6)+'">'+GRADE_KANJI[i]+'</span></span>';}

function mentorMsgs(cid){return S.sensei.filter(function(x){return x.child===cid||x.child==="tous";}).sort(function(a,b){return a.created_at<b.created_at?1:-1;});}
function mentorFor(cid){var lim=addDays(TODAY,-3);var m=mentorMsgs(cid).filter(function(x){return (x.created_at||"").slice(0,10)>=lim;});return m.filter(function(x){return x.child===cid;})[0]||m[0]||null;}
function mentorCard(m,mob){var mine=m.child!=="tous";var d=esc(fmtDate(m.created_at.slice(0,10),{weekday:"long",day:"numeric",month:"long"}));
 return '<section class="'+(mob?"m-mentor":"card side-card mentor")+'"><span class="mt-kick">'+(mine?"Pour toi":"Pour toute la promotion")+'</span><h2>Message de ton mentor</h2><p class="sensei-msg">'+esc(m.text)+'</p><small>Ton mentor · '+d+'</small></section>';}
function isVacWeek(cid){var p=planOf(TODAY);if(!p)return false;if(weekNeutral(p))return true;var sc=((p.data.children[cid]||{}).school)||{};return p.data.days.slice(0,5).every(function(d){return !sc[d.date];});}
function tipOfDay(c){var dn=Math.floor(new Date(TODAY+"T12:00:00").getTime()/86400000);
 if(isVacWeek(c.id)){var v=VAC_TIPS[dn%VAC_TIPS.length];return {title:v[0],body:v[1],lab:"Conseil du jour · vacances"};}
 var l=allTips(c.id);if(!l.length)return null;var wk=allTips(null),tw=wk.length?wk[weekNum()%wk.length]:null;var t=l[(dn*7+3)%l.length];if(tw&&t.id===tw.id)t=l[(dn*7+4)%l.length];
 return {title:t.title,body:t.body,lab:"Conseil du jour",src:tipSrcLabel(t)};}
function tipDayCard(t,mob){return '<section class="'+(mob?"m-tip":"card side-card tipday")+'"><span class="mt-kick">'+esc(t.lab)+'</span><h2>'+esc(t.title)+'</h2><p>'+esc(t.body)+'</p>'+(t.src?'<small>'+esc(t.src)+'</small>':'')+'</section>';}
function demoExtras(){
 var b={leo:8,ines:3,sarah:13};(S.fam.children||[]).forEach(function(c){if(c.grade_bonus==null&&b[c.id]!=null)c.grade_bonus=b[c.id];});
 S.sensei.push({id:"m2",child:"leo",text:"Ta fiche de physique est propre. Ce soir, fais-toi interroger : dix questions, pas une de moins.",created_at:addDays(TODAY,-1)+"T18:00:00"});}
/* Nombre de missions pour que la semaine soit tenue : même calcul que weeksHeld (pourcentage arrondi, TENUE). */
function weekNeed(t){for(var n=0;n<=t;n++)if(pct({n:n,t:t})>=TENUE)return n;return t;}
function weekCalc(t){var x=Math.round(t*TENUE/10)/10,nd=weekNeed(t),s=TENUE+" % de "+t+" = "+String(x).replace(".",",");
 if(nd<x)return s+". Mais "+nd+" sur "+t+", c’est déjà "+TENUE+" % une fois arrondi : "+nd+" missions suffisent.";
 return s+(x===nd?" mission"+(nd>1?"s":""):", donc "+nd+" mission"+(nd>1?"s":""))+".";}
function weekCard(c,g){var w=g.week,nd=weekNeed(w.t),left=nd-w.n,p=g.weekPct,ok=w.t>0&&left<=0,h;
 if(g.neutral)return '<section class="wkcard off"><b>Cette semaine : vacances</b><span>Elle ne compte pas : ni tenue, ni manquée.'+(w.n?' Tu as quand même fait '+w.n+' mission'+(w.n>1?"s":"")+'.':'')+'</span></section>';
 if(!w.t)return '<section class="wkcard off"><b>Cette semaine : aucune mission</b><span>Elle ne compte pas pour ton grade.</span></section>';
 h='<details class="wkcard'+(ok?" ok":"")+'" data-more="pc-wk-'+esc(c.id)+'"'+(S.open&&S.open["pc-wk-"+c.id]?" open":"")+'><summary><span class="wk-t"><b>'+(ok?"✓ ":"")+'Cette semaine : '+w.n+' / '+w.t+' mission'+(w.t>1?"s":"")+' = '+p+' %</b><span class="wk-bar" aria-hidden="true"><i style="width:'+Math.min(100,p)+'%"></i><em style="left:'+TENUE+'%"></em></span><span>'+(ok?"Semaine tenue.":left===1?"Encore une et la semaine est tenue !":"Objectif "+TENUE+" % : il en faut "+nd+".")+'</span></span><span class="chev" aria-hidden="true">›</span></summary>';
 return h+'<div class="wk-more"><p><b>'+esc(weekCalc(w.t))+'</b></p><p>« Relire les leçons » compte une mission par matière, et un loisir prévu compte aussi. Si une mission s’ajoute ou s’enlève pendant la semaine, le calcul suit.</p></div></details>';}
function gradeText(j,g){var gr=GRADES[j];if(j===g.i)return '<b>'+gr[0]+'</b> : ton grade'+(j?' ('+gr[1]+' semaines tenues).':', celui du départ.');
 return '<b>'+gr[0]+'</b> : '+(j?gr[1]+' semaines tenues':'le grade du départ')+(j<g.i?'. Atteint.':'. Encore '+(gr[1]-g.tot)+'.');}
function gradeRow(c,g,t){var sel=S.gSel&&S.gSel.c===c.id?S.gSel.i:g.i,grey={acc:"#E4ECEB"};
 return '<section class="grcard"><div class="grow" role="group" aria-label="Les 6 grades de l’année">'+GRADES.map(function(gr,j){var st=j<g.i?"atteint":j===g.i?"ton grade":"à venir";
  return '<button type="button" class="gr'+(j<g.i?" done":j===g.i?" now":" next")+'" data-grade="'+j+'" aria-pressed="'+(j===sel)+'" aria-label="'+gr[0]+', '+st+'">'+insignia(j,j<=g.i?t:grey,"sm")+(j<g.i?'<i aria-hidden="true">✓</i>':'')+'</button>';}).join("")+'</div><p class="gr-t" role="status">'+gradeText(sel,g)+'</p></section>';}
/* « Nouveau » : reçu depuis moins de 14 jours et pas encore ouvert sur cet appareil */
function noteSeen(cid){try{return JSON.parse(lsGet("kotsu-retours-lus-"+cid)||"[]")||[];}catch(e){return [];}}
function noteNew(cid,list){var s=noteSeen(cid),lim=addDays(TODAY,-14);return list.some(function(n){return (n.created_at||n.date||"").slice(0,10)>=lim&&s.indexOf(String(n.id))<0;});}
function pcSeen(k){var m=/^pc-(msg|note)-(.+)$/.exec(k||"");if(!m)return;
 if(m[1]==="msg"){var l=mentorMsgs(m[2])[0];if(l)lsSet("kotsu-msg-lu-"+m[2],String(l.id));}
 else lsSet("kotsu-retours-lus-"+m[2],JSON.stringify(notesFor(m[2],true).map(function(n){return String(n.id);})));}
function pcLine(k,c,title,n,sub,body,neuf){var id="pc-"+k+"-"+c.id;return '<details class="pline pc-line" data-more="'+esc(id)+'"'+(S.open&&S.open[id]?" open":"")+'><summary><span class="al-t">'+title+(n==null?"":" ("+n+")")+(sub?'<small>'+sub+'</small>':'')+'</span>'+(neuf?'<em class="a-tag">Nouveau</em>':'')+'<span class="chev" aria-hidden="true">›</span></summary><div class="pl-body">'+body+'</div></details>';}
function renderDossier(c,plan){
 var t=theme(c),g=gradeOf(c.id),st=stampsFor(c.id),gl=activeGoals(c.id),kn=notesFor(c.id,true),mm=mentorMsgs(c.id),sd={weekday:"short",day:"numeric",month:"short"};
 var h='<div class="narrow parcours">'+hero(c)+weekCard(c,g)+gradeRow(c,g,t);
 if(gl.length)h+='<div class="goals">'+firstN(gl,2,"pc-goals-"+c.id,function(n){return goalHtml(n);})+'</div>';
 h+=pcLine("msg",c,"Messages de mon mentor",mm.length,mm.length?"le dernier : "+esc(fmtDate(mm[0].created_at.slice(0,10),sd)):"aucun pour l’instant",mm.length?'<ul class="mlist">'+firstN(mm,5,"pc-mm-"+c.id,function(m){return '<li><span class="mt-kick">'+(m.child!=="tous"?"Pour toi":"Pour toute la promotion")+' · '+esc(fmtDate(m.created_at.slice(0,10)))+'</span><p>'+esc(m.text)+'</p></li>';})+'</ul>':'<p>Les messages de ton mentor seront gardés ici.</p>',
  mm.length>0&&mm[0].created_at.slice(0,10)>=addDays(TODAY,-14)&&msgUnread(c.id,mm[0]));
 h+=pcLine("note",c,"Ce que pensent mes professeurs",kn.length,kn.length?esc((kn[0].subject||"Professeur")+", "+fmtDate(kn[0].date||TODAY,{day:"numeric",month:"short"})):"rien pour l’instant",kn.length?firstN(kn,3,"pc-kn-"+c.id,kidNoteHtml):'<p>Quand tes professeurs donnent des nouvelles, tes parents peuvent les partager ici.</p>',noteNew(c.id,kn));
 h+=pcLine("sceau",c,"Mes sceaux",st.length,st.length?esc((st[0].title||"")+(st[0].note?", "+st[0].note:"")):"aucun pour l’instant",st.length?st.map(function(x){return '<div class="stamp-row">'+stampHtml(46,"努")+'<span><b>'+esc((x.title||"")+(x.note?" · "+x.note:""))+'</b>'+(x.message?'<small>« '+esc(x.message)+' »</small>':'')+'<small>Sceau de l’effort · '+esc(fmtDate(x.date||x.created_at.slice(0,10)))+'</small></span></div>';}).join(""):'<p>Le sceau est rare : ton mentor le remet à la main pour un vrai effort.</p>');
 var op=oriAll(c.id);if(op.length)h+=pcLine("ori",c,"Mes pliages",op.length,"ta collection de l’atelier d’origami",oriShelf(c));
 h+=pcLine("promo",c,"Mes promotions",null,"",'<div class="promo now">'+insignia(g.i,t,"sm")+'<span><b>Promotion '+esc(g.cls||"")+' · '+schoolYearLabel()+'</b><small>En cours · '+esc(g.name)+' pour l’instant</small></span></div><p>Au dernier bilan de juin, ton mentor te remet l’insigne de ta promotion, avec le grade atteint. Il reste ici les années suivantes ; en septembre, tu repars Recrue de ta nouvelle classe.</p>');
 h+=pcLine("aide",c,"Comment monter en grade",null,"",'<p>Semaines tenues depuis la rentrée : <b>'+g.held+'</b>'+(g.bonus?' · accordées par ton mentor : <b>'+g.bonus+'</b> · total : <b>'+g.tot+'</b>':'')+'.</p><ul class="dots"><li>Une semaine est <b>tenue</b> quand au moins 80 % de tes missions sont faites.</li><li>Recrue au départ, puis Apprenti (3 semaines tenues), Aspirant (7), Confirmé (12), Élite (18) et Maître (25).</li><li>Tu ne perds jamais un grade, même après une semaine difficile.</li><li>Les semaines de vacances ne comptent pas : ni tenues, ni manquées.</li><li>Ton mentor peut te faire monter d’un grade pour un effort exceptionnel.</li><li>Le sceau de l’effort (努) est rare : ton mentor le remet à la main.</li></ul>');
 return h+'</div>';
}
/* --- 0.23 : semaine (planning / horaires), coup de pouce, équipe --- */
function weekStep(){
 if(!S.plans.length)return "";
 var i=weekIdx(),ci=curWeekIndex(),ds=S.plans[i].data.days,mo=ds.filter(function(d){return d.wd===1;})[0]||ds[0],last=ds[ds.length-1];
 var same=mo.date.slice(5,7)===last.date.slice(5,7);
 var range=(same?String(+mo.date.slice(8)):fmtDate(mo.date,{day:"numeric",month:"short"}))+"–"+fmtDate(last.date,{day:"numeric",month:"short"});
 var diff=Math.round(dDiff(mo.date,weekKey())/7);
 var name=diff===0?"Cette semaine":diff===-1?"Semaine dernière":diff===1?"Semaine prochaine":"Semaine";
 return '<div class="wstep" role="group" aria-label="Choisir la semaine"><button type="button" data-wstep="-1" aria-label="Semaine précédente"'+(i>0?'':' disabled')+'>‹</button><span><b>'+name+'</b> · '+esc(range)+'</span><button type="button" data-wstep="1" aria-label="Semaine suivante"'+(i<S.plans.length-1?'':' disabled')+'>›</button></div>';}
function stepWeek(n){var i=weekIdx()+n,p=S.plans[i];if(!p)return;var cur=dayInfo(S.day),wd=cur?cur.wd:null;
 var d=p.data.days.filter(function(x){return x.date===TODAY;})[0]||p.data.days.filter(function(x){return x.wd===wd;})[0]||p.data.days[0];
 setDay(d.date);var b=document.querySelector('[data-wstep="'+n+'"]');if(b&&!b.disabled)b.focus({preventScroll:true});}
function weekToggle(){var m=S.weekMode==="horaires"?"horaires":"planning";return '<nav class="wtoggle" aria-label="Affichage de la semaine"><button type="button" data-wmode="planning" aria-pressed="'+(m==="planning")+'">Vue d’ensemble</button><button type="button" data-wmode="horaires" aria-pressed="'+(m==="horaires")+'">Horaires</button></nav>';}
function saveFam(v,k,okMsg){if(DEMO){S.fam=v;flash(k,okMsg+" (démo)");return;}
 sb.from("settings").upsert({key:"famille",value:v,updated_at:new Date().toISOString()}).then(function(r){if(r.error)flash(k,"Erreur : "+r.error.message,true);else{S.fam=v;flash(k,okMsg);}});}
function boostForm(){
 var kid=S.boostKid&&child(S.boostKid)?S.boostKid:(children().filter(function(x){return !isOri(x);})[0]||{}).id;if(!kid)return '';var c=child(kid),g=gradeOf(kid);
 var h='<form class="card f boost-card" id="boostf"><div class="ftitle">'+insignia(g.i,theme(c),"sm")+'<h2>Coup de pouce</h2></div><p>À utiliser rarement : un vrai effort, un retour difficile, une première année commencée en cours de route. On accorde les semaines qui manquent pour le grade suivant.</p>';
 h+='<label for="bo-child">Enfant<select id="bo-child" data-boostkid="1">'+children().filter(function(x){return !isOri(x);}).map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===kid?" selected":"")+'>'+esc(x.name)+'</option>';}).join("")+'</select></label>';
 h+='<p class="boost-state"><b>'+esc(c.name)+' est '+esc(g.name)+'</b> · '+g.held+' semaine'+(g.held>1?"s":"")+' tenue'+(g.held>1?"s":"")+(g.bonus?' + '+g.bonus+' accordée'+(g.bonus>1?"s":""):'')+(g.next?' · '+esc(g.next[0])+' dans '+g.left+' semaine'+(g.left>1?"s":""):' · plus haut grade')+'.</p>';
 h+='<div class="btnrow">'+(g.next?'<button class="btn'+(S.confirmBoost===kid?" danger":"")+'" type="button" data-boost="'+esc(kid)+'">'+(S.confirmBoost===kid?"Confirmer : "+esc(c.name)+" devient "+esc(g.next[0]):"Faire monter au grade suivant")+'</button>':'')+(g.bonus?'<button class="btn sec" type="button" data-unboost="'+esc(kid)+'">Annuler le dernier coup de pouce</button>':'')+'</div>'+msgHtml("boost")+'</form>';
 return h;}
function teamMembers(x){return allKids().filter(function(c){return inTeam(c,x);});}
function teamDone(ch,cid){return !!S.done["chal|"+ch.id+"|"+cid];}
function teamProgress(ch){var m=teamMembers(ch),n=m.filter(function(c){return teamDone(ch,c.id);}).length;return {n:n,t:m.length,ok:m.length>0&&n===m.length};}
function currentChallenge(){var l=(S.challenges||[]).filter(function(x){return x.status!=="archive";}).sort(function(a,b){return (a.due||"")<(b.due||"")?-1:1;});
 var open=l.filter(function(x){return !teamProgress(x).ok&&(!x.due||x.due>=addDays(TODAY,-1));});return open[0]||null;}
function teamWon(){return (S.challenges||[]).filter(function(x){return teamProgress(x).ok;}).sort(function(a,b){return (a.due||"")<(b.due||"")?1:-1;});}
function teamForm(){
 var e=S.editTeam?(S.challenges||[]).filter(function(x){return String(x.id)===String(S.editTeam);})[0]||null:null;
 var h='<form class="card f team-card" id="teamf"><div class="ftitle">'+stampHtml(44,"絆")+'<h2>'+(e?"Modifier le défi":"Défi d’équipe")+'</h2></div><p>Une mission commune à tous les enfants. Chacun coche sa part dans l’onglet Équipe ; quand tout le monde l’a faite, l’équipe reçoit le sceau 絆, le lien.'+(children().some(isPrim)?' Pour un enfant de primaire, précisez une petite part à sa mesure.':'')+'</p>';
 h+='<label for="te-title">Le défi<input id="te-title" type="text" required placeholder="ex. La maison rangée" value="'+esc(e?e.title:"")+'"></label>';
 h+='<label for="te-detail">Précisions (facultatif)<input id="te-detail" type="text" placeholder="ex. Chacun range sa chambre" value="'+esc(e&&e.detail||"")+'"></label>';
 h+='<label for="te-due">À finir avant le<input id="te-due" type="date" value="'+esc(e&&e.due||addDays(TODAY,6))+'"></label><label for="te-reward">Récompense (facultatif)<input id="te-reward" type="text" placeholder="ex. Une sortie au cinéma" value="'+esc(e&&e.reward||"")+'"></label>';
 h+='<div class="btnrow"><button class="btn" type="submit">'+(e?"Enregistrer les modifications":"Lancer le défi")+'</button>'+(e?'<button class="btn sec" type="button" data-act="team-cancel">Annuler</button>':'')+'</div>'+msgHtml("team")+(S.challengesMissing&&!DEMO?'<p class="msg err">Pour les défis d’équipe, exécutez d’abord le bloc SQL « v0.23.0 » dans Supabase.</p>':'')+'</form>';
 return h;}
function renderTeamParents(){
 var l=(S.challenges||[]).slice().sort(function(a,b){return (a.due||"")<(b.due||"")?1:-1;});
 var h='<section class="card team-parents"><div class="ftitle">'+stampHtml(36,"絆")+'<h2>Défis d’équipe</h2></div>';
 if(S.challengesMissing&&!DEMO)h+='<p class="msg err">Exécutez le bloc SQL « v0.23.0 » dans Supabase pour activer les défis d’équipe.</p>';
 function row(x){var p=teamProgress(x);return openLine("t"+x.id,'<b>'+esc(x.title)+'</b> · '+(x.due?'avant le '+esc(fmtDate(x.due)):'sans date'),'<p>'+esc(x.title)+'</p><small>'+(p.ok?'Réussi : sceau 絆 pour l’équipe':p.n+' sur '+p.t+' enfants ont fait leur part')+(x.reward?' · récompense : '+esc(x.reward):'')+'</small>','<button class="btn sec mini" data-editteam="'+esc(x.id)+'">Modifier</button>','<button class="linkbtn del" data-delteam="'+esc(x.id)+'">Supprimer ce défi</button>');}
 h+=l.length?firstN(l,3,"tm",row):'<p class="none">Aucun défi pour le moment. Lancez-en un dans l’onglet Actions.</p>';
 return h+'</section>';}
function renderTeam(c){
 var ch=currentChallenge(),won=teamWon(),t=theme(c);
 var h='<div class="narrow">'+banner(c,"Promotion Kizuna","L’équipe","Ensemble, les élèves de l’Académie relèvent des défis. Quand chacun a fait sa part, l’équipe reçoit le sceau 絆.",'<div class="hero-stamps">'+stampHtml(54,"絆")+'<div><b>'+won.length+'</b><small>défi'+(won.length>1?"s":"")+' réussi'+(won.length>1?"s":"")+'</small></div></div>');
 if(ch){var p=teamProgress(ch),d=ch.due?dDiff(ch.due,TODAY):null;
  h+='<section class="card team-now"><span class="mt-kick">Défi en cours'+(d!==null?(d<0?" · date passée":d===0?" · dernier jour":" · encore "+d+" jour"+(d>1?"s":"")):"")+'</span><h2>'+esc(ch.title)+'</h2>'+(ch.detail?'<p>'+esc(ch.detail)+'</p>':'')+(ch.reward?'<p class="team-reward"><b>Récompense :</b> '+esc(ch.reward)+'</p>':'');
  h+='<div class="team-gauge" role="img" aria-label="'+p.n+' sur '+p.t+' élèves ont fait leur part"><div class="track big"><i style="width:'+(p.t?Math.round(100*p.n/p.t):0)+'%;background:'+t.bg+'"></i></div><small>'+p.n+' sur '+p.t+' ont fait leur part</small></div>';
  h+='<ul class="team-list">'+teamMembers(ch).map(function(m){var tm=theme(m),ok=teamDone(ch,m.id),me=m.id===c.id;return '<li><span class="av" style="background:'+tm.bg+';color:'+tm.txt+'">'+esc(m.name.charAt(0))+'</span><span class="tl-n"><b>'+esc(m.name)+(me?" (toi)":"")+'</b><small>'+(ok?"a fait sa part":"pas encore")+'</small></span>'+(me?'<label class="team-me"><input type="checkbox" class="chk" data-id="chal|'+esc(ch.id)+'|'+esc(m.id)+'"'+(ok?" checked":"")+'><span>J’ai fait ma part</span></label>':(ok?'<span class="tl-ok" aria-hidden="true">✓</span>':''))+'</li>';}).join("")+'</ul>'+(teamMembers(ch).some(function(m){return m.id===c.id;})?'':'<p class="none">Ce défi a commencé sans toi : tu rejoins l’équipe au prochain.</p>')+'</section>';}
 else h+='<section class="card"><h2>Pas de défi en cours</h2><p class="none">Le prochain défi d’équipe sera lancé par ton mentor.</p></section>';
 h+=side("Sceaux de l’équipe",won.length?won.slice(0,6).map(function(x){return '<div class="stamp-row">'+stampHtml(46,"絆")+'<span><b>'+esc(x.title)+'</b>'+(x.reward?'<small>Récompense : '+esc(x.reward)+'</small>':'')+(x.due?'<small>'+esc(fmtDate(x.due))+'</small>':'')+'</span></div>';}).join(""):'<p class="none">Le premier sceau 絆 arrivera avec le premier défi réussi.</p>');
 return h+'</div>';}
function booksFor(cid){return S.books.filter(function(x){return x.child===cid;}).sort(function(a,b){return (a.finished||"")<(b.finished||"")?1:-1;});}
function pagesOf(list){return list.reduce(function(n,b){return n+(+b.pages||0);},0);}
function fmtN(n){return n.toLocaleString("fr-FR");}
function bookForm(cid){
 return '<form class="f bookf" id="bookf" data-child="'+esc(cid)+'"><label for="b-title">Titre<input id="b-title" type="text" required placeholder="ex. Le Petit Prince"></label><label for="b-author">Auteur (facultatif)<input id="b-author" type="text"></label><div class="cols two"><label for="b-pages">Pages<input id="b-pages" type="number" min="1" max="5000" inputmode="numeric" placeholder="ex. 96"></label><label for="b-date">Fini le<input id="b-date" type="date" value="'+TODAY+'"></label></div><div class="btnrow"><button class="btn" type="submit">Ajouter à ma bibliothèque</button><button class="btn sec" type="button" data-act="book-close">Annuler</button></div>'+msgHtml("book")+(S.booksMissing?'<p class="msg err">Exécutez le bloc SQL « livres » dans Supabase.</p>':'')+'</form>';}
function sameClass(a,b){if(a===b||a==="tous"||b==="tous")return true;var ca=child(a),cb=child(b);return !!((ca&&ca.ed_same_as===b)||(cb&&cb.ed_same_as===a)||(ca&&cb&&ca.ed_same_as&&ca.ed_same_as===cb.ed_same_as));}
function manualCancel(cid,date,l){return S.cancels.filter(function(x){return x.date===date&&x.subject===l.m&&(!x.start||x.start===l.s)&&sameClass(x.child,cid);})[0]||null;}
function lessonsOf(cid,date){var p=planOf(date);var ch=p&&p.data.children[cid];var ls=((ch&&ch.lessons&&ch.lessons[date])||[]).map(function(l){var o={};for(var k in l)o[k]=l[k];var mc=manualCancel(cid,date,l);if(mc){o.mc=mc;if(!o.x||/sur le site/.test(o.x))o.x="Annulé sur le site"+(mc.reason?" : "+mc.reason:"");}else if(o.x&&/sur le site/.test(o.x)){delete o.x;}return o;});return ls;}
function renderEdt(c,date){
 var ls=lessonsOf(c.id,date);if(!ls.length)return "";
 var nx=ls.filter(function(l){return l.x;}).length;
 var h='<details class="edt"'+(S.edtOpen?" open":"")+'><summary>Emploi du temps · '+ls.length+' cours'+(nx?' · <b class="cx">'+nx+' annulé'+(nx>1?"s":"")+'</b>':'')+'</summary><ul>';
 ls.forEach(function(l,i){h+='<li class="'+(l.x?"cancelled":"")+'"><span class="et">'+esc(l.s)+(l.e?' – '+esc(l.e):'')+'</span><span class="em"><b>'+esc(l.m)+'</b>'+(l.r?' · salle '+esc(l.r):'')+(l.x?'<small>'+esc(l.x)+'</small>':'')+'</span>'+(l.mc?'<button class="btn sec mini" data-uncancel="'+esc(l.mc.id)+'">Rétablir</button>':l.x?'':'<button class="btn sec mini" data-cancel="'+i+'" data-date="'+esc(date)+'" data-child="'+esc(c.id)+'" aria-label="Annuler le cours de '+esc(l.m)+' à '+esc(l.s)+'">Prof absent</button>')+'</li>';});
 h+='</ul><p class="det">« Prof absent » retire le cours du planning à la prochaine synchronisation (pour '+(children().filter(function(k){return k.id!==c.id&&sameClass(k.id,c.id);}).map(function(k){return esc(k.name);}).concat([esc(c.name)]).join(" et "))+').'+(S.cancelsMissing?' <b>Exécutez le bloc SQL « annulations » dans Supabase.</b>':'')+'</p></details>';
 return h;}
function senseiFor(cid){var m=S.sensei.filter(function(x){return x.child===cid||x.child==="tous";}).sort(function(a,b){return a.created_at<b.created_at?1:-1;});return m[0]||null;}

/* --- écrans --- */
function renderError(t){root.innerHTML='<div class="login"><div class="card"><h2>Problème</h2><p>'+esc(t)+'</p></div></div>';}
/* 0.37.0 : une famille = un identifiant et un mot de passe. L'identifiant devient l'adresse du compte (identifiant@FAMILY_DOMAIN) ;
   une vraie adresse e-mail marche aussi. La base ne rend ensuite que les données de cette famille (règles d'accès de schema.sql). */
var FKEY="kotsu-famille";
function famMail(x){x=String(x||"").trim().toLowerCase();return x.indexOf("@")>0?x:famId(x)+"@"+CFG.FAMILY_DOMAIN;}
function renderLogin(err,typed){
 var id=typed!=null?typed:lsGet(FKEY)||"";
 root.innerHTML='<div class="login"><form class="card f login-card" id="login">'+logo(84)+'<div class="brand-big"><span>ACADÉMIE</span><b>KOTSU</b></div><p class="tagline">Devoirs, missions et organisation</p><label for="fid">Quelle famille ?<input id="fid" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Identifiant de la famille" required value="'+esc(id)+'"></label><label for="pw">Mot de passe familial<input id="pw" type="password" autocomplete="current-password" required></label><button class="btn" type="submit">Entrer à l’Académie</button>'+(err?'<p class="msg err" role="alert">'+esc(err)+'</p>':'')+'<p class="login-new">Première fois ? <button type="button" class="linkbtn" id="to-new">Créer mon identifiant</button></p></form></div>';
 if(err)document.getElementById("pw").focus();
 document.getElementById("to-new").addEventListener("click",function(){renderSignup();});
 document.getElementById("login").addEventListener("submit",function(e){
  e.preventDefault();var b=e.target.querySelector("button"),v=document.getElementById("fid").value.trim();if(b.disabled)return;b.disabled=true;
  if(DEMO){demoVide();return;}
  sb.auth.signInWithPassword({email:famMail(v),password:document.getElementById("pw").value}).then(function(r){
   if(!r.error){famIn(v);return;}
   var m=String(r.error.message||"");
   /* un seul message : ne pas dire si l'identifiant existe */
   if(/invalid login credentials|invalid format|validate email/i.test(m))renderLogin("Identifiant ou mot de passe incorrect.",v);
   else renderLogin(netErr(m)?"Pas de réseau : réessayez dans un moment.":"Connexion impossible : "+m,v);
  });
 });
}
/* Créer son compte : un code d'invitation (une seule fois, 14 jours), un identifiant et un mot de passe choisis par la famille.
   Le code est vérifié par la base au moment de créer le compte (new_account dans schema.sql), pas ici. Lien direct : #invitation=CODE */
function famId(x){return fold(x).trim().replace(/[^a-z0-9.@]+/g,"-").replace(/^[-.]+|[-.]+$/g,"");}
function renderSignup(err,v){
 v=v||{code:(/^#invitation=([\w-]+)$/.exec(location.hash)||[])[1]||"",id:""};
 var pwf=function(id,l,h){return '<label for="'+id+'">'+l+'<input id="'+id+'" type="password" autocomplete="new-password" minlength="8" required>'+(h?'<small>'+h+'</small>':'')+'</label>';};
 root.innerHTML='<div class="login"><form class="card f login-card" id="signup">'+logo(64)+'<h1 class="login-h">Créer mon identifiant</h1><label for="sc">Code d’invitation<input id="sc" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-1234-EF56" required value="'+esc(v.code)+'"></label><label for="fid">Quelle famille ?<input id="fid" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" placeholder="Votre nom de famille" required value="'+esc(v.id)+'"><small>Ce sera votre identifiant, le même pour toute la famille.</small></label>'+pwf("np","Mot de passe familial","8 caractères au moins. Trois mots au hasard, c’est solide et facile à retenir.")+pwf("np2","Le même, encore une fois")+'<button class="btn" type="submit">Créer mon identifiant</button>'+(err?'<p class="msg err" role="alert">'+err+'</p>':'')+'<p class="login-new"><button type="button" class="linkbtn" id="to-old">J’ai déjà un identifiant</button></p></form></div>';
 var el=function(i){return document.getElementById(i);};
 if(err){el(v.f||"np").focus();if(v.f==="fid")el("fid").select();}
 el("to-old").addEventListener("click",function(){renderLogin();});
 el("signup").addEventListener("submit",function(e){
  e.preventDefault();var b=e.target.querySelector("[type=submit]");if(b.disabled)return;
  var d={code:el("sc").value.trim(),id:famId(el("fid").value)},p=el("np").value,no=function(t,f){d.f=f;renderSignup(t,d);if(f!=="np")["np","np2"].forEach(function(x){document.getElementById(x).value=p;});};
  if(d.id.length<3){no("Choisissez un identifiant d’au moins 3 lettres.","fid");return;}
  if(p!==el("np2").value){no("Les deux mots de passe sont différents.","np");return;}
  b.disabled=true;
  if(DEMO){if(d.id==="martin")no(famTaken(d),"fid");else demoVide();return;}
  sb.auth.signUp({email:famMail(d.id),password:p,options:{data:{invitation:d.code}}}).then(function(r){
   if(!r.error&&r.data&&r.data.session){try{history.replaceState(null,"",location.pathname+location.search);}catch(x){}famIn(d.id);return;}
   var m=r.error?String(r.error.message||""):"";
   if(!r.error)no("Compte créé, mais Supabase attend une confirmation par e-mail : la personne qui gère l’Académie doit retirer ce réglage.","fid");
   else if(/already (been )?registered|already exists/i.test(m))no(famTaken(d),"fid");
   else if(/database error/i.test(m))no("Ce code d’invitation est faux, expiré ou déjà utilisé.","sc");
   else if(/password/i.test(m))no("Ce mot de passe est trop simple : choisissez-en un plus long.","np");
   else no(netErr(m)?"Pas de réseau : réessayez dans un moment.":"Création impossible : "+esc(m),"fid");
  });
 });
}
/* Identifiant déjà pris : on propose le même avec une lettre en plus, déjà rempli ; une autre lettre si elle est prise aussi */
var FALT={};
function famTaken(d){var id=d.id,b=FALT.last===id?FALT.base:id,u=FALT.base===b?FALT.used:"",l="abcdefghjkmnpqrstuvwxyz".split("").filter(function(x){return u.indexOf(x)<0;}),x=l[Math.floor(Math.random()*l.length)]||"a";
 FALT={base:b,used:u+x,last:b+"-"+x};d.id=FALT.last;return "« "+esc(id)+" » est déjà pris. Nous vous proposons « "+esc(d.id)+" » : gardez-le ou choisissez-en un autre.";}
/* Connecté : à quelle famille est ce compte ? Deux comptes de la même famille partagent ce que l'appareil garde. */
function famIn(id){lsSet(FKEY,id);sb.rpc("current_family").then(function(q){if(!q.error&&q.data)famOwn(q.data);loadAll();});}
/* Ce que l'appareil garde (copie hors ligne, coches en attente, brouillons, code parent) appartient à une famille.
   Quand une autre famille se connecte ici, on le met de côté à son nom, et on ressort ce qui était à elle. */
var OWN="kotsu-chez",OWN_RE=/^kotsu-(snap$|queue$|unlock$|view$|brouillons$|meteo$|lecture-|msg-lu-|retours-lus-)/;
function lsKeys(){var o=[];try{for(var i=0;i<localStorage.length;i++)o.push(localStorage.key(i));}catch(e){}return o;}
function famMove(re,from,to){lsKeys().forEach(function(k){if(k.indexOf(from)!==0||!re.test(k.slice(from.length)))return;var v=lsGet(k),n=to+k.slice(from.length);lsSet(n,v);if(lsGet(n)===v)lsDel(k);});}
function famOwn(uid){var o=lsGet(OWN);if(o===uid)return;
 if(o){famMove(OWN_RE,"","@"+o+"|");ssSet("kotsu-unlock",null);ssSet("planning-day",null);}
 famMove(OWN_RE,"@"+uid+"|","");lsSet(OWN,uid);}
/* Se déconnecter : plus de planning lisible hors ligne ; les coches pas encore parties sont gardées pour le retour */
function famOut(){lsDel(SNAP);lsDel(BRK);ssSet("kotsu-unlock",null);lsDel("kotsu-unlock");ssSet("planning-day",null);}
function noFamily(){root.innerHTML='<div class="login"><div class="card login-card"><h2>Ce compte n’a pas encore de famille</h2><p>La personne qui gère l’Académie doit terminer sa création.</p><button class="btn" type="button" data-act="logout">Se déconnecter</button></div></div>';}
/* Famille qui vient d'arriver : aucun enfant, aucun réglage */
function demoVide(){S.fam={children:[]};S.vide=true;S.plans=[];S.done={};S.sync=null;S.demoVide=true;start();}
function renderVide(){
 return '<section class="hero set-hero" style="background-color:#3A4250;color:#fff"><h1>Bienvenue à l’Académie</h1></section><section class="card"><h2>Commencez par votre enfant</h2><p>Son prénom, sa classe, ses soirées : trois étapes, environ deux minutes. Son espace est prêt juste après.</p>'+goBtn("btn kadd",kPath("ajout"),"Ajouter mon premier enfant")+'</section>'
  +'<details class="pline" data-more="bk-imp"'+(S.imp||S.msg.import||(S.open&&S.open["bk-imp"])?" open":"")+'><summary><span class="al-t">Remettre une sauvegarde</span><span class="chev" aria-hidden="true">›</span></summary><div class="pl-body f">'+importHtml()+'</div></details>';}
/* 0.35.1 : un jour de vacances, la synchro a essayé EcoleDirecte sans succès : le planning est à jour, mais pas les devoirs */
function edFail(){var s=S.sync;return !!(s&&s.status==="ok"&&s.details&&s.details.ed_erreur);}
function syncLine(){
 var s=S.sync;if(!s)return '<span class="status"><i></i>Pas encore de synchronisation</span>';
 var when=s.ran_at?new Date(s.ran_at).toLocaleString("fr-FR",{weekday:"short",hour:"2-digit",minute:"2-digit"}):"";
 var cls=s.status==="ok"?"ok":"bad";
 if(edFail())cls="";
 var txt=edFail()?"EcoleDirecte n’a pas répondu · "+when:s.status==="ok"&&s.details&&s.details.ed==="aucun"?(s.details.demo?"Données fictives":"Planning à jour")+" · "+when:s.status==="ok"?"EcoleDirecte à jour · "+when:s.status==="mfa"?"EcoleDirecte attend une réponse":"Synchro en échec · "+when;
 return '<span class="status '+cls+'"><i></i>'+esc(txt)+(DEMO?' · <b>démo</b>':'')+(!DEMO?' · <button class="linkbtn" data-act="logout">Se déconnecter</button>':'')+'</span>';
}
function curSection(){var h=(location.hash||"").replace("#","").split("/");if(isOri(child(h[0])))return h[1]==="semaine"||h[1]==="collection"?h[1]:"jour";if(h[1]==="tampons"||h[1]==="dossier")return "parcours";if(h[1]==="edt"){S.weekMode="horaires";return "semaine";}return ["semaine","equipe","livres","parcours"].indexOf(h[1])>=0?h[1]:"jour";}
var LOCK_SVG='<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1zm2 0h6V7a3 3 0 0 0-6 0v3z"/></svg>';
function ssGet(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function ssSet(k,v){try{if(v==null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}}
function lsDel(k){try{localStorage.removeItem(k);}catch(e){}}
function hex(b){return [].map.call(new Uint8Array(b),function(x){return ("0"+x.toString(16)).slice(-2);}).join("");}
function sha(t){if(!(window.crypto&&crypto.subtle))return Promise.reject(new Error("Ce navigateur ne permet pas d’utiliser le code parent."));return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(hex);}
function newSalt(){var a=new Uint8Array(12);crypto.getRandomValues(a);return hex(a.buffer);}
function lockOn(){return !!(S.lock&&S.lock.h);}
function unlocked(){if(!lockOn())return true;return ssGet("kotsu-unlock")===S.lock.h||lsGet("kotsu-unlock")===S.lock.h;}
function relock(){ssSet("kotsu-unlock",null);lsDel("kotsu-unlock");}
function codeInput(id,lab,ac){return '<label for="'+id+'">'+lab+'<input id="'+id+'" class="codein" type="password" inputmode="numeric" autocomplete="'+ac+'" pattern="[0-9]{4,8}" minlength="4" maxlength="8" required title="4 à 8 chiffres"></label>';}
function renderLock(v){var wait=S.lockUntil&&Date.now()<S.lockUntil;
 var h='<div class="lockwrap"><section class="card lockcard"><span class="lk-ico">'+LOCK_SVG+'</span><h1>Parents</h1><p>'+(v==="parametres"?"Les Paramètres sont protégés":"L’espace Parents est protégé")+' par le code parent.</p>';
 h+='<form class="f" id="unlockf">'+codeInput("u-code","Code parent","off")+'<label class="chkline"><input type="checkbox" id="u-keep"> Rester déverrouillé sur cet appareil (seulement le téléphone ou l’ordinateur des parents)</label><button class="btn" type="submit"'+(wait?" disabled":"")+'>Ouvrir</button>'+(wait?'<p class="msg err">Trop d’essais. Réessayez dans 30 secondes.</p>':msgHtml("unlock"))+'</form>';
 h+='<details class="lockhelp"><summary>Code oublié ?</summary><p>Demandez à la personne qui gère l’Académie de le retirer pour votre famille. Vous pourrez ensuite en créer un nouveau dans Paramètres.</p></details>';
 h+='<p><a class="linkbtn" href="#accueil">Retour à l’accueil</a></p></section></div>';
 return h;}
function lockForm(){var on=lockOn();
 var h='<form class="card f" id="lockf"><p>'+(on?'Un code protège l’espace Parents et les Paramètres. Vous pouvez le changer ou le retirer.':'Protégez l’espace Parents et les Paramètres par un code de 4 à 8 chiffres. Les enfants gardent l’accès à leur page et aux Conseils.')+'</p>';
 h+='<div class="cols two">'+codeInput("l-code",on?"Nouveau code":"Code","new-password")+codeInput("l-code2","Confirmer le code","new-password")+'</div>';
 h+='<div class="btnrow"><button class="btn" type="submit">'+(on?"Changer le code":"Activer le code")+'</button>'+(on?'<button class="btn sec" type="button" data-act="lock-off">Retirer le code</button>':'')+'</div>'+msgHtml("lock");
 h+='<p class="det">C’est une porte, pas un coffre-fort : le code évite que l’espace Parents soit ouvert par erreur ou par curiosité. Ne reprenez pas le code de votre carte bancaire ou de votre téléphone.</p></form>';
 return h;}
function saveLock(v,done){if(DEMO){S.lock=v;done();return;}
 var q=v?sb.from("settings").upsert({key:"parent_lock",value:v,updated_at:new Date().toISOString()}):sb.from("settings").delete().eq("key","parent_lock");
 q.then(function(r){if(r.error)flash("lock","Erreur : "+r.error.message,true);else{S.lock=v;done();}});}
var GEAR='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.2 4.7-.1-1.2 2-1.6-2-3.4-2.4.9a8 8 0 0 0-2-1.2L15.3 4h-4l-.4 2.7a8 8 0 0 0-2 1.2l-2.4-.9-2 3.4 2 1.6a8 8 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-.9a8 8 0 0 0 2 1.2l.4 2.7h4l.4-2.7a8 8 0 0 0 2-1.2l2.4.9 2-3.4-2-1.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
var SECTIONS=[["jour","Aujourd’hui","Devoir","Aujourd’hui"],["semaine","Ma semaine","Sac","Semaine"],["equipe","Équipe","Equipe","Équipe"],["livres","Bibliothèque","Lecture","Livres"],["parcours","Mon parcours","Parcours","Parcours"]];
var FLAME='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-3 2-4.5 2-7 2 1.2 3 2.6 3 4 1-2 .5-5 0-8z" fill="#FF6B4A"/></svg>';
function ring(p,size,stroke,label,col,track,txt){var r=(size-stroke)/2,c=2*Math.PI*r;return '<span class="ring" style="width:'+size+'px;height:'+size+'px"><svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" aria-hidden="true"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" stroke="'+(track||"var(--line)")+'" stroke-width="'+stroke+'" fill="none"/><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" stroke="'+(col||"var(--child)")+'" stroke-width="'+stroke+'" fill="none" stroke-linecap="round" stroke-dasharray="'+(c*p).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 '+size/2+' '+size/2+')"/></svg><b style="font-size:'+Math.round(size/4.2)+'px'+(txt?';color:'+txt:'')+'">'+(label||Math.round(p*100)+"%")+'</b></span>';}
function banner(c,kicker,title,sub,right,withCard){
 var t=theme(c),k=card(c.id);
 var h='<section class="hero kid-hero" style="background-color:'+t.bg+';color:'+t.txt+'"><div class="hero-id">'+(withCard?insignia(gradeOf(c.id).i,t):'')+'<div><span class="over">'+kicker+'</span><h1>'+esc(title)+'</h1>'+(sub?'<p class="hsub">'+esc(sub)+'</p>':'');
 if(withCard){var g=gradeOf(c.id);h+='<div class="badges"><span class="gname">'+esc(g.name)+(g.cls?' · promotion '+esc(g.cls):'')+'</span><span>'+(g.next?'Encore '+g.left+' semaine'+(g.left>1?"s":"")+' tenue'+(g.left>1?"s":"")+' pour '+esc(g.next[0]):'Plus haut grade de l’année')+'</span></div>';}
 return h+'</div></div>'+(right?'<div class="hero-stats">'+right+'</div>':'')+'</section>';}

function topbar(v){
 var c=child(v),sec=curSection();
 var h='<header class="topbar'+(c?" kidbar":"")+'"><a class="brand" href="#accueil" aria-label="Accueil de l’Académie">'+logo(40)+'<span class="wordmark"><span>ACADÉMIE</span><b>KOTSU</b></span></a>';
 if(c){h+='<nav class="secnav" aria-label="Sections">'+(isOri(c)?ORI_SECS:SECTIONS).map(function(s){return '<a href="#'+esc(c.id)+(s[0]==="jour"?"":"/"+s[0])+'" class="sec"'+(isOri(c)&&s[0]==="jour"?' data-ori="today"':'')+' title="'+esc(s[1])+'" aria-current="'+(sec===s[0]?"page":"false")+'">'+'<span class="secpic">'+picto(s[2],30)+'</span><span class="sl">'+s[1]+'</span><span class="ss">'+s[3]+'</span></a>';}).join("")+'</nav>';}
 h+='<div class="who">';
 var cur=c||null,ct=cur?theme(cur):THEMES[themeName(null)];
 h+='<details class="pmenu'+(v==="parametres"?" gear":"")+'"'+(S.pmenu?" open":"")+'><summary aria-label="Changer de profil'+(v==="parametres"?" (Paramètres)":"")+'"><span class="av" style="background:'+ct.bg+';color:'+ct.txt+'">'+esc(cur?cur.name.charAt(0):(v==="parents"?"P":"≡"))+'</span>'+(v==="parametres"?'<span class="pm-gear">'+GEAR+'</span>':'<span class="pm-name">'+esc(cur?cur.name:v==="parents"?"Parents":v==="accueil"?"Profils":"Conseils")+'</span>')+'<span class="caret" aria-hidden="true">▾</span></summary><div class="pm-list">';
 children().forEach(function(ch){var t2=theme(ch);h+='<button class="pm-item" data-view="'+esc(ch.id)+'" aria-current="'+(v===ch.id?"page":"false")+'"><span class="av" style="background:'+t2.bg+';color:'+t2.txt+'">'+esc(ch.name.charAt(0))+'</span>'+esc(ch.name)+'</button>';});
 h+='<button class="pm-item" data-view="parents" aria-current="'+(v==="parents"?"page":"false")+'"><span class="av" style="background:#3A4250;color:#fff">P</span>Parents</button><button class="pm-item" data-view="conseils"><span class="av" style="background:#0D3B45;color:#fff">?</span>Conseils</button><button class="pm-item" data-view="parametres" aria-current="'+(v==="parametres"?"page":"false")+'"><span class="av" style="background:#E9EEF0;color:#0D3B45">'+GEAR+'</span>Paramètres</button></div></details>';
  h+='<button class="tourbtn" id="tour-btn" type="button" data-act="tour" aria-label="Aide : visite guidée de cet écran" title="Visite guidée de cet écran">'+BULB+'<span>Aide</span></button>';
 
 h+='<nav class="profiles" aria-label="Profils">';
 children().forEach(function(ch){var t=theme(ch);var on=v===ch.id;h+='<button class="prof" data-view="'+esc(ch.id)+'" aria-current="'+(on?"page":"false")+'" style="--tc:'+t.bg+';--tt:'+t.txt+'"><span class="av">'+esc(ch.name.charAt(0))+'</span><span class="pn">'+esc(ch.name)+'</span></button>';});
 var tp=THEMES[themeName(null)];
 h+='<button class="prof txt" data-view="parents" aria-current="'+(v==="parents"?"page":"false")+'" style="--tc:'+tp.bg+';--tt:'+tp.txt+'">Parents</button>';
 h+='<button class="prof txt" data-view="conseils" aria-current="'+(v==="conseils"?"page":"false")+'" style="--tc:#0D3B45;--tt:#FFFFFF">Conseils</button><button class="prof gear" data-view="parametres" aria-current="'+(v==="parametres"?"page":"false")+'" aria-label="Paramètres" title="Paramètres" style="--tc:#3A4250;--tt:#FFFFFF">'+GEAR+'</button></nav></div>';
 return h+'</header>';
}
function weeksNav(){
 if(!S.plans.length)return "";
 var h='<nav class="weeks" aria-label="Semaines">';
 var ci=curWeekIndex();var sel=weekIdx();
 var lbl=function(i){var ds=S.plans[i].data.days;var mo=ds.filter(function(d){return d.wd===1;})[0]||ds[0];return fmtDate(mo.date,{day:"numeric",month:"short"});};
 [[ci-1,"Semaine dernière"],[ci,"Cette semaine"],[ci+1,"Semaine prochaine"]].forEach(function(w){
  if(w[0]>=0&&w[0]<S.plans.length)h+='<button class="wk" data-week="'+w[0]+'" aria-pressed="'+(w[0]===sel)+'">'+w[1]+' <small>'+lbl(w[0])+'</small></button>';
  else if(w[1]==="Semaine prochaine")h+='<button class="wk" disabled>Semaine prochaine <small>bientôt</small></button>';
 });
 var others=S.plans.map(function(p,i){return i;}).filter(function(i){return i<ci-1||i>ci+1;});
 if(others.length)h+='<select class="wk" id="oldweek" aria-label="Autres semaines"><option value="">Autres semaines…</option>'+others.map(function(i){return '<option value="'+i+'"'+(i===sel?" selected":"")+'>Semaine du '+lbl(i)+'</option>';}).join("")+'</select>';
 return h+'</nav>';
}
var FOLDS=[["tipf","Conseil","tip","Conseil","Une astuce de professeur ou de livre"],["notef","Retour de professeur","note","Prof","Message reçu, version pour l’enfant"],["stampf","Sceau de l’effort","stamp","Tampon","Récompenser un vrai effort, rarement"],["senseif","Message du mentor","sensei","Parchemin","Un mot direct à un enfant ou à tous"],["missionf","Mission","addhw","Devoir","Une mission, ou une liste collée"],["idea","Idée de loisir","idea","Sortie","Sortie, lecture plaisir"],["boostf","Coup de pouce","boost","Pouce","Faire monter un enfant d’un grade"],["teamf","Défi d’équipe","team","Equipe","Une mission pour tous les enfants"]]; 
function foldForms(){FOLDS.forEach(function(f){var el=document.getElementById(f[0]);if(!el||el.parentNode.tagName==="DETAILS")return;
 var d=document.createElement("details");d.className="fold"+(f[0]==="missionf"||f[0]==="notef"||f[0]==="tipf"?" wide":"");d.setAttribute("data-fold",f[0]);
 if((S.open||{})[f[0]]||S.msg[f[2]]||(f[0]==="missionf"&&(S.bulk.items||S.msg.bulk))||(f[0]==="notef"&&S.editNote)||(f[0]==="stampf"&&S.editStamp)||(f[0]==="teamf"&&S.editTeam)||(f[0]==="boostf"&&S.confirmBoost)||(f[0]==="senseif"&&S.editSensei)||(f[0]==="tipf"&&(S.editTip||S.tipDraft)))d.open=true;
 var sm=document.createElement("summary");var inActs=!!(el.parentNode.classList&&el.parentNode.classList.contains("acts"));sm.innerHTML=(inActs?"<span class=\"fold-back\">← Retour</span>":"")+(f[3]?picto(f[3],28):"")+"<span>"+esc(f[1])+(f[4]?"<small class=\"fdesc\">"+esc(f[4])+"</small>":"")+"</span><b class=\"fplus\" aria-hidden=\"true\">+</b>";if(inActs)sm.addEventListener("click",function(){if(!d.open){S.lastFold=f[0];[].forEach.call(d.parentNode.querySelectorAll(":scope>.fold[open]"),function(o){o.open=false;});}});d.appendChild(sm);el.parentNode.insertBefore(d,el);d.appendChild(el);});actsOpen();}
function actsOpen(){[].forEach.call(document.querySelectorAll(".acts.big"),function(a){var op=a.querySelectorAll(":scope>.fold[open]");if(op.length>1){var keep=a.querySelector(':scope>.fold[open][data-fold="'+(S.lastFold||"")+'"]')||op[0];[].forEach.call(op,function(x){if(x!==keep)x.open=false;});}var o=!!a.querySelector(":scope>.fold[open]");a.classList.toggle("has-open",o);var w=a.closest(".acts-wrap");if(w)w.classList.toggle("has-open",o);});}
function renderHome(){
 var hr=new Date().getHours();
 var h=(children().some(isOri)?oriDefs():'')+'<div class="home"><div class="home-head">'+logo(72)+'<h1>'+(hr<18?"Bonjour":"Bonsoir")+' !</h1><p>Qui ouvre l’Académie ?</p></div><div class="home-grid">';
 children().forEach(function(c){var t=theme(c),k=card(c.id),mp=mprog(c.id,TODAY),left=mp.t-mp.n;
  h+='<a class="home-card" href="#'+esc(c.id)+'" style="background-color:'+t.bg+';color:'+t.txt+'">'+(isOri(c)?'<span class="hc-ori">'+oriFig(oriModel(c,TODAY),9)+'</span>':insignia(gradeOf(c.id).i,t))+'<span class="hc-txt"><b>'+esc(c.name)+'</b><small>'+(isOri(c)?'':esc(gradeOf(c.id).name)+' · ')+(mp.t?(left?left+" mission"+(left>1?"s":"")+" aujourd’hui":"Tout est fait aujourd’hui !"):"Rien de prévu aujourd’hui")+'</small></span>'+(mp.t?ring(mp.n/mp.t,56,6,mp.n+"/"+mp.t,t.acc,"rgba(255,255,255,.25)",t.txt):'')+'</a>';});
 var tw=allTips(null);var tow=tw.length?tw[weekNum()%tw.length]:null;
 if(tow)h+='</div><section class="tow"><span class="kicker acc">Conseil de la semaine</span>'+tipCard(tow,true)+'<a class="linkbtn" href="#conseils">Tous les conseils</a></section><div>';
 var tp=THEMES[themeName(null)];
 h+='</div><div class="home-more"><a class="home-small" href="#parents" style="--tc:'+tp.bg+'"><span class="av" style="background:'+tp.bg+';color:#fff">P</span>Parents</a></div></div>';
 return h;}
function hardOf(cid,plan){var out=[];if(!plan)return out;var ch=plan.data.children[cid];if(!ch||!ch.blocks)return out;Object.keys(ch.blocks).sort().forEach(function(d){ch.blocks[d].forEach(function(b){if(b.id&&S.diff[b.id]>=4&&S.done[b.id])out.push({l:b.l,date:d,n:S.diff[b.id]});});});return out;}
function pendingExtras(cid,date){
 var seen={};
 blocksOf(cid,date).forEach(function(b){if(b.x){var e=extraOfBlock(cid,date,b);if(e)seen[String(e.id)]=1;}});
 return xFor(cid).filter(function(e){return e.kind!=="rev"&&xDoDay(e)===date&&!seen[String(e.id)];});}
var NOTE_SRC=[["mail","E-mail"],["reunion","Réunion"],["bulletin","Bulletin"],["oral","À l’oral"],["cahier","Carnet de liaison"],["autre","Autre"]];
var NOTE_TONE=[["positif","Encouragement"],["mixte","Encouragement et points à travailler"],["travail","Point à travailler"]];
function notesFor(cid,sharedOnly){return S.notes.filter(function(n){return (n.child===cid||n.child==="tous")&&(!sharedOnly||n.shared);}).sort(function(a,b){return (a.date||"")<(b.date||"")?1:-1;});}
function weekKey(){var d=new Date(TODAY+"T12:00:00");var wd=(d.getDay()+6)%7;return addDays(TODAY,-wd);}
function goalId(n){return "goal|"+n.id+"|"+weekKey();}
function noteLabel(list,v){var x=list.filter(function(z){return z[0]===v;})[0];return x?x[1]:"";}
function kidNoteHtml(n){
 var h='<article class="tnote tone-'+esc(n.tone||"mixte")+'"><header><b>'+esc(n.subject||"Professeur")+'</b>'+(n.teacher?' · '+esc(n.teacher):'')+'<small>'+esc(fmtDate(n.date||TODAY,{day:"numeric",month:"long"}))+'</small></header>';
 if(n.kid_strengths)h+='<div class="tn-part good"><em>Ce que ton professeur apprécie chez toi</em><p>'+esc(n.kid_strengths)+'</p></div>';
 if(n.kid_expect)h+='<div class="tn-part expect"><em>Ce qu’il attend de toi</em><p>'+esc(n.kid_expect)+'</p></div>';
 if(n.kid_next)h+='<div class="tn-part next"><em>Ce qui peut changer</em><p>'+esc(n.kid_next)+'</p></div>';
 return h+'</article>';}
function goalHtml(n,compact){var gid=goalId(n),ok=!!S.done[gid];
 return '<div class="goal'+(ok?" ok":"")+'"><span class="g-txt"><em>Mon objectif'+(n.subject?' · '+esc(n.subject):'')+'</em><b>'+esc(n.goal)+'</b></span><button class="g-btn" data-id="'+esc(gid)+'" aria-pressed="'+ok+'">'+(ok?"Tenu cette semaine ✓":"Cette semaine, je l’ai tenu")+'</button></div>';}
function activeGoals(cid){return notesFor(cid,true).filter(function(n){return n.goal&&n.goal_active!==false;});}
function noteForm(){
 var n=S.editNote?S.notes.filter(function(x){return String(x.id)===String(S.editNote);})[0]||{}:{};
 var opt=function(list,v){return list.map(function(o){return '<option value="'+o[0]+'"'+(o[0]===v?" selected":"")+'>'+o[1]+'</option>';}).join("");};
 var h='<form class="card f notef" id="notef"><h2>'+(S.editNote?"Modifier le retour":"Nouveau retour de professeur")+'</h2>';
 h+='<div class="cols three"><label for="n-child">Enfant<select id="n-child">'+children().map(function(c){return '<option value="'+esc(c.id)+'"'+(n.child===c.id?" selected":"")+'>'+esc(c.name)+'</option>';}).join("")+'<option value="tous"'+(n.child==="tous"?" selected":"")+'>Tous</option></select></label>';
 h+='<label for="n-date">Date<input id="n-date" type="date" value="'+esc(n.date||TODAY)+'"></label><label for="n-src">Reçu par<select id="n-src">'+opt(NOTE_SRC,n.source||"mail")+'</select></label></div>';
 h+='<div class="cols three"><label for="n-subj">Matière<input id="n-subj" type="text" value="'+esc(n.subject||"")+'" placeholder="ex. EPS"></label><label for="n-teacher">Professeur (facultatif)<input id="n-teacher" type="text" value="'+esc(n.teacher||"")+'" placeholder="ex. M. X."></label><label for="n-tone">Type<select id="n-tone">'+opt(NOTE_TONE,n.tone||"mixte")+'</select></label></div>';
 h+='<label for="n-orig">Message d’origine (privé : seuls les parents le voient)<textarea id="n-orig" placeholder="Collez ici le message du professeur. Évitez les noms d’autres élèves : écrivez « un camarade ».">'+esc(n.original||"")+'</textarea></label>';
 h+='<fieldset class="kidver"><legend>Version pour l’enfant</legend><p class="det">Trois phrases simples et bienveillantes. Laissez vide ce qui ne s’applique pas.</p>';
 h+='<label for="n-good">Ce que le professeur apprécie chez lui/elle<textarea id="n-good" rows="2">'+esc(n.kid_strengths||"")+'</textarea></label>';
 h+='<label for="n-expect">Ce qu’il attend<textarea id="n-expect" rows="2">'+esc(n.kid_expect||"")+'</textarea></label>';
 h+='<label for="n-next">Ce qui peut changer (facultatif)<textarea id="n-next" rows="2">'+esc(n.kid_next||"")+'</textarea></label>';
 h+='<label for="n-goal">Objectif à suivre chaque semaine (facultatif)<input id="n-goal" type="text" value="'+esc(n.goal||"")+'" placeholder="ex. Commencer dès le goûter"></label>';
 h+='<label class="chkline"><input type="checkbox" id="n-shared"'+(n.shared?" checked":"")+'> Montrer la version pour l’enfant (et l’objectif) dans son profil</label>';
 if(S.editNote)h+='<label class="chkline"><input type="checkbox" id="n-goalon"'+(n.goal_active!==false?" checked":"")+'> Objectif toujours en cours</label>';
 h+='</fieldset><div class="btnrow"><button class="btn" type="submit">'+(S.editNote?"Enregistrer les modifications":"Enregistrer le retour")+'</button>'+(S.editNote?'<button class="btn sec" type="button" data-act="note-cancel">Annuler</button>':'')+'</div>'+msgHtml("note")+(S.notesMissing&&!DEMO?'<p class="msg err">Exécutez d’abord le bloc SQL « v0.10.0 » dans Supabase.</p>':'')+'</form>';
 return h;}
function renderNotesParents(){
 var h='<section class="card wide notes-card"><div class="ftitle">'+picto("Prof",36)+'<h2>Retours des professeurs</h2></div><p class="det">Le message d’origine reste privé. L’enfant ne voit que la version pour lui, et seulement si vous cochez « Montrer ».</p>';
 if(!S.notes.length)h+='<p class="none">Aucun retour pour le moment.</p>';
 children().forEach(function(c){var ns=notesFor(c.id).filter(function(n){return n.child===c.id||n.child==="tous";});if(!ns.length)return;
  var row=function(n){var gid=goalId(n);
   return openLine("n"+n.id,'<b>'+esc(n.subject||"—")+(n.teacher?' · '+esc(n.teacher):'')+'</b><small>'+esc(fmtDate(n.date||TODAY))+' · '+(n.shared?"visible par l’enfant":"privé")+'</small>','<div class="nr-txt"><small>'+esc(noteLabel(NOTE_SRC,n.source))+' · '+esc(noteLabel(NOTE_TONE,n.tone))+'</small><span class="nr-flag '+(n.shared?"on":"off")+'">'+(n.shared?"Visible par l’enfant":"Privé")+'</span>'+(n.kid_strengths||n.kid_expect?'<p>'+esc([n.kid_strengths,n.kid_expect].filter(Boolean).join(" · "))+'</p>':'<p class="none">Pas encore de version pour l’enfant.</p>')+(n.goal?'<small class="nr-goal">Objectif : '+esc(n.goal)+(n.goal_active===false?" (terminé)":S.done[gid]?" · tenu cette semaine ✓":" · pas encore coché cette semaine")+'</small>':'')+(n.original?'<details class="orig"><summary>Message d’origine</summary><p>'+esc(n.original)+'</p></details>':'')+'</div>','<button class="btn sec mini" data-editnote="'+esc(n.id)+'">Modifier</button><button class="btn sec mini" data-note2tip="'+esc(n.id)+'">En faire un conseil</button>','<button class="linkbtn del" data-delnote="'+esc(n.id)+'">Supprimer ce retour</button>');};
  h+='<div class="nk"><h3>'+esc(c.name)+' <small class="cnt">('+ns.length+')</small></h3>'+ns.slice(0,3).map(row).join("")+(ns.length>3?'<details class="more-notes"'+(S.open&&S.open["nk-"+c.id]?" open":"")+' data-more="nk-'+esc(c.id)+'"><summary>Voir les '+(ns.length-3)+' autre'+(ns.length-3>1?"s":"")+' retour'+(ns.length-3>1?"s":"")+'</summary>'+ns.slice(3).map(row).join("")+'</details>':'')+'</div>';});
 return h+parentTipFor("notes",weekNum())+'</section>';}
function ideaCpForm(x,c){var nm=c?c.name:"l’enfant";
 return '<form class="pi-form" data-ideaform="'+esc(x.id)+'"><p class="det">Votre version vaut directement : '+esc(nm)+' verra son idée d’origine et la vôtre, sans avoir à l’accepter.</p><label>Titre<input name="title" type="text" required maxlength="120" value="'+esc(x.title)+'"></label><label>Précisions<input name="detail" type="text" maxlength="200" value="'+esc(x.detail||"")+'"></label><label>Date<input name="date" type="date" value="'+esc(x.date||"")+'"></label><label>Un mot pour '+esc(nm)+' (facultatif)<input name="note" type="text" maxlength="200" placeholder="ex. Plutôt dimanche : samedi, il y a le match."></label><div class="pi-act"><button class="btn mini" type="submit">Valider ma version</button><button class="btn sec mini" type="button" data-ideaeditno="1">Annuler</button></div></form>';}
function ideaSum(t,d,dt){return [t,d,dt?fmtDate(dt):""].filter(Boolean).join(" · ");}
function kidIdeaBlock(c){
 var h='<div class="kid-idea">';
 var mine=S.ideas.filter(function(x){return x.proposed_by===c.id&&!isMis(x);}).slice(-4).reverse();
 var cp=mine.some(function(x){return ideaOk(x)&&x.original;});
 if(mine.length)h+='<details class="ki-mine"'+((S.kiOpen===undefined?cp:S.kiOpen)?" open":"")+'><summary class="ki-title">Mes propositions ('+mine.length+')</summary>'+mine.map(function(x){var st=ideaOk(x)?["ok","Acceptée"+(x.date?" pour le "+fmtDate(x.date):"")]:x.status==="non"?["non","Pas cette fois"]:["wait","En attente de réponse"];
  var o=ideaOk(x)&&x.original;if(o)st=["cp","Contre-proposition du mentor"];
  return '<div class="ki-row'+(o?' cp':'')+'"><span>'+esc(x.title)+'</span><b class="ki-st '+st[0]+'">'+esc(st[1])+'</b></div>'+(o?'<div class="ki-cp"><small><b>Ton idée :</b> '+esc(ideaSum(o.title,o.detail,o.date))+'</small><small><b>Version du mentor :</b> '+esc(ideaSum(x.title,x.detail,x.date))+'</small>'+(x.mentor_note?'<p class="ki-note">« '+esc(x.mentor_note)+' »</p>':'')+'</div>':ideaOk(x)&&x.mentor_note?'<div class="ki-cp"><p class="ki-note">« '+esc(x.mentor_note)+' »</p></div>':'');}).join("")+'</details>';
 if(S.ideaOpen){
  h+='<form class="f kid-idea-form" id="kidideaf" data-child="'+esc(c.id)+'"><label for="ki-kind">Type<select id="ki-kind">'+IDEA_KINDS.map(function(k){return '<option value="'+k[0]+'">'+k[1]+'</option>';}).join("")+'</select></label>';
  h+='<label for="ki-title">Mon idée<input id="ki-title" type="text" required placeholder="ex. Aller au cinéma voir…"></label>';
  h+='<label for="ki-detail">Pourquoi / détails (facultatif)<input id="ki-detail" type="text" placeholder="ex. avec mes cousins, samedi après-midi"></label>';
  h+='<label for="ki-date">Date souhaitée (facultatif)<input id="ki-date" type="date"></label>';
  h+='<div class="btnrow"><button class="btn" type="submit">Envoyer à mes parents</button><button class="btn sec" type="button" data-act="kidea-close">Annuler</button></div>'+msgHtml("kidea")+'</form>';
 } else h+='<button class="btn sec" type="button" data-act="kidea-open">Proposer une idée</button>';
 return h+'</div>';}
/* --- 0.38.0 : l'enfant propose une mission (ou une liste), un parent valide --- */
function misKid(c){
 var mine=S.ideas.filter(function(x){return isMis(x)&&x.proposed_by===c.id;}),wait=mine.filter(function(x){return x.status==="proposee";}).sort(function(a,b){return (a.date||"")<(b.date||"")?-1:1;}),
  rep=mine.filter(function(x){return x.status!=="proposee"&&(!x.date||x.date>=addDays(TODAY,-3));}).slice(-8).reverse(),M=S.mis||{};
 var row=function(x){var ok=ideaOk(x),o=ok&&x.original,st=o?["cp","Acceptée, modifiée"]:ok?["ok","Acceptée"]:x.status==="non"?["non","Pas cette fois"]:["wait","En attente"];
  return '<div class="ki-row mis-row"><span><b>'+esc(x.detail||misLab(misK(x)))+'</b><small>'+esc(x.date?fmtDate(x.date):"")+' · '+esc(x.title)+'</small></span><b class="ki-st '+st[0]+'">'+st[1]+'</b></div>'+(x.status==="proposee"?'<button type="button" class="linkbtn mis-ret" data-misdel="'+esc(x.id)+'" aria-label="Retirer : '+esc(x.title)+'">Retirer</button>':'')+(o?'<div class="ki-cp"><small><b>Ta proposition :</b> '+esc(ideaSum(o.title,o.detail,o.date))+'</small></div>':'')+(x.mentor_note?'<p class="ki-note">« '+esc(x.mentor_note)+' »</p>':'');};
 var h='<section class="card side-card mis-card" id="mis"><h2>Ajouter à mon planning</h2>';
 if(!M.open)h+='<p class="det">Un devoir ou une révision qui n’est pas dans ton planning ? Propose-le : un parent valide, puis il apparaît dans ta journée.</p><button class="btn" type="button" data-act="mis-open">Proposer une mission</button>';
 else{
  h+='<div class="mtabs" role="tablist" aria-label="Façon de proposer">'+[["one","Une mission"],["list","Coller une liste"]].map(function(t){var on=(M.tab||"one")===t[0];return '<button type="button" role="tab" class="btn mtab'+(on?"":" sec")+'" aria-selected="'+on+'" data-mistab="'+t[0]+'">'+t[1]+'</button>';}).join("")+'</div>';
  if((M.tab||"one")==="one")h+='<form class="f" id="misf" data-child="'+esc(c.id)+'"><label for="mi-kind">Type<select id="mi-kind">'+misOpts("dev")+'</select></label><label for="mi-date">Jour où je la fais (évaluation : jour de l’épreuve)<input id="mi-date" type="date" required min="'+TODAY+'" value="'+addDays(TODAY,1)+'"></label><label for="mi-subj">Matière<input id="mi-subj" type="text" maxlength="80" placeholder="ex. Droit"></label><label for="mi-text">Ce que je dois faire<textarea id="mi-text" required maxlength="600" placeholder="ex. Fiche du chapitre 2 (60 min)"></textarea></label><div class="btnrow"><button class="btn" type="submit">Envoyer à mes parents</button><button class="btn sec" type="button" data-act="mis-close">Annuler</button></div></form>';
  else{h+='<form class="f" id="misl" data-child="'+esc(c.id)+'"><p class="det">Une ligne par mission : la date, la matière, puis la consigne. La date est le jour où tu la fais.</p><label for="ml-text">Ma liste<textarea id="ml-text" style="min-height:160px" placeholder="samedi 26/12 ; Maths : Chapitre 2, exercices (60 min)&#10;dimanche 27/12 ; Droit : Fiche du chapitre 1 (90 min)">'+esc(M.text||"")+'</textarea></label><div class="btnrow"><button class="btn'+(M.items&&M.items.length?" sec":"")+'" type="submit">Voir l’aperçu</button><button class="btn sec" type="button" data-act="mis-close">Annuler</button></div>';
   if(M.items){h+=M.items.length?'<ul class="mis-prev">'+M.items.map(function(it){return '<li><b>'+esc(fmtDate(it.due))+' · '+esc(it.subject||misLab(it.kind))+'</b><small>'+esc(misLab(it.kind))+' · '+esc(it.text)+'</small></li>';}).join("")+'</ul>':'<p class="msg err">Aucune mission reconnue : commence chaque ligne par une date (ex. « lundi 04/01 »).</p>';
    if(M.bad.length)h+='<div class="bulk-bad" role="status"><b>'+(M.bad.length>1?M.bad.length+" lignes ne seront pas envoyées":"Une ligne ne sera pas envoyée")+'</b><ul>'+M.bad.map(function(b){return '<li>« '+esc(b.l)+' » : '+esc(b.why)+'</li>';}).join("")+'</ul></div>';
    if(M.items.length)h+='<button class="btn" type="button" data-act="mis-send"'+(M.busy?" disabled":"")+'>Envoyer '+M.items.length+' mission'+(M.items.length>1?"s":"")+' à mes parents</button>';}
   h+='</form>';}
 }
 h+=msgHtml("mis");
 if(wait.length)h+=moreBox("mis-w-"+c.id,"ki-mine mis-l","En attente ("+wait.length+")",wait.map(row).join(""));
 if(rep.length)h+=moreBox("mis-r-"+c.id,"ki-mine mis-l","Réponses de tes parents ("+rep.length+")",rep.map(row).join(""));
 return h+'</section>';}
function misSend(cid,items,bk){
 if(S.mis.busy||!items.length)return;var err=function(t){S.mis.busy=false;flash("mis",t,true);};
 var rows=items.map(function(it){return {child:cid,proposed_by:cid,status:"proposee",kind:"mission-"+it.kind,title:it.text,detail:it.subject||null,date:it.due};});
 var ok=function(l){S.ideas=S.ideas.concat(l);brDel(bk);S.mis=null;flash("mis",(l.length>1?l.length+" missions envoyées":"Mission envoyée")+" à tes parents. "+(l.length>1?"Elles apparaîtront":"Elle apparaîtra")+" dans ton planning quand un parent aura accepté.");};
 if(DEMO){ok(rows.map(function(r,i){r.id="demo-m"+Date.now()+i;return r;}));return;}
 if(S.offline||!navigator.onLine){err("Pas de réseau : ton texte est gardé. Réessaie quand le réseau sera revenu.");return;}
 S.mis.busy=true;
 sb.from("ideas").insert(rows).select().then(function(r){if(r.error)err("Pas envoyé : "+(netErr(r.error.message)?"pas de réseau, réessaie dans un moment.":r.error.message));else ok(r.data);},function(){err("Pas envoyé : pas de réseau, réessaie dans un moment.");});}
function misParents(){
 var p=misPend();if(!p.length&&!S.msg.misp)return "";
 var h='<section class="card mis-par"><div class="ftitle">'+picto("Devoir",36)+'<h2>Missions proposées</h2></div>'+(p.length?'<p class="det">Rien n’entre dans le planning avant votre accord.</p>':'')+msgHtml("misp");
 children().forEach(function(c){var l=p.filter(function(x){return x.child===c.id;});if(!l.length)return;
  h+='<div class="pend-ideas" data-misk="'+esc(c.id)+'"><p class="ki-title">'+esc(c.name)+' : '+l.length+' à valider</p>'+(l.length>1?'<button type="button" class="btn mis-all" data-misall="'+esc(c.id)+'">Tout accepter ('+l.length+')</button>':'')+l.map(function(x){var k=misK(x),old=x.date<TODAY;
   return '<div class="pi-row"><span><b>'+esc((x.detail?x.detail+" : ":"")+x.title)+'</b><small>'+esc(misLab(k))+' · '+(k==="rev"?"épreuve le ":"à faire le ")+esc(fmtDate(x.date,{weekday:"long",day:"numeric",month:"long"}))+'</small>'+(old?'<small class="mis-old">Jour déjà passé : touchez « Modifier » pour choisir une autre date.</small>':'')+'</span>'
    +(String(S.misEdit)===String(x.id)?'<form class="pi-form" data-misform="'+esc(x.id)+'"><label>Matière<input name="detail" type="text" maxlength="80" value="'+esc(x.detail||"")+'"></label><label>Consigne<textarea name="title" required maxlength="600" rows="3">'+esc(x.title)+'</textarea></label><label>Type<select name="kind">'+misOpts(k)+'</select></label><label>Jour où la faire (évaluation : jour de l’épreuve)<input name="date" type="date" required min="'+TODAY+'" value="'+esc(x.date)+'"></label><label>Un mot pour '+esc(c.name)+' (facultatif)<input name="note" type="text" maxlength="200"></label><div class="pi-act"><button class="btn mini" type="submit">Accepter ma version</button><button class="btn sec mini" type="button" data-misedit="">Annuler</button></div></form>'
     :'<div class="pi-act">'+(old?'':'<button type="button" class="btn mini coral" data-misok="'+esc(x.id)+'">Accepter</button>')+'<button type="button" class="btn sec mini" data-misedit="'+esc(x.id)+'">Modifier</button><button type="button" class="btn sec mini" data-misno="'+esc(x.id)+'">Refuser</button></div>')+'</div>';}).join("")+'</div>';});
 return h+'</section>';}
/* Accepter : la base ne rend que les lignes encore « proposee », donc deux parents (ou deux touchers) ne créent jamais la mission deux fois. */
function misAccept(ids,upd){
 if(S.misBusy||!ids.length)return;var err=function(t){S.misBusy=false;flash("misp",t,true);};
 var set={status:"ok"},k;for(k in upd||{})set[k]=upd[k];
 var toX=function(x){var r=misK(x)==="rev";return {child:x.child,due:r?x.date:addDays(x.date,1),subject:x.detail||null,text:x.title,kind:misK(x)};};
 var fin=function(rows,xs){S.misBusy=false;S.misEdit=null;ids.forEach(function(i){brDel("m:"+i);});var by={};rows.forEach(function(x){by[x.id]=x;});S.ideas=S.ideas.map(function(x){return by[x.id]||x;});S.extras=S.extras.concat(xs);
  flash("misp",(rows.length>1?rows.length+" missions acceptées. Elles seront placées":"Mission acceptée. Elle sera placée")+" dans le planning à la prochaine synchronisation.");};
 if(DEMO){var rs=S.ideas.filter(function(x){return ids.indexOf(String(x.id))>=0&&x.status==="proposee";}).map(function(x){var n=jcopy(x);for(var j in set)n[j]=set[j];return n;});fin(rs,rs.map(function(x,i){var e=toX(x);e.id="demo-x"+Date.now()+i;return e;}));return;}
 if(S.offline||!navigator.onLine){err("Pas de réseau : réessayez quand il sera revenu.");return;}
 S.misBusy=true;
 var back=function(e){var old=ids.map(function(i){return S.ideas.filter(function(x){return String(x.id)===i;})[0];}).filter(Boolean),n=old.length,ko=0,done=function(r){if(!r||r.error)ko++;if(--n)return;err("Mission non ajoutée : "+(netErr(e)?"pas de réseau, réessayez dans un moment.":e)+(ko?" Vérifiez la liste « Missions ajoutées » avant de recommencer.":""));};
  old.forEach(function(x){sb.from("ideas").update({status:"proposee",kind:x.kind,title:x.title,detail:x.detail,date:x.date,original:x.original||null,mentor_note:x.mentor_note||null}).eq("id",x.id).then(done,function(){done(null);});});};
 sb.from("ideas").update(set).in("id",ids).eq("status","proposee").select().then(function(r){
  if(r.error){err("Erreur : "+(netErr(r.error.message)?"pas de réseau, réessayez dans un moment.":r.error.message));return;}
  if(!r.data.length){S.misBusy=false;S.misEdit=null;flash("misp","Déjà traitée sur un autre appareil.");loadAll();return;}
  sb.from("extras").insert(r.data.map(toX)).select().then(function(q){if(q.error)back(q.error.message);else fin(r.data,q.data);},function(){back("Failed to fetch");});
 },function(){err("Pas de réseau : réessayez dans un moment.");});}
var METHODS=[["relu","Relu le cours"],["fiche","Fait une fiche"],["exos","Refait des exercices"],["interro","Me suis fait interroger"],["cartes","Cartes mémoire"],["explique","Expliqué à quelqu’un"],["schema","Fait un schéma"]];
var METH_KINDS={rev:1,app:1};
var MINS=[10,20,30,45,60];
function methLabel(k){var x=METHODS.filter(function(m){return m[0]===k;})[0];return x?x[1]:k;}
function methSummary(id){var v=S.meth[id];if(!v)return "";return v.m.map(methLabel).join(", ")+(v.min?" · "+v.min+" min":"");}
function methRow(id,cta){var v=S.meth[id]||{m:[],min:null};
 return '<div class="methrow" data-mfor="'+esc(id)+'"><span class="rr-q">Comment as-tu travaillé ?</span><div class="m-chips">'+METHODS.map(function(m){return '<button type="button" class="mchip" data-mtog="'+m[0]+'" aria-pressed="'+(v.m.indexOf(m[0])>=0)+'">'+m[1]+'</button>';}).join("")+'</div><span class="rr-q small">Combien de temps, à peu près ?</span><div class="m-chips">'+MINS.map(function(n){return '<button type="button" class="mchip t" data-mmin="'+n+'" aria-pressed="'+(v.min===n)+'">'+n+' min</button>';}).join("")+'</div><div class="btnrow"><button class="btn mini" data-msave="'+esc(id)+'">'+(cta||"Valider")+'</button><button class="linkbtn" data-mskip="'+esc(id)+'">Passer</button></div></div>';}
function saveMeth(id,v){S.meth[id]=v;
 if(DEMO){lsSet("planning-demo-meth",JSON.stringify(S.meth));return;}
 sb.from("checks").upsert({id:id,done:true,method:v.m.join(",")||null,minutes:v.min||null,updated_at:new Date().toISOString()}).then(function(r){if(r.error){S.methMissing=true;flash("global","Méthode non enregistrée : un parent doit exécuter le bloc SQL « v0.11.0 » dans Supabase.",true);}});}
function blockById(cid,id){var f=null;blocksOf(cid,S.day).forEach(function(x){if(x.id===id)f=x;});return f;}
function lastRevMethods(cid){var out=[];Object.keys(S.meth).forEach(function(id){if(id.indexOf(cid+"|")===0&&id.indexOf("|rev|")>0)out.push({id:id,v:S.meth[id]});});return out.sort(function(a,b){return a.id<b.id?1:-1;}).slice(0,3);}
function methStats(cid,plan){var cnt={},tot=0,mins=0;if(!plan)return null;var ch=plan.data.children[cid];if(!ch||!ch.blocks)return null;
 Object.keys(ch.blocks).forEach(function(d){ch.blocks[d].forEach(function(b){var v=b.id&&S.meth[b.id];if(!v)return;tot++;mins+=v.min||0;v.m.forEach(function(k){cnt[k]=(cnt[k]||0)+1;});});});
 return tot?{cnt:cnt,tot:tot,mins:mins}:null;}
function allTips(cid){
 var fam=S.tips.filter(function(t){return t.active!==false&&t.child!=="parents"&&(!cid||!t.child||t.child==="tous"||t.child===cid);}).map(function(t){return {id:t.id,title:t.title,body:t.body,moments:(t.moments||"general").split(","),src:t.source_type||"famille",from:t.source||"",subject:t.subject||"",fam:true};});
 var def=TIPS.map(function(t,i){return {id:"d"+i,title:t[0],body:t[1],moments:t[2].split(","),src:"academie",from:"",subject:""};});
 return fam.concat(def);}
function tipFor(cid,kind,salt){var list=allTips(cid).filter(function(t){return t.moments.indexOf(kind)>=0;});if(!list.length)return null;
 var famL=list.filter(function(t){return t.fam;});var pool=famL.length&&((salt||0)%2===0)?famL:list;
 return pool[Math.abs(salt||0)%pool.length];}
function tipSrcLabel(t){if(t.src==="academie")return "Conseil de l’Académie";var l=(TIP_SRC.filter(function(x){return x[0]===t.src;})[0]||["","Conseil"])[1];return t.from?(t.src==="prof"?"Conseil de "+t.from:t.src==="livre"?"D’après « "+t.from+" »":l+" · "+t.from):l;}
function tipCard(t,small){return '<article class="tip'+(small?" small":"")+' src-'+esc(t.src)+'"><span class="tip-src">'+esc(tipSrcLabel(t))+(t.subject?' · '+esc(t.subject):'')+'</span><h3>'+esc(t.title)+'</h3><p>'+esc(t.body)+'</p></article>';}
function parentTips(){
 var fam=S.tips.filter(function(t){return t.active!==false&&t.child==="parents";}).map(function(t){return {id:t.id,title:t.title,body:t.body,moments:(t.moments||"general").split(","),src:t.source_type||"famille",from:t.source||"",subject:t.subject||"",fam:true};});
 var def=PARENT_TIPS.map(function(t,i){return {id:"p"+i,title:t[0],body:t[1],moments:t[2].split(","),src:"livre",from:t[3],subject:""};});
 return fam.concat(def);}
function parentTipFor(ctx,salt){var l=parentTips().filter(function(t){return t.moments.indexOf(ctx)>=0;});if(!l.length)return "";var t=l[Math.abs(salt)%l.length];
 return '<details class="ptip"><summary><span class="tip-src">Conseil pour vous · '+esc(tipSrcLabel(t))+'</span><b>'+esc(t.title)+'</b></summary><span>'+esc(t.body)+'</span></details>';}
function renderParentTips(){var l=parentTips();var w=weekNum();var cur=l[w%l.length];
 return '<section class="card wide ptips-card"><div class="ftitle">'+picto("Conseil",36)+'<h2>Conseils pour les parents</h2></div><p class="det">Seulement ici : les enfants ne les voient pas.</p>'+tipCard(cur)+'<details class="ptips-all"><summary>Voir les '+l.length+' conseils</summary><div class="tips-grid">'+l.map(function(t){return tipCard(t,true);}).join("")+'</div></details></section>';}
/* ------------------------------------------------------------ bilan du dimanche (0.15) */
var BCAT=[["ecole","Devoirs et leçons"],["rev","Révisions"],["lec","Lecture"],["maison","Maison"]];
var BKIND={dev:"ecole",app:"ecole",rel:"ecole",rev:"rev",lec:"lec",cor:"maison",ran:"maison",org:"maison"};
var SUNDAY=[["sync","Lancer « Synchro planning » et vérifier la semaine prochaine"],["evals","Regarder les évaluations à venir avec chaque enfant"],["ideas","Valider les idées et les missions proposées par les enfants"],["goal","Choisir avec chaque enfant un objectif pour la semaine"],["sacs","Préparer les sacs, l’agenda et le matériel"]];
function bilanKid(c,plan){
 var lastD=plan.data.days[plan.data.days.length-1].date;var lim=lastD<=TODAY?lastD:addDays(TODAY,-1);
 var days=plan.data.days.filter(function(d){return d.date<=lim;});
 var cat={};BCAT.forEach(function(x){cat[x[0]]={n:0,t:0};});var miss=[],all={n:0,t:0};
 days.forEach(function(d){blocksOf(c.id,d.date).forEach(function(b){var k=BKIND[b.k];if(!k)return;var ids=[];
  if(b.k==="rel"){if(b.rel){subs(b.rel.today).forEach(function(x){ids.push(b.rel.idp+"|t|"+x);});subs(b.rel.tomorrow).forEach(function(x){ids.push(b.rel.idp+"|d|"+x);});}}
  else if(b.id)ids.push(b.id);
  ids.forEach(function(i){var ok=!!S.done[i];cat[k].t++;all.t++;if(ok){cat[k].n++;all.n++;}});
  if(b.k!=="rel"&&b.id&&k!=="maison"&&!S.done[b.id])miss.push({l:b.l,date:d.date});});});
 var first=plan.data.days[0].date,last=plan.data.days[plan.data.days.length-1].date;
 var inW=function(x){return x&&x>=first&&x<=last;};
 var st=stampsFor(c.id).filter(function(x){return inW(x.date||String(x.created_at||"").slice(0,10));});
 var bk=booksFor(c.id).filter(function(x){return inW(x.finished);});
 var goals=activeGoals(c.id).map(function(n){return {n:n,ok:!!S.done["goal|"+n.id+"|"+first]};});
 var np=S.plans[S.plans.indexOf(plan)+1]||null,ev=[];
 var nf=addDays(last,1),nl=addDays(last,7);
 var seen={};S.plans.forEach(function(p){var ch=p.data.children[c.id]||{};(ch.evals||[]).concat(ch.evals_ed||[]).forEach(function(e){if(e[0]>=nf&&e[0]<=nl&&!seen[e[0]+e[1]]){seen[e[0]+e[1]]=1;ev.push(e);}});});
 S.extras.forEach(function(e){if((e.child===c.id||e.child==="tous")&&e.kind==="rev"&&e.due>=nf&&e.due<=nl)ev.push([e.due,(e.subject?e.subject+" : ":"")+e.text]);});
 ev.sort(function(a,b){return a[0]<b[0]?-1:1;});
 return {all:all,cat:cat,miss:miss,hard:hardOf(c.id,plan).filter(function(m){return m.date<=lim;}),meth:methStats(c.id,plan),st:st,bk:bk,goals:goals,ev:ev,next:np?weekProg(c.id,np).t:null};}
function bilanTalk(c,b,future,partial){var out=[],p=pct(b.all);if(future)return out;
 if(b.st.length)out.push("Féliciter "+c.name+" pour ses efforts : "+b.st.length+" sceau"+(b.st.length>1?"x":"")+" cette semaine.");
 else if(b.all.t&&p>=85)out.push("Féliciter "+c.name+" pour sa régularité ("+p+" % des missions faites).");
 if(!partial&&b.all.t&&p<70)out.push("Seulement "+p+" % des missions faites : qu’est-ce qui a coincé ? Trop de choses le même soir, fatigue, oubli ?");
 if(b.hard.length)out.push("Reprendre ensemble « "+b.hard[0].l+" », notée difficile.");
 if(b.meth&&b.meth.cnt.relu&&b.meth.cnt.relu>=b.meth.tot*0.6)out.push("Les révisions sont surtout de la relecture : proposer de se tester (feuille blanche, questions).");
 if(b.ev.length)out.push("Préparer "+(b.ev.length>1?"les "+b.ev.length+" évaluations":"l’évaluation")+" de la semaine prochaine : "+b.ev.slice(0,2).map(function(e){return e[1].split(" : ")[0]+" ("+fmtDate(e[0],{weekday:"long"})+")";}).join(", ")+".");
 var g=b.goals.filter(function(x){return !x.ok;})[0];if(g)out.push("Faire le point sur l’objectif « "+g.n.goal+" ».");
 return out.slice(0,4);}
function renderBilan(){
 var plan=planOf(S.day);var tp=THEMES[themeName(null)];
 if(!plan)return '<div class="card"><p>Aucun planning pour cette semaine.</p></div>';
 var first=plan.data.days[0].date,last=plan.data.days[plan.data.days.length-1].date,cur=first<=TODAY&&TODAY<=last,partial=cur&&TODAY!==last;
 var data=children().map(function(c){return [c,bilanKid(c,plan)];});
 var tot={n:0,t:0},nst=0,nbk=0;data.forEach(function(x){tot.n+=x[1].all.n;tot.t+=x[1].all.t;nst+=x[1].st.length;nbk+=x[1].bk.length;});
 var h='<section class="hero bilan-hero" style="background-color:'+tp.bg+';color:'+tp.txt+'"><div class="hero-id"><div><span class="over">Bilan de la semaine'+(partial?" · jusqu’à hier soir":"")+'</span><h1>'+esc(plan.data.title.replace(/^Du /,"Semaine du "))+'</h1></div></div><div class="hero-stats parents"><div><b>'+pct(tot)+' %</b><small>missions faites</small></div><div><b>'+nst+'</b><small>sceau'+(nst>1?"x":"")+'</small></div><div><b>'+nbk+'</b><small>livre'+(nbk>1?"s":"")+' fini'+(nbk>1?"s":"")+'</small></div></div></section>';
 h+='<div class="bilan-bar noprint"><a class="btn sec mini" href="#parents">← Parents</a><button class="btn sec mini" type="button" data-act="print">Imprimer</button></div>';
 h+='<div class="noprint">'+weeksNav()+'</div>';
 if(first>TODAY)h+='<p class="det">Cette semaine n’a pas encore commencé : le bilan se remplira au fil des jours.</p>';
 h+='<div class="bilan-grid">';
 data.forEach(function(x){var c=x[0],b=x[1],t=theme(c);
  h+='<section class="card bilan-kid" style="--child:'+t.bg+'"><div class="bk-head">'+ring(b.all.t?b.all.n/b.all.t:0,64,8,pct(b.all)+"%")+'<div><h2>'+esc(c.name)+'</h2><small>'+b.all.n+' mission'+(b.all.n>1?"s":"")+' faite'+(b.all.n>1?"s":"")+' sur '+b.all.t+(partial?" jusqu’à hier":"")+'</small></div></div>';
  h+='<div class="bk-cats">'+BCAT.filter(function(k){return b.cat[k[0]].t;}).map(function(k){var v=b.cat[k[0]];return '<div class="bk-cat"><span>'+k[1]+'</span><i class="bar"><i style="width:'+pct(v)+'%"></i></i><b>'+v.n+'/'+v.t+'</b></div>';}).join("")+'</div>';
  var talk=bilanTalk(c,b,first>TODAY,partial);
  if(talk.length)h+='<div class="bk-talk"><h3>À en parler ensemble</h3><ul>'+talk.map(function(z){return '<li>'+esc(z)+'</li>';}).join("")+'</ul></div>';
  var det='';
  if(b.miss.length)det+='<h3>Pas cochées ('+b.miss.length+')</h3><ul class="bk-list">'+b.miss.slice(0,5).map(function(m){return '<li>'+esc(m.l)+' <small>'+esc(fmtDate(m.date))+'</small></li>';}).join("")+(b.miss.length>5?'<li class="more">et '+(b.miss.length-5)+' autre'+(b.miss.length-5>1?"s":"")+'</li>':'')+'</ul>';
  if(b.hard.length)det+='<h3>Notées difficiles</h3><ul class="bk-list">'+b.hard.slice(0,4).map(function(m){return '<li>'+diffBadge(m.n)+' '+esc(m.l)+'</li>';}).join("")+'</ul>';
  if(b.meth){var arr=Object.keys(b.meth.cnt).sort(function(p,q){return b.meth.cnt[q]-b.meth.cnt[p];});det+='<h3>Méthodes</h3><p>'+b.meth.tot+' révision'+(b.meth.tot>1?"s":"")+' décrite'+(b.meth.tot>1?"s":"")+(b.meth.mins?' · '+b.meth.mins+' min':'')+' · surtout : '+esc(arr.slice(0,2).map(function(k){return noteLabel(METHODS,k).toLowerCase();}).join(", "))+'</p>';}
  var pr=[];b.st.forEach(function(z){pr.push('Tampon : '+esc(z.title)+(z.note?' ('+esc(z.note)+')':''));});b.bk.forEach(function(z){pr.push('Livre fini : '+esc(z.title)+(z.pages?' ('+z.pages+' p.)':''));});b.goals.forEach(function(g){pr.push('Objectif '+(g.ok?'tenu':'pas encore tenu')+' : '+esc(g.n.goal));});
  if(pr.length)det+='<h3>Fiertés et objectifs</h3><ul class="bk-list">'+pr.map(function(z){return '<li>'+z+'</li>';}).join("")+'</ul>';
  det+='<h3>Semaine prochaine</h3>'+(b.ev.length?'<ul class="bk-list">'+b.ev.map(function(e){return '<li><b>'+esc(fmtDate(e[0]))+'</b> '+esc(e[1])+'</li>';}).join("")+'</ul>':'<p class="none">Aucune évaluation connue pour l’instant.</p>')+(b.next!=null?'<p class="det">'+b.next+' missions prévues.</p>':'<p class="det">Planning pas encore créé : il le sera à la prochaine synchro.</p>');
  h+='<details class="bk-more"'+(S.printing?' open':'')+'><summary>Le détail</summary>'+det+'</details></section>';});
 h+='</div>';
 var nm=addDays(last,1);var pend=S.ideas.filter(function(x){return x.status==="proposee"&&!isArch(x.child);}).length;
 h+='<section class="card sunday"><h2>Préparer la semaine</h2><p class="det">15 minutes le dimanche, en famille.</p><ul class="sun-list">'+SUNDAY.map(function(z){var id="sunday|"+nm+"|"+z[0];return '<li><label><input type="checkbox" class="chk" data-id="'+esc(id)+'"'+(S.done[id]?" checked":"")+'> <span>'+esc(z[1])+(z[0]==="ideas"&&pend?' <b>('+pend+' à valider)</b>':'')+'</span></label></li>';}).join("")+'</ul></section>';
 return h;}
/* ------------------------------------------------------------ emploi du temps de la semaine (0.16) */
var TT_CAT={ecole:["École","#E3F1F4","#0D3B45","#0E5E6F"],cours:["Cours et soutien","#EFEAFE","#3D2A7A","#6B4FD8"],sport:["Sport","#FFE5DD","#7A2412","#FF6B4A"]};
function ttCat(a){return (a.sport||/taekwondo|hand|match|vtt|foot|judo|basket|sport|natation|danse|piscine|tennis|rugby|escalade|gym/i.test(a.label||""))?"sport":"cours";}
function ttDay(c,d){var out=[];var prev=null;
 lessonsOf(c.id,d.date).forEach(function(l){var s=mins(l.s),e=mins(l.e)||s+55;
  if(prev&&prev.l===l.m&&prev.e===s&&!!prev.x===!!l.x){prev.e=e;if(l.r&&prev.r.indexOf(l.r)<0)prev.r.push(l.r);return;}
  prev={s:s,e:e,l:l.m,cat:"ecole",x:l.x||"",r:l.r?[l.r]:[]};out.push(prev);});
 var fc=(S.fam&&S.fam.children||[]).filter(function(k){return k.id===c.id;})[0]||{};
 var off=offOf(d.date);
 (fc.activities||[]).forEach(function(a){if(a.wd!==d.wd||(off&&!a.vacances))return;var s=mins(a.start),e=mins(a.end)||s+60;out.push({s:s,e:e,l:a.label,cat:ttCat(a),x:"",r:[]});});
 return out.sort(function(a,b){return a.s-b.s;});}
function hm(m){var h=Math.floor(m/60),mm=m%60;return h+"h"+(mm?("0"+mm).slice(-2):"");}
function renderTimetable(c,plan){
 var h='<div class="narrow wide-tt">'+banner(c,esc(plan.data.title),"Ma semaine","")+weekToggle()+weekStep();
 var days=plan.data.days.map(function(d){return {d:d,b:ttDay(c,d),ev:evalsFor(c.id).filter(function(e){return e[0]===d.date;})};});
 var all=[];days.forEach(function(x){all=all.concat(x.b);});
 var lo=8*60,hi=18*60;all.forEach(function(b){if(b.s<lo)lo=Math.floor(b.s/60)*60;if(b.e>hi)hi=Math.ceil(b.e/60)*60;});
 var K=0.9,T=10,H=Math.round((hi-lo)*K)+2*T;
 var tot={ecole:0,cours:0,sport:0};all.forEach(function(b){if(!b.x)tot[b.cat]+=(b.e-b.s);});
 var nx=all.filter(function(b){return b.x;}).length;
 h+='<section class="card"><div class="tt-sum">'+(tot.ecole?'<b>'+hm(tot.ecole)+' de cours au collège</b>':'')+(tot.cours?'<b>'+hm(tot.cours)+' de cours et soutien</b>':'')+(tot.sport?'<b>'+hm(tot.sport)+' de sport</b>':'')+(nx?'<b>'+nx+' cours annulé'+(nx>1?"s":"")+'</b>':'')+'</div>';
 h+='<div class="tt-legend">'+Object.keys(TT_CAT).map(function(k){var t=TT_CAT[k];return '<span><i style="--bg:'+t[1]+';--b:'+t[3]+'"></i>'+t[0]+'</span>';}).join("")+'<span><i style="--bg:#fff;--b:#9AA9AC;opacity:.55"></i>Annulé</span></div>';
 h+='<div class="ttw" id="ttw"><div class="ttg">';
 h+='<div class="tt-hd tt-corner"></div>'+days.map(function(x){var td=x.d.date===TODAY;return '<div class="tt-hd'+(td?" tt-today":"")+'"'+(td?' id="tt-today"':'')+'><b>'+esc(x.d.short)+' '+x.d.num+'</b>'+(x.ev.length?'<span class="tt-ev">Éval : '+esc(x.ev.map(function(e){return e[1].split(" : ")[0];}).join(", "))+'</span>':'')+'</div>';}).join("");
 h+='<div class="tt-hours" style="height:'+H+'px">';for(var m=lo;m<=hi;m+=60)h+='<span style="top:'+(T+Math.round((m-lo)*K))+'px">'+(m/60)+'h</span>';h+='</div>';
 days.forEach(function(x){var td=x.d.date===TODAY;h+='<div class="tt-col'+(td?" tt-today":"")+'" style="height:'+H+'px;--hr:'+Math.round(60*K)+'px;background-position:0 '+T+'px">';
  x.b.forEach(function(b){var t=TT_CAT[b.cat];var top=T+Math.round((b.s-lo)*K),ht=Math.max(22,Math.round((b.e-b.s)*K)-2);
   h+='<div class="tt-b'+(b.x?" x":"")+'" style="top:'+top+'px;height:'+ht+'px;--bg:'+t[1]+';--fg:'+t[2]+';--b:'+t[3]+'" title="'+esc(b.l+" · "+hm(b.s)+" – "+hm(b.e)+(b.r.length?" · salle "+b.r.join(", "):"")+(b.x?" · "+b.x:""))+'"><b>'+esc(b.l)+'</b>'+(ht>34?'<small>'+hm(b.s)+' – '+hm(b.e)+'</small>':'')+(ht>52&&b.r.length?'<small>Salle '+esc(b.r.join(", "))+'</small>':'')+(ht>52&&b.x?'<small>Annulé</small>':'')+'</div>';});
  h+='</div>';});
 if(!all.length)h+='<p class="tt-none">Pas encore d’emploi du temps pour cette semaine : il arrive avec la synchronisation.</p>';
 h+='</div></div><p class="det">École : emploi du temps d’EcoleDirecte (cours annulés barrés). Activités : réglages de la famille (Paramètres).</p></section></div>';
 return h;}
/* ------------------------------------------------------------ carnet et fiche de lecture (0.18) */
var NARR=[["je-perso","« Je » : le personnage principal raconte"],["je-temoin","« Je » : un témoin raconte"],["il","« Il / elle » : quelqu’un d’extérieur raconte"]];
var GENRES=["Roman d’aventures","Roman policier","Roman historique","Science-fiction","Fantastique","Roman","Autobiographie","Contes","Nouvelles","Théâtre","Bande dessinée","Documentaire","Autre"];
var RLISTS=[["persos","Personnages","Nom","Qui est-ce ? (âge, liens de famille, rôle)"],["lieux","Lieux","Lieu","Ce qui s’y passe"],["chapitres","Résumé des chapitres","Chapitre","Ce qui s’est passé (quelques lignes)"],["passages","Passages clés","Page","Ce qui se passe, pourquoi c’est important"]];
var SHEET_PARTS=[
 ["I. Carte d’identité du livre",[["id_titre","Titre","t"],["id_auteur","Auteur (nom, nationalité, siècle)","t"],["id_editeur","Éditeur et collection","t"],["id_date","Date de parution","t"],["id_genre","Genre","genre"]],["id_titre","id_genre"]],
 ["II. Histoire et narration",[["narr","Qui raconte ?","narr"],["resume","Résumé ou quatrième de couverture","a","Pour une quatrième de couverture : donne envie sans écrire « c’est beau » ; une situation, une question, du suspense. Pour un résumé : dis aussi comment l’histoire finit."]],["narr","resume"]],
 ["III. Le personnage principal",[["p_qui","Qui est-il ? (nom, âge, milieu, métier)","t"],["p_debut","Sa situation au début","a"],["p_but","Son but ou son problème","a"],["p_aide","Qui l’aide ?","t"],["p_contre","Qui s’oppose à lui ?","t"],["p_qual","Ses qualités et ses défauts","a"],["p_fin","À la fin : a-t-il réussi ? a-t-il changé ?","a"]],["p_qui","p_but"]],
 ["IV. Lieux et époque",[["l_lieux","Pays et endroits de l’histoire","a"],["l_voyage","Le personnage voyage-t-il ? (départ, étapes, arrivée)","a"],["l_epoque","Époque et durée de l’histoire","t"]],["l_lieux","l_epoque"]],
 ["V. Mon avis",[["a_aime","As-tu aimé ce livre ?","aime"],["a_r1","Raison 1","t"],["a_r2","Raison 2","t"],["a_r3","Raison 3","t"],["a_interet","Ce qui m’a le plus intéressé","t"],["a_conseil","Je le conseille à un ami ? Pourquoi ?","a"]],["a_r1","a_r2","a_r3"]]];
function readingFor(cid){return (S.reading||[]).filter(function(r){return r.child===cid;});}
/* Chaque note porte un repère « k » (0.33.0) : il sert à réunir les saisies de deux appareils sans doublon. */
function rNotes(r){var n=r.notes||{};RLISTS.forEach(function(l){if(!Array.isArray(n[l[0]]))n[l[0]]=[];var vu={};n[l[0]].forEach(function(x,i){if(!x.k)x.k="o"+i+"-"+String(x.c||"").replace(/[^a-z0-9]/gi,"").slice(0,20);while(vu[x.k])x.k+="'";vu[x.k]=1;});});r.notes=n;if(!r.sheet||typeof r.sheet!=="object")r.sheet={};return n;}
function rFilled(k,x){var c=String(x.c==null?"":x.c).trim(),t=String(x.t||"").trim();return k==="chapitres"?!!t:!!(c||t);}
function rItems(r,k){return rNotes(r)[k].filter(function(x){return rFilled(k,x);});}
function rCount(r){var n=rNotes(r);return RLISTS.reduce(function(a,l){return a+rItems(r,l[0]).length;},0)+(n.epoque?1:0)+(n.narrateur?1:0);}
function partDone(p,s){return p[2].every(function(k){return s[k]&&String(s[k]).trim();});}
function sheetDone(r){var s=sheetOf(r);return SHEET_PARTS.filter(function(p){return partDone(p,s);}).length;}
/* La fiche : ce que l'enfant a écrit, et pour le reste ce que dit son carnet au moment où on la regarde. */
function sheetPrefill(r){var n=rNotes(r),ps=rItems(r,"persos");
 return {id_titre:r.title,id_auteur:r.author||"",narr:n.narrateur||"",l_epoque:n.epoque||"",l_lieux:rItems(r,"lieux").map(function(x){return x.c+(x.t?" ("+x.t+")":"");}).join(" ; "),
  resume:carnetSorted(rItems(r,"chapitres")).map(function(x){return "Chapitre "+x.c+" : "+x.t;}).join("\n"),p_qui:ps.length?ps[0].c+(ps[0].t?", "+ps[0].t:""):""};}
function sheetOf(r){var s=sheetPrefill(r),m=r.sheet||{};Object.keys(m).forEach(function(k){s[k]=m[k];});return s;}

/* ---- saisie gardée toute seule (0.33.0) ----
   À chaque lettre : gardée sur l'appareil. Une seconde après : envoyée. Avant l'envoi, on relit la base et on réunit
   les deux versions champ par champ (RBASE = dernière version connue de la base), pour ne jamais écraser un autre appareil. */
var RKEY="kotsu-lecture-",RBASE={},RST={},RTIM={},RBUSY={},RSEQ=0;
function rCopy(o){return JSON.parse(JSON.stringify(o));}
function rTrim(v){return typeof v==="string"?v.trim():v==null?"":v;}
function rClean(r){rNotes(r);var n={},s={};
 Object.keys(r.notes).concat(["epoque","narrateur"]).sort().forEach(function(k){var v=r.notes[k];n[k]=RLISTS.some(function(l){return l[0]===k;})?v.filter(function(x){return rFilled(k,x);}).map(function(x){return {c:rTrim(x.c),t:rTrim(x.t),k:x.k};}):rTrim(v);});
 Object.keys(r.sheet).sort().forEach(function(k){s[k]=rTrim(r.sheet[k]);});
 return {notes:n,sheet:s,status:r.status||"en_cours",book_id:r.book_id||null};}
function rSame(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function r3(b,a,s){return rSame(a==null?"":a,b==null?"":b)?s:a;}
function r3obj(b,a,s,skip){var o={};Object.keys(s).concat(Object.keys(a)).forEach(function(k){if(k in o||(skip&&skip(k)))return;var v=r3(b[k],a[k],s[k]);if(v!==undefined)o[k]=v;});return o;}
function r3list(b,a,s){var ix=function(l){var o={};l.forEach(function(x){o[x.k]=x;});return o;},B=ix(b),A=ix(a),V=ix(s),out=[];
 var eq=function(x,y){return rTrim(x.c)===rTrim(y.c)&&rTrim(x.t)===rTrim(y.t);};
 s.forEach(function(x){var ax=A[x.k],bx=B[x.k];if(!ax){if(bx&&eq(bx,x))return;out.push(x);return;}out.push({c:r3(bx&&bx.c,ax.c,x.c),t:r3(bx&&bx.t,ax.t,x.t),k:x.k});});
 a.forEach(function(x,i){if(V[x.k])return;var bx=B[x.k];if(bx&&eq(bx,x))return;var at=out.length;if(i===0)at=0;else out.forEach(function(y,j){if(y.k===a[i-1].k)at=j+1;});out.splice(at,0,x);});
 return out;}
function rMerge(b,a,s){var isL=function(k){return RLISTS.some(function(l){return l[0]===k;});};var n=r3obj(b.notes,a.notes,s.notes,isL);
 RLISTS.forEach(function(l){var k=l[0];n[k]=r3list(b.notes[k]||[],a.notes[k]||[],s.notes[k]||[]);});
 return {notes:n,sheet:r3obj(b.sheet,a.sheet,s.sheet),status:r3(b.status,a.status,s.status),book_id:r3(b.book_id,a.book_id,s.book_id)||null};}
function rMine(r){rNotes(r);return rCopy({notes:r.notes,sheet:r.sheet,status:r.status||"en_cours",book_id:r.book_id||null});}
function rApply(r,m){r.notes=m.notes;r.sheet=m.sheet;r.status=m.status;r.book_id=m.book_id;rNotes(r);}
function rDirty(r){return !rSame(rClean(r),RBASE[r.id]);}
function rById(id){return (S.reading||[]).filter(function(x){return String(x.id)===String(id);})[0]||null;}
function rStore(r){var m=rMine(r);if(DEMO){delete m.status;delete m.book_id;}var t=JSON.stringify({at:Date.now(),base:RBASE[r.id],mine:m});lsSet(RKEY+r.id,t);return lsGet(RKEY+r.id)===t;}
/* à l'ouverture : on reprend ce qui n'était pas encore parti */
function rLoad(){(S.reading||[]).forEach(function(r){RBASE[r.id]=rClean(r);var d=null;try{d=JSON.parse(lsGet(RKEY+r.id)||"null");}catch(e){}if(!d||!d.mine||!d.base)return;
 if(DEMO){d.mine.status=r.status||"en_cours";d.mine.book_id=r.book_id||null;rApply(r,d.mine);RBASE[r.id]=rClean(r);return;}
 rApply(r,rMerge(d.base,d.mine,rCopy(RBASE[r.id])));
 if(rDirty(r)){RST[r.id]="local";rStore(r);rPlan(r.id,400);}else lsDel(RKEY+r.id);});}
var RTXT={saving:"Je garde…",ok:"✓ Tout est gardé",local:"Gardé sur cet appareil. Ce sera envoyé quand le réseau reviendra.",wait:"Gardé sur cet appareil, pas encore envoyé. Nouvel essai dans une minute.",ko:"Attention : cet appareil n’arrive pas à garder ta saisie. Copie ton texte avant de quitter."};
function rState(id){return RST[id]||"ok";}
function rsaveHtml(r){var s=rState(r.id);return '<p class="rsave" id="rsave" data-rid="'+esc(r.id)+'" data-st="'+s+'" role="status">'+RTXT[s]+'</p>';}
function rShow(id,st){RST[id]=st;var el=document.getElementById("rsave");if(el&&el.getAttribute("data-rid")===String(id)&&el.getAttribute("data-st")!==st){el.setAttribute("data-st",st);el.textContent=RTXT[st];}}
function rPlan(id,ms){clearTimeout(RTIM[id]);RTIM[id]=setTimeout(function(){RTIM[id]=null;rPush(id);},ms);}
function rTouch(r,now){var ok=rStore(r);rShow(r.id,ok?"saving":"ko");rPlan(r.id,now?0:1000);}
function rFlush(){Object.keys(RTIM).forEach(function(id){if(RTIM[id]){clearTimeout(RTIM[id]);RTIM[id]=null;rPush(id);}});}
function rRetry(){(S.reading||[]).forEach(function(r){if(!RTIM[r.id]&&RBASE[r.id]&&rDirty(r))rPush(r.id);});}
function rPush(id){var r=rById(id);if(!r||!RBASE[id])return;if(RBUSY[id]){RBUSY[id]=2;return;}
 if(!rDirty(r)){if(!DEMO)lsDel(RKEY+id);rShow(id,"ok");return;}
 if(DEMO){RBASE[id]=rClean(r);rStore(r);rShow(id,"ok");return;}
 if(S.offline||!sb||!navigator.onLine){rShow(id,"local");return;}
 RBUSY[id]=1;var sent=rClean(r),tries=0;
 var fail=function(m){RBUSY[id]=0;rStore(r);rShow(id,netErr(m)?"local":"wait");};
 var go=function(){return sb.from("reading").select("*").eq("id",id).then(function(q){if(q.error){fail(q.error.message);return;}
  var row=(q.data||[])[0];if(!row){fail("absent");return;}
  var srv=rClean(row),mg=rClean(rMerge(RBASE[id],sent,srv)),up={notes:mg.notes,sheet:mg.sheet,status:mg.status,book_id:mg.book_id,updated_at:new Date().toISOString()};
  var w=sb.from("reading").update(up).eq("id",id);if(row.updated_at)w=w.eq("updated_at",row.updated_at);
  return w.select().then(function(u){if(u.error){fail(u.error.message);return;}
   if(!(u.data||[]).length){if(++tries<4)return go();fail("occupé");return;}
   var other=!rSame(mg,sent);rApply(r,rMerge(sent,rMine(r),rCopy(mg)));RBASE[id]=mg;var again=RBUSY[id]===2;RBUSY[id]=0;
   if(rDirty(r)||again){rStore(r);rPlan(id,300);}else{lsDel(RKEY+id);rShow(id,"ok");}
   saveSnap();if(other)softRender();});});};
 go().catch(function(e){fail(e&&e.message||"réseau");});}
document.addEventListener("visibilitychange",function(){if(document.hidden)rFlush();});
window.addEventListener("pagehide",rFlush);
setInterval(rRetry,60000);
/* une lettre tapée dans le carnet ou la fiche */
function rInput(x){var k=x.getAttribute("data-rk");if(!k)return;var f=x.closest("[data-rid]"),r=f&&rById(f.getAttribute("data-rid"));if(!r)return;var p=k.split("|"),n=rNotes(r);
 if(p[0]==="note")n[p[1]]=x.value;else if(p[0]==="sheet")r.sheet[p[1]]=x.value;
 else{var it=n[p[0]].filter(function(y){return y.k===p[2];})[0];if(!it){it={c:"",t:"",k:p[2]};n[p[0]].push(it);}it[p[1]]=x.value;}
 rTouch(r);}
function rCreate(o){if(!DEMO&&(S.offline||!navigator.onLine)){flash("read","Pas de réseau : ton texte est gardé sur cet appareil. Réessaie quand le réseau sera revenu.",true);return;}
 var row={child:o.child,title:o.title,author:o.author||null,pages:o.pages||null,started:TODAY,notes:{},sheet:{},status:"en_cours",updated_at:new Date().toISOString()};
 var done=function(x){brDel("rstartf:"+o.child);RBASE[x.id]=rClean(x);S.reading.unshift(x);S.rstartOpen=false;rGo(rPath(x,"carnet-ecrire"));};
 if(DEMO){row.id="demo-r"+Date.now();done(row);return;}
 sb.from("reading").insert(row).select().then(function(res){if(res.error)flash("read",S.readingMissing?"Exécutez d’abord le bloc SQL « v0.18.0 » dans Supabase.":"Erreur : "+res.error.message,true);else done(res.data[0]);});}
function rFinish(r){if(S.rfin)return;if(!DEMO&&(S.offline||!navigator.onLine)){flash("global","Pas de réseau : réessaie quand le réseau sera revenu. Ton carnet est gardé.",true);return;}
 S.rfin=true;var brow={child:r.child,title:r.title,author:r.author||null,pages:r.pages||null,finished:TODAY};
 var then=function(b){S.rfin=false;S.books.push(b);r.status="fini";r.book_id=b.id;rTouch(r,true);
  showUndoFn("Livre fini !",function(){var aft=function(){S.books=S.books.filter(function(x){return x.id!==b.id;});r.status="en_cours";r.book_id=null;delete S.msg.global;rTouch(r,true);render();};
   if(DEMO)aft();else sb.from("books").delete().eq("id",b.id).then(function(q){if(q.error)flash("global","Erreur : "+q.error.message,true);else aft();});});
  S.undoKeep=true;S.msg.global={t:"Bravo ! « "+r.title+" » est dans ta bibliothèque. Place à ta fiche de lecture.",e:false};setTimeout(function(){delete S.msg.global;softRender();},8000);
  if((location.hash||"")===rPath(r,"fiche")){S.undoKeep=false;render();}else rGo(rPath(r,"fiche"),rRoute()!==null);};
 if(DEMO){brow.id="demo-"+Date.now();then(brow);return;}
 sb.from("books").insert(brow).select().then(function(res){if(res.error){S.rfin=false;flash("global","Erreur : "+res.error.message,true);}else then(res.data[0]);}).catch(function(){S.rfin=false;flash("global","Pas de réseau : réessaie dans un moment.",true);});}

/* ---- navigation : chaque écran d'un livre a son adresse, donc le « retour » du téléphone ramène au livre puis à la bibliothèque ---- */
var RHIST=[];
function rPath(r,m){return "#"+r.child+"/livres/"+r.id+"/"+m;}
function rRoute(){var h=(location.hash||"").replace("#","").split("/");return h[1]==="livres"&&h[2]?{id:decodeURIComponent(h[2]),m:h[3]||"carnet"}:null;}
function rGo(h,rep){if(h===location.hash){render();return;}if(rep)location.replace(h);else{RHIST.push(location.hash);location.hash=h;}}
function rBack(h){if(RHIST.length&&RHIST[RHIST.length-1]===h){RHIST.pop();history.back();}else rGo(h,true);}
function goBtn(cls,h,txt,o){o=o||{};return '<button class="'+cls+'" type="button" '+(o.back?'data-rback':'data-rgo')+'="'+esc(h)+'"'+(o.rep?' data-rrep="1"':'')+(o.press!=null?' aria-pressed="'+o.press+'"':'')+(o.lab?' aria-label="'+esc(o.lab)+'"':'')+'>'+txt+'</button>';}

/* ---- écrans d'un livre ---- */
function readingCard(c,r){var n=rCount(r);
 return '<section class="card read-card"><div class="rc-head">'+picto("Lecture",44)+'<div><span class="kicker acc">Je lis en ce moment</span><h2>'+esc(r.title)+'</h2><small>'+(r.author?esc(r.author)+' · ':'')+'commencé le '+esc(fmtDate(r.started||TODAY,{day:"numeric",month:"long"}))+' · '+n+' note'+(n>1?"s":"")+'</small></div></div>'
  +'<div class="btnrow rc-two">'+goBtn("btn",rPath(r,n?"carnet":"carnet-ecrire"),"Mon carnet")+goBtn("btn sec",rPath(r,"fiche"),"Ma fiche · "+sheetDone(r)+"/5")+'</div>'
  +'<button class="linkbtn rc-fin" type="button" data-rfinish="'+esc(r.id)+'">J’ai fini ce livre</button></section>';}
function bookTabs(r,m){return '<div class="wtoggle bk-tabs noprint" role="group" aria-label="Carnet ou fiche">'+goBtn("",rPath(r,"carnet"),"Mon carnet",{rep:1,press:m==="carnet"})+goBtn("",rPath(r,"fiche"),"Ma fiche · "+sheetDone(r)+"/5",{rep:1,press:m==="fiche"})+'</div>';}
function bookTop(c,r,sub,right){return '<div class="narrow book-page">'+banner(c,esc(sub),r.title,"",right||"");}
function renderBook(c,r,m){
 if(m==="carnet-ecrire")return renderCarnetEdit(c,r);
 var p=/^fiche-([1-5])$/.exec(m);if(p)return renderSheetEdit(c,r,+p[1]);
 return m==="fiche"?renderSheet(c,r):renderCarnet(c,r);}
var RADD={persos:["un personnage","un autre personnage"],lieux:["un lieu","un autre lieu"],chapitres:["un chapitre","le chapitre suivant"],passages:["un passage","un autre passage"]};
function renderCarnetEdit(c,r){var n=rNotes(r);
 var h=bookTop(c,r,"J’écris dans mon carnet");
 h+='<div class="bilan-bar noprint">'+goBtn("btn sec mini",rPath(r,"carnet"),"← Mon carnet",{back:1})+'</div>'+rsaveHtml(r);
 h+='<section class="card carnet-edit" data-rid="'+esc(r.id)+'">';
 var tip=tipFor(c.id,"lec",new Date(TODAY+"T12:00:00").getDate());
 h+='<div class="f cols two"><label>Époque de l’histoire (date, siècle)<input data-rk="note|epoque" type="text" value="'+esc(n.epoque||"")+'" placeholder="ex. hiver 1815"></label><label>Qui raconte ?<select data-rk="note|narrateur"><option value="">Je ne sais pas encore</option>'+NARR.map(function(o){return '<option value="'+o[0]+'"'+(n.narrateur===o[0]?" selected":"")+'>'+o[1]+'</option>';}).join("")+'</select></label></div>';
 RLISTS.forEach(function(l){var k=l[0],items=n[k],nb=rItems(r,k).length;var shown=k==="chapitres"?carnetSorted(items):items;
  h+='<details class="rlist"'+((S.rlOpen||{})[r.id+k]?" open":"")+' data-rl="'+esc(r.id+k)+'"><summary>'+l[1]+' <small>('+nb+')</small><span class="chev" aria-hidden="true">›</span></summary>';
  shown.forEach(function(x){var id=esc(x.k),nm=l[2]+(x.c?" "+x.c:"");
   h+='<div class="f rl-ed"><label>'+l[2]+'<input data-rk="'+k+'|c|'+id+'" type="'+(k==="chapitres"||k==="passages"?'text" inputmode="numeric':'text')+'" value="'+esc(x.c==null?"":x.c)+'"'+(k==="passages"?' placeholder="ex. 42"':'')+'></label><label>'+l[3]+'<textarea data-rk="'+k+'|t|'+id+'" rows="2">'+esc(x.t||"")+'</textarea></label><button class="linkbtn rl-del" type="button" data-rdel="'+esc(r.id)+'|'+k+'|'+id+'" aria-label="Retirer : '+esc(nm)+'">Retirer</button></div>';});
  h+='<button class="btn sec" type="button" data-radd="'+esc(r.id)+'|'+k+'">Ajouter '+RADD[k][items.length?1:0]+'</button></details>';});
 h+='</section>';
 if(tip)h+='<div class="tipbox ctx"><span class="tip-src">'+esc(tipSrcLabel(tip))+'</span><b>'+esc(tip.title)+'</b><span>'+esc(tip.body)+'</span></div>';
 return h+'</div>';}
function sheetField(f,s){var v=s[f[0]]||"";var id="sh-"+f[0],at='id="'+id+'" data-rk="sheet|'+f[0]+'"';
 var sel=function(os){return '<label for="'+id+'">'+f[1]+'<select '+at+'><option value="">Choisir…</option>'+os.map(function(o){return '<option value="'+esc(o[0])+'"'+(v===o[0]?" selected":"")+'>'+esc(o[1])+'</option>';}).join("")+'</select></label>';};
 if(f[2]==="genre")return sel(GENRES.map(function(g){return [g,g];}));
 if(f[2]==="narr")return sel(NARR);
 if(f[2]==="aime")return sel(["Oui, beaucoup","Plutôt oui","Moyennement","Pas vraiment"].map(function(o){return [o,o];}));
 if(f[2]==="a")return '<label for="'+id+'">'+f[1]+(f[3]?'<small class="hint">'+esc(f[3])+'</small>':'')+'<textarea '+at+' rows="'+(f[0]==="resume"?6:3)+'">'+esc(v)+'</textarea></label>';
 return '<label for="'+id+'">'+f[1]+'<input '+at+' type="text" value="'+esc(v)+'"></label>';}
function nLabel(list,v){var x=list.filter(function(o){return o[0]===v;})[0];return x?x[1]:v;}
function partName(p){return p[0].replace(/^[IVX]+\.\s*/,"");}
function sheetNums(r,s,cur){return '<div class="rnums noprint" role="group" aria-label="Les 5 parties de la fiche">'+SHEET_PARTS.map(function(p,i){var ok=partDone(p,s),lab="Partie "+(i+1)+" : "+partName(p)+(ok?", remplie":", à compléter");
  return cur?goBtn("rnum"+(ok?" ok":""),rPath(r,"fiche-"+(i+1)),(i+1)+(ok?" ✓":""),{rep:1,press:cur===i+1,lab:lab}):'<button class="rnum'+(ok?" ok":"")+'" type="button" data-rjump="sp-'+(i+1)+'" aria-label="'+esc(lab)+'">'+(i+1)+(ok?" ✓":"")+'</button>';}).join("")+'</div>';}
function renderSheet(c,r){var s=sheetOf(r),first=0;
 var h=bookTop(c,r,"Ma fiche de lecture");
 h+='<div class="bilan-bar noprint">'+goBtn("btn sec mini","#"+c.id+"/livres","← Ma bibliothèque",{back:1})+'</div>'+bookTabs(r,"fiche")+sheetNums(r,s,0);
 h+='<section class="card sheet-view">';
 SHEET_PARTS.forEach(function(p,i){var ok=partDone(p,s),dl=p[1].map(function(f){var v=s[f[0]];if(!v||!String(v).trim())return "";if(f[2]==="narr")v=nLabel(NARR,v);return '<dt>'+esc(f[1])+'</dt><dd>'+esc(v).replace(/\n/g,"<br>")+'</dd>';}).join("");if(!ok&&!first)first=i+1;
  h+='<h3 id="sp-'+(i+1)+'">'+(i+1)+' · '+esc(partName(p))+(ok?' <span class="sp-ok">✓</span>':'')+'</h3>'+(dl?'<dl>'+dl+'</dl>':'<p class="none">Pas encore remplie.</p>')+(ok?'':goBtn("linkbtn sp-go noprint",rPath(r,"fiche-"+(i+1)),"Compléter ›",{lab:"Compléter : "+partName(p)}));});
 h+='</section><div class="btnrow noprint">'+goBtn("btn",rPath(r,"fiche-"+(first||1)),"Modifier ma fiche")+'<button class="btn sec" type="button" data-act="print-sheet">Imprimer</button></div>'+bookFoot(r);
 return h+'</div>';}
function renderSheetEdit(c,r,i){var s=sheetOf(r),p=SHEET_PARTS[i-1];
 var h=bookTop(c,r,"J’écris ma fiche de lecture");
 h+='<div class="bilan-bar noprint">'+goBtn("btn sec mini",rPath(r,"fiche"),"← Ma fiche",{back:1})+'</div>'+sheetNums(r,s,i)+rsaveHtml(r);
 h+='<section class="card f sheetf" data-rid="'+esc(r.id)+'"><h2>'+i+' / 5 · '+esc(partName(p))+'</h2>'+(i===1?'<p class="det">Ton carnet a déjà rempli une partie de la fiche. Complète avec tes mots : tu peux sortir et reprendre quand tu veux.</p>':'')+p[1].map(function(f){return sheetField(f,s);}).join("")+'</section>';
 h+='<div class="btnrow sp-nav">'+(i>1?goBtn("btn sec",rPath(r,"fiche-"+(i-1)),"‹ Partie "+(i-1),{rep:1}):'')+(i<5?goBtn("btn",rPath(r,"fiche-"+(i+1)),"Partie "+(i+1)+" ›",{rep:1}):goBtn("btn",rPath(r,"fiche"),"Ma fiche est finie",{back:1}))+'</div>'+(i<5?goBtn("linkbtn sp-all",rPath(r,"fiche"),"Voir ma fiche entière",{back:1}):'');
 return h+'</div>';}
/* bas d'un livre en cours : finir ou abandonner */
function bookFoot(r){return r.status==="fini"?"":'<div class="book-foot noprint"><button class="btn sec" type="button" data-rfinish="'+esc(r.id)+'">J’ai fini ce livre</button><button class="linkbtn del" type="button" data-rdrop="'+esc(r.id)+'">Abandonner ce livre</button></div>';}
/* ---- fiche du carnet : relire, imprimer, PDF, Word (0.27.0) ---- */
function carnetSorted(items){var last=0;
 return items.map(function(x,i){var v=String(x.c==null?"":x.c).trim(),n=/^\d+$/.test(v)?parseInt(v,10):null;if(n!==null)last=n;return {x:x,k:n!==null?n:last,o:n!==null?0:1,i:i};})
  .sort(function(a,b){return a.k-b.k||a.o-b.o||a.i-b.i;}).map(function(z){return z.x;});}
function carnetData(c,r){var n=rNotes(r);
 var parts=[];var info=[];if(n.epoque)info.push(["Époque",n.epoque]);if(n.narrateur)info.push(["Qui raconte",nLabel(NARR,n.narrateur)]);
 if(info.length)parts.push({h:"Le livre",dl:info});
 var ch=carnetSorted(rItems(r,"chapitres"));if(ch.length)parts.push({k:"chapitres",h:"Résumé des chapitres",dl:ch.map(function(x){var v=String(x.c||"").trim();return [/^\d+$/.test(v)?"Chapitre "+v:(v||"Chapitre"),x.t||""];})});
 var pe=rItems(r,"persos"),li=rItems(r,"lieux");if(pe.length)parts.push({k:"persos",h:"Personnages",dl:pe.map(function(x){return [x.c||"Personnage",x.t||""];})});
 if(li.length)parts.push({k:"lieux",h:"Lieux",dl:li.map(function(x){return [x.c||"Lieu",x.t||""];})});
 var ps=carnetSorted(rItems(r,"passages"));if(ps.length)parts.push({k:"passages",h:"Passages clés",dl:ps.map(function(x){var v=String(x.c||"").trim();return [v?(/^\d+$/.test(v)?"Page "+v:v):"Passage",x.t||""];})});
 return {title:r.title||"",author:r.author||"",by:c.name||"",parts:parts};}
function carnetBody(d,cur){var h='<header class="cv-head"><span class="kicker">Carnet de lecture</span><h2>'+esc(d.title)+'</h2>'+(d.author?'<p class="cv-auth">'+esc(d.author)+'</p>':'')+'<p class="cv-by">Fiche rédigée par '+esc(d.by)+'</p></header>';
 if(!d.parts.length)return h+'<p class="none">Ton carnet est encore vide : ouvre-le pour noter les personnages, les lieux et le résumé de chaque chapitre.</p>';
 d.parts.forEach(function(p){h+='<div class="cv-part'+(p.k&&cur&&p.k!==cur?" off":"")+'" data-k="'+(p.k||"livre")+'"><h3>'+esc(p.h)+'</h3><dl>'+p.dl.map(function(e){return '<dt>'+esc(e[0])+'</dt><dd>'+esc(e[1]).replace(/\n/g,"<br>")+'</dd>';}).join("")+'</dl></div>';});
 if(cur&&!d.parts.some(function(p){return p.k===cur;}))h+='<p class="none noprint">Rien noté dans cette partie pour le moment.</p>';
 return h;}
function renderCarnet(c,r){var d=carnetData(c,r),cur=(S.cPart||{})[r.id];
 if(!cur){var f=RLISTS.filter(function(l){return rItems(r,l[0]).length;})[0];cur=f?f[0]:"persos";}
 var h=bookTop(c,r,"Mon carnet de lecture");
 h+='<div class="bilan-bar noprint">'+goBtn("btn sec mini","#"+c.id+"/livres","← Ma bibliothèque",{back:1})+'</div>'+bookTabs(r,"carnet");
 h+='<div class="cparts noprint" role="group" aria-label="Les parties du carnet">'+RLISTS.map(function(l){return '<button type="button" class="chip" data-cpart="'+esc(r.id)+'|'+l[0]+'" aria-pressed="'+(l[0]===cur)+'">'+(l[0]==="chapitres"?"Chapitres":l[1])+' ('+rItems(r,l[0]).length+')</button>';}).join("")+'</div>';
 h+='<section class="card carnet-view">'+carnetBody(d,d.parts.length?cur:null)+'</section>';
 h+='<div class="btnrow noprint">'+goBtn("btn",rPath(r,"carnet-ecrire"),rCount(r)?"Modifier mon carnet":"Remplir mon carnet")+'</div>';
 h+='<section class="card side-card noprint carnet-out"><h2>Imprimer ou enregistrer</h2><div class="btnrow"><button class="btn sec" type="button" data-act="print-carnet">Imprimer</button><button class="btn sec" type="button" data-act="print-carnet">Enregistrer en PDF</button><button class="btn sec" type="button" data-carnetword="'+esc(r.id)+'">Enregistrer en Word</button></div><p class="det">Tout le carnet est imprimé, pas seulement la partie affichée. PDF : dans la fenêtre d’impression, choisis « Enregistrer au format PDF » comme imprimante. Word : le fichier s’ouvre dans Word ou LibreOffice, et tu peux le modifier.</p>'+msgHtml("carnet")+'</section>'+bookFoot(r);
 return h+'</div>';}
function fileSafe(s){return String(s||"").normalize("NFC").replace(/[^\p{L}\p{N} ._-]+/gu," ").replace(/\s+/g," ").trim().slice(0,80);}
function carnetWord(c,r){var d=carnetData(c,r);
 var css='body{font-family:"Atkinson Hyperlegible",Calibri,Arial,sans-serif;font-size:11pt;color:#16252B}h1{font-family:Unbounded,"Arial Black",Arial,sans-serif;font-size:18pt;margin:0 0 4pt;color:#0D3B45}.k{font-size:9pt;text-transform:uppercase;letter-spacing:1pt;color:#0E5E6F;margin:0}.a{font-size:12pt;margin:0 0 2pt}.b{font-style:italic;margin:0 0 12pt}h2{font-family:Unbounded,"Arial Black",Arial,sans-serif;font-size:12pt;color:#0D3B45;border-bottom:1pt solid #DCE7E6;margin:14pt 0 6pt;padding-bottom:2pt}dt{font-weight:bold;margin-top:6pt}dd{margin:1pt 0 0 0}';
 var body='<p class="k">Carnet de lecture</p><h1>'+esc(d.title)+'</h1>'+(d.author?'<p class="a">'+esc(d.author)+'</p>':'')+'<p class="b">Fiche rédigée par '+esc(d.by)+'</p>'+d.parts.map(function(p){return '<h2>'+esc(p.h)+'</h2><dl>'+p.dl.map(function(e){return '<dt>'+esc(e[0])+'</dt><dd>'+esc(e[1]).replace(/\n/g,"<br>")+'</dd>';}).join("")+'</dl>';}).join("");
 var html='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>'+esc(d.title)+'</title><!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]--><style>@page{size:21cm 29.7cm;margin:2cm}'+css+'</style></head><body>'+body+'</body></html>';
 var name="Carnet - "+fileSafe(d.title)+" - "+fileSafe(d.by)+".doc";
 try{var blob=new Blob(["﻿",html],{type:"application/msword"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},2000);flash("carnet","Fichier « "+name+" » téléchargé.");}
 catch(e){flash("carnet","Le téléchargement n’a pas marché sur cet appareil : utilise plutôt « Enregistrer en PDF ».",true);}}
function readingParents(c){var rs=readingFor(c.id);if(!rs.length)return "";
 return '<ul class="books rp">'+rs.map(function(r){return '<li><span><b>'+esc(r.title)+'</b><small>'+(r.status==="fini"?"fini · fiche "+sheetDone(r)+"/5 parties":"en cours · "+rCount(r)+" note"+(rCount(r)>1?"s":"")+" dans le carnet")+'</small></span></li>';}).join("")+'</ul>';}
function bindReading(){
 var rs=document.getElementById("rstartf");if(rs)rs.addEventListener("submit",function(e){e.preventDefault();var pg=parseInt(val("rs-pages"),10);
  rCreate({child:rs.getAttribute("data-child"),title:val("rs-title"),author:val("rs-author"),pages:pg>0?pg:null});});}
function readingClick(t){
 if(t.hasAttribute("data-rgo")){rGo(t.getAttribute("data-rgo"),t.hasAttribute("data-rrep"));return true;}
 if(t.hasAttribute("data-rback")){rBack(t.getAttribute("data-rback"));return true;}
 if(t.hasAttribute("data-rjump")){var sj=document.getElementById(t.getAttribute("data-rjump"));if(sj)sj.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return true;}
 if(t.hasAttribute("data-cpart")){var cp=t.getAttribute("data-cpart").split("|");S.cPart=S.cPart||{};S.cPart[cp[0]]=cp[1];render();var cb=document.querySelector('[data-cpart][aria-pressed="true"]');if(cb)cb.focus({preventScroll:true});return true;}
 if(t.getAttribute("data-act")==="print-carnet"||t.getAttribute("data-act")==="print-sheet"){window.print();return true;}
 if(t.hasAttribute("data-carnetword")){var rw=rById(t.getAttribute("data-carnetword"));var cw=rw&&child(rw.child);if(rw&&cw)carnetWord(cw,rw);return true;}
 if(t.hasAttribute("data-rstart")){S.rstartOpen=t.getAttribute("data-rstart")==="1";if(!S.rstartOpen)brDel("rstartf:"+curView());render();var i=document.getElementById("rs-title");if(i)i.focus();return true;}
 if(t.hasAttribute("data-radd")){var pa=t.getAttribute("data-radd").split("|"),ra=rById(pa[0]);if(!ra)return true;var la=rNotes(ra)[pa[1]],vide=la.filter(function(x){return !rFilled(pa[1],x);})[0];
  if(!vide){vide={c:pa[1]==="chapitres"?String(Math.max.apply(null,la.map(function(z){return +z.c||0;}).concat([0]))+1):"",t:"",k:"n"+Date.now().toString(36)+(RSEQ++)+Math.random().toString(36).slice(2,6)};la.push(vide);rStore(ra);}
  S.rlOpen=S.rlOpen||{};S.rlOpen[ra.id+pa[1]]=true;render();var fi=document.querySelector('[data-rk="'+pa[1]+(pa[1]==="chapitres"?"|t|":"|c|")+vide.k+'"]');if(fi){fi.focus({preventScroll:true});fi.scrollIntoView({block:"center"});}return true;}
 if(t.hasAttribute("data-rdel")){var p=t.getAttribute("data-rdel").split("|"),r=rById(p[0]);if(!r)return true;var li=rNotes(r)[p[1]],ix=li.map(function(x){return x.k;}).indexOf(p[2]);if(ix<0)return true;var ote=li[ix];li.splice(ix,1);
  if(rFilled(p[1],ote))showUndoFn("Note retirée",function(){var l2=rNotes(r)[p[1]];l2.splice(Math.min(ix,l2.length),0,ote);rTouch(r);render();});
  rTouch(r);render();var su=document.querySelector('[data-rl="'+r.id+p[1]+'"]>summary');if(su)su.focus({preventScroll:true});return true;}
 if(t.hasAttribute("data-rdrop")){var rd=rById(t.getAttribute("data-rdrop"));if(!rd)return true;var nn=rCount(rd);
  askDel({t:"Abandonner ce livre ?",w:rd.title,x:"Son carnet ("+nn+" note"+(nn>1?"s":"")+") et sa fiche seront effacés.",yes:"Oui, abandonner"},t,function(){
   var aft=function(){clearTimeout(RTIM[rd.id]);RTIM[rd.id]=null;lsDel(RKEY+rd.id);S.reading=S.reading.filter(function(x){return x!==rd;});rBack("#"+rd.child+"/livres");};
   if(DEMO)aft();else delRow("reading",rd.id,aft);});return true;}
 if(t.hasAttribute("data-rfinish")){var r2=rById(t.getAttribute("data-rfinish"));if(r2&&r2.status!=="fini")rFinish(r2);return true;}
 return false;}
/* ------------------------------------------------------------ confirmation avant de supprimer (0.33.0) */
/* La même partout : ce qui va disparaître, « Garder » sous le doigt, et « Oui » ignoré pendant une demi-seconde (double toucher). */
function delRow(table,id,aft){sb.from(table).delete().eq("id",id).then(function(r){if(r.error)flash("global","Pas supprimé : "+(netErr(r.error.message)?"pas de réseau, réessayez dans un moment.":r.error.message),true);else aft();},function(){flash("global","Pas supprimé : pas de réseau, réessayez dans un moment.",true);});}
function closeDel(){var o=document.getElementById("conf");if(!o)return;o.remove();var b=S.confBack;S.confBack=null;if(b&&document.contains(b))b.focus({preventScroll:true});}
function askDel(d,btn,ok){closeDel();S.confBack=btn;var o=document.createElement("div");o.id="conf";var w=document.querySelector("#root .wrap");if(w)o.style.cssText=w.style.cssText;
 o.innerHTML='<div class="conf-bg"></div><div class="conf-box" role="alertdialog" aria-modal="true" aria-labelledby="conf-t" aria-describedby="conf-d"><h2 id="conf-t">'+esc(d.t)+'</h2><div id="conf-d">'+(d.w?'<p class="conf-w">'+esc(d.w)+'</p>':'')+'<p>'+esc(d.x)+'</p></div><div class="conf-act"><button type="button" class="btn" data-conf="no">Garder</button><button type="button" class="btn sec conf-yes" data-conf="yes">'+esc(d.yes||"Oui, supprimer")+'</button></div></div>';
 document.body.appendChild(o);var pret=false;setTimeout(function(){pret=true;},500);var box=o.querySelector(".conf-box"),no=o.querySelector('[data-conf="no"]'),r=btn&&btn.getBoundingClientRect();
 if(r&&r.width){var bb=box.getBoundingClientRect(),nb=no.getBoundingClientRect(),W=window.innerWidth,H=window.innerHeight;
  var x=r.left+Math.min(r.width/2,60)-(nb.left-bb.left+nb.width/2),y=r.top+r.height/2-(nb.top-bb.top+nb.height/2);
  box.style.left=Math.max(12,Math.min(W-bb.width-12,x))+"px";box.style.top=Math.max(12,Math.min(H-bb.height-12,y))+"px";}
 no.focus({preventScroll:true});
 o.addEventListener("click",function(e){var b=e.target.closest("[data-conf]");if(!b){if(e.target.classList.contains("conf-bg")&&pret)closeDel();return;}
  if(b.getAttribute("data-conf")==="no"){if(pret||!e.detail)closeDel();return;}
  if(!pret)return;S.confBack=null;closeDel();ok();});
 o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();closeDel();}else if(e.key==="Tab"){e.preventDefault();var fs=o.querySelectorAll("button");(document.activeElement===fs[0]?fs[1]:fs[0]).focus();}});}
/* une ligne fermée n'a aucun bouton ; ouverte : le détail, « Modifier », puis « Supprimer » plus bas */
function openLine(k,head,body,acts,del,cls){return '<details class="xl lo'+(cls?" "+cls:"")+'" data-more="lo-'+esc(k)+'"'+(S.open&&S.open["lo-"+k]?" open":"")+'><summary><span class="al-t">'+head+'</span><span class="chev" aria-hidden="true">›</span></summary><div class="lo-body">'+body+(acts?'<div class="nr-btns">'+acts+'</div>':'')+'<div class="lo-del">'+del+'</div></div></details>';}
function firstN(list,n,k,row){var rest=list.slice(n);return list.slice(0,n).map(row).join("")+(rest.length?'<details class="more-notes"'+(S.open&&S.open[k]?" open":"")+' data-more="'+esc(k)+'"><summary>Voir '+(rest.length>1?"les "+rest.length+" autres":"1 autre")+'</summary>'+rest.map(row).join("")+'</details>':'');}
/* ------------------------------------------------------------ brouillons des formulaires (0.33.0) */
/* Ce qui est tapé reste sur l'appareil (14 jours au plus) ; rien n'est envoyé avant le bouton du formulaire. */
var BRK="kotsu-brouillons";
function brAll(){if(S.br)return S.br;try{S.br=JSON.parse(lsGet(BRK)||"{}")||{};}catch(e){S.br={};}var lim=Date.now()-14*864e5;Object.keys(S.br).forEach(function(k){if(!S.br[k]||!(S.br[k].at>lim))delete S.br[k];});return S.br;}
function brSave(){var b=brAll();if(Object.keys(b).length)lsSet(BRK,JSON.stringify(b));else lsDel(BRK);}
function brDel(k){var b=brAll();if(b[k]){delete b[k];brSave();}}
function brKey(f){if(!f||!f.getAttribute)return null;var x;
 if((x=f.getAttribute("data-xform")))return "x:"+x;if((x=f.getAttribute("data-ideaform")))return "i:"+x;if((x=f.getAttribute("data-misform")))return "m:"+x;
 switch(f.id){case "addhw":case "idea":case "bulk":return f.id;case "stampf":return "stampf:"+(S.editStamp||"");case "senseif":return "senseif:"+(S.editSensei||"");case "teamf":return "teamf:"+(S.editTeam||"");
  case "notef":return "notef:"+(S.editNote||"");case "tipf":return "tipf:"+(S.editTip||(S.tipDraft?"r":""));case "bookf":case "rstartf":case "kidideaf":case "misf":case "misl":return f.id+":"+(f.getAttribute("data-child")||"");}return null;}
function brField(el){if(!el.tagName||!/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)||/^(password|file|submit|button)$/.test(el.type)||/bulk-(keep|kind)/.test(el.className))return null;
 if(el.type==="radio")return "r:"+el.name;if(el.type==="checkbox")return "c:"+(el.id||el.className+"|"+el.value);return el.id||el.name||null;}
function brInput(el){var f=el.closest("form"),k=brKey(f),n=k&&brField(el);if(!n)return;var b=brAll(),d=b[k]||(b[k]={v:{}});d.at=Date.now();d.v[n]=el.type==="checkbox"?el.checked:el.value;brSave();}
function brRestore(){var b=brAll();if(!Object.keys(b).length)return;[].forEach.call(root.querySelectorAll("form"),function(f){var k=brKey(f),d=k&&b[k];if(!d)return;var txt=false;
 [].forEach.call(f.elements,function(el){var n=brField(el);if(!n||!(n in d.v))return;var v=d.v[n];if(el.type==="radio")el.checked=el.value===v;else if(el.type==="checkbox")el.checked=!!v;else{el.value=v;if(el.tagName!=="SELECT"&&el.type!=="date"&&String(v).trim())txt=true;}});
 if(f.id==="tipf"){var tc=document.getElementById("t-child");if(tc)tc.dispatchEvent(new Event("change"));}
 if(f.id==="bulk"&&"bulk-text" in d.v)S.bulk.text=d.v["bulk-text"];
 if(txt){var p=document.createElement("p");p.className="det brk";p.innerHTML='Brouillon gardé sur cet appareil. <button type="button" class="linkbtn" data-brdel="'+esc(k)+'">Effacer le brouillon</button>';f.appendChild(p);}});}
/* ------------------------------------------------------------ visites guidées (0.20) */
var BULB='<svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7a12 12 0 0 1 7 21.7V33H17v-4.3A12 12 0 0 1 24 7Z" fill="#FFC93C" stroke="#0D3B45" stroke-width="2.6" stroke-linejoin="round"/><rect x="18" y="33" width="12" height="5" rx="1.5" fill="#9CC9C2" stroke="#0D3B45" stroke-width="2.6"/><path d="M20 42h8" stroke="#0D3B45" stroke-width="2.6" stroke-linecap="round"/></svg>';
var TOURS={
 accueil:[["#tour-btn","Bienvenue à l’Académie !","Cette petite visite montre l’essentiel. Le bouton Aide (l’ampoule) la relance quand tu veux, sur chaque écran."],[".home-grid","Choisis ton profil","Chaque enfant a sa carte, avec son grade et ses missions du jour. Touche la tienne pour ouvrir ta journée."],[".tow","Le conseil de la semaine","Une astuce pour mieux apprendre ou mieux s’organiser. Tous les conseils sont dans « Conseils »."],[".home-more","Pour les parents","L’espace Parents suit la semaine de toute la famille."]],
 jour:[[".kid-hero","Ta carte d’élève","La date, ton grade et ce qui te reste à faire. Une semaine tenue (80 % des missions faites) te rapproche du grade suivant."],[".dstrip","Les 7 jours","C’est ici qu’on change de jour. ✓ : journée bouclée. Point : aujourd’hui. Rond : un jour passé pas terminé."],[".wstep","Changer de semaine","Les flèches ‹ › passent à la semaine d’avant ou d’après."],[".pathcard","Le chemin du jour","Toutes les missions de la journée, dans l’ordre. Coche le rond quand c’est fait ; « Annuler » reste affiché quelques secondes si tu t’es trompé."],[".step-go","Commencer","La mission à faire maintenant s’ouvre en grand, avec un conseil adapté."],[".point-btn","Je fais le point","Tu coches après coup ? Coche tout d’un coup, puis « Valider »."],[".pourtoi","Pour toi","Épreuve, devoirs à rendre demain, message, objectif et conseil : touche pour déplier."],[".secnav","Tes sections","Ta semaine et tes horaires, l’équipe, ta bibliothèque et ton parcours."],[".pmenu","Changer de profil","Ce bouton ouvre le menu : autres profils, Conseils, Parents."]],
 semaine:[[".wtoggle","Vue d’ensemble ou horaires","La semaine en résumé, ou ton emploi du temps : cours, cours du soir et sport."],[".wstep","Choisir la semaine","Les flèches ‹ › passent à la semaine d’avant ou d’après."],[".glance","En un coup d’œil","Les journées bouclées et le nombre de missions faites. Pour voir un jour en détail, va dans « Aujourd’hui »."],[".ep-list","Tes épreuves","Les évaluations à venir, avec le nombre de jours qu’il reste pour les préparer."],[".mis-card","Ajouter à mon planning","Propose un devoir ou une révision, ou colle toute une liste. Un parent valide, puis la mission arrive dans ton planning."],[".ideas-card","Idées pour toi","Des idées de loisir, et tes propres propositions à tes parents."]],
 equipe:[[".team-now","Le défi de l’équipe","Une mission commune à tous les élèves. Coche « J’ai fait ma part » quand c’est fait."],[".team-gauge","La jauge de l’équipe","Elle se remplit quand chacun a fait sa part. Défi réussi : sceau 絆 pour toute l’équipe."]],
 livres:[[".rsave","Tout se garde tout seul","Pas de bouton « Enregistrer » : ce que tu écris est gardé au fur et à mesure. Tu peux sortir quand tu veux."],[".rnums","Une partie à la fois","Touche un numéro pour aller à cette partie. ✓ : partie remplie."],[".read-card","Ton livre en cours","« Mon carnet » pour noter les personnages, les lieux et les chapitres. « Ma fiche » se remplit en partie toute seule avec ton carnet."],[".bk-tabs","Carnet ou fiche","Passe de ton carnet à ta fiche de lecture d’un toucher."],[".cparts","Les parties du carnet","Va directement aux personnages, aux lieux, aux chapitres ou aux passages clés."],[".carnet-out","Imprimer","Ton carnet entier, rangé dans l’ordre des chapitres : sur papier, en PDF ou en Word."],[".lus","Tes livres lus","Touche un livre pour retrouver son carnet et sa fiche. Chaque livre fini compte pour tes badges."],["[data-rstart]","Commencer un livre","Un nouveau livre ? Ouvre son carnet de lecture."]],
 parcours:[[".dossier-hero","Ta carte d’élève","Ton grade, et le nombre de semaines tenues pour atteindre le suivant."],[".wkcard","Ta semaine","Les missions faites, en nombre et en pourcentage. À 80 %, la semaine est tenue. Touche la carte pour voir le calcul."],[".grow","Les six grades","De Recrue à Maître. Touche un grade pour savoir ce qu’il demande. Tu ne perds jamais un grade."],[".goals","Ton objectif","Donné par tes professeurs ou tes parents. Coche-le quand tu l’as tenu cette semaine."],[".pc-line","Le reste, à ouvrir","Messages de ton mentor, retours de tes professeurs, sceaux, promotions : touche une ligne pour la lire. « Nouveau » signale ce que tu n’as pas encore ouvert."]],
 conseils:[[".tipfilter","Choisir un thème","« Du jour » propose les conseils du moment : devoirs en semaine, révisions le samedi, organisation le dimanche, lecture en vacances. Les autres boutons montrent tous les conseils d’un thème."],[".tips-list","Les conseils","Tout se lit en faisant défiler. Un professeur ou un livre est cité quand le conseil vient de lui."]],
 parents:[[".weekbar","La semaine","Les flèches ‹ › passent à la semaine d’avant ou d’après. Dessous : la part des missions faites et les épreuves à 7 jours."],[".alerts-card:not(.syncbox)","À vérifier","Ce que le planning n’a pas pu placer ou trouve anormal : à régler avec l’enfant, ou à signaler au professeur. Les enfants ne voient pas ces alertes. Touchez une ligne pour lire le détail, puis « Traitée » : elle passe dans l’historique et ne revient que si son contenu change. « Synchro trop ancienne » s’affiche tout en haut et disparaît seule à la synchro suivante."],[".kidcards","Les enfants aujourd’hui","Ce qui reste à faire et la prochaine épreuve. Touchez une carte pour ouvrir sa journée."],[".ptabs","Quatre onglets","L’espace Parents est rangé en quatre onglets : Semaine, Enfants, Retours et conseils, Actions. Un chiffre signale ce qui attend votre réponse."],[".bilan-cta","Le bilan de la semaine","Le dimanche, faites le point en famille. Le week-end, il remonte juste sous les enfants."],[".ovcard","Avancement de la semaine","Le pourcentage de missions faites, jour par jour et pour chaque enfant."],[".hardcard","Points difficiles","Les missions que les enfants ont notées difficiles, avec un conseil pour vous. Touchez pour déplier."],[".methcard","Méthodes de travail","Comment les enfants ont révisé. Une méthode trop passive est signalée."],["#tour-btn","Revoir la visite","Le bouton Aide (l’ampoule) relance la visite de chaque écran."]],
 "parents-enfants":[[".mis-par","Missions proposées","Les missions que les enfants veulent ajouter à leur planning. « Tout accepter » valide toute la liste d’un enfant ; « Modifier » change la date ou la consigne avant d’accepter."],[".pend-ideas:not([data-misk])","Idées à valider","Les idées proposées par les enfants : choisissez une date, puis acceptez ou refusez. « Modifier » permet une contre-proposition : changez le titre, les précisions ou la date, ajoutez un mot si vous voulez, et votre version vaut directement. L’enfant voit son idée et la vôtre."],["h2=Bibliothèque","La bibliothèque","Les livres lus et la lecture en cours de chaque enfant."],["h2=Missions ajoutées","Missions ajoutées à la main","Les missions que vous avez saisies vous-même : touchez une ligne pour l’ouvrir. Modifier ou supprimer change tout de suite la journée de l’enfant. Les passées sont repliées en bas."],[".seals-card","Sceaux et messages du mentor","Touchez une ligne pour corriger ou supprimer un sceau ou un message déjà donné."]],
 "parents-retours":[[".notes-card","Retours des professeurs","Les trois plus récents par enfant ; touchez une ligne pour le détail, « Voir les autres » pour la suite."],[".ptips-card","Conseils pour les parents","Un conseil par semaine, et tous les autres dépliables. Les enfants ne les voient pas."],[".tips-card","Conseils de la famille","Ceux que vous avez ajoutés : professeurs, livres de méthode."]],
 "parents-actions":[["[data-fold=missionf]","Ajouter une mission","Une mission à la fois, ou toute une liste collée (onglet « Coller une liste ») : l’aperçu montre aussi les lignes qu’il n’a pas comprises."],[".acts-group[data-g=enc]","Encourager","Message du mentor, sceau de l’effort, défi d’équipe et coup de pouce."],[".acts-group[data-g=tr]","Transmettre","Retour de professeur, conseil et idée de loisir. Touchez une tuile pour l’ouvrir, « ← Retour » pour revenir."]],
 "ori-jour":[[".ori-top","Ton pliage du jour","Chaque mission finie, c’est un pli de plus. Quand tout est fait, le pliage est à toi !"],[".orow","Tes missions","Touche une mission pour l’ouvrir en grand."],[".ock","C’est fait !","Touche le rond quand tu as fini. Si tu t’es trompé, touche encore."],[".ori-team","Le défi de l’équipe","Toute la famille joue ensemble. Fais ta petite part."],[".secnav","Trois boutons","Aujourd’hui, ta semaine et ta collection."]],
 "ori-semaine":[[".ori-days","Ta semaine","Touche un jour pour voir ses missions."],[".wstep","Changer de semaine","Les flèches montrent la semaine d’avant ou d’après."]],
 "ori-collection":[[".ocol","Ta collection","Un pliage par jour fini. Les gris sont encore à trouver."],[".odots","Cinq couleurs","Chaque pliage existe en cinq couleurs. Avec les cinq, tu gagnes le doré."]],
 bilan:[[".bilan-kid","Une carte par enfant","Les missions faites par catégorie, et quelques points proposés pour en parler ensemble."],[".bk-more","Le détail","Missions pas cochées, missions difficiles, méthodes, fiertés, semaine prochaine."],[".sunday","Préparer la semaine","Cinq gestes à cocher le dimanche, en famille."]],
 enfants:[[".kidrow","Vos enfants","Touchez un prénom pour changer sa classe, la source de ses devoirs, son coucher ou sa couleur."],[".kidrow~.kadd","Ajouter un enfant","Trois petites étapes : qui, ses devoirs, ses soirées. Vos réponses restent sur cet appareil si vous vous arrêtez en route."],[".kl-row","Sa classe","Elle décide des règles du planning et de l’écran : l’atelier d’origami du CP au CM2, puis l’écran des grands."],[".srcs","Ses devoirs","EcoleDirecte est lu par le PC de la maison. Sans ENT, c’est vous qui ajoutez les missions, et vous indiquez ses heures d’école."],[".pri-min","Durée des devoirs","Au plus par soir. Si vous en prévoyez davantage, une alerte apparaît dans Parents → Semaine."],[".pri-uni","Son atelier","Qui coche, la couleur de son papier et, à partir du CM1, le choix de l’écran des grands."],[".karchb","Archiver","Le profil disparaît du menu, mais rien n’est effacé : vous pourrez le remettre depuis la liste."]],
 parametres:[[".setgrp","Vos réglages","Sous chaque titre, l’état du réglage. Touchez une ligne pour l’ouvrir ; « ← Paramètres » ou le retour du téléphone ramène ici."],["[data-rgo$='/enfants']","Enfants","Ajouter un enfant, changer sa classe ou archiver son profil."],["[data-rgo$='/code']","Code parent","Protégez l’espace Parents et les Paramètres des curieux."],["[data-rgo$='/couleurs']","Gardé tout seul","Couleurs, vacances et météo : un choix est gardé dès que vous le touchez. Seuls le code parent et la remise d’une sauvegarde demandent un bouton."],["[data-rgo$='/sauvegarde']","Sauvegarde","À faire une fois par trimestre. La date de la dernière est affichée ici, et un rappel apparaît dans Parents → Semaine au bout de 3 mois."]]};
function tourKey(){var v=curView();if(child(v))return (isOri(child(v))?"ori-":"")+curSection();if(v==="parents"&&(location.hash||"").split("/")[1]==="bilan")return "bilan";if(v==="parents"&&pTab()!=="semaine")return "parents-"+pTab();if(v==="parametres"&&setKey()==="enfants")return "enfants";return v;}
function tourFind(sel){var el=null;
 if(sel.indexOf("h2=")===0){var t=sel.slice(3);[].slice.call(document.querySelectorAll("#root h2")).some(function(h){if(h.textContent.indexOf(t)===0){el=h.closest(".card")||h;return true;}});}
 else el=document.querySelector(sel);
 if(!el)return null;var r=el.getBoundingClientRect();if(!r.width||!r.height||el.offsetParent===null&&getComputedStyle(el).position!=="fixed")return null;return el;}
function tourSteps(k){return (TOURS[k]||[]).filter(function(s){return tourFind(s[0]);});}
function tourStart(k,auto){if(!TOURS[k]||S.focus)return;var steps=tourSteps(k);if(!steps.length)return;S.tour={k:k,i:0,steps:steps,back:document.activeElement};lsSet("kotsu-tour-"+k,"1");tourShow();}
function tourEnd(){var t=S.tour;S.tour=null;var o=document.getElementById("tour");if(o)o.remove();window.removeEventListener("resize",tourPlace);window.removeEventListener("scroll",tourPlace,true);var b=document.getElementById("tour-btn");if(b)b.focus();else if(t&&t.back&&t.back.focus)t.back.focus();}
function tourShow(){var t=S.tour;if(!t)return;var s=t.steps[t.i];var el=tourFind(s[0]);if(!el){if(t.i<t.steps.length-1){t.i++;tourShow();}else tourEnd();return;}
 var o=document.getElementById("tour");if(!o){o=document.createElement("div");o.id="tour";o.innerHTML='<div class="tour-hole"></div><div class="tour-pop" role="dialog" aria-modal="true" aria-labelledby="tour-t" aria-describedby="tour-d"></div>';document.body.appendChild(o);
  o.addEventListener("click",function(e){var b=e.target.closest("[data-tour]");if(!b){if(e.target===o||e.target.classList.contains("tour-hole"))return;return;}var a=b.getAttribute("data-tour");
   if(a==="next"){if(S.tour.i<S.tour.steps.length-1){S.tour.i++;tourShow();}else tourEnd();}else if(a==="prev"){if(S.tour.i>0){S.tour.i--;tourShow();}}else tourEnd();});
  o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();tourEnd();}else if(e.key==="ArrowRight"){var n=o.querySelector('[data-tour="next"]');if(n)n.click();}else if(e.key==="ArrowLeft"){var p=o.querySelector('[data-tour="prev"]');if(p)p.click();}
   else if(e.key==="Tab"){var fs=[].slice.call(o.querySelectorAll("button"));var i=fs.indexOf(document.activeElement);e.preventDefault();fs[(i+(e.shiftKey?-1:1)+fs.length)%fs.length].focus();}});
  window.addEventListener("resize",tourPlace);window.addEventListener("scroll",tourPlace,true);}
 var last=t.i===t.steps.length-1;
 o.querySelector(".tour-pop").innerHTML='<span class="tour-n">'+(t.i+1)+' / '+t.steps.length+'</span><h2 id="tour-t">'+esc(s[1])+'</h2><p id="tour-d">'+esc(s[2])+'</p><div class="tour-btns"><button type="button" class="linkbtn" data-tour="skip">Passer</button><span>'+(t.i?'<button type="button" class="btn sec mini" data-tour="prev">Précédent</button>':'')+'<button type="button" class="btn mini" data-tour="next">'+(last?"C’est parti !":"Suivant")+'</button></span></div>';
 var rr=el.getBoundingClientRect();if(rr.top<70||rr.bottom>window.innerHeight-120){try{el.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}catch(e){el.scrollIntoView();}}
 tourPlace();setTimeout(tourPlace,350);var nb=o.querySelector('[data-tour="next"]');if(nb)nb.focus({preventScroll:true});}
function tourPlace(){var t=S.tour;if(!t)return;var o=document.getElementById("tour");if(!o)return;var el=tourFind(t.steps[t.i][0]);if(!el)return;
 var r=el.getBoundingClientRect(),pad=6,hole=o.querySelector(".tour-hole"),pop=o.querySelector(".tour-pop");
 var top=Math.max(4,r.top-pad),left=Math.max(4,r.left-pad),w=Math.min(window.innerWidth-8,r.width+2*pad),h=Math.min(window.innerHeight-8,r.height+2*pad);
 hole.style.cssText="top:"+top+"px;left:"+left+"px;width:"+w+"px;height:"+h+"px";
 var pw=Math.min(360,window.innerWidth-24);pop.style.width=pw+"px";var ph=pop.offsetHeight;
 var below=top+h+12,above=top-12-ph,y;
 if(below+ph<window.innerHeight-8)y=below;else if(above>8)y=above;else y=Math.max(8,window.innerHeight-ph-(window.innerWidth<=900?96:16));
 var x=Math.min(Math.max(12,r.left+r.width/2-pw/2),window.innerWidth-pw-12);pop.style.top=y+"px";pop.style.left=x+"px";}
function tourAuto(){if(S.tour||S.focus||!S.fam||!allKids().length)return;var k=tourKey();var v=curView();if((v==="parents"||v==="parametres")&&!unlocked())return;if(!TOURS[k]||lsGet("kotsu-tour-"+k))return;setTimeout(function(){if(!S.tour&&tourKey()===k)tourStart(k,true);},700);}
function weekNum(){var d=new Date(TODAY+"T12:00:00");var j=new Date(d.getFullYear(),0,1);return Math.floor((d-j)/604800000);}
function tipForm(){
 var t=S.editTip?S.tips.filter(function(x){return String(x.id)===String(S.editTip);})[0]||{}:(S.tipDraft||{});
 var ms=(t.moments||"general").split(",");
 var h='<form class="card f tipf" id="tipf"><h2>'+(S.editTip?"Modifier le conseil":"Nouveau conseil")+'</h2><p class="det">Écrivez le conseil avec vos mots, en deux ou trois phrases. Pour un livre, résumez l’idée : ne recopiez pas de passages.</p>';
 h+='<label for="t-title">Titre<input id="t-title" type="text" required value="'+esc(t.title||"")+'" placeholder="ex. Lire le sujet deux fois"></label>';
 h+='<label for="t-body">Conseil<textarea id="t-body" required rows="3">'+esc(t.body||"")+'</textarea></label>';
 h+='<div class="cols three"><label for="t-src">Source<select id="t-src">'+TIP_SRC.map(function(o){return '<option value="'+o[0]+'"'+((t.source_type||"famille")===o[0]?" selected":"")+'>'+o[1]+'</option>';}).join("")+'</select></label><label for="t-from">Professeur ou livre (facultatif)<input id="t-from" type="text" value="'+esc(t.source||"")+'" placeholder="ex. M. X., ou titre du livre"></label><label for="t-subj">Matière (facultatif)<input id="t-subj" type="text" value="'+esc(t.subject||"")+'"></label></div>';
 var forP=t.child==="parents";
 h+='<fieldset class="kidver" id="t-moms"'+(forP?' hidden':'')+'><legend>Quand l’afficher</legend><div class="m-chips">'+MOMENTS.map(function(m){return '<label class="mchip chk-chip"><input type="checkbox" class="t-mom" value="'+m[0]+'"'+(!forP&&ms.indexOf(m[0])>=0?" checked":"")+'> '+m[1]+'</label>';}).join("")+'</div></fieldset>';
 h+='<fieldset class="kidver" id="t-pctx"'+(forP?'':' hidden')+'><legend>Où l’afficher dans l’espace Parents</legend><div class="m-chips">'+PARENT_CTX.map(function(m){return '<label class="mchip chk-chip"><input type="checkbox" class="t-pc" value="'+m[0]+'"'+(forP&&ms.indexOf(m[0])>=0?" checked":"")+'> '+m[1]+'</label>';}).join("")+'</div></fieldset>';
 h+='<label for="t-child">Pour<select id="t-child"><option value="tous">Tous</option>'+children().map(function(c){return '<option value="'+esc(c.id)+'"'+(t.child===c.id?" selected":"")+'>'+esc(c.name)+'</option>';}).join("")+'<option value="parents"'+(t.child==="parents"?" selected":"")+'>Les parents (invisible des enfants)</option></select></label>';
 h+='<div class="btnrow"><button class="btn" type="submit">'+(S.editTip?"Enregistrer les modifications":"Ajouter le conseil")+'</button>'+(S.editTip||S.tipDraft?'<button class="btn sec" type="button" data-act="tip-cancel">Annuler</button>':'')+'</div>'+msgHtml("tip")+(S.tipsMissing&&!DEMO?'<p class="msg err">Exécutez d’abord le bloc SQL « v0.12.0 » dans Supabase.</p>':'')+'</form>';
 return h;}
function renderTipsParents(){
 var fam=S.tips;
 return '<section class="card wide tips-card"><div class="ftitle">'+picto("Conseil",36)+'<h2>Conseils de la famille'+(fam.length?' <small class="cnt">('+fam.length+')</small>':'')+'</h2></div>'+(fam.length?firstN(fam,3,"tp",function(t){var c=child(t.child);return openLine("c"+t.id,'<b>'+esc(t.title)+'</b><small>'+esc(tipSrcLabel({src:t.source_type||"famille",from:t.source||""}))+'</small>','<small>'+(t.subject?esc(t.subject)+' · ':'')+esc((t.moments||"general").split(",").map(function(k){return ((t.child==="parents"?PARENT_CTX:MOMENTS).filter(function(m){return m[0]===k;})[0]||["",k])[1];}).join(", "))+' · '+esc(c?c.name:t.child==="parents"?"les parents":"tous")+'</small><p>'+esc(t.body)+'</p>','<button class="btn sec mini" data-edittip="'+esc(t.id)+'">Modifier</button>','<button class="linkbtn del" data-deltip="'+esc(t.id)+'">Supprimer ce conseil</button>');}):'<p class="none">Ajoutez les conseils des professeurs ou vos fiches de livres de méthode : ils s’affichent dans l’onglet Conseils et au bon moment dans les missions.</p>')+'</section>';}
function footer(){var v=curView();return '<footer class="foot">'+syncLine()+(v==="accueil"||v==="conseils"?'':'<a href="#conseils">Conseils</a>')+'</footer>';}
function barH(){var b=root.querySelector(".topbar");if(b)root.style.setProperty("--barh",b.offsetHeight+"px");}
window.addEventListener("resize",barH);
function render(){
 document.body.classList.toggle("ori-bg",!!S.fam&&isOri(child(curView())));
 /* une ligne qu’on vient d’ouvrir le reste, même si l’écran se redessine au même instant (0.33.0) */
 [].forEach.call(root.querySelectorAll("details[data-more]"),function(d){S.open=S.open||{};S.open[d.getAttribute("data-more")]=d.open;});
 if(!S.fam){root.innerHTML='<div class="wrap">'+topbar("parents")+renderParents(true)+footer()+'</div>';bindForms();return;}
 var v=curView();var c=child(v);var ori=isOri(c),t=ori?ORI_T:theme(c);
 var plan=planOf(S.day);
 var h='<div class="wrap'+(c?" kid":"")+(ori?" ori":"")+'" style="--child:'+t.bg+';--acc:'+t.acc+';--accfg:'+shieldFg(t)+';--childfg:'+childFg(t)+';--ctxt:'+t.txt+'">';
 h+=topbar(v);
 h+=offBar();
 if(!allKids().length){root.innerHTML=h+(S.msg.global?'<p class="msg'+(S.msg.global.e?" err":"")+'" role="status">'+esc(S.msg.global.t)+'</p>':'')+'<div class="narrow settings">'+(v==="parametres"&&/^(ajout|pret)$/.test(kRoute()[0]||"")?kidsHtml():renderVide())+'</div>'+footer()+'</div>';bindForms();return;}
 if(S.msg.global)h+='<p class="msg'+(S.msg.global.e?" err":"")+'" role="status">'+esc(S.msg.global.t)+'</p>';
 if(ori)h+=renderOri(c,curSection());
 else if(c){var sec=curSection();
  if(sec==="livres")h+=renderLibrary(c);
  else if(sec==="parcours")h+=renderDossier(c,plan);
  else if(!plan)h+='<div class="card"><p>Aucun planning pour cette période.</p></div>';
  else if(!plan.data.children[c.id]&&(sec==="jour"||sec==="semaine"))h+=waitCard(c)+(sec==="semaine"?renderWeek(c,plan):renderChild(c,plan));
  else if(sec==="semaine")h+=(S.weekMode==="horaires"?renderTimetable(c,plan):renderWeek(c,plan));
  else if(sec==="equipe")h+=renderTeam(c);
  else h+=renderChild(c,plan);}
 else if((v==="parents"||v==="parametres")&&!unlocked())h+=renderLock(v);
 else if(v==="parents"&&(location.hash||"").split("/")[1]==="bilan")h+=renderBilan();
 else if(v==="parents")h+=renderParents(false);
 else if(v==="parametres")h+=renderSettings(false);
 else if(v==="accueil")h+=renderHome();
 else h+=renderTips(plan);
 if(!ori)h+=footer();
 if(ori&&S.focus)h+=renderOriFocus(c);
 else if(c&&S.focus)h+=renderFocus(c);
 else if(c&&S.point&&curSection()==="jour"&&plan)h+=renderPoint(c);
 else S.point=null;
 if(c&&S.undo&&curSection()===(S.undo.fn?"livres":"jour"))h+=undoBar();
 h+='</div>';
 var keep={};[].forEach.call(root.querySelectorAll("[data-keep]"),function(el){keep[el.getAttribute("data-keep")]=[el.scrollTop,el.scrollLeft];});
 root.innerHTML=h;foldForms();bindForms();barH();
 [].forEach.call(root.querySelectorAll("[data-keep]"),function(el){var k=keep[el.getAttribute("data-keep")];if(k){el.scrollTop=k[0];el.scrollLeft=k[1];}});
 var ttw=document.getElementById("ttw"),ttd=document.getElementById("tt-today");if(ttw&&ttd&&ttw.scrollWidth>ttw.clientWidth)ttw.scrollLeft=Math.max(0,ttd.offsetLeft-50);
 var uc=document.getElementById("u-code");if(uc&&!uc.disabled)uc.focus();
 if(S.tour){var tk=S.tour.k;if(tk!==tourKey())tourEnd();else setTimeout(tourPlace,0);}else tourAuto();
 if(c&&S.focus){var fb=document.querySelector(".focus [data-fdone]")||document.querySelector(".focus [data-fclose]");if(fb)fb.focus();}
}
function waitCard(c){return isPrim(c)?"":(c.added&&S.day>=c.added.slice(0,10))?'<section class="card waitc" role="status"><h2>Ton planning arrive bientôt</h2><p>Il se remplira à la prochaine synchro de tes parents. En attendant, tu peux déjà commencer un livre dans « Livres ».</p></section>':"";}
function hero(c){
 var t=theme(c),g=gradeOf(c.id),goal=g.next?g.next[1]:GRADES[GRADES.length-1][1],fr=g.next?Math.max(0,Math.min(1,g.tot/goal)):1;
 return '<section class="hero dossier-hero" style="background-color:'+t.bg+';color:'+t.txt+'"><span class="michi" aria-hidden="true">道</span><div class="hero-id">'+insignia(g.i,t)+'<div><span class="over">Carte d’élève'+(g.cls?' · promotion '+esc(g.cls):'')+'</span><h1>'+esc(c.name)+' · '+esc(g.name)+'</h1></div></div>'
  +'<div class="dh-prog"><span>'+(g.next?'Vers '+esc(g.next[0])+' : <b>'+g.tot+' / '+goal+'</b> semaines tenues':'<b>'+g.tot+'</b> semaines tenues : le plus haut grade')+'</span><div class="track"><i style="width:'+Math.round(fr*100)+'%;background:'+t.acc+'"></i></div>'+(g.next?'<span>Encore '+g.left+'</span>':'')+'</div></section>';
}

/* --- missions : ordre, prochaine, état --- */
function isTask(b){var kd=KINDS[b.k];return !!(kd&&kd[2]&&b.id)||(b.k==="rel"&&b.rel&&(subs(b.rel.today).length||subs(b.rel.tomorrow).length));}
function relIds(b){return subs(b.rel.today).map(function(s){return b.rel.idp+"|t|"+s;}).concat(subs(b.rel.tomorrow).map(function(s){return b.rel.idp+"|d|"+s;}));}
function isDoneB(b){if(b.k==="rel"&&b.rel){var ids=relIds(b);return ids.length&&ids.every(function(i){return S.done[i];});}return !!S.done[b.id];}
function keyOf(b){return b.k==="rel"&&b.rel?b.rel.idp:b.id;}
function tasksOf(cid,date){var all=blocksOf(cid,date);return all.filter(function(b){return !b.over&&isTask(b);}).concat(all.filter(function(b){return b.over&&isTask(b);}));}
function mprog(cid,date){var t=tasksOf(cid,date);return {n:t.filter(isDoneB).length,t:t.length};}
function nextTask(cid,date){return tasksOf(cid,date).filter(function(b){return !isDoneB(b);})[0]||null;}
function dayChip(c,d){var p=mprog(c.id,d.date);var full=p.t&&p.n===p.t,late=!full&&p.t&&d.date<TODAY,today=d.date===TODAY;
 var st=full?"full":late?"late":today?"now":"";
 return '<button class="dchip'+(today?" is-today":"")+'" data-day="'+d.date+'" aria-pressed="'+(d.date===S.day)+'" aria-label="'+esc(d.long)+(today?", aujourd’hui":"")+', '+(p.t?(full?"tout fait":p.n?p.n+" sur "+p.t+" fait"+(p.n>1?"s":""):"rien de coché"):"rien de prévu")+'"><span>'+esc(d.short.charAt(0))+'</span><b>'+d.num+'</b><i class="'+st+'">'+(full?"✓":"")+'</i></button>';}

/* message du mentor : reste visible tant que l'enfant n'a pas touché « J'ai lu » (mémorisé sur l'appareil) */
function msgUnread(cid,m){return !!m&&lsGet("kotsu-msg-lu-"+cid)!==String(m.id);}

function renderForYou(c,m,unread){
 var nd=addDays(S.day,1),due=dueFor(c.id,nd),ev=evalsFor(c.id).filter(function(e){return e[0]>=S.day;})[0],td=tipOfDay(c),vc=offOf(S.day),gl=activeGoals(c.id);
 var bits=[],body="";
 if(vc){bits.push(vc.k==="vac"?"Vacances":"Jour férié");body+=vacCard(vc,S.day);}
 if(ev){var dd=dDiff(ev[0],S.day),lab=dd===0?"Épreuve aujourd’hui":dd===1?"Épreuve demain":"Épreuve dans "+dd+" jours";bits.push(dd<=1?"<b>"+lab+"</b>":"Épreuve");body+='<div class="m-ev"><b>'+lab+'</b><span>'+esc(ev[1])+'</span></div>';}
 if(due.length){bits.push("Pour demain ("+due.length+")");body+='<div class="m-due"><b>À rendre demain</b><ul class="dots">'+due.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div>';}
 if(m&&!unread){bits.push("Message");body+=mentorCard(m,true);}
 if(gl.length){bits.push("Objectif");body+=goalHtml(gl[0],true);}
 if(td){bits.push("Conseil");body+=tipDayCard(td,true);}
 if(!bits.length)return "";
 return '<details class="pourtoi"'+(S.pourOpen?" open":"")+'><summary><span class="pt-t">Pour toi '+(S.day===TODAY?"aujourd’hui":"ce jour-là")+'</span><span class="pt-s">'+bits.join(" · ")+'</span></summary><div class="pt-body">'+body+'</div></details>';
}

/* « C'était comment ? » après « Je fais le point » : une seule question, pour la mission la plus difficile */
function askBlock(){var a=S.ask;if(!a||a.day!==S.day||a.cid!==curView())return "";
 var cur=a.cands.filter(function(x){return x.id===a.id;})[0]||a.cands[0];
 var pick=a.cands.length>1?'<div class="ask-pick" role="group" aria-label="Choisis la plus difficile"><small>La plus difficile :</small>'+a.cands.map(function(x){return '<button type="button" class="chip" data-askpick="'+esc(x.id)+'" aria-pressed="'+(x.id===cur.id)+'">'+esc(x.l)+'</button>';}).join("")+'</div>':'';
 return '<div class="askbox">'+rateRow(cur.id,a.cands.length>1?"":cur.l,pick)+'</div>';}

function renderChild(c,plan){
 var days=plan.data.days;var di=dayInfo(S.day)||days[0];var p=mprog(c.id,S.day);var full=p.t&&p.n===p.t;
 var sc=((plan.data.children[c.id]||{}).school||{})[S.day];
 var hr=new Date().getHours();
 var title=S.day===TODAY?(hr<18?"Bonjour ":"Bonsoir ")+c.name:di.long;
 var tasks=tasksOf(c.id,S.day);var left=tasks.filter(function(b){return !isDoneB(b);});var nd=tasks.length-left.length;
 var sub=!tasks.length?"Rien de prévu ce jour-là.":full?"Tout est fait. Bravo !":nd+" faite"+(nd>1?"s":"")+", "+left.length+" restante"+(left.length>1?"s":"")+".";
 var h='<div class="today"><section class="main-col">';
 var t0=theme(c);
 h+=banner(c,esc(S.day<TODAY?"Journée passée · "+di.long:di.long)+(sc?'<span class="hide-m"> · '+esc(sc)+'</span>':''),title,sub,
  '<div class="hero-ring">'+ring(p.t?p.n/p.t:0,76,8,p.t?p.n+"/"+p.t:"–",t0.acc,"rgba(255,255,255,.25)",t0.txt)+'<small>missions<br>du jour</small></div>'+(function(){var g=gradeOf(c.id);return '<div class="hero-week"><small>Ma semaine</small><b>'+g.weekPct+' %</b><small>'+(g.neutral?'vacances, hors grade':g.weekPct>=TENUE?'tenue pour l’instant':'80 % pour la tenir')+'</small></div>';})(),true);
 h+='<div class="daybar"><div class="dstrip" role="group" aria-label="Jours de la semaine">'+days.map(function(d){return dayChip(c,d);}).join("")+'</div>'+weekStep()+'</div>';
 var sm=mentorFor(c.id),unread=msgUnread(c.id,sm);
 if(unread){var op=S.msgOpen===String(sm.id);h+='<section class="m-unread'+(op?" open":"")+'"><div><span class="mt-kick">Message de ton mentor'+(sm.child!=="tous"?" · pour toi":"")+'</span><p>'+esc(sm.text)+'</p></div><button type="button" class="btn sec mini" '+(op?'data-read="'+esc(sm.id)+'">J’ai lu':'data-msgopen="'+esc(sm.id)+'">Lire')+'</button></section>';}
 var nt=nextTask(c.id,S.day);var nk=nt?keyOf(nt):null;
 var all=blocksOf(c.id,S.day);var bl=all.filter(function(b){return !b.over;});var over=all.filter(function(b){return b.over;});
 /* 0.38.0 : missions pas encore placées par la synchro, juste au-dessus du chemin */
 var pend=pendingExtras(c.id,S.day),pn=pend.length>1;
 if(pend.length)h+='<section class="card pending"><h2>'+(pn?"Nouvelles missions ("+pend.length+")":"Nouvelle mission")+'</h2><ul class="dots">'+pend.map(function(e){return '<li>'+esc((e.subject?e.subject+" : ":"")+e.text)+'</li>';}).join("")+'</ul><p class="det">'+(pn?"Elles apparaîtront":"Elle apparaîtra")+' dans ton chemin à la prochaine synchro (7h ou 18h). Tu pourras alors '+(pn?"les":"la")+' cocher.</p></section>';
 h+='<section class="card pathcard"><div class="pc-head"><h2>Le chemin du jour</h2><span>'+p.n+' sur '+p.t+'</span></div>'+(S.diffMissing&&!DEMO?'<p class="msg err">Les notes de difficulté ne sont pas encore enregistrées : un parent doit exécuter le bloc SQL « v0.9.0 » dans Supabase.</p>':'')+askBlock();
 if(full)h+='<div class="boom"><span>JOURNÉE BOUCLÉE</span><small>Une journée de plus pour tenir ta semaine.</small></div>';
 h+='<ol class="path">';
 bl.forEach(function(b){h+=stepHtml(b,nk);});
 h+='</ol>';
 if(over.length){h+='<div class="overbox"><h3>Pas de place avant le coucher</h3><p>Trop de travail pour ce jour-là : voyez avec un parent pour le faire plus tôt, le matin ou en version courte.</p><ol class="path">';over.forEach(function(b){h+=stepHtml(b,nk);});h+='</ol></div>';}
 if(tasks.length&&!lsGet("kotsu-hint-check"))h+='<p class="hint">Touche le <b>rond</b> quand une mission est faite. Touche son <b>nom</b> pour l’ouvrir en grand. <button class="linkbtn" data-act="hint-ok">Compris</button></p>';
 if(left.length>1&&S.day<=TODAY)h+='<button type="button" class="cta sec point-btn" data-point="1">Je fais le point</button>';
 h+='</section>';
 h+=renderForYou(c,sm,unread);
 h+=renderEdt(c,S.day);
 h+='</section>'+renderSide(c,plan)+'</div>';
 return h;
}
function stepHtml(b,nk){
 var task=isTask(b),done=task&&isDoneB(b),now=task&&keyOf(b)===nk;
 var pn=pictoName(b);
 if(!task)return '<li class="step calm"><span class="node-col"><span class="dot"></span></span><div class="st-txt"><span class="st-t">'+esc(b.t)+'</span><span class="st-l">'+esc(b.l)+'</span></div></li>';
 var node;
 if(b.k==="rel")node='<span class="node rel'+(done?" done":"")+'">'+(done?'':'<span class="np">'+svgPic(pn)+'</span>')+'</span>';
 else node='<span class="node-wrap"><input type="checkbox" class="chk node'+(now?" now":"")+(S.pop===b.id?" pop":"")+'" data-id="'+esc(b.id)+'" aria-label="Fait : '+esc(b.l)+'"'+(done?" checked":"")+'>'+(done?'':'<span class="np" aria-hidden="true">'+svgPic(pn)+'</span>')+(done&&S.diff[b.id]?diffBadge(S.diff[b.id]):'')+'</span>';
 var h='<li class="step'+(done?" done":"")+(now?" now":"")+(b.k==="loi"?" loi":"")+'"><span class="node-col">'+node+'</span><div class="st-txt">';
 h+=(now?'<span class="st-t acc">'+(S.day===TODAY?"À faire maintenant":"Première mission")+' · '+esc(b.over?"sans horaire":b.t)+'</span>':'<span class="st-t">'+esc(b.over?"Sans horaire":b.t)+'</span>');
 h+='<button class="st-l link" data-focus="'+esc(keyOf(b))+'">'+esc(b.l)+'</button>';
 if(b.d)h+='<span class="st-d">'+esc(b.d)+'</span>';
 if(b.k==="rel"&&b.rel)h+=renderRel(b.rel);
 if(b.k==="org"&&/sac de demain|sac de la rentr|pr[ée]parer la semaine/i.test(b.l))h+=wxHtml(addDays(S.day,1));
 if(done&&METH_KINDS[b.k]&&S.methOpen===b.id&&S.rate!==b.id)h+=methRow(b.id);
 else if(done&&METH_KINDS[b.k]&&S.meth[b.id]&&S.rate!==b.id)h+='<button class="linkbtn diff-link" data-mopen="'+esc(b.id)+'">Méthode : '+esc(methSummary(b.id))+' · modifier</button>';
 else if(done&&METH_KINDS[b.k]&&S.rate!==b.id)h+='<button class="linkbtn diff-link" data-mopen="'+esc(b.id)+'">Dire comment j’ai travaillé</button>';
 if(now)h+='<button type="button" class="cta step-go" data-focus="'+esc(keyOf(b))+'">Commencer</button>';
 if(done&&RATEABLE[b.k]){if(S.rate===b.id)h+=rateRow(b.id,b.l);else h+='<button class="linkbtn diff-link" data-rateopen="'+esc(b.id)+'">'+(S.diff[b.id]?"Difficulté "+S.diff[b.id]+"/5 · "+DIFF[S.diff[b.id]][0].toLowerCase()+" · modifier":"Noter la difficulté")+'</button>';}
 return h+'</div></li>';
}
function svgPic(name){return name&&PICTOS[name]?'<svg width="30" height="30" viewBox="0 0 48 48">'+PICTOS[name]+'</svg>':'';}
function renderRel(r){
 function row(lab,arr,code,empty){arr=subs(arr);if(!arr.length)return empty?'<div class="row"><em>'+lab+'</em><span class="none">'+empty+'</span></div>':"";var s='<div class="row"><em>'+lab+'</em>';arr.forEach(function(sub){var id=r.idp+"|"+code+"|"+sub;s+='<button class="chip" data-id="'+esc(id)+'" aria-pressed="'+(!!S.done[id])+'">'+esc(sub)+'</button>';});return s+'</div>';}
 return '<div class="rel">'+row("Du jour",r.today,"t")+row("De demain",r.tomorrow,"d","Pas de leçon à relire pour demain : profites-en pour avancer ou lire.")+'</div>';
}
function side(title,inner,cls){return '<section class="card side-card'+(cls?" "+cls:"")+'"><h2>'+title+'</h2>'+inner+'</section>';}
function renderSide(c,plan){
 var h='<aside class="side">';
 var p=mprog(c.id,S.day),w=weekProg(c.id,plan);
 var m=mentorFor(c.id);
 if(m)h+=mentorCard(m,false);
 var ag=activeGoals(c.id);
 if(ag.length)h+=side("Mon objectif",ag.slice(0,2).map(function(n){return goalHtml(n,true);}).join(""));
 var nd=addDays(S.day,1);var due=dueFor(c.id,nd);
 h+=side("À rendre demain, "+esc(fmtDate(nd,{weekday:"long",day:"numeric"})),due.length?'<ul class="dots">'+due.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+'</ul>':'<p class="none">Rien à rendre demain.</p>');
 var ev=evalsFor(c.id).filter(function(e){return e[0]>=S.day;});
 if(ev.length){var e=ev[0],d=dDiff(e[0],S.day);
  h+='<section class="card evalcard"><span class="kicker acc">'+esc(fmtDate(e[0],{weekday:"long",day:"numeric"}))+'</span><h2>'+(d===0?"Épreuve aujourd’hui":d===1?"Épreuve demain":"Épreuve dans "+d+" jours")+'</h2><p>'+esc(e[1])+'</p>'+(ev.length>1?'<a class="more" href="#'+esc(c.id)+'/semaine">'+(ev.length-1)+' autre'+(ev.length>2?"s":"")+' à venir</a>':'')+'</section>';}
 var vcs=offOf(S.day);if(vcs)h+='<section class="card side-card">'+vacCard(vcs,S.day)+'</section>';
 var td=tipOfDay(c);if(td)h+=tipDayCard(td,false);
 return h+'</aside>';
}
function weekGlance(cid,plan){var full=0,late=0,soon=0,w=weekProg(cid,plan),n=w.n,t=w.t; /* même compte que Mon parcours et les grades (0.34.0) */
 plan.data.days.forEach(function(d){var p=mprog(cid,d.date);if(!p.t)return;if(p.n===p.t)full++;else if(d.date<TODAY)late++;else soon++;});
 var days=[full+" jour"+(full>1?"s":"")+" bouclé"+(full>1?"s":"")];if(late)days.push(late+" en retard");if(soon)days.push(soon+" à venir");
 return '<section class="card side-card glance"><h2>En un coup d’œil</h2>'+(t?'<p class="gl-days">'+days.join(" · ")+'</p><p class="gl-num"><b>'+n+' mission'+(n>1?"s":"")+' sur '+t+'</b>'+(n<t?' <span>encore '+(t-n)+' pour la semaine</span>':' <span>tout est fait, bravo !</span>')+'</p><div class="track"><i style="width:'+Math.round(100*n/t)+'%"></i></div><p class="gl-note">« Relire les leçons » compte une mission par matière.</p>':'<p class="none">Rien de prévu cette semaine.</p>')+'</section>';}
function renderWeek(c,plan){
 var h='<div class="narrow">'+banner(c,esc(plan.data.title),"Ma semaine","")+weekToggle()+weekStep();
 if(weekNeutral(plan))h+='<p class="vac-note"><b>'+esc(plan.data.vac||"Vacances")+'</b> : cette semaine ne compte pas pour le grade, ni tenue, ni manquée.</p>';
 h+=weekGlance(c.id,plan);
 var ev=evalsFor(c.id);
 var evf=ev.filter(function(e){return dDiff(e[0],TODAY)>=0;}),evp=ev.filter(function(e){return dDiff(e[0],TODAY)<0;});
 h+=side("Épreuves à venir",(evf.length?'<ul class="ep-list">'+evf.map(function(e){var d=dDiff(e[0],TODAY);return '<li class="ep'+(d<=1?" hot":"")+'"><span class="ep-cd"><b>'+(d===0?"Auj.":d===1?"J-1":"J-"+d)+'</b><small>'+(d===0?"c’est aujourd’hui":d===1?"demain":"dans "+d+" jours")+'</small></span><span class="ep-t"><b>'+esc(e[1])+'</b><small>'+esc(fmtDate(e[0],{weekday:"long",day:"numeric",month:"long"}))+'</small></span></li>';}).join("")+'</ul>':'<p class="none">Aucune épreuve annoncée.</p>')+(evp.length?'<details class="more-notes"><summary>Passées ('+evp.length+')</summary>'+evp.map(function(e){return '<div class="ev past"><span>'+esc(e[1])+'<small>'+esc(fmtDate(e[0]))+'</small></span><b>passée</b></div>';}).join("")+'</details>':''));
 var ids=ideasFor(c.id).filter(function(x){return !x.date||x.date>=addDays(TODAY,-1);});
 if(!isPrim(c))h+=misKid(c);
 h+=side("Idées pour toi",(ids.length?ids.map(function(x){var id="idea|"+x.id;var k=(IDEA_KINDS.filter(function(z){return z[0]===x.kind;})[0]||["","Idée"])[1];
   return '<div class="xl">'+picto("Loisir",38)+'<span><small class="loi-t">'+esc(k)+(x.date?' · '+esc(fmtDate(x.date))+(x.time?' '+esc(x.time):''):'')+'</small><b>'+esc(x.title)+'</b>'+(x.detail?'<small>'+esc(x.detail)+'</small>':'')+(x.link?'<a href="'+esc(x.link)+'" rel="noopener" target="_blank">Lien</a>':'')+'</span><input type="checkbox" class="chk" data-id="'+esc(id)+'" aria-label="Fait : '+esc(x.title)+'"'+(S.done[id]?" checked":"")+'></div>';}).join(""):'<p class="none">Pas d’idée pour le moment.</p>')+kidIdeaBlock(c),"ideas-card");
 return h+'</div>';
}
function renderLibrary(c){
 var rt=rRoute(),br=rt&&readingFor(c.id).filter(function(x){return String(x.id)===rt.id;})[0];if(br)return renderBook(c,br,rt.m);
 var bk=booksFor(c.id);
 var h='<div class="narrow">'+banner(c,"Bibliothèque de l’Académie","Ma bibliothèque","",'<div class="hero-num"><b>'+bk.length+'</b><small>livre'+(bk.length>1?"s":"")+'</small></div><div class="hero-num"><b>'+fmtN(pagesOf(bk))+'</b><small>pages</small></div>');
 var cours=readingFor(c.id).filter(function(r){return r.status!=="fini";});cours.forEach(function(r){h+=readingCard(c,r);});
 h+='<section class="card side-card lus"><h2>Mes livres lus'+(bk.length?' <small class="cnt">('+bk.length+')</small>':'')+'</h2>'+(bk.length?firstN(bk,3,"lus-"+c.id,function(b){
  var rr=readingFor(c.id).filter(function(x){return String(x.book_id)===String(b.id);})[0];
  return openLine("b"+b.id,'<b>'+esc(b.title)+'</b><small>'+(b.finished?'lu le '+esc(fmtDate(b.finished,{day:"numeric",month:"short",year:"numeric"})):'')+'</small>',
   (b.author||b.pages?'<p>'+[b.author?esc(b.author):"",b.pages?fmtN(+b.pages)+" pages":""].filter(Boolean).join(" · ")+'</p>':'')+(rr?'<div class="btnrow rc-two">'+goBtn("btn sec",rPath(rr,"carnet"),"Mon carnet")+goBtn("btn sec",rPath(rr,"fiche"),"Ma fiche · "+sheetDone(rr)+"/5"+(sheetDone(rr)===5?" ✓":""))+'</div>':'<p class="none">Livre ajouté sans carnet.</p>'),"",
   '<button class="linkbtn del" type="button" data-delbook="'+esc(b.id)+'" aria-label="Retirer '+esc(b.title)+'">Retirer ce livre</button>',"bk");}):'<p class="none">Note ici chaque livre terminé, même pour le plaisir.</p>')+'</section>';
 h+='<section class="card side-card">'+(S.rstartOpen?'<form class="f" id="rstartf" data-child="'+esc(c.id)+'"><h2>Je commence un livre</h2><p class="det">Ton carnet de lecture t’aidera à retenir l’histoire et à faire ta fiche.</p><label for="rs-title">Titre<input id="rs-title" type="text" required></label><div class="cols two"><label for="rs-author">Auteur (facultatif)<input id="rs-author" type="text"></label><label for="rs-pages">Pages (facultatif)<input id="rs-pages" type="number" min="1" max="5000" inputmode="numeric"></label></div><div class="btnrow"><button class="btn" type="submit">Ouvrir mon carnet</button><button class="btn sec" type="button" data-rstart="0">Annuler</button></div>'+msgHtml("read")+(S.readingMissing&&!DEMO?'<p class="msg err">Exécutez d’abord le bloc SQL « v0.18.0 » dans Supabase.</p>':'')+'</form>':'<button class="cta'+(cours.length?" sec-cta":"")+'" type="button" data-rstart="1">Je commence un livre</button>')+'</section>';
 h+='<section class="card side-card">'+(S.bookOpen?bookForm(c.id):'<button class="cta sec-cta" type="button" data-act="book-open">J’ai fini un livre (sans carnet)</button>')+'</section>';
 return h+'</div>';
}
function renderFocus(c){
 var tasks=tasksOf(c.id,S.day);var i=-1;tasks.forEach(function(b,j){if(keyOf(b)===S.focus)i=j;});
 if(i<0){S.focus=null;return "";}
 var b=tasks[i],done=isDoneB(b),n=tasks.filter(isDoneB).length;
 var h='<div class="focus-bg" data-fclose="1"></div><div class="focus" role="dialog" aria-modal="true" aria-labelledby="f-title"><header><button class="fx" data-fclose="1" aria-label="Fermer">×</button><span class="fbar"><i style="width:'+Math.round(100*n/tasks.length)+'%"></i></span><b>'+(i+1)+'/'+tasks.length+'</b></header>';
 h+='<div class="fbody">'+picto(pictoName(b)||"Devoir",84)+'<span class="kicker acc">'+(KINDS[b.k]?esc(KINDS[b.k][0]):"Mission")+(b.over?"":" · "+esc(b.t))+'</span><h2 id="f-title">'+esc(b.l)+'</h2>'+(b.d?'<p>'+esc(b.d)+'</p>':'');
 if(b.k==="rel"&&b.rel)h+=renderRel(b.rel)+'<p class="st-d">Touche chaque matière quand elle est relue.</p>';
 var lrm=b.k==="rev"?lastRevMethods(c.id):[];
 if(lrm.length>=2&&lrm.every(function(x){return x.v.m.length&&x.v.m.every(function(k){return k==="relu";});}))h+='<div class="tipbox coach"><b>Coup de pouce</b><span>Tes dernières révisions : seulement relire le cours. Cette fois, essaie de te faire interroger ou de refaire des exercices sans la correction : c’est plus efficace pour retenir.</span></div>';
 var ft=tipFor(c.id,b.k==="lec"?"lec":b.k==="app"?"app":b.k==="rev"?"rev":b.k==="dev"?"dev":"x",(new Date(TODAY+"T12:00:00").getDate())+i);
 if(ft)h+='<div class="tipbox ctx"><span class="tip-src">'+esc(tipSrcLabel(ft))+'</span><b>'+esc(ft.title)+'</b><span>'+esc(ft.body)+'</span></div>';
 if(b.k==="rev")h+='<div class="tipbox">'+stampHtml(34,"努")+'<span>Une épreuve bien préparée, un vrai effort ? Ton mentor peut te remettre le sceau de l’effort.</span></div>';
 else if(b.k==="dev")h+='<div class="tipbox">'+stampHtml(34)+'<span>Bloqué ? Note ta question pour la poser au professeur.</span></div>';
 h+='</div><footer>';
 if(S.methFocus===b.id&&done)h+=methRow(b.id,"Valider et continuer");
 else if(S.askFocus===b.id&&done)h+=rateRow(b.id,b.l);
 else if(b.k==="rel")h+='<button class="cta" data-fnext="1">'+(done?"Suivante":"Continuer")+'</button>';
 else if(done)h+=(RATEABLE[b.k]?rateRow(b.id,b.l):'')+'<button class="cta sec" data-fundo="'+esc(b.id)+'">Pas encore fait</button><button class="cta" data-fnext="1">Suivante</button>';
 else h+='<button class="cta" data-fdone="'+esc(b.id)+'">C’est fait</button>';
 return h+'<button class="linkbtn" data-fclose="1">Plus tard</button></footer></div>';
}
function ptLabel(b){if(b.k==="rel"&&b.rel)return b.l+" ("+subs(b.rel.today).concat(subs(b.rel.tomorrow)).filter(function(x,i,a){return a.indexOf(x)===i;}).join(", ")+")";return b.l;}
function ptText(n){return "Valider"+(n?" ("+n+" cochée"+(n>1?"s":"")+")":"");}
function renderPoint(c){
 var tasks=tasksOf(c.id,S.day),sel=S.point.sel,n=0;
 var rows=tasks.map(function(b){var k=keyOf(b);if(isDoneB(b))return '<li class="prow done"><span aria-hidden="true">✓</span><span>'+esc(ptLabel(b))+' <small>(déjà cochée)</small></span></li>';if(sel[k])n++;return '<li><label class="prow"><input type="checkbox" data-pt="'+esc(k)+'"'+(sel[k]?" checked":"")+'><span>'+esc(ptLabel(b))+'</span></label></li>';}).join("");
 return '<div class="focus-bg" data-ptclose="1"></div><div class="focus point" role="dialog" aria-modal="true" aria-labelledby="pt-title"><header><button type="button" class="linkbtn pt-back" data-ptclose="1">← Retour</button></header><div class="fbody"><h2 id="pt-title">Je fais le point</h2><p>Coche ce que tu as déjà fait '+(S.day===TODAY?"aujourd’hui":"ce jour-là")+'.</p><ul class="plist">'+rows+'</ul></div><footer><button type="button" class="cta" data-ptok="1"'+(n?'':' disabled')+'>'+ptText(n)+'</button></footer></div>';}
/* plus difficile en premier : révision, devoir, leçon, lecture ; puis la plus longue */
function hardRank(b){return ({rev:4,dev:3,app:2,lec:1})[b.k]||0;}
function validPoint(c){
 var tasks=tasksOf(c.id,S.day).filter(function(b){return !isDoneB(b)&&S.point.sel[keyOf(b)];});if(!tasks.length)return;
 var ids=[];tasks.forEach(function(b){if(b.k==="rel"&&b.rel)relIds(b).forEach(function(i){if(!S.done[i])ids.push(i);});else ids.push(b.id);});
 var cands=tasks.filter(function(b){return RATEABLE[b.k]&&b.id;}).sort(function(a,b){return hardRank(b)-hardRank(a);}).map(function(b){return {id:b.id,l:b.l};});
 var day=S.day;S.point=null;S.rate=null;S.methOpen=null;
 S.ask=cands.length?{cid:c.id,day:day,cands:cands,id:cands[0].id}:null;
 showUndo(ids,tasks.length>1?tasks.length+" missions cochées":tasks[0].l);
 ids.forEach(function(i){setDone(i,true,true);});
 var el=document.querySelector(".askbox");if(el)el.scrollIntoView({block:"center"});else window.scrollTo(0,0);
}
function msgHtml(k){var m=S.msg[k];return m?'<p class="msg'+(m.e?" err":"")+'">'+esc(m.t)+'</p>':"";}
function kidOptions(withAll){return children().map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>';}).join("")+(withAll?'<option value="tous">Tous</option>':'');}
var PTABS=[["semaine","Semaine","Avancement"],["enfants","Enfants","Loisir"],["retours","Retours et conseils","Prof"],["actions","Actions","Devoir"]];
function pTab(){var s=(location.hash||"").replace("#","").split("/");return s[0]==="parents"&&["enfants","retours","actions"].indexOf(s[1])>=0?s[1]:"semaine";}
function pTabsNav(cur){var pend=S.ideas.filter(function(x){return x.status==="proposee"&&!isArch(x.child);}).length;
 return '<nav class="ptabs" aria-label="Sections de l’espace Parents">'+PTABS.map(function(t){var n=t[0]==="enfants"?pend:t[0]==="semaine"?planAlerts().now.length:0;return '<a class="ptab" href="#parents'+(t[0]==="semaine"?"":"/"+t[0])+'"'+(t[0]===cur?' aria-current="page"':'')+'>'+picto(t[2],26)+'<span>'+esc(t[1])+'</span>'+(n?'<b class="pbadge" aria-label="'+n+(t[0]==="semaine"?' à vérifier':' à valider')+'">'+n+'</b>':'')+'</a>';}).join("")+'</nav>';}
var MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
function alertDate(n,p){var s=(n[0]+" "+n[1]).toLowerCase(),re=/(\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/g,m,best=null;
 var y0=+p.data.days[0].date.slice(0,4),m0=+p.data.days[0].date.slice(5,7);
 while((m=re.exec(s))){var mo=MOIS.indexOf(m[2])+1,y=y0+(mo<m0-6?1:0),d=y+"-"+(mo<10?"0":"")+mo+"-"+(+m[1]<10?"0":"")+(+m[1]);if(!best||d>best)best=d;}
 return best;}
var JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
function syncStale(){var o=S.syncOk;if(!o||!o.ran_at||S.offline)return null;var t=new Date(o.ran_at),h=(Date.now()-t.getTime())/3600e3;if(!(h>24))return null;
 var p=function(n){return (n<10?"0":"")+n;},quand=JOURS[t.getDay()]+" "+p(t.getDate())+"/"+p(t.getMonth()+1)+" à "+t.getHours()+"h"+p(t.getMinutes()),j=Math.floor(h/24);
 return {t:"Synchro trop ancienne",sync:1,d:TODAY,x:"Dernière synchro réussie : "+quand+" (il y a "+(j>=2?j+" jours":Math.floor(h)+" h")+"). Les nouveaux devoirs d’EcoleDirecte n’entrent plus dans le planning. Vérifiez que le PC de la maison est allumé, puis double-cliquez sur « Synchro planning »."};}
function alertKey(a){var s=a.t+"|"+a.x,h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return "alerte|"+h.toString(36)+s.length.toString(36);}
function planAlerts(){var out=[],seen={},arch=allKids().filter(function(c){return c.archived;}).map(function(c){return c.name;}),st=syncStale();
 S.plans.forEach(function(p){var days=p.data&&p.data.days;if(!days||!days.length)return;var last=days[days.length-1].date;if(last<addDays(TODAY,-21))return;
  (p.data.notes||[]).forEach(function(n){var k=n[0]+"|"+n[1];if(seen[k]||arch.indexOf(String(n[0]).split(" : ")[0])>=0)return;seen[k]=1;var a={t:n[0],x:n[1],d:alertDate(n,p)||last};a.k=alertKey(a);a.ok=!!S.done[a.k];out.push(a);});});
 var now=out.filter(function(a){return a.d>=TODAY&&!a.ok;}).sort(function(a,b){return a.d<b.d?-1:1;});if(st)now.unshift(st);
 return {now:now,past:out.filter(function(a){return a.d<TODAY||a.ok;}).sort(function(a,b){return a.d<b.d?1:-1;})};}
function alertAct(a){return a.ok?'<span class="a-act"><em class="a-tag">Traitée</em><button class="btn sec mini" data-alertundo="'+esc(a.k)+'">Remettre à vérifier</button></span>':a.d>=TODAY?'<span class="a-act"><button class="btn sec mini" data-alertok="'+esc(a.k)+'" aria-label="Marquer comme traitée : '+esc(a.t)+'">Traitée</button></span>':'';}
// Une ligne « Prénom · le problème » ; le détail et « Traitée » s'ouvrent au toucher.
function alertHead(a){var i=a.t.indexOf(" : ");if(i<0)return [a.t,""];var who=a.t.slice(0,i),what=a.t.slice(i+3),m=/^« ([^:»]+) : /.exec(a.x);
 if(m&&what.indexOf("devoir découvert")===0)what=m[1].trim()+what.slice(6);
 return [who,what.charAt(0).toUpperCase()+what.slice(1)];}
function alertItem(a){var hd=alertHead(a),k="al-"+a.k;
 return '<li><details class="aline" data-more="'+esc(k)+'"'+(S.open&&S.open[k]?" open":"")+'><summary><span class="al-t"><b>'+esc(hd[0])+'</b>'+(hd[1]?' · '+esc(hd[1]):'')+'</span><span class="chev" aria-hidden="true">›</span></summary><div class="al-body"><span>'+esc(a.x)+'</span>'+alertAct(a)+'</div></details></li>';}
function moreBox(k,cls,sum,body){return '<details class="'+cls+'" data-more="'+k+'"'+(S.open&&S.open[k]?" open":"")+'><summary><span class="al-t">'+sum+'</span><span class="chev" aria-hidden="true">›</span></summary>'+body+'</details>';}
function edAlert(){if(!edFail()||S.offline)return null;var s=S.sync,l=s.details.devoirs_lus_le,d=new Date(s.ran_at);
 return {t:"EcoleDirecte n’a pas répondu",x:"La connexion n’a pas fonctionné ("+JOURS[d.getDay()]+" à "+d.getHours()+"h"+("0"+d.getMinutes()).slice(-2)+"). Regardez directement dans l’appli EcoleDirecte s’il y a de nouveaux devoirs"+(l?" (dernière lecture : "+fmtDate(l,{day:"numeric",month:"long"})+")":"")+"."};}
function renderSyncAlert(){var st=syncStale()||edAlert();return st?'<section class="alerts-card syncbox"><div class="a-sync"><b>'+esc(st.t)+'</b><span>'+esc(st.x)+'</span></div></section>':"";}
function renderAlerts(){var al=planAlerts(),now=al.now.filter(function(a){return !a.sync;});
 var h='<section class="alerts-card'+(now.length?"":" calm")+'"><h2>'+(now.length?'À vérifier <small class="cnt">('+now.length+')</small>':'Aucune alerte en cours')+'</h2>';
 if(now.length)h+='<ul class="alist">'+now.slice(0,3).map(alertItem).join("")+'</ul>';
 if(now.length>3)h+=moreBox("amore","amore",(now.length===4?'Voir 1 autre':'Voir les '+(now.length-3)+' autres'),'<ul class="alist">'+now.slice(3).map(alertItem).join("")+'</ul>');
 if(al.past.length)h+=moreBox("ahist","ahist",'Historique ('+al.past.length+')','<ul class="alist">'+al.past.map(alertItem).join("")+'</ul>');
 return h+'</section>';}
function weekBar(plan,tp,sub){var i=weekIdx(),title="Semaine";
 if(plan){var ds=plan.data.days,f=ds[0].date,l=ds[ds.length-1].date,m={day:"numeric",month:"short"};title="Semaine du "+(f.slice(5,7)===l.slice(5,7)?+f.slice(8):fmtDate(f,m))+" au "+fmtDate(l,m);}
 var btn=function(n,lab,ch,off){return '<button type="button" data-wstep="'+n+'" aria-label="'+lab+'"'+(off?' disabled':'')+'>'+ch+'</button>';};
 return '<section class="hero weekbar" aria-label="Choisir la semaine" style="background-color:'+tp.bg+';color:'+tp.txt+'">'+btn(-1,"Semaine précédente","‹",i<=0)+'<div><h1>'+esc(title)+'</h1><small>'+sub+'</small></div>'+btn(1,"Semaine suivante","›",i>=S.plans.length-1)+'</section>';}
function kidLine(c){var t=theme(c),mp=mprog(c.id,TODAY),left=mp.t-mp.n,ev=evalsFor(c.id).filter(function(e){return e[0]>=TODAY;})[0];
 var st=mp.t?(left?left+" à faire aujourd’hui":"tout est fait aujourd’hui"):"rien de prévu aujourd’hui";
 return '<button class="kidcard kidline" data-go="'+esc(c.id)+'" data-day="'+TODAY+'" style="--child:'+t.bg+'"><span class="kc-txt"><span class="kl"><b>'+esc(c.name)+'</b> · '+st+'</span>'+(ev?'<small class="evtxt">Épreuve '+esc(fmtDate(ev[0],{weekday:"short",day:"numeric"}))+' : '+esc(ev[1])+'</small>':'<small>Aucune épreuve annoncée</small>')+'</span><span class="chev" aria-hidden="true">›</span></button>';}
function goForm(id){S.lastFold=id;if(pTab()!=="actions"){S.afterRender=id;location.hash="#parents/actions";return;}render();var el=document.getElementById(id);if(el)(el.closest("details")||el).scrollIntoView({block:"start"});}
function renderExtrasParents(){
 var f=S.xFilter||"",all=S.extras.filter(function(e){return f?e.child===f||e.child==="tous":!isArch(e.child);});
 var key=function(e){return e.child+"|"+(e.kind==="rev"?"rev":"")+"|"+xNorm(e.subject||"")+"|"+xNorm(e.text)+"|"+xDoDay(e);};
 var dup=function(e){var k=key(e);return S.extras.some(function(o){return o!==e&&key(o)===k;});};
 var up=all.filter(function(e){return xDoDay(e)>=TODAY;}).sort(function(a,b){return xDoDay(a)<xDoDay(b)?-1:xDoDay(a)>xDoDay(b)?1:0;});
 var past=all.filter(function(e){return xDoDay(e)<TODAY;}).sort(function(a,b){return xDoDay(a)<xDoDay(b)?1:-1;});
 var nd=all.filter(dup).length;
 function row(e){var c=child(e.child),id=String(e.id),rev=e.kind==="rev";
  if(String(S.editExtra)===id){var dv=xDoDay(e);
   return '<form class="xl xedit" data-xform="'+esc(id)+'"><div class="xe-grid"><label>Enfant<select name="child">'+kidOptions(true).replace('value="'+esc(e.child)+'"','value="'+esc(e.child)+'" selected')+'</select></label><label>'+(rev?"Jour de l’épreuve":"Jour où la faire")+'<input name="day" type="date" value="'+esc(dv)+'" required></label><label>Matière<input name="subject" type="text" value="'+esc(e.subject||"")+'"></label><label>Type<select name="kind">'+[["dev","Devoir à faire"],["app","Leçon à apprendre"],["lec","Lecture"],["rev","Évaluation"]].map(function(k){return '<option value="'+k[0]+'"'+(e.kind===k[0]?" selected":"")+'>'+k[1]+'</option>';}).join("")+'</select></label><label class="xe-wide">Consigne<textarea name="text" required>'+esc(e.text)+'</textarea></label></div><div class="nr-btns"><button class="btn mini" type="submit">Enregistrer</button><button class="btn sec mini" type="button" data-act="xedit-cancel">Annuler</button></div></form>';}
  return openLine("x"+id,'<b>'+esc(c?c.name:"Tous")+'</b> · '+(rev?"épreuve ":"")+esc(fmtDate(xDoDay(e)))+' · '+esc(e.subject||e.text)+(dup(e)?' <em class="xtag">En double ?</em>':''),'<small>'+(rev?"Épreuve le ":"À faire le ")+esc(fmtDate(xDoDay(e),{weekday:"long",day:"numeric",month:"long"}))+'</small><p>'+esc((e.subject?e.subject+" : ":"")+e.text)+'</p>','<button class="btn sec mini" data-editx="'+esc(id)+'">Modifier</button>','<button class="linkbtn del" data-delx="'+esc(id)+'">Supprimer cette mission</button>',dup(e)?"xdup":"");}
 var h='<section class="card xcard"><div class="ftitle">'+picto("Devoir",36)+'<h2>Missions ajoutées à la main</h2></div>';
 h+='<p class="det">Date affichée : le jour où <b>la faire</b> (pour une évaluation : le jour de l’épreuve). Une mission supprimée ou modifiée change tout de suite dans la journée de l’enfant.</p>';
 if(S.extras.length)h+='<div class="xfilter" role="group" aria-label="Filtrer par enfant">'+[["","Tous les enfants"]].concat(children().map(function(c){return [c.id,c.name];})).map(function(o){return '<button type="button" class="chip'+(f===o[0]?" on":"")+'" aria-pressed="'+(f===o[0])+'" data-xfilter="'+esc(o[0])+'">'+esc(o[1])+'</button>';}).join("")+'</div>';
 if(nd)h+='<p class="msg err">'+nd+' mission'+(nd>1?"s semblent":" semble")+' en double (même enfant, même matière, même consigne, même jour) : gardez-en une et supprimez l’autre.</p>';
 h+=msgHtml("xlist");
 h+='<h3 class="sub-h">À venir ('+up.length+')</h3>'+(up.length?firstN(up,6,"xup",row):'<p class="none">Aucune pour le moment.</p>');
 if(past.length)h+='<details class="more-notes"'+(S.open&&S.open.xpast?" open":"")+' data-more="xpast"><summary>Passées ('+past.length+')</summary>'+past.map(row).join("")+'</details>';
 return h+'</section>';
}
function renderSealsParents(){
 var h='<section class="card seals-card"><div class="ftitle">'+stampHtml(36,"努")+'<h2>Sceaux et messages du mentor</h2></div><p class="det">Pour corriger ou retirer un sceau ou un message déjà donné. « Modifier » ouvre le formulaire dans l’onglet Actions.</p>';
 function srow(x){return openLine("s"+x.id,'<b>'+esc((x.title||"")+(x.note?" · "+x.note:""))+'</b> · '+esc(fmtDate(x.date||x.created_at.slice(0,10))),'<p>'+esc((x.title||"")+(x.note?" · "+x.note:""))+'</p>'+(x.message?'<small>« '+esc(x.message)+' »</small>':''),'<button class="btn sec mini" data-editstamp="'+esc(x.id)+'">Modifier</button>','<button class="linkbtn del" data-delstamp="'+esc(x.id)+'">Supprimer ce sceau</button>');}
 h+='<h3 class="sub-h">Sceaux</h3>';
 var any=false;
 children().forEach(function(c){var st=stampsFor(c.id);if(!st.length)return;any=true;
  h+='<div class="nk"><h4>'+esc(c.name)+' <small class="cnt">('+st.length+')</small></h4>'+st.slice(0,3).map(srow).join("")+(st.length>3?'<details class="more-notes"'+(S.open&&S.open["sk-"+c.id]?" open":"")+' data-more="sk-'+esc(c.id)+'"><summary>Voir les '+(st.length-3)+' autres</summary>'+st.slice(3).map(srow).join("")+'</details>':'')+'</div>';});
 if(!any)h+='<p class="none">Aucun sceau donné pour le moment.</p>';
 var ms=S.sensei.filter(function(m){return !isArch(m.child);}).sort(function(a,b){return a.created_at<b.created_at?1:-1;});
 function mrow(m){var c=child(m.child);return openLine("m"+m.id,'<b>'+esc(c?c.name:"Toute la promotion")+'</b> · '+esc(fmtDate(m.created_at.slice(0,10)))+' · '+esc(m.text),'<p>'+esc(m.text)+'</p>','<button class="btn sec mini" data-editmsg="'+esc(m.id)+'">Modifier</button>','<button class="linkbtn del" data-delmsg="'+esc(m.id)+'">Supprimer ce message</button>');}
 h+='<h3 class="sub-h">Messages du mentor</h3>'+(ms.length?ms.slice(0,3).map(mrow).join("")+(ms.length>3?'<details class="more-notes"'+(S.open&&S.open["mm"]?" open":"")+' data-more="mm"><summary>Voir les '+(ms.length-3)+' autres</summary>'+ms.slice(3).map(mrow).join("")+'</details>':''):'<p class="none">Aucun message pour le moment.</p>');
 return h+'</section>';
}
function renderParents(noFam){
 var h="";var tp=THEMES[themeName(null)];var tab=noFam?"semaine":pTab();
 if(!noFam)h+=pTabsNav(tab);
 if(noFam){
  h+='<div class="card warn"><h2>Il manque les réglages de la famille</h2><p>Importez le fichier d’historique (réglages, semaines déjà faites et coches).</p></div>';
 } else if(tab==="semaine"){
  var plan=planOf(S.day);
  var tot={n:0,t:0};children().forEach(function(c){var w=weekProg(c.id,plan);tot.n+=w.n;tot.t+=w.t;});
  var evc=0;children().forEach(function(c){evc+=evalsFor(c.id).filter(function(e){return e[0]>=TODAY&&dDiff(e[0],TODAY)<=7;}).length;});
  h+=renderSyncAlert();
  if(S.sync&&S.sync.status==="mfa"&&S.sync.details)h+='<div class="card warn"><h2>Question de sécurité EcoleDirecte</h2><p>Double-cliquez sur « Synchro planning » sur le PC : la question s’affiche dans la fenêtre, tapez le numéro de la bonne réponse.</p></div>';
  else if(S.sync&&S.sync.status==="error")h+='<div class="card warn"><h2>La dernière synchronisation a échoué</h2><p>'+esc(S.sync.message||"")+'</p><p>Regardez les devoirs directement dans l’appli EcoleDirecte, puis relancez « Synchro planning ».</p></div>';
  h+=weekBar(plan,tp,pct(tot)+' % fait · '+evc+' épreuve'+(evc>1?"s":"")+' à 7 jours');
  h+=renderAlerts();
  h+='<div class="kidcards">'+children().map(kidLine).join("")+'</div>';
  if(bkLate())h+='<a class="pline bk-late" href="#parametres/sauvegarde"><span class="al-t">'+(S.lastBk?"Sauvegarde à refaire : plus de 3 mois":"Pensez à faire une sauvegarde")+'</span><span class="chev" aria-hidden="true">›</span></a>';
  var pendN=S.ideas.filter(function(x){return x.status==="proposee"&&!isArch(x.child);}).length;
  if(pendN)h+='<a class="palert" href="#parents/enfants">'+picto("Loisir",28)+'<span><b>'+pendN+' proposition'+(pendN>1?"s":"")+'</b> des enfants attend'+(pendN>1?"ent":"")+' votre réponse</span><span class="chev" aria-hidden="true">›</span></a>';
  // Le bilan monte sur le premier écran le week-end seulement ; en semaine, il est avec les lignes repliées.
  var wdn=new Date(TODAY+"T12:00:00").getDay(),wkend=wdn===0||wdn===6;
  var bilan='<a class="pline bilan-cta'+(wkend?" hot":"")+'" href="#parents/bilan"><span class="al-t">'+(wdn===0?"C’est dimanche : bilan de la semaine":wdn===6?"Demain, le bilan de la semaine":"Bilan de la semaine")+'</span><span class="chev" aria-hidden="true">›</span></a>';
  if(wkend)h+=bilan;
  if(plan){
   var days=plan.data.days;
   h+='<section class="card ovcard"><div class="ftitle">'+picto("Avancement",36)+'<h2>Avancement de la semaine</h2></div><div class="ovwrap"><table class="ov"><thead><tr><th></th>';
   days.forEach(function(d){h+='<th>'+esc(d.short)+' '+d.num+'</th>';});
   h+='<th>Semaine</th></tr></thead><tbody>';
   children().forEach(function(c){var t=theme(c);h+='<tr style="--child:'+t.bg+'"><td class="n"><i></i>'+esc(c.name)+'</td>';
    days.forEach(function(d){var p=prog(c.id,d.date);h+='<td><button class="cell'+(p.t&&p.n===p.t?" full":"")+'" data-go="'+esc(c.id)+'" data-day="'+d.date+'" aria-label="'+esc(c.name)+', '+esc(d.long)+'"><i class="bar"><i style="width:'+pct(p)+'%"></i></i><small>'+p.n+'/'+p.t+'</small></button></td>';});
    h+='<td><b>'+pct(weekProg(c.id,plan))+' %</b></td></tr>';});
   h+='</tbody></table></div></section>';
  }
  if(!wkend)h+=bilan;
  if(plan){
   var hardAll=children().map(function(c){return [c,hardOf(c.id,plan)];}).filter(function(x){return x[1].length;});
   var nHard=hardAll.reduce(function(n,x){return n+x[1].length;},0);
   h+=moreBox("phard","pline hardcard",'Points difficiles : '+(nHard||"aucun"),'<div class="pl-body">'+(hardAll.length?hardAll.map(function(x){return '<div class="hard-kid"><b>'+esc(x[0].name)+'</b><ul>'+x[1].map(function(m){return '<li>'+diffBadge(m.n)+'<span>'+esc(m.l)+'<small>'+esc(fmtDate(m.date))+' · '+DIFF[m.n][0]+'</small></span></li>';}).join("")+'</ul></div>';}).join(""):'<p class="none">Aucune mission notée 4 ou 5 cette semaine. Les enfants notent la difficulté quand ils cochent un devoir, une leçon, une révision ou une lecture.</p>')+(S.diffMissing&&!DEMO?'<p class="msg err">Exécutez le bloc SQL « v0.9.0 » dans Supabase pour enregistrer les notes.</p>':'')+parentTipFor("diff",weekNum())+'</div>');
   var msAll=children().map(function(c){return [c,methStats(c.id,plan)];}).filter(function(x){return x[1];});
   var nMeth=msAll.reduce(function(n,x){return n+x[1].tot;},0);
   h+=moreBox("pmeth","pline methcard",'Méthodes de travail : '+(nMeth?nMeth+" décrite"+(nMeth>1?"s":""):"rien encore"),'<div class="pl-body">'+(msAll.length?msAll.map(function(x){var st=x[1];var arr=Object.keys(st.cnt).sort(function(a,b){return st.cnt[b]-st.cnt[a];});
    return '<div class="mk"><b>'+esc(x[0].name)+'</b><small>'+st.tot+' révision'+(st.tot>1?"s":"")+'/leçon'+(st.tot>1?"s":"")+' décrite'+(st.tot>1?"s":"")+(st.mins?' · '+st.mins+' min au total':'')+'</small><div class="m-bars">'+arr.map(function(k){return '<span class="mbar"><i style="width:'+Math.round(100*st.cnt[k]/st.tot)+'%"></i><em>'+esc(methLabel(k))+' · '+st.cnt[k]+'</em></span>';}).join("")+'</div>'+(arr.length===1&&arr[0]==="relu"?'<p class="det">Uniquement « relu le cours » : l’encourager à se faire interroger ou à refaire des exercices.</p>':'')+'</div>';}).join(""):'<p class="none">Les enfants décrivent leur méthode après une révision ou une leçon.</p>')+(S.methMissing&&!DEMO?'<p class="msg err">Exécutez le bloc SQL « v0.11.0 » pour enregistrer les méthodes.</p>':'')+parentTipFor("meth",weekNum())+'</div>');
  }
  h+=lockOn()?'<div class="lockhint"><button class="btn sec mini lockbtn" type="button" data-act="lock-now">Verrouiller l’espace Parents</button></div>':'<div class="lockhint nocode"><span>Pas encore de code parent pour protéger cet espace.</span><a class="btn sec mini" href="#parametres/code">Créer le code</a></div>';
 }
 h+='<div class="cols">';
 if(!noFam&&tab==="enfants"){
  h+=misParents();
  var pendI=S.ideas.filter(function(x){return x.status==="proposee"&&!isMis(x)&&!isArch(x.child);});
  h+='<section class="card"><div class="ftitle">'+picto("Loisir",36)+'<h2>Idées proposées</h2></div>'+(pendI.length?'<div class="pend-ideas"><p class="ki-title">À valider ('+pendI.length+')</p>'+pendI.map(function(x){var c=child(x.proposed_by||x.child);var k=(IDEA_KINDS.filter(function(z){return z[0]===x.kind;})[0]||["","Idée"])[1];
   return '<div class="pi-row"><span><b>'+esc(x.title)+'</b><small>Proposée par '+esc(c?c.name:"un enfant")+' · '+esc(k)+(x.detail?' · '+esc(x.detail):'')+(x.date?' · souhaitée le '+esc(fmtDate(x.date)):'')+'</small></span>'+(String(S.ideaEdit)===String(x.id)?ideaCpForm(x,c):'<div class="pi-act"><label class="pi-date">Date<input type="date" data-idate="'+esc(x.id)+'" value="'+esc(x.date||"")+'"></label><button class="btn mini coral" data-ideaok="'+esc(x.id)+'">Accepter</button><button class="btn sec mini" data-ideaedit="'+esc(x.id)+'">Modifier</button><button class="btn sec mini" data-ideano="'+esc(x.id)+'">Refuser</button></div>')+'</div>';}).join("")+'</div>':'')+(S.ideas.filter(ideaVue).length?firstN(S.ideas.filter(ideaVue),3,"ido",function(x){var c=child(x.child);return openLine("i"+x.id,'<b>'+esc(c?c.name:"Tous")+'</b> · '+esc(x.title),'<p>'+esc(x.title)+(x.detail?' : '+esc(x.detail):'')+'</p><small>'+(x.date?esc(fmtDate(x.date,{weekday:"long",day:"numeric",month:"long"})):'Sans date')+(S.done["idea|"+x.id]?' · fait':'')+(x.original?' · <em class="xtag cp">contre-proposition</em>':'')+'</small>',"",'<button class="linkbtn del" data-delidea="'+esc(x.id)+'">Supprimer cette idée</button>');}):'<p class="none">Aucune idée pour le moment.</p>')+'</section>';
  h+='<section class="card"><div class="ftitle">'+picto("Lecture",44)+'<h2>Bibliothèque des enfants</h2></div>'+children().map(function(c){var bk=booksFor(c.id);var sum='<b>'+esc(c.name)+'</b><small>'+bk.length+' livre'+(bk.length>1?"s":"")+' · '+fmtN(pagesOf(bk))+' pages</small>';
   var rp=readingParents(c);
   if(!bk.length&&!rp)return '<div class="xl"><span>'+sum+'</span></div>';
   return '<details class="libkid"><summary><span>'+sum+(readingFor(c.id).filter(function(r){return r.status!=="fini";}).length?'<small>· lecture en cours</small>':'')+'</span><span class="lk-more">Voir les livres</span></summary>'+rp+'<ul class="books">'+bk.map(function(b){return '<li><span><b>'+esc(b.title)+'</b>'+(b.author?' · '+esc(b.author):'')+'<small>'+(b.pages?fmtN(+b.pages)+' pages · ':'')+(b.finished?'fini le '+esc(fmtDate(b.finished,{day:"numeric",month:"long"})):'')+'</small></span></li>';}).join("")+'</ul><a class="linkbtn" href="#'+esc(c.id)+'/livres">Ouvrir la bibliothèque de '+esc(c.name)+'</a></details>';}).join("")+'</section>';
  h+=renderExtrasParents();
  h+=renderSealsParents();
  h+=renderTeamParents();
 }
 if(!noFam&&tab==="retours"){
  h+=renderNotesParents();
  h+=renderParentTips();
  h+=renderTipsParents();
 }
 if(!noFam&&tab==="actions"){
  h+='<div class="acts-wrap"><p class="acts-intro">Touchez une action pour ouvrir son formulaire.</p><div class="acts big"><h3 class="acts-group" data-g="add">Ajouter du travail</h3><h3 class="acts-group" data-g="enc">Encourager</h3><h3 class="acts-group" data-g="tr">Transmettre</h3>';
  // tampon
  var evOpts=[];children().forEach(function(c){evalsFor(c.id).forEach(function(e){if(e[0]<=addDays(TODAY,1))evOpts.push([c.id,e[1]+" ("+fmtDate(e[0])+")"]);});});
  h+=noteForm();
  h+=tipForm();
  var es=S.editStamp?S.stamps.filter(function(x){return String(x.id)===String(S.editStamp);})[0]||null:null;
  h+='<form class="card f stamp-card" id="stampf"><div class="ftitle">'+stampHtml(52,"努")+'<h2>'+(es?"Modifier le sceau":"Donner un sceau")+'</h2></div><p>Un vrai effort, une épreuve bien préparée ? L’enfant reçoit le sceau de l’effort dans « Mon parcours ».</p>';
  h+='<label for="s-child">Enfant<select id="s-child">'+kidOptions(false).replace(es?'value="'+esc(es.child)+'"':'@@','value="'+esc(es?es.child:"")+'" selected')+'</select></label>';
  h+='<label for="s-title">Pour quoi<input id="s-title" type="text" list="s-evals" required placeholder="ex. SVT : la digestion" value="'+esc(es?es.title||"":"")+'"><datalist id="s-evals">'+evOpts.map(function(o){return '<option value="'+esc(o[1])+'">';}).join("")+'</datalist></label>';
  h+='<div class="cols two"><label for="s-note">Note (facultatif)<input id="s-note" type="text" placeholder="ex. 17/20" value="'+esc(es?es.note||"":"")+'"></label><label for="s-date">Date<input id="s-date" type="date" value="'+esc(es?(es.date||es.created_at.slice(0,10)):TODAY)+'"></label></div>';
  h+='<label for="s-msg">Message<input id="s-msg" type="text" placeholder="ex. Tes révisions ont payé !" value="'+esc(es?es.message||"":"")+'"></label>';
  h+='<div class="btnrow"><button class="btn stamp-btn" type="submit">'+(es?"Enregistrer les modifications":"Remettre le sceau")+'</button>'+(es?'<button class="btn sec" type="button" data-act="stamp-cancel">Annuler</button>':'')+'</div>'+msgHtml("stamp")+(S.stampsMissing?'<p class="msg err">Exécutez d’abord le bloc SQL de la version 0.3.0 dans Supabase.</p>':'')+'</form>';
  h+=boostForm();
  h+=teamForm();
  // mot du sensei
  var em=S.editSensei?S.sensei.filter(function(x){return String(x.id)===String(S.editSensei);})[0]||null:null;
  h+='<form class="card f sensei-card" id="senseif"><h2>'+(em?"Modifier le message":"Message du mentor")+'</h2><p>Affiché 4 jours dans la journée de l’enfant (« Pour toi », ou « Pour toute la promotion »), puis gardé dans « Mon parcours ».</p>';
  h+='<label for="m-child">Pour<select id="m-child">'+(em?kidOptions(true).replace(/ selected/g,"").replace('value="'+esc(em.child)+'"','value="'+esc(em.child)+'" selected'):kidOptions(true))+'</select></label>';
  h+='<label for="m-text">Message<textarea id="m-text" required placeholder="ex. Ta fiche est propre. Ce soir, fais-toi interroger : dix questions.">'+esc(em?em.text:"")+'</textarea></label>';
  h+='<div class="btnrow"><button class="btn" type="submit">'+(em?"Enregistrer les modifications":"Publier")+'</button>'+(em?'<button class="btn sec" type="button" data-act="sensei-cancel">Annuler</button>':'')+'</div>'+msgHtml("sensei")+'</form>';
  // mission : une mission ou une liste collée (deux onglets)
  var mtab=S.mTab||((S.bulk.items||S.bulk.text||S.msg.bulk)?"list":"one");
  h+='<div class="card f mission-card" id="missionf"><div class="mtabs" role="tablist" aria-label="Façon d’ajouter">'+[["one","Une mission"],["list","Coller une liste"]].map(function(x){return '<button type="button" role="tab" class="btn mtab'+(mtab===x[0]?"":" sec")+'" aria-selected="'+(mtab===x[0])+'" data-mtab="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
  var nd=addDays(TODAY,1);
  h+='<form class="card f" id="addhw"'+(mtab!=="one"?" hidden":"")+'><h2 class="sr-only">Ajouter une mission</h2><p>Pour un devoir ponctuel absent d’EcoleDirecte. Placé dans le planning à la prochaine synchronisation.</p>';
  h+='<label for="x-child">Enfant<select id="x-child">'+kidOptions(true)+'</select></label>';
  h+='<fieldset class="segs"><legend>Cette date est</legend><label class="seg"><input type="radio" name="x-sem" value="faire" checked><span>À faire le…</span></label><label class="seg"><input type="radio" name="x-sem" value="rendre"><span>À rendre le…</span></label></fieldset>';
  h+='<label for="x-due">Date<input id="x-due" type="date" value="'+nd+'" required></label>';
  h+='<label for="x-subj">Matière<input id="x-subj" type="text" placeholder="ex. Français"></label>';
  h+='<label for="x-text">Consigne<textarea id="x-text" required placeholder="ex. Lire 20 pages et faire un résumé de 10 lignes"></textarea></label>';
  h+='<label for="x-kind">Type<select id="x-kind"><option value="dev">Devoir à faire</option><option value="app">Leçon à apprendre</option><option value="lec">Lecture</option><option value="rev">Évaluation</option></select></label>';
  h+='<button class="btn" type="submit">Ajouter</button>'+msgHtml("addhw")+'</form>';
  // saisie rapide
  h+='<form class="card f wide" id="bulk"'+(mtab!=="list"?" hidden":"")+'><h2 class="sr-only">Coller une liste de missions</h2><p>Collez la liste telle que vous la recevez : une ligne avec le prénom (ou « tous »), puis une ligne par date et une mission par ligne, sous la forme « Matière : consigne ». La matière est tout ce qui précède le premier « : » (ex. « M. X. - Français »). Sans prénom dans le texte, choisissez l’enfant ci-dessous. Rien n’est enregistré avant « Enregistrer » sous l’aperçu.</p>';
  h+='<label for="bulk-text">Missions<textarea id="bulk-text" spellcheck="true" style="min-height:200px" placeholder="Exemple :&#10;Devoirs de Léa pour la semaine du 30/11 au 06/12 :&#10;* lundi 30/11; M. X. - Français : Recopier le verbe n°24 : acheter&#10;* mardi 01/12; M. X. - Maths : Exercices 3 et 4 page 52&#10;* mercredi 02/12; Lecture : Lire 10 pages&#10;&#10;Tom, Zoé&#10;samedi 05/12 : Arabe : lecture + vocabulaire">'+esc(S.bulk.text)+'</textarea></label>';
  h+='<div class="cols three"><label for="bulk-child">Enfant si aucun prénom n’est écrit<select id="bulk-child"><option value="">—</option>'+kidOptions(true)+'</select></label><label for="bulk-subj">Matière par défaut<input id="bulk-subj" type="text" placeholder="ex. cours du soir"></label><label for="bulk-sem">Les dates indiquent<select id="bulk-sem"><option value="faire"'+(S.bulk.sem!=="rendre"?" selected":"")+'>le jour où le faire</option><option value="rendre"'+(S.bulk.sem==="rendre"?" selected":"")+'>le jour où le rendre</option></select></label></div>';
  h+='<button class="btn" type="submit">Voir l’aperçu</button>';
  if(S.bulk.items){
   var bad=S.bulk.items.bad||[];
   if(!S.bulk.items.length&&!bad.length)h+='<p class="msg err">'+(S.bulk.noKid?'Aucun prénom trouvé : écrivez le prénom de l’enfant seul sur la première ligne, ou choisissez-le ci-dessus dans « Enfant si aucun prénom n’est écrit ». Un nom de professeur (ex. « M. X. ») ne compte pas comme un prénom.':'Aucune mission reconnue : vérifiez qu’il y a des dates (ex. « lundi 30/11 »).')+'</p>';
   else if(!S.bulk.items.length)h+=bulkBad();
   else{
    h+='<div class="ovwrap"><table class="ov" style="min-width:640px"><thead><tr><th>Garder</th><th>Enfant</th><th>'+(S.bulk.sem==="faire"?"À faire le":"À rendre le")+'</th><th style="text-align:left">Mission</th><th>Type</th></tr></thead><tbody>';
    S.bulk.items.forEach(function(it,i){var c=child(it.child);h+='<tr><td><input type="checkbox" class="bulk-keep" data-i="'+i+'"'+(it.off?"":" checked")+' aria-label="Garder"></td><td>'+esc(c?c.name:"Tous")+'</td><td>'+esc(fmtDate(it.doDay||it.due))+'</td><td style="text-align:left">'+esc((it.subject?it.subject+" : ":"")+it.text)+'</td><td><select class="bulk-kind" data-i="'+i+'" aria-label="Type">'+[["dev","Devoir"],["app","À apprendre"],["lec","Lecture"],["rev","Évaluation"]].map(function(k){return '<option value="'+k[0]+'"'+(k[0]===it.kind?" selected":"")+'>'+k[1]+'</option>';}).join("")+'</select></td></tr>';});
    h+='</tbody></table></div>'+bulkBad()+'<button class="btn" type="button" id="bulk-save">Enregistrer '+S.bulk.items.length+' mission'+(S.bulk.items.length>1?"s":"")+'</button>';
   }
  }
  h+=msgHtml("bulk")+'</form></div>';
  // idées
  h+='<form class="card f" id="idea"><div class="ftitle">'+picto("Loisir",44)+'<h2>Idée de loisir ou de sortie</h2></div><p>Lecture plaisir, sortie, défi construction, échecs… Affichée dans l’onglet de l’enfant, et dans sa journée si elle est datée.</p>';
  h+='<label for="i-child">Pour<select id="i-child">'+kidOptions(true)+'</select></label>';
  h+='<label for="i-kind">Type<select id="i-kind">'+IDEA_KINDS.map(function(k){return '<option value="'+k[0]+'">'+k[1]+'</option>';}).join("")+'</select></label>';
  h+='<label for="i-title">Idée<input id="i-title" type="text" required placeholder="ex. Lire « Le Petit Prince »"></label>';
  h+='<label for="i-detail">Détail (facultatif)<input id="i-detail" type="text"></label>';
  h+='<label for="i-link">Lien (facultatif)<input id="i-link" type="url" placeholder="ex. https://…"></label>';
  h+='<div class="cols two"><label for="i-date">Date (facultatif)<input id="i-date" type="date"></label><label for="i-time">Heure (facultatif)<input id="i-time" type="time"></label></div>';
  h+='<button class="btn" type="submit">Ajouter l’idée</button>'+msgHtml("idea")+'</form>';
  h+='<a class="acts-params" href="#parametres">'+GEAR+'<span>Paramètres</span></a></div></div>';
 }
 if(noFam)h+=renderSettings(true);
 else if(pTab()!=="actions")h+='<a class="setlink" href="#parametres">'+GEAR+'<span>Paramètres : couleurs, vacances, sauvegarde</span></a>';
 return h+'</div>';
}
/* 0.34.0 : une liste avec l'état de chaque rubrique ; chaque rubrique en plein écran, à son adresse (#parametres/…). */
var SETS=[["La famille",[["enfants","Enfants"],["code","Code parent"],["couleurs","Couleurs de héros"]]],["Le planning",[["vacances","Vacances et activités"],["meteo","Météo du lendemain"]]],["L’appareil et les données",[["appareil","Installer sur un appareil"],["sauvegarde","Sauvegarde"],["avance","Réglages (avancé)"]]]];
function setKey(){var k=(location.hash||"").replace("#","").split("/");if(k[0]!=="parametres"||!k[1]||(k[1]==="avance"&&DEMO))return "";return SETS.some(function(g){return g[1].some(function(x){return x[0]===k[1];});})?k[1]:"";}
function longDate(s){return fmtDate(String(s).slice(0,10),{day:"numeric",month:"long",year:"numeric"});}
function setState(k){
 if(k==="code")return lockOn()?"Activé":"Non activé";
 if(k==="enfants"){var na=allKids().length-children().length;return children().map(function(c){return c.name;}).join(", ")+(na?" · "+na+" archivé"+(na>1?"s":""):"");}
 if(k==="couleurs")return children().map(themeName).concat([themeName(null)]).join(", ");
 if(k==="vacances"){var n=0;children().forEach(function(c){(c.activities||[]).forEach(function(a){if(a.vacances)n++;});});return "Zone "+zoneVac()+" · "+(n?n+" activité"+(n>1?"s continuent":" continue"):"aucune activité ne continue");}
 if(k==="meteo"){var m=wxConf();return m?(m.label||"Réglée"):"Non réglée";}
 if(k==="appareil")return S.standalone?"Déjà installée sur cet appareil":"Téléphone, tablette ou ordinateur";
 if(k==="sauvegarde")return S.lastBk?"Dernière : "+longDate(S.lastBk):"Dernière : aucune notée pour l’instant";
 return "Pour les cas particuliers";}
function setTop(title){return '<section class="hero set-hero" style="background-color:#3A4250;color:#fff">'+goBtn("set-back","#parametres","← Paramètres",{back:1})+'<h1>'+title+'</h1></section>';}
function renderSettings(noFam){
 if(noFam)return '<div class="narrow settings"><section class="hero set-hero" style="background-color:#3A4250;color:#fff"><h1>Paramètres</h1></section><section class="card f"><h2>Remettre une sauvegarde ou un historique</h2>'+importHtml()+'</section><section class="card">'+installHtml()+'</section></div>';
 var k=setKey(),h='<div class="narrow settings">';
 if(!k){
  h+='<section class="hero set-hero" style="background-color:#3A4250;color:#fff"><h1>Paramètres</h1></section>';
  SETS.forEach(function(g){h+='<section class="setgrp"><h2>'+g[0]+'</h2>'+g[1].filter(function(x){return x[0]!=="avance"||!DEMO;}).map(function(x){var st=setState(x[0]);return goBtn("pline setrow","#parametres/"+x[0],'<span class="al-t">'+x[1]+(st?'<small>'+esc(st)+'</small>':'')+'</span><span class="chev" aria-hidden="true">›</span>');}).join("")+'</section>';});
  return h+'</div>';}
 var title="";SETS.forEach(function(g){g[1].forEach(function(x){if(x[0]===k)title=x[1];});});
 if(k==="enfants")return h+kidsHtml()+"</div>";
 h+=setTop(title);
 if(k==="code")h+=lockForm();
 else if(k==="couleurs")h+=sstHtml(k)+themesHtml();
 else if(k==="vacances")h+=sstHtml(k)+vacHtml();
 else if(k==="meteo")h+=sstHtml(k)+wxForm();
 else if(k==="appareil")h+='<section class="card">'+installHtml()+'</section>';
 else if(k==="sauvegarde")h+=backupHtml();
 else h+='<form class="card f" id="settings"><p>Enfants, activités, heures de coucher, tâches récurrentes. Format JSON : modifiez avec précaution. Ici, rien n’est gardé sans le bouton.</p><label for="set-json">Réglages<textarea id="set-json" spellcheck="false" style="min-height:220px;font-family:ui-monospace,monospace;font-size:.875rem">'+esc(JSON.stringify(S.fam,null,2))+'</textarea></label><button class="btn" type="submit">Enregistrer les réglages</button>'+msgHtml("settings")+'</form>';
 return h+'</div>';
}
/* ---- réglages gardés tout seuls ----
   Un choix = une petite modification (fn), appliquée tout de suite à l'écran, puis aux réglages relus dans la base :
   un réglage changé au même moment sur un autre appareil n'est pas écrasé. Les modifications partent une par une. */
var FAMQ=[],FAMSRV=null,FAMRUN=false;
function jcopy(o){return JSON.parse(JSON.stringify(o));}
function famLocal(){var v=jcopy(FAMSRV);FAMQ.forEach(function(q){q.fn(v);});return v;}
function famSet(k,fn,undo){
 if(!DEMO&&(S.offline||!navigator.onLine)){S.sUndo=null;sstShow(k,"off");return false;}
 S.sUndo=undo?{k:k,fn:undo}:null;
 if(DEMO){var d=jcopy(S.fam);fn(d);S.fam=d;sstShow(k,"ok");return true;}
 if(!FAMQ.length)FAMSRV=jcopy(S.fam);
 FAMQ.push({k:k,fn:fn});S.fam=famLocal();sstShow(k,"saving");famRun();return true;}
function famRun(){if(FAMRUN||!FAMQ.length)return;FAMRUN=true;var q=FAMQ[0];
 sb.from("settings").select("*").eq("key","famille").then(function(r){if(r.error)throw r.error;if((!r.data||!r.data[0])&&!S.vide)throw new Error("réglages introuvables");
  var v=r.data&&r.data[0]?jcopy(r.data[0].value):{children:[]};q.fn(v);return sb.from("settings").upsert({key:"famille",value:v,updated_at:new Date().toISOString()}).then(function(w){if(w.error)throw w.error;return v;});
 }).then(function(v){FAMRUN=false;S.vide=false;FAMSRV=v;FAMQ.shift();S.fam=famLocal();if(FAMQ.length)famRun();else{sstShow(q.k,"ok");saveSnap();}},
 function(){FAMRUN=false;FAMQ=[];S.fam=FAMSRV;S.sUndo=null;
  if(setKey()===q.k){sstShow(q.k,"ko");softRender();}else{S.msg.global={t:"Un réglage n’a pas été enregistré. Refaites-le quand le réseau sera revenu.",e:true};softRender();}});}
var SST={idle:"Chaque choix est gardé tout seul.",saving:"Enregistrement…",ok:"✓ C’est gardé",off:"Pas de réseau : rien n’a été changé.",ko:"Pas enregistré : réessayez dans un moment."};
function sstBody(k){var s=S.sst&&S.sst.k===k?S.sst:{st:"idle"};
 return '<span>'+esc(s.txt||SST[s.st])+(s.st==="ok"&&(k==="vacances"||(k==="enfants"&&/^(classe|devoirs|coucher)$/.test(kRoute()[2]||"")))?'. Pris en compte à la prochaine synchro.':'')+'</span>'+(S.sUndo&&S.sUndo.k===k&&(s.st==="ok"||s.st==="saving")?'<button type="button" class="linkbtn" data-sundo="1">Annuler</button>':'');}
function sstHtml(k){var s=S.sst&&S.sst.k===k?S.sst.st:"idle";return '<div class="sst" id="sst" data-k="'+k+'" data-st="'+s+'" role="status">'+sstBody(k)+'</div>';}
function sstShow(k,st,txt){S.sst={k:k,st:st,txt:txt};var el=document.getElementById("sst");if(el&&el.getAttribute("data-k")===k){el.setAttribute("data-st",st);el.innerHTML=sstBody(k);}}
function reFocus(sel){var y=window.scrollY;render();var e=document.querySelector(sel);if(e)e.focus({preventScroll:true});if(window.scrollY!==y)window.scrollTo(0,y);}
function themeSet(id,name){return function(v){if(id==="__parents"){if(name)v.parents_theme=name;else delete v.parents_theme;}else (v.children||[]).forEach(function(c){if(c.id===id){if(name)c.theme=name;else delete c.theme;}});};}
function themesHtml(){
 return children().map(function(c){return [c.id,c.name,themeName(c)];}).concat([["__parents","Parents",themeName(null)]]).map(function(p){
  return '<section class="card thcard"><h2 id="th-'+esc(p[0])+'">'+esc(p[1])+' <small>· '+esc(p[2])+'</small></h2><div class="sws" role="group" aria-labelledby="th-'+esc(p[0])+'">'+Object.keys(THEMES).map(function(n){var t=THEMES[n],on=n===p[2];
   return '<button type="button" class="sw" data-th="'+esc(p[0]+"|"+n)+'" aria-pressed="'+on+'"><i style="background:'+t.bg+';color:'+t.txt+';border-color:'+t.acc+'" aria-hidden="true">'+(on?"✓":"")+'</i><span>'+n+'</span></button>';}).join("")+'</div></section>';}).join("");}
function zoneVac(){var z=String((S.fam||{}).zone_vacances||"C").toUpperCase();return /^[ABC]$/.test(z)?z:"C";}
function hourOpts(a,b,cur){var m=/^(\d{1,2})\s*[h:]\s*(\d{2})?$/i.exec(String(cur||"").trim()),c=m?(+m[1])*60+(+(m[2]||0)):null,l=[],i;for(i=a;i<=b;i+=15)l.push(i);if(c!=null&&l.indexOf(c)<0){l.push(c);l.sort(function(x,y){return x-y;});}
 return l.map(function(x){var h=Math.floor(x/60)+"h"+("0"+x%60).slice(-2);return '<option value="'+h+'"'+(x===c?" selected":"")+'>'+h.replace("h"," h ")+'</option>';}).join("");}
function vacHtml(){var z=zoneVac(),cal=calInfo(),lo={weekday:"long",day:"numeric",month:"long"},hv=(S.fam||{}).horaires_vacances||{};
 var h='<section class="card"><h2 id="vz">Zone de vacances</h2><div class="mtabs zones" role="group" aria-labelledby="vz">'+["A","B","C"].map(function(x){return '<button type="button" class="btn'+(x===z?"":" sec")+'" data-zone="'+x+'" aria-pressed="'+(x===z)+'">Zone '+x+'</button>';}).join("")+'</div>';
 if(cal&&cal.next&&(!cal.zone||String(cal.zone).toUpperCase()===z)){var n=cal.next;h+='<p>Prochaines vacances : <b>'+esc(n.l)+'</b>, du '+esc(fmtDate(n.start,lo))+' au '+esc(fmtDate(addDays(n.end,-1),lo))+' (rentrée le '+esc(fmtDate(n.end,lo))+').</p>';}
 else h+='<p>Les dates des prochaines vacances s’afficheront ici après la prochaine « Synchro planning ».</p>';
 if(cal&&cal.etat==="cache")h+='<p>À la dernière synchro, le site officiel n’a pas répondu : la dernière copie enregistrée a servi.</p>';
 if(cal&&cal.etat==="absent")h+='<p class="msg err">Calendrier des vacances indisponible à la dernière synchro : seuls les jours fériés sont pris en compte.</p>';
 h+='</section><section class="card"><h2>Continuent pendant les vacances</h2>';
 children().forEach(function(c){var l=c.activities||[],on=l.filter(function(a){return a.vacances;}).length;
  if(!l.length){h+='<p class="va-none"><b>'+esc(c.name)+'</b> · aucune activité</p>';return;}
  h+=moreBox("va-"+esc(c.id),"va-kid",'<b>'+esc(c.name)+'</b> · '+on+' sur '+l.length,l.map(function(a,i){var id="vac-"+c.id+"-"+i;
   return '<label class="chkline" for="'+esc(id)+'"><input type="checkbox" id="'+esc(id)+'" data-vacact="'+esc(c.id)+'|'+i+'"'+(a.vacances?" checked":"")+'><span>'+esc(a.label||"Activité")+', '+esc(JOURS[+a.wd]||"")+' '+esc(a.start||"")+'</span></label>';}).join(""));});
 h+='</section><section class="card f"><h2>Horaires des vacances</h2><div class="cols two"><label for="vac-lever">Lever<select id="vac-lever" data-hv="lever">'+hourOpts(360,720,hv.lever||"9h30")+'</select></label><label for="vac-coucher">Coucher<select id="vac-coucher" data-hv="coucher">'+hourOpts(1200,1425,hv.coucher||"23h30")+'</select></label></div></section>';
 return h+moreBox("va-aide","pline","Comment ça marche",'<div class="pl-body"><p>À chaque synchro, le PC lit le calendrier officiel des vacances et calcule les jours fériés. Ces jours-là, pas de cours : le planning devient celui d’un jour libre, avec « Garder le rythme » (20 minutes, en semaine).</p><p>Les activités non cochées disparaissent pendant les vacances et les jours fériés. Les horaires valent pour tous les enfants, pas pour un jour férié isolé. La veille de la rentrée, le coucher habituel revient.</p></div>');}
function wxSave(){var g=function(i){return (document.getElementById(i).value||"").trim();},a=g("wx-lat"),o=g("wx-lon"),lb=g("wx-label");
 if(!a||!o){sstShow("meteo","bad",!a&&!o?"Indiquez la latitude et la longitude.":"Il manque la "+(a?"longitude":"latitude")+" : rien n’est encore gardé.");return;}
 var lat=parseFloat(a.replace(",",".")),lon=parseFloat(o.replace(",","."));
 if(!(lat>=41&&lat<=52)||!(lon>=-6&&lon<=10)){sstShow("meteo","bad","Coordonnées hors de France métropolitaine : rien n’est gardé. Exemple : 48,85 et 2,35.");return;}
 var m={lat:Math.round(lat*100)/100,lon:Math.round(lon*100)/100,label:lb},old=(S.fam||{}).meteo||{};if(old.lat===m.lat&&old.lon===m.lon&&(old.label||"")===lb)return;
 WX.d=null;WX.at=0;WX.failAt=0;if(famSet("meteo",function(v){v.meteo=m;})){var b=document.getElementById("wx-off");if(b)b.hidden=false;}}
function devKind(){var u=navigator.userAgent||"";return /iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(u)?"android":"pc";}
function installHtml(){var H={ios:["iPhone ou iPad (Safari ou Brave)","Bouton Partager, puis « Sur l’écran d’accueil »."],android:["Appareil Android (Brave ou Chrome)","Menu ⋮, puis « Installer l’application » ou « Ajouter à l’écran d’accueil », puis « Installer »."],pc:["Ordinateur (Brave ou Chrome)","Icône d’installation à droite de la barre d’adresse."]},k=devKind();
 var h=setKey()?'':'<h2>Installer sur un appareil</h2>';
 if(S.standalone)h+='<p class="msg">L’Académie est déjà installée sur cet appareil.</p>';
 h+='<h2 class="in-h">'+H[k][0]+'</h2><p>'+H[k][1]+'</p>'+(S.installEvt?'<button class="btn" type="button" data-act="install">Installer l’appli</button>':'');
 ["ios","android","pc"].forEach(function(x){if(x!==k)h+=moreBox("in-"+x,"va-kid",H[x][0],'<p>'+H[x][1]+'</p>');});
 return h+'<p class="in-f">Le mot de passe familial est demandé une seule fois par appareil.</p>';}
function backupHtml(){
 return '<section class="card"><h2>'+(S.lastBk?"Dernière sauvegarde : "+esc(longDate(S.lastBk)):"Aucune sauvegarde notée pour l’instant")+'</h2><p>Un seul fichier avec toutes les données de l’Académie. Conseillé une fois par trimestre. À garder sur un ordinateur ou un espace privé, <b>jamais sur GitHub</b>.</p><button class="btn" type="button" data-act="backup">Télécharger une sauvegarde</button>'+msgHtml("backup")+'</section>'
  +'<details class="pline" data-more="bk-imp"'+(S.imp||S.msg.import||(S.open&&S.open["bk-imp"])?" open":"")+'><summary><span class="al-t">Remettre une sauvegarde</span><span class="chev" aria-hidden="true">›</span></summary><div class="pl-body f">'+importHtml()+'</div></details>';}
var IMP_N=[["extras","mission ajoutée","missions ajoutées"],["books","livre","livres"],["reading","carnet de lecture","carnets de lecture"],["stamps","sceau","sceaux"],["sensei_messages","message du mentor","messages du mentor"],["teacher_notes","retour de professeur","retours de professeurs"],["tips","conseil","conseils"],["ideas","idée","idées"],["challenges","défi","défis"],["cancellations","cours annulé","cours annulés"]];
function impSum(d){var tb=d.tables||{},out=[],add=function(n,a,b){if(n)out.push(fmtN(n)+" "+(n>1?b:a));};
 add((d.plans||[]).length,"semaine","semaines");add(tb.checks&&tb.checks.length?tb.checks.length:Object.keys(d.checks||{}).length,"coche","coches");
 IMP_N.forEach(function(x){add((tb[x[0]]||[]).length,x[1],x[2]);});if(d.settings&&d.settings.famille)out.push("les réglages de la famille");return out;}
function importHtml(){var im=S.imp,h='<form id="import">';if(im){
  h+='<div class="impsum" role="status"><b>'+(im.d.at?"Fichier du "+esc(longDate(im.d.at)):"Fichier « "+esc(im.name)+" »")+'</b><p>'+esc(im.sum.join(", "))+'.</p><p>Ces données seront <b>ajoutées ou remplacées</b>. Rien ne sera supprimé. Le code parent ne change pas.</p>'+(S.fam?'<p>Par prudence, téléchargez d’abord l’état actuel (bouton plus haut).</p>':'')+'<div class="btnrow"><button class="btn" type="button" data-imp="no"'+(im.busy?" disabled":"")+'>Ne rien changer</button><button class="btn sec conf-yes" type="button" data-imp="yes"'+(im.busy?" disabled":"")+'>'+(im.busy?"En cours…":"Oui, remettre")+'</button></div></div>';}
 else h+='<label for="imp-file">Fichier de sauvegarde (JSON)<input id="imp-file" type="file" accept="application/json,.json"></label><p>Un résumé s’affiche avant d’écrire quoi que ce soit.</p>';
 return h+'</form>'+msgHtml("import");}
function impRead(file){file.text().then(function(txt){var d;try{d=JSON.parse(txt);}catch(e){flash("import","Fichier illisible : rien n’a été changé.",true);return;}
  var sum=d&&typeof d==="object"&&!Array.isArray(d)?impSum(d):[];if(!sum.length){flash("import","Ce fichier n’est pas une sauvegarde de l’Académie : rien n’a été changé.",true);return;}
  delete S.msg.import;S.imp={d:d,name:file.name,sum:sum};render();var b=document.querySelector('[data-imp="no"]');if(b){b.focus({preventScroll:true});b.closest(".impsum").scrollIntoView({block:"center"});}},function(){flash("import","Fichier illisible : rien n’a été changé.",true);});}
function impWrite(){var im=S.imp;if(!im||im.busy)return;var d=im.d;
 if(DEMO){S.imp=null;flash("import","Mode démo : rien n’a été écrit.",true);return;}
 im.busy=true;render();var sansFam=function(x){var o={};for(var k in x)if(k!=="family_id")o[k]=x[k];return o;};var jobs=[],tb=d.tables||{},ids=Object.keys(d.checks||{});
 /* ni le code parent (un ancien code oublié fermerait l'espace), ni la date de la dernière sauvegarde */
 if(d.settings)Object.keys(d.settings).forEach(function(k){if(k!=="parent_lock"&&k!=="derniere_sauvegarde")jobs.push(sb.from("settings").upsert({key:k,value:d.settings[k]}));});
 if(d.plans&&d.plans.length)jobs.push(sb.from("plans").upsert(d.plans.map(sansFam)));
 if(!(tb.checks&&tb.checks.length))for(var i=0;i<ids.length;i+=400)jobs.push(sb.from("checks").upsert(ids.slice(i,i+400).map(function(id){return {id:id,done:true};})));
 Object.keys(tb).forEach(function(t){if(BK_TABLES.indexOf(t)<0)return;var rows=tb[t]||[];for(var j=0;j<rows.length;j+=400)jobs.push(sb.from(t).upsert(rows.slice(j,j+400).map(sansFam)));});
 Promise.all(jobs).then(function(rs){S.imp=null;var bad=rs.filter(function(r){return r.error;})[0];if(bad)flash("import","Une partie n’a pas pu être remise : "+bad.error.message,true);else{flash("import","Sauvegarde remise.");loadAll();}},function(e){S.imp=null;flash("import","Une partie n’a pas pu être remise : "+e.message,true);});}
function settingsClick(t){var x;
 if((x=t.getAttribute("data-th"))){var p=x.split("|"),c=child(p[0]),old=p[0]==="__parents"?(S.fam||{}).parents_theme:c&&c.theme;if(p[1]===themeName(c||null))return true;famSet(setKey()||"couleurs",themeSet(p[0],p[1]),themeSet(p[0],old));reFocus('[data-th="'+x+'"]');return true;}
 if((x=t.getAttribute("data-zone"))){if(x!==zoneVac()){famSet("vacances",function(v){v.zone_vacances=x;});reFocus('[data-zone="'+x+'"]');}return true;}
 if(t.hasAttribute("data-sundo")){var u=S.sUndo;if(u){famSet(u.k,u.fn);reFocus(".set-back");}return true;}
 if((x=t.getAttribute("data-imp"))){if(x==="yes")impWrite();else{S.imp=null;render();var f=document.getElementById("imp-file");if(f)f.focus();}return true;}
 return false;}
root.addEventListener("change",function(e){var x=e.target,k;if(!x||!x.getAttribute)return;
 if(x.id==="imp-file"){if(x.files[0])impRead(x.files[0]);return;}
 if(/^wx-(lat|lon|label)$/.test(x.id)){wxSave();return;}
 if((k=x.getAttribute("data-hv"))){var hr=x.value;famSet("vacances",function(v){v.horaires_vacances=Object.assign({lever:"9h30",coucher:"23h30"},v.horaires_vacances);v.horaires_vacances[k]=hr;});reFocus("#"+x.id);return;}
 if((k=x.getAttribute("data-vacact"))){var p=k.split("|"),on=x.checked,c=child(p[0]),a=c&&(c.activities||[])[+p[1]];if(!a)return;
  famSet("vacances",function(v){(v.children||[]).forEach(function(z){if(z.id===p[0])(z.activities||[]).forEach(function(b){if(b.label===a.label&&String(b.wd)===String(a.wd)&&b.start===a.start){if(on)b.vacances=true;else delete b.vacances;}});});});reFocus('[data-vacact="'+k+'"]');}});
/* « Du jour » suit le jour, pas l'enfant (écran ouvert à tous) : 3 conseils d'un thème, qui tournent d'un jour à l'autre. */
function tipsNow(){var o=offOf(TODAY),wd=new Date(TODAY+"T12:00:00").getDay();
 var m=(o&&o.k==="vac")||weekNeutral(planOf(TODAY))?["lec","Pour les vacances"]:wd===6?["rev","Pour ce samedi"]:wd===0?["general","Pour ce dimanche"]:["dev","Pour ce soir"];
 var l=allTips(null).filter(function(t){return t.moments.indexOf(m[0])>=0;}),dn=Math.floor(new Date(TODAY+"T12:00:00").getTime()/86400000),out=[],i;
 if(m[0]==="general"){var r=l.filter(function(t){return t.title==="Le rituel du dimanche";})[0];if(r){out.push(r);l=l.filter(function(t){return t!==r;});}}
 for(i=0;l.length&&out.length<3&&i<l.length;i++)out.push(l[(dn*3+i)%l.length]);
 return {k:m[0],t:m[1]+" · "+noteLabel(MOMENTS,m[0]),list:out};}
function tipRead(t){return '<article class="tip src-'+esc(t.src)+'"><h3>'+esc(t.title)+'</h3><p>'+esc(t.body)+'</p>'+(t.src==="academie"?'':'<small>'+esc(tipSrcLabel(t))+(t.subject?' · '+esc(t.subject):'')+'</small>')+'</article>';}
function renderTips(plan){
 var cur=S.tipFilter,now=cur==="jour"?tipsNow():null,list=now?now.list:allTips(null).filter(function(t){return t.moments.indexOf(cur)>=0;});
 var h='<div class="narrow conseils" style="--child:#0D3B45;--ctxt:#FFFFFF;--childfg:#0D3B45"><section class="hero" style="background-color:#0D3B45;color:#FFFFFF"><h1>Bien apprendre, bien s’organiser</h1></section>';
 h+='<nav class="tipfilter" aria-label="Choisir un thème">'+[["jour","Du jour"]].concat(MOMENTS).map(function(m){return '<button type="button" class="btn'+(cur===m[0]?"":" sec")+'" data-tipf="'+m[0]+'" aria-pressed="'+(cur===m[0])+'">'+m[1]+'</button>';}).join("")+'</nav>';
 h+='<h2 class="tips-h" id="tips-h">'+esc(now?now.t:noteLabel(MOMENTS,cur)+" ("+list.length+")")+'</h2><div class="tips-list">'+list.map(tipRead).join("")+'</div></div>';
 return h;
}

/* ------------------------------------------------------------ Paramètres → Enfants (0.35.0) */
/* Ajouter en 3 étapes, modifier, archiver. Tout vit dans les réglages « famille » : source ("aucun" ou absente = EcoleDirecte),
   school_fallback (heures d'école sans ENT), added / archived / away (dates, pour les défis d'équipe). Jamais de mot de passe ici. */
var CLASSES=[["Primaire",["CP","CE1","CE2","CM1","CM2"]],["Collège",["6e","5e","4e","3e"]],["Lycée",["2nde","1re","Tle"]]];
var KID_IDS=["parents","conseils","parametres","accueil","tous"],H_JOURS=[1,2,3,4,5,6];
function kPath(x){return "#parametres/enfants"+(x?"/"+x:"");}
function kRoute(){return (location.hash||"").split("/").slice(2);}
function klass(c){var f=fold(classOf(c)).replace(/\s/g,""),m;if((m=/^(cp|ce1|ce2|cm1|cm2)/.exec(f)))return m[1].toUpperCase();if((m=/^([3-6])(e|eme)/.exec(f)))return m[1]+"e";if(/^(2|sec)/.test(f))return "2nde";if(/^(1|prem)/.test(f))return "1re";return /^t/.test(f)?"Tle":"";}
function klLevel(k){return CLASSES[0][1].indexOf(k)>=0?"primaire":CLASSES[2][1].indexOf(k)>=0?"lycee":"college";}
function kidSrc(c){return isPrim(c)||c.source==="aucun"?"aucun":"ed";}
function defBed(k){return klLevel(k)==="primaire"?"20h30":klLevel(k)==="lycee"?"22h00":"21h15";}
function defHours(k){if(klLevel(k)==="primaire")return priHours(false,"16h30");var l=klLevel(k)==="lycee",j=l?["8h00","17h30"]:["8h30","16h30"];return {"1":j.slice(),"2":j.slice(),"3":[j[0],l?"12h00":"12h30"],"4":j.slice(),"5":j.slice()};}
function bedSport(b){var x=Math.min(1320,mins(b)+15);return Math.floor(x/60)+"h"+("0"+x%60).slice(-2);}
function kSame(k,id){return children().filter(function(c){return c.id!==id&&kidSrc(c)==="ed"&&c.ed_same_as!==id&&klass(c)===k;});}
function kidId(name){var b=fold(name).replace(/[^a-z0-9]+/g,"")||"enfant",id=b,n=2;while(KID_IDS.indexOf(id)>=0||allKids().some(function(c){return c.id===id;}))id=b+n++;return id;}
function kidSub(c){var o=c.ed_same_as&&child(c.ed_same_as);return [klass(c)||classOf(c)||"classe à choisir",kidSrc(c)==="aucun"?"missions à la main":o?"même classe que "+o.name:"EcoleDirecte"].join(" · ");}
/* brouillon de l'ajout : gardé 14 jours sur l'appareil, comme les autres formulaires */
function kdGet(){var b=brAll();if(b.ajout&&b.ajout.d&&b.ajout.d.id&&child(b.ajout.d.id))delete b.ajout;return b.ajout?b.ajout.d:{name:"",k:"",src:"ed",same:""};}
function kdSet(fn){var d=kdGet();fn(d);brAll().ajout={at:Date.now(),v:{},d:d};brSave();return d;}
function kdName(d){return String(d.name||"").replace(/\s+/g," ").trim();}
function kdTaken(n,id){var f=fold(n);return allKids().filter(function(c){return c.id!==id&&fold(c.name)===f;})[0]||null;}
function kdHours(d){return d.hours||defHours(d.k);}
function kdBed(d){return d.bed||defBed(d.k);}
function kdTheme(d){if(d.theme&&THEMES[d.theme])return d.theme;var u=children().map(themeName);return DEFAULT_THEMES.concat(Object.keys(THEMES)).filter(function(n){return n!=="Graphite"&&u.indexOf(n)<0;})[0]||"Lagon";}
/* primaire (0.36) : heures d'école, durée au plus par soir, qui coche, papier, écran */
var PRI_MIN=[[15,"15 min"],[20,"20 min"],[30,"30 min"],[45,"45 min"],[60,"1 h"]];
function defMax(k){return {CP:15,CE1:15,CE2:20,CM1:20,CM2:30}[k]||20;}
function priHours(mer,fin){var h={};[1,2,4,5].forEach(function(j){h[j]=["8h30",fin];});if(mer)h[3]=["8h30","11h30"];return h;}
function priOf(c,d){if(!c)return {k:d.k,mer:!!d.mer,fin:d.fin||"16h30",max:+d.max||defMax(d.k),coche:d.coche||"seul",paper:ORI_PAP[d.paper]?d.paper:"Soleil",uni:/^CM/.test(d.k)&&d.uni==="grands"?"grands":"origami"};
 var f=c.school_fallback||{};return {k:klass(c),mer:!!f[3],fin:(f[1]||f[2]||["","16h30"])[1],max:+c.max_min||defMax(klass(c)),coche:c.coche||"seul",paper:oriPaper(c),uni:c.univers==="grands"?"grands":"origami"};}
function priSet(c,f,v){
 if(!c){kdSet(function(d){d[f]=v;});return;}
 var K={mer:["school_fallback"],fin:["school_fallback"],max:["max_min"],coche:["coche"],paper:["paper"],uni:["univers"]}[f];
 kidSet(c.id,K,function(z){if(f==="mer"||f==="fin"){var h=z.school_fallback=z.school_fallback||priHours(false,"16h30");if(f==="mer"){if(v)h[3]=["8h30","11h30"];else delete h[3];}else [1,2,4,5].forEach(function(j){h[j]=[(h[j]||["8h30"])[0],v];});}
  else if(f==="uni"){if(v==="grands")z.univers=v;else delete z.univers;}else z[K[0]]=v;});}
function priBtns(f,cur,l,cls,lab){return '<div class="'+cls+'" role="group" aria-label="'+lab+'">'+l.map(function(o){return '<button type="button" class="btn'+(o[0]===cur?"":" sec")+'" data-kd="pri|'+f+'|'+o[0]+'" aria-pressed="'+(o[0]===cur)+'">'+esc(o[1])+'</button>';}).join("")+'</div>';}
function priSchool(v){return '<section class="card"><h2>En primaire, c’est vous qui ajoutez</h2><p>Recopiez le cahier de textes dans Parents → Actions → Mission. La mission apparaît tout de suite dans sa journée.</p></section><section class="card f"><h2>École le mercredi matin ?</h2>'+priBtns("mer",v.mer?1:0,[[0,"Non"],[1,"Oui"]],"pri-two","École le mercredi matin")+'<label for="pri-fin">Fin de l’école<select id="pri-fin" data-kdf="pri|fin">'+hourOpts(930,1110,v.fin)+'</select></label><div class="pri-min"><h2>Devoirs chaque soir, au plus</h2>'+priBtns("max",v.max,PRI_MIN,"kl-row","Durée au plus par soir")+'<p>'+(v.max===defMax(v.k)?"Durée proposée en "+esc(v.k)+". ":"")+'Au-delà, vous êtes prévenus dans Parents → Semaine.</p></div></section>';}
function priWorld(c,v,n){var cm=/^CM/.test(v.k),gr=v.uni==="grands";
 var h=(cm?'<section class="card pri-scr"><h2>Son écran</h2>'+priBtns("uni",v.uni,[["origami","Atelier d’origami"],["grands","Écran des grands"]],"pri-two","Son écran")+'<p>On peut changer d’avis : sa collection de pliages est toujours gardée.</p></section>':'');
 if(gr)return h+'<section class="card thcard"><h2>Sa couleur de héros</h2>'+(c?kSwatches(themeName(c),'data-th="'+esc(c.id)+'|'):kSwatches(kdTheme(kdGet()),'data-kd="th|'))+'</section>';
 return h+oriDefs()+'<section class="card pri-uni"><div class="pri-ori">'+oriFig(ORI.y.filter(function(y){return y[0]===v.k;}).map(function(y){return {m:y[1][2],p:v.paper};})[0]||{m:"renard",p:v.paper},9)+'<div><h2>L’atelier d’origami</h2><p>Une mission, un pli. Un pliage fini chaque jour.</p></div></div><h2>Qui coche les missions ?</h2>'+priBtns("coche",v.coche,[["seul",n],["parent","Avec un parent"]],"pri-two","Qui coche")+'<h2>Son papier</h2><div class="sws" role="group" aria-label="Couleur du papier">'+ORI_P5.map(function(p){var on=p===v.paper,x=ORI_PAP[p];return '<button type="button" class="sw" data-kd="pri|paper|'+p+'" aria-pressed="'+on+'"><i style="background:'+x[0]+';color:#0D3B45;border-color:'+x[2]+'" aria-hidden="true">'+(on?"✓":"")+'</i><span>'+p+'</span></button>';}).join("")+'</div></section>';}
function kdOk(d){return !!kdName(d)&&!!d.k;}
function kTop(back,lab,title,step,sub){
 return '<section class="hero set-hero" style="background-color:#3A4250;color:#fff">'+goBtn("set-back",back,"← "+esc(lab),{back:1})+'<h1>'+esc(title)+'</h1>'+(step?'<p class="kst">Étape '+step+' sur 3 · '+sub+'</p><div class="kst-bar" aria-hidden="true">'+[1,2,3].map(function(i){return '<i'+(i<=step?' class="on"':'')+'></i>';}).join("")+'</div>':'')+'</section>';}
function kClasses(cur){return CLASSES.map(function(g,i){return '<div class="kl-g"><span class="kl-t" id="kl-'+i+'">'+g[0]+'</span><div class="kl-row" role="group" aria-labelledby="kl-'+i+'">'+g[1].map(function(k){return '<button type="button" class="btn'+(k===cur?"":" sec")+'" data-kd="k|'+k+'" aria-pressed="'+(k===cur)+'">'+k+'</button>';}).join("")+'</div></div>';}).join("");}
function kSwatches(cur,attr){return '<div class="sws" role="group" aria-label="Couleur de héros">'+Object.keys(THEMES).map(function(n){var t=THEMES[n],on=n===cur;return '<button type="button" class="sw" '+attr+n+'" aria-pressed="'+on+'"><i style="background:'+t.bg+';color:'+t.txt+';border-color:'+t.acc+'" aria-hidden="true">'+(on?"✓":"")+'</i><span>'+n+'</span></button>';}).join("")+'</div>';}
function kSource(v){ /* v : {id, k, src, same, hours} */
 var opt=function(x,t,s,off){return '<label class="srcopt'+(off?" off":"")+'"><input type="radio" name="kd-src" data-kdf="src" value="'+x+'"'+(v.src===x?" checked":"")+(off?" disabled":"")+'><span><b>'+t+'</b><small>'+s+'</small></span></label>';};
 var h='<section class="card"><h2 id="src-h">Où sont ses devoirs ?</h2><div class="srcs" role="radiogroup" aria-labelledby="src-h">'+opt("ed","EcoleDirecte","Lus matin et soir par la synchro du PC")+opt("pronote","Pronote","Bientôt",true)+opt("aucun","Aucun des deux","Vous ajoutez les missions vous-même")+'</div>';
 if(v.src==="ed"){var l=kSame(v.k,v.id);if(v.same&&!l.some(function(c){return c.id===v.same;})&&child(v.same))l.push(child(v.same));
  if(l.length)h+='<div class="f"><label for="kd-same">Même classe qu’un frère ou une sœur ?<select id="kd-same" data-kdf="same"><option value="">Non</option>'+l.map(function(c){return '<option value="'+esc(c.id)+'"'+(c.id===v.same?" selected":"")+'>Oui, que '+esc(c.name)+'</option>';}).join("")+'</select></label></div>';}
 h+='</section>';
 if(v.src==="aucun")h+='<section class="card f"><h2>Ses heures d’école</h2><p>À peu près : du premier au dernier cours. Aucun devoir n’est placé pendant l’école.</p><div class="khours">'+H_JOURS.map(function(j){var x=v.hours[j],n=JOURS[j],on=!!x;return '<div class="kh"><b>'+n.charAt(0).toUpperCase()+n.slice(1)+'</b><select id="hs-'+j+'" data-kdf="hs|'+j+'" aria-label="'+n+', début"><option value="">Pas d’école</option>'+hourOpts(450,840,on?x[0]:"x")+'</select>'+(on?'<select id="he-'+j+'" data-kdf="he|'+j+'" aria-label="'+n+', fin">'+hourOpts(mins(x[0])+60,1140,x[1])+'</select>':'<span></span>')+'</div>';}).join("")+'</div></section>';
 return h;}
function kSrcNote(name){return '<p class="knote">Aucun mot de passe ici : il reste sur le PC de la maison. '+esc(name)+' doit apparaître dans votre compte EcoleDirecte, avec ce prénom.</p>';}
/* un changement de source ou d'heure : v est le brouillon ou une copie de l'enfant */
function kSrcSet(v,f,val){var p=f.split("|");
 if(p[0]==="src")v.src=val;else if(p[0]==="same")v.same=val;
 else{var hh=v.hours,x=hh[p[1]];if(p[0]==="hs"){if(!val)delete hh[p[1]];else{var e=x?x[1]:"16h30";if(mins(e)<mins(val)+60){var q=Math.min(1140,mins(val)+240);e=Math.floor(q/60)+"h"+("0"+q%60).slice(-2);}hh[p[1]]=[val,e];}}else if(x)x[1]=val;}
 return v;}
function kEdit(c){return {id:c.id,k:klass(c),src:kidSrc(c),same:c.ed_same_as||"",hours:jcopy(c.school_fallback||defHours(klass(c)))};}
function kUndo(id,old,keys){return function(v){(v.children||[]).forEach(function(c){if(c.id===id)keys.forEach(function(k){if(old[k]===undefined)delete c[k];else c[k]=jcopy(old[k]);});});};}
function kidSet(id,keys,fn){var c=child(id);if(!c)return false;var old=jcopy(c);return famSet("enfants",function(v){(v.children||[]).forEach(function(x){if(x.id===id)fn(x);});},kUndo(id,old,keys));}
function kidList(){
 var ar=allKids().filter(function(c){return c.archived;}),h=kTop("#parametres","Paramètres","Enfants")+(S.sst&&S.sst.k==="enfants"?sstHtml("enfants"):"");
 h+=children().map(function(c){var t=theme(c);return goBtn("pline setrow kidrow",kPath("k/"+c.id),'<span class="av" style="background:'+t.bg+';color:'+t.txt+'" aria-hidden="true">'+esc(c.name.charAt(0))+'</span><span class="al-t">'+esc(c.name)+'<small>'+esc(kidSub(c)+" · "+(isOri(c)?"papier "+oriPaper(c):themeName(c)))+'</small></span><span class="chev" aria-hidden="true">›</span>');}).join("");
 h+=goBtn("btn kadd",kPath("ajout"),"Ajouter un enfant");
 if(!ar.length)return h+'<p class="karch">Enfants archivés : aucun</p>';
 return h+moreBox("k-arch","pline karchs","Enfants archivés : "+ar.length,'<div class="pl-body">'+ar.map(function(c){return '<div class="karow"><span><b>'+esc(c.name)+'</b><small>depuis le '+esc(longDate(c.archived))+'</small></span><button type="button" class="btn sec" data-kd="back|'+esc(c.id)+'" aria-label="Remettre '+esc(c.name)+'">Remettre</button></div>';}).join("")+'</div>');}
function kidPage(c,p){
 var sst=sstHtml("enfants"),h;
 if(p==="prenom")return kTop(kPath("k/"+c.id),c.name,"Prénom")+'<form class="card f" id="knamef" data-kid="'+esc(c.id)+'"><label for="kn">Son prénom<input id="kn" type="text" autocomplete="off" maxlength="40" required value="'+esc(c.name)+'"></label>'+(kidSrc(c)==="ed"?'<p>Écrivez-le comme dans EcoleDirecte : la synchro reconnaît l’enfant à son prénom.</p>':'')+'<button class="btn" type="submit">Enregistrer</button>'+msgHtml("kname")+'</form>';
 if(p==="classe")return kTop(kPath("k/"+c.id),c.name,"Classe")+sst+'<section class="card">'+kClasses(klass(c))+'</section>';
 if(p==="devoirs"&&isPrim(c))return kTop(kPath("k/"+c.id),c.name,"École et devoirs")+sst+priSchool(priOf(c));
 if(p==="atelier"&&isPrim(c))return kTop(kPath("k/"+c.id),c.name,"Son écran")+sst+priWorld(c,priOf(c),c.name);
 if(p==="devoirs")return kTop(kPath("k/"+c.id),c.name,"Devoirs")+sst+kSource(kEdit(c))+(kidSrc(c)==="ed"?kSrcNote(c.name):"");
 if(p==="coucher")return kTop(kPath("k/"+c.id),c.name,"Coucher")+sst+'<section class="card f"><label for="kb">Les soirs d’école<select id="kb" data-kdf="bed">'+hourOpts(1200,1320,c.bedtime||"21h15")+'</select></label><label for="kbs">Les soirs de sport tardif<select id="kbs" data-kdf="bedsport">'+hourOpts(1200,1320,c.bedtime_sport||c.bedtime||"21h15")+'</select></label></section>';
 if(p==="couleur")return kTop(kPath("k/"+c.id),c.name,"Couleur de héros")+sst+'<section class="card">'+kSwatches(themeName(c),'data-th="'+esc(c.id)+'|')+'</section>';
 var row=function(x,t,s){return goBtn("pline setrow",kPath("k/"+c.id+"/"+x),'<span class="al-t">'+t+'<small>'+esc(s)+'</small></span><span class="chev" aria-hidden="true">›</span>');},o=c.ed_same_as&&child(c.ed_same_as),last=children().length<2;
 h=kTop(kPath(),"Enfants",c.name)+row("prenom","Prénom",c.name)+row("classe","Classe",klass(c)||classOf(c)||"à choisir")+(isPrim(c)?row("devoirs","École et devoirs",(function(v){return "fin à "+v.fin.replace("h"," h ")+", "+(v.max===60?"1 h":v.max+" min")+" au plus par soir";})(priOf(c))):row("devoirs","Devoirs",kidSrc(c)==="aucun"?"Missions ajoutées à la main":"EcoleDirecte"+(o?", même classe que "+o.name:"")))+row("coucher","Coucher, les soirs d’école",(c.bedtime||"21h15").replace("h"," h "))+(isPrim(c)?row("atelier","Son écran",isOri(c)?"Atelier d’origami, papier "+oriPaper(c):"Écran des grands, "+themeName(c)):row("couleur","Couleur de héros",themeName(c)));
 return h+(last?'<p class="karch">Il faut garder au moins un enfant.</p>':'<button type="button" class="linkbtn del karchb" data-kd="arch|'+esc(c.id)+'">Archiver '+esc(c.name)+'</button>');}
function kidAdd(step){
 var d=kdGet(),n=kdName(d),h;if(step>1&&(!kdOk(d)||kdTaken(n)))step=1;
 var next=function(id,txt,off){return '<button type="button" class="btn kadd" id="'+id+'" data-kd="'+id+'"'+(off?" disabled":"")+'>'+esc(txt)+'</button>';};
 if(step===1)return kTop(kPath(),"Enfants","Ajouter un enfant",1,"qui ?")+'<section class="card f"><label for="kd-name">Son prénom<input id="kd-name" type="text" autocomplete="off" maxlength="40" placeholder="ex. Zoé" value="'+esc(d.name)+'"></label><p class="msg err" id="kd-err" role="alert"'+(S.kdErr?"":" hidden")+'>'+esc(S.kdErr||"")+'</p><h2>Sa classe</h2>'+kClasses(d.k)+'</section>'+next("next1","Suivant",!kdOk(d));
 var pr=klLevel(d.k)==="primaire"?priOf(null,d):null;
 if(step===2&&pr)return kTop(kPath("ajout"),"Étape 1","Ajouter "+n,2,"école et devoirs")+priSchool(pr)+next("next2","Suivant");
 if(pr)return kTop(kPath("ajout/2"),"Étape 2","Ajouter "+n,3,"son univers")+(S.sst&&S.sst.k==="enfants"?sstHtml("enfants"):"")+priWorld(null,pr,n)+'<section class="card"><div class="f"><label for="kb">Coucher, les soirs d’école<select id="kb" data-kdf="bed">'+hourOpts(1200,1290,kdBed(d))+'</select></label></div></section><section class="card kok"><h2>'+esc(n)+', '+esc(d.k)+'</h2><p>École : jusqu’à '+esc(pr.fin.replace("h"," h "))+(pr.mer?", et le mercredi matin":"")+'<br>Devoirs : '+(pr.max===60?"1 h":pr.max+" min")+' au plus par soir<br>Coucher : '+esc(kdBed(d).replace("h"," h "))+'</p></section>'+next("add","Ajouter "+n);
 if(step===2)return kTop(kPath("ajout"),"Étape 1","Ajouter "+n,2,"ses devoirs")+kSource({id:"",k:d.k,src:d.src,same:d.same,hours:kdHours(d)})+(d.src==="ed"?kSrcNote(n):"")+next("next2","Suivant");
 var o=d.src==="ed"&&d.same&&child(d.same);
 h=kTop(kPath("ajout/2"),"Étape 2","Ajouter "+n,3,"ses soirées")+(S.sst&&S.sst.k==="enfants"?sstHtml("enfants"):"")+'<section class="card"><div class="f"><label for="kb">Coucher, les soirs d’école<select id="kb" data-kdf="bed">'+hourOpts(1200,1320,kdBed(d))+'</select></label></div><h2>Sa couleur de héros</h2>'+kSwatches(kdTheme(d),'data-kd="th|')+'</section>';
 return h+'<section class="card kok"><h2>'+esc(n)+', '+esc(d.k)+'</h2><p>Devoirs : '+(d.src==="aucun"?"ajoutés à la main":"EcoleDirecte"+(o?", même classe que "+esc(o.name):""))+'<br>Coucher : '+esc(kdBed(d).replace("h"," h "))+'<br>Couleur : '+esc(kdTheme(d))+'</p></section>'+next("add","Ajouter "+n);}
function kidDone(id){
 var c=child(id);if(!c){var d=kdGet();return kTop(kPath(),"Enfants","Pas encore ajouté")+'<section class="card"><p>'+(kdName(d)?esc(kdName(d))+" n’a pas pu être enregistré. Vos réponses sont gardées : réessayez dans un moment.":"Ce profil n’existe pas.")+'</p></section>'+(kdOk(d)?goBtn("btn kadd",kPath("ajout/3"),"Réessayer",{rep:1}):"");}
 var o=offOf(TODAY),vac=o&&o.k==="vac",ed=kidSrc(c)==="ed",x=ed?(vac?"Pendant les vacances, EcoleDirecte est parfois fermé. La synchro essaie matin et soir : ses devoirs arrivent dès qu’il est ouvert, au plus tard à la rentrée.":"Sur le PC de la maison, double-cliquez sur « Synchro planning ». Ses devoirs arrivent juste après."):isPrim(c)?"Ajoutez sa première mission dans Parents → Actions → Mission. Elle apparaît tout de suite dans sa journée.":"Ajoutez ses missions dans Parents → Actions → Mission. Elles entrent dans son planning à la prochaine synchro.";
 return kTop(kPath(),"Enfants",c.name+" rejoint l’Académie")+sstHtml("enfants")+'<section class="card kok"><h2>✓ Son espace est prêt</h2><p>Il est déjà dans le menu, en haut de l’écran.</p></section><section class="card"><h2>'+(ed&&vac?"Bon à savoir":"Il reste une chose à faire")+'</h2><p>'+x+'</p>'+(currentChallenge()?'<p>'+esc(c.name)+' participera au prochain défi d’équipe, pas à celui en cours.</p>':'')+'</section><button type="button" class="btn kadd" data-view="'+esc(c.id)+'">Ouvrir l’espace de '+esc(c.name)+'</button>'+goBtn("btn sec",kPath("ajout"),"Ajouter un autre enfant",{rep:1});}
function kidsHtml(){var r=kRoute(),c;
 if(r[0]==="ajout")return kidAdd(r[1]==="2"?2:r[1]==="3"?3:1);
 if(r[0]==="pret")return kidDone(r[1]);
 if(r[0]==="k"&&(c=child(r[1]))&&!c.archived)return kidPage(c,r[2]);
 return kidList();}
function kidMake(d){var k={id:kidId(kdName(d)),name:kdName(d),meta:"Élève · "+d.k,level:klLevel(d.k),bedtime:kdBed(d),bedtime_sport:bedSport(kdBed(d)),commute_min:30,theme:kdTheme(d),activities:[],added:new Date().toISOString()};
 if(k.level==="primaire"){var v=priOf(null,d);k.source="aucun";k.school_fallback=priHours(v.mer,v.fin);k.max_min=v.max;k.coche=v.coche;k.paper=v.paper;k.commute_min=15;if(v.uni==="grands")k.univers="grands";}
 else if(d.src==="aucun"){k.source="aucun";k.school_fallback=jcopy(kdHours(d));}
 else{var o=d.same&&child(d.same);if(o)k.ed_same_as=o.ed_same_as||o.id;}
 return k;}
/* un double toucher ne doit pas appuyer sur le bouton de l'étape suivante */
function kdHold(){S.kdHold=true;setTimeout(function(){S.kdHold=false;},400);}
function kdClick(t){var x=t.getAttribute("data-kd"),p=x.split("|"),r=kRoute(),c=r[0]==="k"?child(r[1]):null,d;
 if(p[0]==="k"){
  if(!c){kdSet(function(z){z.k=p[1];if(z.same&&!kSame(z.k,"").some(function(s){return s.id===z.same;}))z.same="";delete z.hours;delete z.bed;});reFocus('[data-kd="'+x+'"]');return;}
  if(klass(c)===p[1])return;
  kidSet(c.id,["meta","level","source","ed_same_as","school_fallback","max_min","bedtime","bedtime_sport","commute_min","univers"],function(z){var a=klLevel(klass(z)),b=klLevel(p[1]);
   if(b==="primaire"){if(a!==b){z.source="aucun";delete z.ed_same_as;z.school_fallback=priHours(false,"16h30");z.bedtime="20h30";z.bedtime_sport="20h45";z.commute_min=15;z.max_min=defMax(p[1]);}else if(!z.max_min||+z.max_min===defMax(klass(z)))z.max_min=defMax(p[1]);if(!/^CM/.test(p[1]))delete z.univers;}
   else if(a==="primaire"){z.source="aucun";z.school_fallback=defHours(p[1]);z.bedtime=defBed(p[1]);z.bedtime_sport=bedSport(z.bedtime);z.commute_min=30;delete z.max_min;delete z.univers;}
   var m=String(z.meta||"");z.meta=(/·\s*[^·]*$/.test(m)?m.replace(/\s*·\s*[^·]*$/,""):m||"Élève")+" · "+p[1];z.level=klLevel(p[1]);});reFocus('[data-kd="'+x+'"]');return;}
 if(p[0]==="pri"){priSet(c,p[1],p[1]==="mer"?p[2]==="1":p[1]==="max"?+p[2]:p[2]);reFocus('[data-kd="'+x+'"]');return;}
 if(p[0]==="th"){kdSet(function(z){z.theme=p[1];});reFocus('[data-kd="'+x+'"]');return;}
 if(x==="next1"){d=kdGet();var o=kdTaken(kdName(d));
  if(o){S.kdErr=o.archived?o.name+" est dans les enfants archivés : utilisez « Remettre » dans la liste.":"Un enfant s’appelle déjà "+o.name+". Ajoutez une initiale pour les distinguer.";reFocus("#kd-name");return;}
  S.kdErr=null;kdHold();rGo(kPath("ajout/2"));return;}
 if(x==="next2"){kdHold();rGo(kPath("ajout/3"));return;}
 if(x==="add"){d=kdGet();if(!kdOk(d)||kdTaken(kdName(d))){rGo(kPath("ajout"),true);return;}
  var k=kidMake(d);if(!famSet("enfants",function(v){v.children=v.children||[];if(!v.children.some(function(z){return z.id===k.id;}))v.children.push(jcopy(k));})){render();return;}
  var b=brAll();if(b.ajout){b.ajout.d.id=k.id;brSave();}
  S.sstKeep=true;kdHold();rGo(kPath("pret/"+k.id),true);return;}
 if(p[0]==="arch"&&c){askDel({t:"Archiver "+c.name+" ?",x:"Son profil disparaît du menu et la synchro l’ignore. Ses livres, ses sceaux et son parcours sont gardés. Vous pourrez remettre son profil.",yes:"Oui, archiver"},t,function(){
   var at=new Date().toISOString();if(children().length<2)return;if(!kidSet(c.id,["archived"],function(z){z.archived=at;})){render();return;}S.sstKeep=true;rBack(kPath());});return;}
 if(p[0]==="back"){var a=child(p[1]);if(!a)return;var now=new Date().toISOString();
  if(kidSet(a.id,["archived","away"],function(z){if(z.archived&&z.archived.slice(0,10)!==now.slice(0,10))z.away=(z.away||[]).concat([[z.archived,now]]);delete z.archived;}))reFocus('[data-rgo="'+kPath("k/"+a.id)+'"]');else render();}
}
function kdChange(x){var f=x.getAttribute("data-kdf"),r=kRoute(),c=r[0]==="k"?child(r[1]):null,val=x.value;
 if(f==="pri|fin"){priSet(c,"fin",val);reFocus("#pri-fin");return;}
 if(!c){kdSet(function(d){if(f==="bed")d.bed=val;else{var v=kSrcSet({src:d.src,same:d.same,hours:jcopy(kdHours(d))},f,val);d.src=v.src;d.same=v.same;if(v.src==="aucun")d.hours=v.hours;}});}
 else if(f==="bed")kidSet(c.id,["bedtime","bedtime_sport"],function(z){z.bedtime=val;if(mins(z.bedtime_sport||"21h15")<mins(val))z.bedtime_sport=val;});
 else if(f==="bedsport")kidSet(c.id,["bedtime_sport"],function(z){z.bedtime_sport=val;});
 else{var v=kSrcSet(kEdit(c),f,val),o=v.same&&child(v.same);
  kidSet(c.id,["source","ed_same_as","school_fallback"],function(z){if(v.src==="aucun"){z.source="aucun";delete z.ed_same_as;z.school_fallback=jcopy(v.hours);}else{delete z.source;if(o)z.ed_same_as=o.ed_same_as||o.id;else delete z.ed_same_as;}});}
 reFocus(x.id?"#"+x.id:'[data-kdf="src"][value="'+val+'"]');}
root.addEventListener("change",function(e){var x=e.target;if(x&&x.hasAttribute&&x.hasAttribute("data-kdf"))kdChange(x);});
root.addEventListener("input",function(e){if(e.target.id!=="kd-name")return;var d=kdSet(function(z){z.name=e.target.value;}),b=document.getElementById("next1"),m=document.getElementById("kd-err");if(b)b.disabled=!kdOk(d);S.kdErr=null;if(m)m.hidden=true;});
root.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="kd-name"){e.preventDefault();var b=document.getElementById("next1");if(b&&!b.disabled)b.click();}});
root.addEventListener("submit",function(e){if(e.target.id!=="knamef")return;e.preventDefault();var id=e.target.getAttribute("data-kid"),n=kdName({name:val("kn")}),o=kdTaken(n,id);
 if(!n)return;if(o){flash("kname","Un enfant s’appelle déjà "+o.name+(o.archived?" (archivé)":"")+".",true);return;}
 if(child(id).name===n){rBack(kPath("k/"+id));return;}
 if(kidSet(id,["name"],function(z){z.name=n;})){S.sstKeep=true;rBack(kPath("k/"+id));}else flash("kname","Pas de réseau : rien n’a été changé.",true);});
/* ------------------------------------------------------------ primaire : l'atelier d'origami (0.36.0) */
/* Une mission faite = un pli ; journée finie = un pliage gagné, gardé dans « checks » (ori|enfant|jour|modèle|papier) : aucun SQL.
   Les dessins viennent de origami.js (window.ORI), écrit par scripts/origami.py. */
var ORI=window.ORI||{y:[],n:{},m:{}},ORI_T={bg:"#0E5E6F",acc:"#FFC93C",txt:"#FFFFFF"};
var ORI_P5=["Soleil","Cerise","Ciel","Menthe","Corail"];
var ORI_PAP={"Soleil":["#FFC93C","#FFDF85","#E8A200","#FFF3D1","Éclair"],"Cerise":["#FF8FB1","#FFC1D3","#DE628B","#FFE9F0","Sakura"],"Ciel":["#7CC3E8","#B4DFF4","#4B9BC8","#E3F3FB","Lagon"],"Menthe":["#7FD0B5","#B5E6D5","#4BA98A","#E2F6EF","Jade"],"Corail":["#FF8A6E","#FFB9A6","#DD5A3C","#FFE8E1","Brasier"],"Doré":["#D9A93A","#F6DE93","#A87814","#FFF6DA","Éclair"]};
var ORI_FX={k:"#0D3B45",n:"#FFFFFF",o:"#F2802E",v:"#5DB58F",u:"#3E9474",r:"#E8557F"};
var ORI_SECS=[["jour","Aujourd’hui","Devoir","Aujourd’hui"],["semaine","Ma semaine","Avancement","Ma semaine"],["collection","Ma collection","Pliage","Ma collection"]];
PICTOS.Pliage='<path d="M5 21l8-5 9 12-3-21 8 14 9-14-2 20 9-8-13 22H22Z" fill="#FFC93C" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 28l5-7 7 6-5 14h-7Z" fill="#FF6B4A" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/>';
function isPrim(c){return !!c&&c.level==="primaire";}
function isOri(c){return isPrim(c)&&c.univers!=="grands";}
function oriPaper(c){return ORI_P5.indexOf(c.paper)>=0?c.paper:"Soleil";}
function oriYear(m){return (ORI.y.filter(function(y){return y[1].indexOf(m)>=0;})[0]||["CP"])[0];}
function oriDefs(){return '<svg class="ori-defs" width="0" height="0" aria-hidden="true"><defs><pattern id="oriCE1" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="#fff" stroke-width="3" opacity=".38"/></pattern><pattern id="oriCE2" width="12" height="12" patternUnits="userSpaceOnUse"><g fill="#fff" opacity=".55"><circle cx="4" cy="4" r="1.9"/><circle cx="10" cy="10" r="1.9"/></g></pattern><pattern id="oriCM1" width="18" height="18" patternUnits="userSpaceOnUse"><path fill="none" stroke="#fff" stroke-width="1.1" opacity=".6" d="M0 9a9 9 0 0 1 18 0M3 9a6 6 0 0 1 12 0M6 9a3 3 0 0 1 6 0M-9 18a9 9 0 0 1 18 0M-6 18a6 6 0 0 1 12 0M-3 18a3 3 0 0 1 6 0M9 18a9 9 0 0 1 18 0M12 18a6 6 0 0 1 12 0M15 18a3 3 0 0 1 6 0"/></pattern><pattern id="oriCM2" width="24" height="20.8" patternUnits="userSpaceOnUse"><path fill="none" stroke="#FFF6D6" stroke-width=".9" opacity=".75" d="M12 0V20.8M0 0L24 20.8M24 0L0 20.8M0 0L12 6.9L24 0M0 20.8L12 13.9L24 20.8M0 0V20.8M24 0V20.8"/></pattern></defs></svg>';}
/* x : {m modèle, p papier} ; st : étape (9 = fini) ; o.crease : montrer le prochain pli ; o.grey : pas encore trouvé */
function oriFig(x,st,o){o=o||{};var l=ORI.m[x.m];if(!l)return "";st=Math.min(st,l.length-1);var e=l[st],y=oriYear(x.m),c=o.grey?["#D3DFDE","#E6EEED","#BDCECC","#F2F6F5"]:(ORI_PAP[x.p]||ORI_PAP.Soleil),C={b:c[0],l:c[1],d:c[2],w:c[3]},h="";
 e[0].forEach(function(f){var pap=C[f[0]],col=pap||(o.grey?"#B3C4C3":ORI_FX[f[0]]);h+='<polygon points="'+f[1].join(" ")+'" fill="'+col+'" stroke="'+(pap?c[2]:col)+'" stroke-width="'+(pap?1:.4)+'" stroke-linejoin="round"/>';
  if(!o.grey&&y!=="CP"&&(f[0]==="b"||f[0]==="d"))h+='<polygon points="'+f[1].join(" ")+'" fill="url(#ori'+y+')"/>';});
 if(o.crease&&e[1].length)h+='<path d="M'+e[1].slice(0,2).join(" ")+'L'+e[1].slice(2).join(" ")+'" stroke="#0D3B45" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" fill="none"/>';
 return '<svg class="ofig" viewBox="-100 -100 200 200" aria-hidden="true">'+h+'</svg>';}
/* d missions faites sur n : [étape, pli marqué ?]. Fini seulement à la dernière ; jusqu'à 8 missions, chacune change le dessin. */
function oriState(m,d,n){var S0=(ORI.m[m]||[0]).length-1;if(d>=n)return [S0,false];var t=Math.min(2*S0-1,Math.round(d/n*2*S0));return [t>>1,t%2===1];}
/* pliages gagnés, un par jour */
function oriAll(cid){var pre="ori|"+cid+"|",by={};Object.keys(S.done).sort().forEach(function(i){if(i.indexOf(pre)===0){var p=i.split("|");if(!by[p[2]]&&ORI.m[p[3]])by[p[2]]={id:i,d:p[2],m:p[3],p:p[4]};}});return Object.keys(by).sort().map(function(d){return by[d];});}
/* ordre des pliages : la classe de l'enfant d'abord, puis les classes d'avant ; un modèle dans son papier préféré, puis les autres, puis le doré */
function oriPool(c){var k=klass(c),i=-1,o=[];ORI.y.forEach(function(y,j){if(y[0]===k)i=j;});if(i<0)i=ORI.y.length-1;for(;i>=0;i--)o.push(ORI.y[i]);return o;}
function oriSeq(c,n,skip){
 var got={},pap=[oriPaper(c)].concat(ORI_P5.filter(function(p){return p!==oriPaper(c);})),seq=[],out=[];
 oriAll(c.id).forEach(function(x){if(x.d!==skip)got[x.m+x.p]=(got[x.m+x.p]||0)+1;});
 oriPool(c).forEach(function(y){pap.concat(["Doré"]).forEach(function(p){y[1].forEach(function(m){seq.push({m:m,p:p});});});});
 for(var tour=0;out.length<n&&seq.length&&tour<99;tour++)seq.forEach(function(x){if((got[x.m+x.p]||0)<=tour&&out.length<n)out.push(x);});
 return out;}
/* le pliage d'un jour : celui déjà gagné, sinon le prochain ; un autre jour pas fini prend le suivant, pour ne pas changer celui d'aujourd'hui */
function oriWon(cid,date){return oriAll(cid).filter(function(x){return x.d===date;})[0]||null;}
function oriModel(c,date){return oriWon(c.id,date)||oriSeq(c,date===TODAY||oriWon(c.id,TODAY)?1:2,date).slice(-1)[0]||{m:"chien",p:"Soleil"};}
function oriSync(cid,date,undone){
 var c=child(cid),w=oriWon(cid,date),p=mprog(cid,date);if(!c||date>TODAY)return;
 if(!undone&&!w&&p.t&&p.n===p.t){var x=oriModel(c,date),i="ori|"+cid+"|"+date+"|"+x.m+"|"+x.p;S.done[i]=1;putDone(i,true);}
 else if(undone&&w&&p.n<p.t){oriAllOf(cid,date).forEach(function(i){delete S.done[i];putDone(i,false);});}}
function oriAllOf(cid,date){var pre="ori|"+cid+"|"+date+"|";return Object.keys(S.done).filter(function(i){return i.indexOf(pre)===0;});}
function oriName(x){var n=ORI.n[x.m]||["",0];return (n[1]?"ta ":"ton ")+n[0].toLowerCase()+(x.p==="Doré"?(n[1]?" dorée":" doré"):"");}
/* missions des parents : visibles tout de suite, avec l'identifiant que la synchro leur donnera (planner.make_tasks_primaire) */
function oriExtras(cid,date,bl){if(!isPrim(child(cid)))return;
 xFor(cid).forEach(function(e){if(e.kind==="rev"||xDoDay(e)!==date||bl.some(function(b){return b.x&&String(b.xid)===String(e.id);}))return;
  var tx=String(e.text||"").trim().split("\n")[0],sj=e.subject||"",l=tx.charAt(0).toUpperCase()+tx.slice(1);if(sj&&xNorm(tx).indexOf(xNorm(sj))!==0)l=sj+" : "+tx;
  var mn=/(\d{1,3})\s*min/i.exec(e.text||""),max=+child(cid).max_min||20,k=/^(app|lec)$/.test(e.kind)?e.kind:"dev";
  bl.push({t:"17h15",k:k,l:l.length>80?l.slice(0,79)+"…":l,d:l.length>80||String(e.text||"").indexOf("\n")>0?e.text:"",min:mn?+mn[1]:Math.min(max,k==="dev"?15:10),id:cid+"|"+date+"|x|"+e.id,x:1,xid:e.id,xdue:e.due});});}

var ORI_HELP={lec:"Installe-toi au calme et lis.",app:"Lis, cache, puis redis à voix haute.",dev:"Prends ton cahier et un crayon.",rev:"Prends ton cahier et un crayon.",org:"Tes cahiers, ta trousse, et tout ce qu’il faut pour demain.",cor:"Merci, tu aides toute la famille !",ran:"Chaque chose à sa place."};
function oriSub(b){return b.min?b.min+" minutes":b.k==="loi"?b.t.replace("h"," h "):b.k==="org"?"Pour demain":b.d&&b.d.length<40?b.d:"";}
function oriRow(c,b,now){var ok=isDoneB(b),k=keyOf(b);return '<li class="orow'+(ok?" done":"")+(now?" now":"")+(S.pop===k?" just":"")+'"><button type="button" class="oopen" data-focus="'+esc(k)+'">'+picto(pictoName(b)||"Devoir",48)+'<span><b>'+esc(b.l)+'</b>'+(oriSub(b)?'<small>'+esc(oriSub(b))+'</small>':'')+'</span></button><button type="button" class="ock" role="checkbox" aria-checked="'+ok+'" aria-label="'+esc(b.l)+' : c’est fait" data-ori="check|'+esc(k)+'"><i aria-hidden="true">'+(ok?"✓":"")+'</i></button></li>';}
function oriTop(c,date){
 var p=mprog(c.id,date),left=p.t-p.n,w=oriWon(c.id,date),x=oriModel(c,date),full=p.t&&!left,st=full?[9,false]:p.t?oriState(x.m,p.n,p.t):[0,false],fut=date>TODAY;
 var ti=!p.t?"Rien à faire !":full?(fut?"Tout est prêt !":"Bravo "+c.name+" !"):"Encore "+left+(left>1?" plis !":" pli !");
 var su=!p.t?"Profite bien de ta journée.":full?(fut?"Ton pliage t’attend ce jour-là.":oriName(x).charAt(0).toUpperCase()+oriName(x).slice(1)+" rejoint ta collection."):"Finis tes missions pour plier "+oriName(x)+".";
 if(!full&&w)su="Tu as déjà gagné "+oriName(w)+". Il reste "+left+" mission"+(left>1?"s":"")+".";
 var bar=p.t>10?'<span class="obar"><i style="width:'+Math.round(100*p.n/p.t)+'%"></i></span>':'<span class="opips">'+Array.apply(null,Array(p.t)).map(function(z,i){return '<i'+(i<p.n?' class="on"':'')+'></i>';}).join("")+'</span>';
 return '<section class="ori-top'+(full?" full":"")+'"><div class="ofold'+(S.pop?" pop":"")+'" role="img" aria-label="'+esc(full?"Pliage fini : "+ORI.n[x.m][0]:"Pliage en cours, "+p.n+" sur "+p.t)+'">'+oriFig(x,st[0],{crease:st[1]})+'</div><h1>'+esc(ti)+'</h1><p>'+esc(su)+'</p>'+(p.t?'<div aria-hidden="true">'+bar+'</div>':'')+(full&&!fut?'<button type="button" class="cta" data-focus="ori:'+x.m+'">Montrer à mes parents</button>':'')+'</section>';}
function renderOri(c,sec){
 if(S.day<=TODAY&&!oriWon(c.id,S.day)){var q=mprog(c.id,S.day);if(q.t&&q.n===q.t)oriSync(c.id,S.day,false);}
 if(sec==="semaine")return oriDefs()+renderOriWeek(c);
 if(sec==="collection")return oriDefs()+renderOriCol(c);
 var date=S.day,h=oriDefs()+'<div class="narrow ori-day">',tasks=tasksOf(c.id,date),nx=nextTask(c.id,date),o=offOf(date);
 if(date!==TODAY)h+='<div class="oback"><button type="button" class="linkbtn" data-ori="today">← Aujourd’hui</button><b>'+esc(fmtDate(date,{weekday:"long",day:"numeric",month:"long"}))+'</b></div>';
 var sm=mentorFor(c.id);
 h+=oriTop(c,date);
 if(tasks.length)h+='<ul class="olist" aria-label="Mes missions">'+tasks.map(function(b){return oriRow(c,b,b===nx||(nx&&keyOf(nx)===keyOf(b)));}).join("")+'</ul>';
 if(msgUnread(c.id,sm)&&date===TODAY)h+='<section class="ocard"><h2>Un message pour toi</h2><p>'+esc(sm.text)+'</p><button type="button" class="cta sec" data-read="'+esc(sm.id)+'">J’ai lu</button></section>';
 var ch=date===TODAY?currentChallenge():null;
 if(ch&&inTeam(c,ch)){var tp=teamProgress(ch),me=teamDone(ch,c.id),ti="chal|"+ch.id+"|"+c.id;
  h+='<section class="ocard ori-team"><div class="ftitle">'+stampHtml(44,"絆")+'<h2>Le défi de l’équipe</h2></div><p><b>'+esc(ch.title)+'</b></p><p>'+(me?"Bravo, ta part est faite !":"Fais ta petite part. Un grand peut t’aider.")+' ('+tp.n+' sur '+tp.t+')</p><button type="button" class="cta sec" data-ori="team|'+esc(ti)+'" aria-pressed="'+me+'">'+(me?"✓ Ma part est faite":"J’ai fait ma part")+'</button></section>';}
 var info=[],ev=evalsFor(c.id).filter(function(e){var n=dDiff(e[0],date);return n>=0&&n<=7;});
 if(o)info.push(o.k==="vac"?"C’est les vacances !":"C’est un jour férié.");
 ev.forEach(function(e){var n=dDiff(e[0],date),q=e[1].split(" : "),l="Contrôle "+(n===0?"aujourd’hui":n===1?"demain":fmtDate(e[0],{weekday:"long"}))+" : "+(q[0]&&q[0]!=="None"?q[0]:q[1]||"");if(info.indexOf(l)<0&&info.length<4)info.push(l);});
 blocksOf(c.id,date).forEach(function(b){if(b.k==="act"||b.l==="Coucher")info.push(b.k==="act"?b.l:"Au lit à "+b.t.replace("h00","h").replace("h"," h "));});
 if(info.length)h+='<section class="ocard oinfo"><h2>Bon à savoir</h2><ul>'+info.map(function(t){return '<li>'+esc(t.trim())+'</li>';}).join("")+'</ul></section>';
 return h+'</div>';}
function renderOriWeek(c){
 var wd=(new Date(S.day+"T12:00:00").getDay()+6)%7,mo=addDays(S.day,-wd),h='<div class="narrow ori-day"><h1 class="oh">Ma semaine</h1>'+(planOf(S.day)?weekStep():"")+'<ul class="ori-days">';
 for(var i=0;i<7;i++){var d=addDays(mo,i),p=mprog(c.id,d),w=oriWon(c.id,d),o=offOf(d),full=p.t&&p.n===p.t,x=oriModel(c,d),st=full||w?[9,false]:p.t?oriState(x.m,p.n,p.t):[0,false];
  var ev=evalsFor(c.id).filter(function(e){return e[0]===d;})[0],left=p.t-p.n;
  var tx=(w&&!left)?"Fini : "+oriName(w):!p.t?(o?(o.k==="vac"?"Vacances":"Jour férié"):"Rien de prévu"):full?"Tout est prêt":d<TODAY?"Pas fini : "+p.n+" sur "+p.t:p.t+" mission"+(p.t>1?"s":"")+(p.n?", "+p.n+" faite"+(p.n>1?"s":""):"");
  h+='<li><button type="button" class="oday'+(d===TODAY?" today":"")+'" data-ori="day|'+d+'"><span class="omini">'+(p.t||w?oriFig(w||x,st[0],{grey:!w&&d>TODAY}):"")+'</span><span><b>'+esc(fmtDate(d,{weekday:"long",day:"numeric"}))+(d===TODAY?" · aujourd’hui":"")+'</b><small>'+esc(tx)+(ev?' · contrôle : '+esc(ev[1].split(" : ")[0]):"")+'</small></span><span class="chev" aria-hidden="true">›</span></button></li>';}
 return h+'</ul></div>';}
function oriOwned(cid){var o={};oriAll(cid).forEach(function(x){(o[x.m]=o[x.m]||{})[x.p]=((o[x.m]||{})[x.p]||0)+1;o[x.m].last=x.p;});return o;}
function oriCell(m,own){var o=own[m],n=ORI.n[m][0],lab=o?n+", "+ORI_P5.filter(function(p){return o[p];}).length+" couleurs sur 5"+(o["Doré"]?", et le doré":""):"Pliage à trouver";
 var in_=oriFig({m:m,p:o?(o["Doré"]?"Doré":o.last):"Soleil"},9,{grey:!o})+'<b>'+(o?esc(n):"?")+'</b><span class="odots" aria-hidden="true">'+ORI_P5.map(function(p){return '<i'+(o&&o[p]?' style="background:'+ORI_PAP[p][0]+';border-color:'+ORI_PAP[p][2]+'"':'')+'></i>';}).join("")+'<i class="or'+(o&&o["Doré"]?" on":"")+'"></i></span>';
 return '<li>'+(o?'<button type="button" class="ocell" data-focus="ori:'+m+'" aria-label="'+esc(lab)+'">'+in_+'</button>':'<div class="ocell off" role="img" aria-label="'+lab+'">'+in_+'</div>')+'</li>';}
function oriShelf(c){var own=oriOwned(c.id);return oriDefs()+'<ul class="ocol">'+ORI.y.reduce(function(a,y){return a.concat(y[1]);},[]).filter(function(m){return own[m];}).map(function(m){return oriCell(m,own).replace('<button type="button" class="ocell" data-focus="ori:'+m+'"','<div class="ocell" role="img"').replace("</button>","</div>");}).join("")+'</ul>';}
function renderOriCol(c){
 var all=oriAll(c.id),own=oriOwned(c.id),pool=oriPool(c),tot=pool.reduce(function(n,y){return n+y[1].length*6;},0),dif=0,st=stampsFor(c.id);
 Object.keys(own).forEach(function(m){if(pool.some(function(y){return y[1].indexOf(m)>=0;}))dif+=Object.keys(own[m]).length-1;});
 var h='<div class="narrow ori-day"><h1 class="oh">Ma collection</h1><p class="osum">'+(dif?'<b>'+dif+'</b> pliage'+(dif>1?"s":"")+' trouvé'+(dif>1?"s":"")+' sur '+tot+'.':'Finis tes missions du jour pour gagner ton premier pliage.')+(all.length>dif?' Tu as plié '+all.length+' fois !':'')+'</p>';
 pool.forEach(function(y,i){h+='<h2 class="oh2">'+(i?"Pliages de "+y[0]:"Mes pliages de "+y[0])+'</h2><ul class="ocol">'+y[1].map(function(m){return oriCell(m,own);}).join("")+'</ul>';});
 if(st.length)h+='<h2 class="oh2">Mes sceaux</h2><section class="ocard">'+st.map(function(x){return '<div class="stamp-row">'+stampHtml(46,"努")+'<span><b>'+esc(x.title||"")+'</b>'+(x.message?'<small>« '+esc(x.message)+' »</small>':'')+'</span></div>';}).join("")+'</section>';
 return h+'</div>';}
/* une mission en grand (« C'est fait ! », minuteur) ou un pliage en grand (à montrer) */
function renderOriFocus(c){
 var close='<header><button type="button" class="linkbtn obk" data-fclose="1">← '+(S.focus.indexOf("ori:")===0?"Retour":"Mes missions")+'</button></header>',m;
 if(S.focus.indexOf("ori:")===0){m=S.focus.slice(4);var o=oriOwned(c.id)[m];if(!o){S.focus=null;return "";}
  var cur=S.oriP&&o[S.oriP]?S.oriP:o.last,nb=ORI_P5.filter(function(p){return o[p];}).length;
  return '<div class="focus-bg" data-fclose="1"></div><div class="focus ofocus" role="dialog" aria-modal="true" aria-labelledby="f-title">'+close+'<div class="fbody"><div class="obig">'+oriFig({m:m,p:cur},9)+'</div><h2 id="f-title">'+esc(ORI.n[m][0])+'</h2><p>'+(o["Doré"]?"Les 5 couleurs, et le doré : bravo !":nb===5?"Tu as les 5 couleurs. Le doré arrive !":nb+" couleur"+(nb>1?"s":"")+" sur 5. Avec les 5, tu gagnes le doré.")+'</p><div class="opaps" role="group" aria-label="Mes couleurs">'+ORI_P5.concat(["Doré"]).map(function(p){return o[p]?'<button type="button" data-ori="pap|'+p+'" aria-pressed="'+(p===cur)+'" aria-label="'+p+'">'+oriFig({m:m,p:p},9)+'</button>':'<span>'+oriFig({m:m,p:p},9,{grey:true})+'</span>';}).join("")+'</div></div></div>';}
 var b=tasksOf(c.id,S.day).filter(function(x){return keyOf(x)===S.focus;})[0];if(!b){S.focus=null;return "";}
 var ok=isDoneB(b),dt=b.d&&b.k!=="cor"?b.d:ORI_HELP[b.k]||"",tm=S.tm&&S.tm.id===b.id?S.tm:null;
 var h='<div class="focus-bg" data-fclose="1"></div><div class="focus ofocus" role="dialog" aria-modal="true" aria-labelledby="f-title">'+close+'<div class="fbody">'+picto(pictoName(b)||"Devoir",112)+'<h2 id="f-title">'+esc(b.l)+'</h2>'+(dt?'<p>'+esc(dt)+'</p>':'');
 if(b.min&&!ok)h+='<div class="otm" id="otm">'+oriTimer(tm,b.min)+'</div><button type="button" class="cta sec" data-ori="'+(tm?"stop":"tm|"+b.min)+'">'+(tm?"Arrêter le minuteur":"Lancer "+b.min+" minutes")+'</button>';
 if(c.coche==="parent"&&!ok)h+='<p class="opar"><b>Montre ton travail à un parent.</b> Touchez le bouton ensemble.</p>';
 return h+'</div><footer>'+(ok?'<p class="odone">✓ C’est fait, bravo !</p><button type="button" class="cta sec" data-ori="undo|'+esc(b.id)+'">Pas encore fait</button>':'<button type="button" class="cta" data-fdone0 data-ori="done|'+esc(b.id)+'">C’est fait !</button>')+'</footer></div>';}
function oriTimer(tm,min){var tot=min*60,left=tm?Math.max(0,Math.round((tm.end-Date.now())/1000)):tot,f=left/tot,c=2*Math.PI*54,mm=Math.ceil(left/60);
 return '<svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="54" fill="none" stroke="#DCE7E6" stroke-width="12"/><circle cx="64" cy="64" r="54" fill="none" stroke="#FFC93C" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+(c*f).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 64 64)"'+(left?'':' visibility="hidden"')+'/></svg><span role="timer"><b>'+(tm&&!left?"✓":left<60&&tm?left:mm)+'</b><small>'+(tm&&!left?"C’est fini !":left<60&&tm?"seconde"+(left>1?"s":""):"minute"+(mm>1?"s":""))+'</small></span>';}
setInterval(function(){var e=S.tm&&document.getElementById("otm");if(!S.tm)return;if(e)e.innerHTML=oriTimer(S.tm,S.tm.min);if(!S.tm.rung&&Date.now()>=S.tm.end){S.tm.rung=1;try{if(navigator.vibrate)navigator.vibrate([200,100,200]);}catch(x){}}},1000);
function oriClick(t){
 var p=t.getAttribute("data-ori").split("|"),a=p[0],id=p.slice(1).join("|"),c=child(curView()),y=window.scrollY;if(!c)return;
 if(a==="today"){S.day=TODAY;saveDay(TODAY);S.focus=null;hideUndo();render();window.scrollTo(0,0);return;}
 if(a==="day"){S.day=id;saveDay(id);hideUndo();location.hash="#"+c.id;return;}
 if(a==="team"){setDone(id,!S.done[id]);var tb=document.querySelector(".ori-team [data-ori]");if(tb)tb.focus({preventScroll:true});return;}
 if(a==="pap"){S.oriP=id;render();return;}
 if(a==="tm"){S.tm={id:S.focus,min:+id,end:Date.now()+id*60000};render();return;}
 if(a==="stop"){S.tm=null;render();return;}
 var done=!!S.done[id];
 if(a==="check"&&!done&&c.coche==="parent"){S.focus=id;hideUndo();render();return;}
 S.focus=null;if(S.tm&&S.tm.id===id)S.tm=null;
 if(a==="check"){setDone(id,!done);var b=[].filter.call(document.querySelectorAll(".ock"),function(z){return z.getAttribute("data-ori")===t.getAttribute("data-ori");})[0];if(b)b.focus({preventScroll:true});if(mprog(c.id,S.day).n===mprog(c.id,S.day).t&&!done)window.scrollTo({top:0,behavior:"smooth"});else window.scrollTo(0,y);return;}
 if(a==="done"||a==="undo"){setDone(id,a==="done");if(a==="done")window.scrollTo(0,0);var f=document.querySelector('.orow.now .oopen')||document.querySelector(".ori-top .cta");if(f)f.focus({preventScroll:true});}}
/* démo : « ?demo&primaire » ajoute Malo (CE2 ; &classe=CM2 pour changer), et ramène les dates de la démo à la semaine en cours */
function oriDemoOn(){return /[?&]primaire\b/.test(location.search);}
function oriShift(d){if(!oriDemoOn()||!d.plans||!d.plans.length)return d;var l=d.plans.map(function(p){return p.week_start;}).sort(),n=Math.round(dDiff(weekKey(),l[Math.min(1,l.length-1)])/7)*7;if(!n)return d;
 d=JSON.parse(JSON.stringify(d).replace(/\d{4}-\d{2}-\d{2}/g,function(x){return addDays(x,n);}));d.plans.forEach(function(p){p.data.days.forEach(function(q){q.num=+q.date.slice(8);var s=fmtDate(q.date,{weekday:"long",day:"numeric",month:"long"});q.long=s.charAt(0).toUpperCase()+s.slice(1);});});return d;}
function oriDemo(d){var x=d.primaire;if(!x||!oriDemoOn())return;var k=(/[?&]classe=(CP|CE1|CE2|CM1|CM2)\b/i.exec(location.search)||[])[1];
 var c=x.child;if(k){k=k.toUpperCase();c.meta="Élève · "+k;c.max_min=defMax(k);}if(!child(c.id))S.fam.children.push(c);
 S.plans.forEach(function(p){if(x.weeks[p.week_start])p.data.children[c.id]=x.weeks[p.week_start];});S.extras=S.extras.concat(x.extras);S.stamps=S.stamps.concat(x.stamps||[]);
 if(!lsGet("planning-demo-done"))oriSeq(c,x.won.length).forEach(function(o,i){S.done["ori|"+c.id+"|"+x.won[i]+"|"+o.m+"|"+o.p]=1;});}
/* ---- défis d'équipe : qui en fait partie ? Un enfant ajouté après le lancement commence au suivant ; un défi passé garde son équipe. */
function inTeam(c,x){var born=x.created_at?Date.parse(x.created_at):0;
 if(c.added&&born<Date.parse(c.added))return false;
 return !(c.away||[]).concat(c.archived?[[c.archived,null]]:[]).some(function(p){return (!x.due||x.due>=p[0].slice(0,10))&&(!p[1]||born<Date.parse(p[1]));});}

/* ------------------------------------------------------------ météo du lendemain (0.24) */
/* Open-Meteo, sans compte. Un seul point (le centre du département), réglé dans Paramètres et gardé dans les
   réglages de la famille : jamais de coordonnées dans le dépôt. Copie locale 3 h ; hors ligne : dernière copie. */
var WX={d:null,at:0,busy:false,failAt:0};
function wxConf(){var m=(S.fam||{}).meteo;return m&&m.lat!==""&&m.lon!==""&&isFinite(+m.lat)&&isFinite(+m.lon)?m:null;}
function wxDemo(){var d={},c=[[3,4,9,20,15],[61,6,11,70,25],[0,2,8,0,10],[80,7,12,60,35],[71,-1,3,50,20],[1,5,10,10,15],[95,12,19,80,55],[2,8,13,10,20]];
 for(var i=0;i<8;i++){var x=c[i];d[addDays(TODAY,i)]={c:x[0],lo:x[1],hi:x[2],p:x[3],w:x[4]};}return d;}
function wxLoad(){
 if(DEMO){if(!WX.d)WX.d=wxDemo();return;}
 var m=wxConf();if(!m||WX.busy)return;var lat=(+m.lat).toFixed(2),lon=(+m.lon).toFixed(2),pos=lat+","+lon;
 if(!WX.d){try{var c=JSON.parse(lsGet("kotsu-meteo")||"null");if(c&&c.pos===pos){WX.d=c.d;WX.at=c.at;}}catch(e){}}
 if(WX.d&&WX.pos!==undefined&&WX.pos!==pos)WX.d=null;
 if(WX.d&&Date.now()-WX.at<3*3600e3)return;
 if(Date.now()-WX.failAt<15*60e3)return;
 WX.busy=true;
 fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FParis&forecast_days=8")
 .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
 .then(function(j){var y=j.daily,d={};y.time.forEach(function(t,i){d[t]={c:y.weather_code[i],lo:Math.round(y.temperature_2m_min[i]),hi:Math.round(y.temperature_2m_max[i]),p:y.precipitation_probability_max[i]==null?null:y.precipitation_probability_max[i],w:Math.round(y.wind_speed_10m_max[i]||0)};});
  WX.d=d;WX.at=Date.now();WX.pos=pos;WX.busy=false;lsSet("kotsu-meteo",JSON.stringify({pos:pos,at:WX.at,d:d}));softRender();})
 .catch(function(){WX.busy=false;WX.failAt=Date.now();});}
function wxKind(c){if(c>=95)return ["orage","Orage"];if(c===85||c===86)return ["neige","Averses de neige"];if(c>=80)return ["pluie","Averses"];if(c>=71&&c<=77)return ["neige","Neige"];if(c===66||c===67)return ["pluie","Pluie verglaçante"];if(c>=61)return ["pluie","Pluie"];if(c>=51)return ["pluie","Bruine"];if(c===45||c===48)return ["brume","Brouillard"];if(c===3)return ["nuage","Nuageux"];if(c>=1)return ["eclaircie","Plutôt ensoleillé"];return ["soleil","Grand soleil"];}
var WX_IC={
 soleil:'<circle cx="24" cy="24" r="9" fill="#FFC93C" stroke="#0D3B45" stroke-width="2.2"/><g stroke="#0D3B45" stroke-width="2.2" stroke-linecap="round"><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M10.6 37.4l3.5-3.5M33.9 14.1l3.5-3.5"/></g>',
 eclaircie:'<circle cx="18" cy="17" r="8" fill="#FFC93C" stroke="#0D3B45" stroke-width="2.2"/><path d="M15 38h20a7 7 0 0 0 0-14 10 10 0 0 0-19 3 6 6 0 0 0-1 11Z" fill="#fff" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/>',
 nuage:'<path d="M13 36h22a8 8 0 0 0 0-16 11 11 0 0 0-21 3 7 7 0 0 0-1 13Z" fill="#DCE7E6" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/>',
 pluie:'<path d="M13 28h22a8 8 0 0 0 0-16 11 11 0 0 0-21 3 7 7 0 0 0-1 13Z" fill="#DCE7E6" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/><g stroke="#0E5E6F" stroke-width="2.6" stroke-linecap="round"><path d="M16 33l-2 6M24 33l-2 6M32 33l-2 6"/></g>',
 neige:'<path d="M13 28h22a8 8 0 0 0 0-16 11 11 0 0 0-21 3 7 7 0 0 0-1 13Z" fill="#DCE7E6" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/><g fill="#0E5E6F"><circle cx="16" cy="36" r="2.2"/><circle cx="24" cy="40" r="2.2"/><circle cx="32" cy="36" r="2.2"/></g>',
 orage:'<path d="M13 28h22a8 8 0 0 0 0-16 11 11 0 0 0-21 3 7 7 0 0 0-1 13Z" fill="#B9C7CA" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/><path d="M25 28l-5 8h5l-3 8 9-11h-5l3-5Z" fill="#FFC93C" stroke="#0D3B45" stroke-width="1.8" stroke-linejoin="round"/>',
 brume:'<path d="M13 26h22a8 8 0 0 0 0-16 11 11 0 0 0-21 3 7 7 0 0 0-1 13Z" fill="#DCE7E6" stroke="#0D3B45" stroke-width="2.2" stroke-linejoin="round"/><g stroke="#4F6B70" stroke-width="2.4" stroke-linecap="round"><path d="M9 32h30M13 38h22"/></g>'};
function wxHtml(date){
 if(!DEMO&&!wxConf())return "";
 wxLoad();var x=WX.d&&WX.d[date];if(!x)return "";
 var k=wxKind(x.c),m=wxConf()||{},when=date===addDays(TODAY,1)?"Demain":(function(j){return j.charAt(0).toUpperCase()+j.slice(1);})(JOURS[new Date(date+"T12:00:00").getDay()]);
 return '<div class="wx" title="'+esc(k[1]+' · météo '+(DEMO?'d’exemple':(m.label||'du département'))+' · source Open-Meteo')+'"><svg class="wx-ic" width="34" height="34" viewBox="0 0 48 48" role="img" aria-label="'+esc(k[1])+'">'+WX_IC[k[0]]+'</svg><span class="wx-t"><span><b>'+esc(when)+'</b> · '+x.lo+'° / '+x.hi+'°'+(x.p!=null&&x.p>=20?' · pluie '+x.p+' %':'')+'</span><small>source Open-Meteo</small></span></div>';}
/* --- 0.25 : vacances scolaires et jours fériés (calculés par la synchro du PC) --- */
function vacCard(o,day){var h='<div class="m-vac"><b>'+esc(o.k==="vac"?o.l:"Jour férié · "+o.l)+'</b>';
 if(o.k==="vac"&&o.rentree){var n=dDiff(o.rentree,day);h+='<span>'+(n===1?'Rentrée demain':'Rentrée '+esc(fmtDate(o.rentree,{weekday:"long",day:"numeric",month:"long"}))+' · dans '+n+' jours')+'</span>';}
 else h+='<span>Pas de cours aujourd’hui.</span>';
 return h+'</div>';}
function calInfo(){var best=null;S.plans.forEach(function(p){var c=p.data.calendrier;if(c&&(!best||p.data.week_start>best.ws))best={ws:p.data.week_start,c:c};});return best&&best.c;}
function wxForm(){var m=(S.fam||{}).meteo||{},nb=function(x){return esc(x==null?"":String(x).replace(".",","));};
 return '<form class="card f" id="wxf" novalidate><p>Affichée près de « Préparer le sac de demain ». Indiquez le <b>centre du département</b>, pas votre commune.</p><div class="cols two"><label for="wx-lat">Latitude<input id="wx-lat" type="text" inputmode="text" placeholder="ex. 48,85" value="'+nb(m.lat)+'"></label><label for="wx-lon">Longitude<input id="wx-lon" type="text" inputmode="text" placeholder="ex. 2,35" value="'+nb(m.lon)+'"></label></div>'
  +'<label for="wx-label">Nom affiché (facultatif)<input id="wx-label" type="text" placeholder="ex. le nom du département" value="'+esc(m.label||"")+'"></label><p>Ces coordonnées restent dans vos réglages, jamais sur GitHub. Source : Open-Meteo (gratuit, sans compte).</p><button class="linkbtn" type="button" id="wx-off" data-act="wx-off"'+(m.lat==null?" hidden":"")+'>Ne plus afficher la météo</button></form>';}

/* ------------------------------------------------------------ saisie rapide */
var JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
function fold(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
function guessKind(t){var f=fold(t);
 if(/\b(evaluation|controle|ds|qcm|interro|interrogation|test|devoir surveille)\b/.test(f))return "rev";
 if(/(vocabulaire|sourate|reciter|par c(oe|œ)ur|apprendre)/.test(f)&&!/exercice|rediger|ecrire|resume/.test(f))return "app";
 if(/\b(lire|lecture)\b/.test(f)&&!/exercice|\bex\b|resume|rediger|fiche/.test(f))return "lec";
 if(/(apprendre|par c(oe|œ)ur|reciter|vocabulaire|lecon|\bcours\b)/.test(f)&&!/exercice|faire|rediger|ecrire/.test(f))return "app";
 return "dev";}
function parseDateIn(line){
 // une date « 10-12 » (tiret) ne compte qu'en début de ligne, derrière un jour au plus : sinon « pages 10-12 » deviendrait une date
 var f=fold(line),re=/(\d{1,2})([\/.\-])(\d{1,2})(?:[\/.\-](\d{2,4}))?/g,m,lead=new RegExp("^\\W*(?:(?:"+JOURS.join("|")+")\\W*)?$");
 while((m=re.exec(f))&&m[2]==="-"&&!lead.test(f.slice(0,m.index))){}
 if(m){var mi=m.index;m=[m[0],m[1],m[3],m[4]];m.index=mi;}
 var today=new Date(TODAY+"T12:00:00");
 if(m){var d=+m[1],mo=+m[2],y=m[3]?(+m[3]<100?2000+(+m[3]):+m[3]):today.getFullYear();
  if(d<1||d>31||mo<1||mo>12)return null;
  var dt=new Date(y,mo-1,d,12);if(!m[3]&&dt<new Date(today.getTime()-60*864e5))dt=new Date(y+1,mo-1,d,12);
  return {date:iso(dt),idx:m.index,end:m.index+m[0].length};}
 for(var i=0;i<7;i++){var r=new RegExp("^\\W*"+JOURS[i]+"\\b");var mm=r.exec(f);
  if(mm){var dd=new Date(today.getTime());do{dd.setDate(dd.getDate()+1);}while(dd.getDay()!==i);return {date:iso(dd),idx:mm.index,end:mm.index+mm[0].length};}}
 return null;}
// message après « Ajouter » : qui, quel jour, quand l'enfant la verra
function addedMsg(cid,day,sem,kind){var c=child(cid),who=c?c.name:"Chaque enfant",d=fmtDate(day,{weekday:"long",day:"numeric",month:"long"});
 if(kind==="rev")return "Ajoutée. Épreuve de "+who+" le "+d+" : les révisions seront placées à la prochaine synchronisation.";
 if(isPrim(c))return "Ajoutée. "+who+" la fera le "+fmtDate(sem==="rendre"?addDays(day,-1):day,{weekday:"long",day:"numeric",month:"long"})+" : elle est déjà dans sa journée.";
 return "Ajoutée. "+who+(sem==="rendre"?" doit la rendre le "+d+" ; elle sera placée avant, à la prochaine synchronisation.":" la fera le "+d+" ; elle apparaîtra après la prochaine synchronisation.");}
// lignes que la saisie rapide n'a pas comprises (A10) : montrées, jamais oubliées
function bulkBad(){var b=(S.bulk.items&&S.bulk.items.bad)||[];if(!b.length)return "";
 return '<div class="bulk-bad" role="status"><b>'+(b.length>1?b.length+" lignes non comprises":"Ligne non comprise")+'</b> (pas enregistrée'+(b.length>1?"s":"")+')<ul>'+b.map(function(x){return '<li>« '+esc(x.l)+' » : '+esc(x.why)+'</li>';}).join("")+'</ul></div>';}
// mots d'une matière, sans compter les initiales (« M. X. ») ni les tirets : « M. X. - Français » = 1 mot
function subjWords(s){return s.trim().split(/\s+/).filter(function(w){return !/^([A-ZÀ-Ý]\.)+$/.test(w)&&!/^[\-–—]$/.test(w);}).length;}
function parseBulk(text,defChild,defSubj,only){
 var kids=only?[child(only)]:children(),items=[],bad=[],cur=defChild?[defChild]:[],due=null,subj=null,subjIndent=-1;items.bad=bad;
 text.split(/\r?\n/).forEach(function(raw){
  if(!raw.trim())return;
  var indent=raw.match(/^\s*/)[0].replace(/\t/g,"    ").length;
  var line=raw.trim().replace(/^[*\-•·–]+\s*/,"");
  var f=fold(line);
  // A10 : les horaires (« 19h10-20h10 ») ne sont pas des dates, et seules comptent les dates placées avant la consigne (avant le premier « : »)
  var masked=line.replace(/\d{1,2}\s*h\s*\d{0,2}\s*(?:-|–|à)\s*\d{1,2}\s*h?\s*\d{0,2}/gi,function(x){return x.replace(/\d/g,"#");});
  var ci=masked.search(/:(\s|$)/),head=ci<0?masked:masked.slice(0,ci);
  var dates=(fold(head).match(/\d{1,2}[\/.]\d{1,2}|\d{1,2}-\d{1,2}/g)||[]).length;
  if(dates>=2&&!/:\s*\S/.test(line)){var fk=kids.filter(function(c){return new RegExp("\\b"+fold(c.name)+"\\b").test(f);}).map(function(c){return c.id;});if(fk.length){cur=fk;due=null;subj=null;}return;}
  var dt=parseDateIn(head);
  if(!dt){
   var found=kids.filter(function(c){return new RegExp("\\b"+fold(c.name)+"\\b").test(f);}).map(function(c){return c.id;});
   if(/\btous\b/.test(f)&&line.length<40)found=["tous"];
   if(found.length&&line.length<80&&!/:\s*\S/.test(line)){cur=found;due=null;subj=null;return;}
  }
  if(dt){due=dt.date;subj=null;subjIndent=-1;line=(line.slice(0,dt.idx)+" "+line.slice(dt.end)).replace(new RegExp("^\\s*(?:"+JOURS.join("|")+")\\b","i"),"").replace(/^[\s:;,.\-–]+/,"").trim();if(!line)return;}
  if(due&&!cur.length)items.noKid=true;
  if(!due&&!/:\s*$/.test(line))bad.push({l:raw.trim(),why:"pas de date. Ajoutez une date au début de la ligne (ex. « lundi 04/01 »), ou mettez la ligne sous une ligne de date."});
  if(!due||!cur.length)return;
  if(subj!==null&&indent<=subjIndent){subj=null;subjIndent=-1;}
  if(/:\s*$/.test(line)){subj=line.replace(/:\s*$/,"").trim().replace(/^devoirs?\s+((de|du|d['’])\s*)?/i,"");subjIndent=indent;return;}
  var lineSubj=null,parts=line.split(/\s*;\s*/).filter(function(pt){var m0=/^devoirs?\s+(?:(?:de|du|d['’])\s*)?(.+)$/i.exec(pt.trim());if(m0){lineSubj=m0[1].replace(/:\s*$/,"").trim();return false;}return true;});
  parts.forEach(function(part){
   part=part.trim().replace(/^[*\-•·–]+\s*/,"");if(!part)return;
   var s2=lineSubj||subj||defSubj||"",m=/^([^:]{2,45}?)\s*:\s+(.+)$/.exec(part);
   if(m&&!/\d/.test(m[1])&&subjWords(m[1])<=3&&!/^(faire|finir|terminer|lire|relire|apprendre|reviser|rediger|ecrire|preparer|commencer|continuer|recopier|completer)\b/.test(fold(m[1].trim()))){s2=m[1].trim();part=m[2].trim();}
   cur.forEach(function(cid){items.push({child:cid,due:due,subject:s2,text:part,kind:guessKind(s2+" "+part)});});
  });
 });
 return items;}

/* ------------------------------------------------------------ actions */
function bindForms(){
 bindReading();brRestore();
 var f;
 if((f=document.getElementById("wxf")))f.addEventListener("submit",function(e){e.preventDefault();wxSave();});
 if((f=document.getElementById("addhw")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var dd=val("x-due"),sem=(document.querySelector('input[name="x-sem"]:checked')||{}).value||"faire";var row={child:val("x-child"),due:(sem==="faire"&&val("x-kind")!=="rev")?addDays(dd,1):dd,subject:val("x-subj")||null,text:val("x-text"),kind:val("x-kind")};
  var ok=addedMsg(row.child,dd,sem,row.kind);
  if(DEMO){brDel("addhw");row.id="demo-"+Date.now();S.extras.push(row);flash("addhw",ok+" (démo)");return;}
  sb.from("extras").insert(row).select().then(function(r){if(r.error)flash("addhw","Erreur : "+r.error.message,true);else{brDel("addhw");S.extras.push(r.data[0]);flash("addhw",ok);}});
 });
 if((f=document.getElementById("mfa")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var chosen=val("mfa-a");
  sb.from("mfa_answers").upsert({question:S.sync.details.question,answer:chosen}).then(function(r){flash("mfa",r.error?"Erreur : "+r.error.message:"Réponse enregistrée : « "+chosen+" ».",!!r.error);});
 });
 if((f=document.getElementById("settings")))f.addEventListener("submit",function(e){
  e.preventDefault();var v;
  try{v=JSON.parse(val("set-json"));}catch(err){flash("settings","JSON invalide : "+err.message,true);return;}
  if(!v.children||!v.children.length){flash("settings","Il faut au moins un enfant dans « children ».",true);return;}
  sb.from("settings").upsert({key:"famille",value:v,updated_at:new Date().toISOString()}).then(function(r){if(r.error)flash("settings","Erreur : "+r.error.message,true);else{S.fam=v;flash("settings","Réglages enregistrés. Ils servent dès la prochaine synchronisation.");}});
 });
 if((f=document.getElementById("import")))f.addEventListener("submit",function(e){e.preventDefault();});
 if((f=document.getElementById("bulk"))){
  var ta=document.getElementById("bulk-text");ta.addEventListener("input",function(){S.bulk.text=ta.value;});
  f.addEventListener("submit",function(e){e.preventDefault();S.bulk.text=ta.value;S.bulk.sem=val("bulk-sem");S.bulk.items=parseBulk(ta.value,val("bulk-child"),val("bulk-subj"));S.bulk.noKid=!!S.bulk.items.noKid;if(S.bulk.sem==="faire")S.bulk.items.forEach(function(it){it.due=addDays(it.due,1);it.doDay=addDays(it.due,-1);});render();var p=document.getElementById("bulk");if(p)p.scrollIntoView({block:"start"});});
  var sv=document.getElementById("bulk-save");
  if(sv)sv.addEventListener("click",function(){
   var rows=S.bulk.items.map(function(it,i){var k=document.querySelector('.bulk-keep[data-i="'+i+'"]');var t=document.querySelector('.bulk-kind[data-i="'+i+'"]');return k&&k.checked?{child:it.child,due:(t&&t.value==="rev"&&it.doDay)?it.doDay:it.due,subject:it.subject||null,text:it.text,kind:t?t.value:it.kind}:null;}).filter(Boolean);
   if(!rows.length){flash("bulk","Aucun devoir coché.",true);return;}
   var done=function(data){brDel("bulk");S.extras=S.extras.concat(data);S.bulk={text:"",items:null,sem:S.bulk.sem};flash("bulk",rows.length+" devoir"+(rows.length>1?"s":"")+" enregistré"+(rows.length>1?"s":"")+". Ils seront placés dans le planning à la prochaine synchronisation.");};
   if(DEMO){done(rows.map(function(r,i){r.id="demo-"+Date.now()+i;return r;}));return;}
   sb.from("extras").insert(rows).select().then(function(r){if(r.error)flash("bulk","Erreur : "+r.error.message,true);else done(r.data);});
  });
 }
 document.querySelectorAll("form[data-xform]").forEach(function(fx){fx.addEventListener("submit",function(e){
  e.preventDefault();var id=fx.getAttribute("data-xform"),g=function(n){return fx.elements[n].value;};
  var kind=g("kind"),day=g("day");if(!day)return;
  var row={child:g("child"),due:kind==="rev"?day:addDays(day,1),subject:g("subject").trim()||null,text:g("text").trim(),kind:kind};
  if(!row.text)return;
  var ok=function(x){S.extras=S.extras.map(function(y){return String(y.id)===id?x:y;});S.editExtra=null;brDel("x:"+id);flash("xlist","Mission modifiée : la journée de l’enfant est déjà à jour.");};
  if(DEMO){var old=S.extras.filter(function(y){return String(y.id)===id;})[0]||{};var nx={};for(var k in old)nx[k]=old[k];for(var k2 in row)nx[k2]=row[k2];ok(nx);return;}
  sb.from("extras").update(row).eq("id",id).select().then(function(r){if(r.error)flash("xlist","Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });});
 if((f=document.querySelector("[data-ideaform]")))f.addEventListener("submit",function(e){e.preventDefault();var fm=e.target,iid=fm.getAttribute("data-ideaform");
  var x=S.ideas.filter(function(z){return String(z.id)===iid;})[0];if(!x)return;var g=function(n){return (fm.elements[n].value||"").trim();};
  var nt={title:g("title"),detail:g("detail")||null,date:g("date")||null},note=g("note");if(!nt.title)return;
  var chg=nt.title!==x.title||(nt.detail||"")!==(x.detail||"")||(nt.date||"")!==(x.date||"");
  var upd={status:"ok",title:nt.title,detail:nt.detail,date:nt.date},extra={original:chg?{title:x.title,detail:x.detail||null,date:x.date||null}:null,mentor_note:note||null};
  var aft=function(sqlOk){S.ideas=S.ideas.map(function(z){if(String(z.id)===iid){for(var k in upd)z[k]=upd[k];if(sqlOk)for(var k2 in extra)z[k2]=extra[k2];}return z;});S.ideaEdit=null;brDel("i:"+iid);
   flash("global",sqlOk||(!chg&&!note)?(chg?"Votre version est validée : elle apparaît chez l’enfant, avec son idée d’origine.":"Idée acceptée : elle apparaît chez l’enfant."):"Votre version est validée. Pour que l’enfant voie aussi son idée d’origine et votre mot, exécutez le bloc SQL « v0.28.0 » dans Supabase.",!sqlOk&&(chg||!!note));};
  if(DEMO){aft(true);return;}
  var all={};for(var k in upd)all[k]=upd[k];for(var k3 in extra)all[k3]=extra[k3];
  sb.from("ideas").update(all).eq("id",iid).then(function(r){if(!r.error){aft(true);return;}
   if(/original|mentor_note|column|PGRST204/i.test(r.error.message+" "+(r.error.code||""))){S.ideasCpMissing=true;sb.from("ideas").update(upd).eq("id",iid).then(function(r2){if(r2.error)flash("global","Erreur : "+r2.error.message,true);else aft(false);});}
   else flash("global","Erreur : "+r.error.message,true);});});
 if((f=document.getElementById("misf")))f.addEventListener("submit",function(e){e.preventDefault();var cid=e.currentTarget.getAttribute("data-child"),tx=val("mi-text").trim();if(!tx)return;
  if(val("mi-date")<TODAY){flash("mis","Ce jour est déjà passé : choisis une autre date.",true);return;}
  misSend(cid,[{kind:val("mi-kind"),due:val("mi-date"),subject:val("mi-subj").trim(),text:tx}],"misf:"+cid);});
 if((f=document.getElementById("misl"))){var mt=document.getElementById("ml-text");S.mis.text=mt.value;mt.addEventListener("input",function(){S.mis.text=mt.value;});
  f.addEventListener("submit",function(e){e.preventDefault();var cid=e.currentTarget.getAttribute("data-child"),l=parseBulk(mt.value,cid,"",cid),M=S.mis;M.text=mt.value;M.bad=l.bad.map(function(b){return {l:b.l,why:"pas de date. Commence la ligne par une date (ex. « lundi 04/01 »)."};});
   M.items=l.filter(function(it){if(it.due>=TODAY)return true;M.bad.push({l:(it.subject?it.subject+" : ":"")+it.text,why:"le "+fmtDate(it.due)+" est déjà passé."});return false;});
   render();var p=document.getElementById("mis");if(p)p.scrollIntoView({block:"start"});});}
 document.querySelectorAll("[data-misform]").forEach(function(fm){fm.addEventListener("submit",function(e){e.preventDefault();var id=fm.getAttribute("data-misform"),x=S.ideas.filter(function(z){return String(z.id)===id;})[0];if(!x)return;var g=function(n){return (fm.elements[n].value||"").trim();};
  if(!g("title")||!g("date"))return;if(g("date")<TODAY){flash("misp","Ce jour est déjà passé : choisissez une autre date.",true);return;}
  var u={title:g("title"),detail:g("detail")||null,date:g("date"),kind:"mission-"+g("kind")},note=g("note");
  if(u.title!==x.title||u.detail!==(x.detail||null)||u.date!==x.date||u.kind!==x.kind)u.original={title:x.title,detail:x.detail,date:x.date};
  if(note)u.mentor_note=note;misAccept([id],u);});});
 if((f=document.getElementById("kidideaf")))f.addEventListener("submit",function(e){
  e.preventDefault();var cid=e.currentTarget.getAttribute("data-child");
  var row={child:cid,proposed_by:cid,status:"proposee",kind:val("ki-kind"),title:val("ki-title"),detail:val("ki-detail")||null,date:val("ki-date")||null};
  var ok=function(x){brDel("kidideaf:"+cid);S.ideas.push(x);S.ideaOpen=false;flash("global","Idée envoyée à tes parents !");};
  if(DEMO){row.id="demo-"+Date.now();ok(row);return;}
  sb.from("ideas").insert(row).select().then(function(r){if(r.error)flash("kidea",/status|proposed_by/.test(r.error.message)?"Il manque une mise à jour côté parents (bloc SQL « v0.11.0 »).":"Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 if((f=document.getElementById("idea")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var tm=val("i-time");var row={child:val("i-child"),kind:val("i-kind"),title:val("i-title"),detail:val("i-detail")||null,link:val("i-link")||null,date:val("i-date")||null,time:tm?tm.replace(":","h"):null};
  if(DEMO){row.id="demo-"+Date.now();S.ideas.push(row);brDel("idea");flash("idea","Idée ajoutée (démo).");return;}
  sb.from("ideas").insert(row).select().then(function(r){if(r.error)flash("idea","Erreur : "+r.error.message,true);else{brDel("idea");S.ideas.push(r.data[0]);flash("idea","Idée ajoutée.");}});
 });
 if((f=document.getElementById("bookf")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var pgs=parseInt(val("b-pages"),10);
  var row={child:e.currentTarget.getAttribute("data-child"),title:val("b-title"),author:val("b-author")||null,pages:pgs>0?pgs:null,finished:val("b-date")||TODAY};
  var ok=function(x){brDel("bookf:"+row.child);S.books.push(x);S.bookOpen=false;flash("global","Bravo ! « "+x.title+" » est dans ta bibliothèque.");};
  if(DEMO){row.id="demo-"+Date.now();ok(row);return;}
  sb.from("books").insert(row).select().then(function(r){if(r.error)flash("book","Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 if((f=document.getElementById("tipf")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var forP=val("t-child")==="parents";var moms=[].slice.call(document.querySelectorAll(forP?".t-pc:checked":".t-mom:checked")).map(function(x){return x.value;});
  var row={title:val("t-title"),body:val("t-body"),source_type:val("t-src"),source:val("t-from")||null,subject:val("t-subj")||null,moments:(moms.length?moms:["general"]).join(","),child:val("t-child")||"tous",active:true};
  var edit=S.editTip;
  var ok=function(x){if(edit)S.tips=S.tips.map(function(t){return String(t.id)===String(edit)?x:t;});else S.tips.unshift(x);brDel("tipf:"+(edit||(S.tipDraft?"r":"")));S.editTip=null;S.tipDraft=null;S.open=S.open||{};S.open.tipf=false;flash("global",edit?"Conseil modifié.":"Conseil ajouté.");};
  if(DEMO){row.id=edit||("demo-"+Date.now());ok(row);return;}
  var q=edit?sb.from("tips").update(row).eq("id",edit).select():sb.from("tips").insert(row).select();
  q.then(function(r){if(r.error)flash("tip","Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 var tch=document.getElementById("t-child");if(tch)tch.addEventListener("change",function(){var p=tch.value==="parents";document.getElementById("t-moms").hidden=p;document.getElementById("t-pctx").hidden=!p;});
 if((f=document.getElementById("notef")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var row={child:val("n-child"),date:val("n-date")||TODAY,source:val("n-src"),subject:val("n-subj")||null,teacher:val("n-teacher")||null,tone:val("n-tone"),original:val("n-orig")||null,
   kid_strengths:val("n-good")||null,kid_expect:val("n-expect")||null,kid_next:val("n-next")||null,goal:val("n-goal")||null,shared:document.getElementById("n-shared").checked,updated_at:new Date().toISOString()};
  var go=document.getElementById("n-goalon");row.goal_active=go?go.checked:true;
  if(!row.original&&!row.kid_strengths&&!row.kid_expect){flash("note","Écrivez au moins le message d’origine ou une phrase pour l’enfant.",true);return;}
  var edit=S.editNote;
  var ok=function(x){if(edit)S.notes=S.notes.map(function(n){return String(n.id)===String(edit)?x:n;});else S.notes.unshift(x);brDel("notef:"+(edit||""));S.editNote=null;S.open=S.open||{};S.open.notef=false;flash("global",edit?"Retour modifié.":"Retour enregistré.");};
  if(DEMO){row.id=edit||("demo-"+Date.now());ok(row);return;}
  var q=edit?sb.from("teacher_notes").update(row).eq("id",edit).select():sb.from("teacher_notes").insert(row).select();
  q.then(function(r){if(r.error)flash("note","Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 if((f=document.getElementById("stampf")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var row={child:val("s-child"),title:val("s-title"),note:val("s-note")||null,message:val("s-msg")||null,date:val("s-date")||TODAY};
  var ed=S.editStamp;
  var ok=function(x){if(ed)S.stamps=S.stamps.map(function(y){return String(y.id)===String(ed)?x:y;});else S.stamps.push(x);brDel("stampf:"+(ed||""));S.editStamp=null;S.open=S.open||{};S.open.stampf=false;flash("stamp",ed?"Sceau modifié.":"Sceau remis à "+(child(x.child)||{}).name+" !");};
  if(DEMO){var old=ed?S.stamps.filter(function(y){return String(y.id)===String(ed);})[0]||{}:{};row.id=ed||("demo-"+Date.now());row.created_at=old.created_at||new Date().toISOString();ok(row);return;}
  (ed?sb.from("stamps").update(row).eq("id",ed).select():sb.from("stamps").insert(row).select()).then(function(r){if(r.error)flash("stamp","Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 if((f=document.getElementById("teamf")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var row={title:val("te-title"),detail:val("te-detail")||null,due:val("te-due")||null,reward:val("te-reward")||null};
  var ed=S.editTeam;
  var ok=function(x){if(ed)S.challenges=S.challenges.map(function(y){return String(y.id)===String(ed)?x:y;});else S.challenges.unshift(x);brDel("teamf:"+(ed||""));S.editTeam=null;S.open=S.open||{};S.open.teamf=false;flash("team",ed?"Défi modifié.":"Défi lancé : les enfants le voient dans l’onglet Équipe.");};
  if(DEMO){var old=ed?S.challenges.filter(function(y){return String(y.id)===String(ed);})[0]||{}:{};row.id=ed||("demo-"+Date.now());row.status=old.status||"en_cours";row.created_at=old.created_at||new Date().toISOString();ok(row);return;}
  (ed?sb.from("challenges").update(row).eq("id",ed).select():sb.from("challenges").insert(row).select()).then(function(r){if(r.error)flash("team",S.challengesMissing?"Exécutez d’abord le bloc SQL « v0.23.0 » dans Supabase.":"Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 if((f=document.getElementById("bo-child")))f.addEventListener("change",function(){S.boostKid=this.value;S.confirmBoost=null;S.open=S.open||{};S.open.boostf=true;render();});
 if((f=document.getElementById("senseif")))f.addEventListener("submit",function(e){
  e.preventDefault();
  var row={child:val("m-child"),text:val("m-text")};
  var ed=S.editSensei;
  var ok=function(x){if(ed)S.sensei=S.sensei.map(function(y){return String(y.id)===String(ed)?x:y;});else S.sensei.push(x);brDel("senseif:"+(ed||""));S.editSensei=null;S.open=S.open||{};S.open.senseif=false;flash("sensei",ed?"Message modifié.":"Message publié.");};
  if(DEMO){var old=ed?S.sensei.filter(function(y){return String(y.id)===String(ed);})[0]||{}:{};row.id=ed||("demo-"+Date.now());row.created_at=old.created_at||new Date().toISOString();ok(row);return;}
  (ed?sb.from("sensei_messages").update(row).eq("id",ed).select():sb.from("sensei_messages").insert(row).select()).then(function(r){if(r.error)flash("sensei","Erreur : "+r.error.message,true);else ok(r.data[0]);});
 });
 if((f=document.getElementById("unlockf")))f.addEventListener("submit",function(e){
  e.preventDefault();var c=val("u-code");var keep=document.getElementById("u-keep").checked;
  sha(S.lock.s+":"+c).then(function(hh){
   if(hh===S.lock.h){S.lockFails=0;ssSet("kotsu-unlock",hh);if(keep)lsSet("kotsu-unlock",hh);render();window.scrollTo(0,0);}
   else{S.lockFails=(S.lockFails||0)+1;if(S.lockFails>=5){S.lockFails=0;S.lockUntil=Date.now()+30000;setTimeout(render,30500);render();}else flash("unlock","Code incorrect.",true);}
  }).catch(function(er){flash("unlock",er.message,true);});
 });
 if((f=document.getElementById("lockf")))f.addEventListener("submit",function(e){
  e.preventDefault();var c=val("l-code"),c2=val("l-code2");
  if(!/^[0-9]{4,8}$/.test(c)){flash("lock","Le code doit faire 4 à 8 chiffres.",true);return;}
  if(c!==c2){flash("lock","Les deux codes ne sont pas identiques.",true);return;}
  var was=lockOn(),keep=lockOn()&&lsGet("kotsu-unlock")===S.lock.h;var salt=newSalt();
  sha(salt+":"+c).then(function(hh){var v={h:hh,s:salt,at:TODAY};
   saveLock(v,function(){ssSet("kotsu-unlock",hh);if(keep)lsSet("kotsu-unlock",hh);flash("lock",was?"Code changé. Les autres appareils le demanderont à la prochaine ouverture.":"Code activé. Notez-le : il sera demandé pour ouvrir l’espace Parents et les Paramètres.");});
  }).catch(function(er){flash("lock",er.message,true);});
 });
 var sel=document.getElementById("oldweek");
 if(sel)sel.addEventListener("change",function(){if(sel.value!=="")pickWeek(+sel.value);});
}
function val(id){return (document.getElementById(id).value||"").trim();}
function pickWeek(idx){var p=S.plans[idx];if(!p)return;var has=p.data.days.some(function(d){return d.date===TODAY;});setDay(has?TODAY:(p.data.days[1]||p.data.days[0]).date);}

root.addEventListener("click",function(e){
 if(S.kdHold){e.preventDefault();return;}
 var hc=e.target.closest&&e.target.closest(".home-card");if(hc&&S.plans){S.day=defaultDay();saveDay(S.day);}
 var t=e.target.closest("[data-mistab],[data-misok],[data-misall],[data-misedit],[data-misno],[data-misdel],[data-ori],[data-kd],[data-mtab],[data-brdel],[data-rgo],[data-rback],[data-rjump],[data-cpart],[data-radd],[data-carnetword],[data-rstart],[data-rdel],[data-rdrop],[data-rfinish],[data-tipf],[data-grade],[data-th],[data-zone],[data-sundo],[data-imp],[data-edittip],[data-deltip],[data-note2tip],[data-mopen],[data-mtog],[data-mmin],[data-msave],[data-mskip],[data-ideaok],[data-ideano],[data-ideaedit],[data-ideaeditno],[data-alertok],[data-alertundo],[data-editnote],[data-delnote],[data-editstamp],[data-delstamp],[data-wmode],[data-boost],[data-unboost],[data-editteam],[data-delteam],[data-editmsg],[data-delmsg],[data-rate],[data-rateopen],[data-point],[data-ptclose],[data-ptok],[data-wstep],[data-undo],[data-read],[data-msgopen],[data-askpick],[data-focus],[data-fclose],[data-fdone],[data-fundo],[data-fnext],[data-cancel],[data-uncancel],[data-delbook],[data-view],[data-day],[data-id],[data-go],[data-week],[data-act],[data-delidea],[data-editx],[data-delx],[data-xfilter]");if(!t)return;
 if(t&&t.hasAttribute("data-mtab")){S.mTab=t.getAttribute("data-mtab");render();var mb=document.querySelector('[data-mtab="'+S.mTab+'"]');if(mb)mb.focus();return;}
 if(t.hasAttribute("data-ori")){oriClick(t);return;}
 if(t&&t.hasAttribute("data-kd")){kdClick(t);return;}
 if(t&&readingClick(t))return;
 if(t.hasAttribute("data-brdel")){brDel(t.getAttribute("data-brdel"));if(t.getAttribute("data-brdel")==="bulk")S.bulk={text:"",items:null,sem:S.bulk.sem};render();return;}
 if(t.hasAttribute("data-delidea")){var di=t.getAttribute("data-delidea"),xi=S.ideas.filter(function(x){return String(x.id)===di;})[0]||{};
  askDel({t:"Supprimer cette idée ?",w:xi.title,x:"Elle disparaîtra de l’écran "+(child(xi.child)?"de "+child(xi.child).name:"des enfants")+"."},t,function(){var aft=function(){S.ideas=S.ideas.filter(function(x){return String(x.id)!==di;});render();};if(DEMO)aft();else delRow("ideas",di,aft);});return;}
 if(t.matches("input.chk")){setDone(t.getAttribute("data-id"),t.checked);return;}
 if(t.hasAttribute("data-delbook")){var bid=t.getAttribute("data-delbook"),xb=S.books.filter(function(x){return String(x.id)===bid;})[0]||{},lie=(S.reading||[]).some(function(x){return String(x.book_id)===bid;});
  askDel({t:"Retirer ce livre ?",w:xb.title,x:"Il ne comptera plus dans la bibliothèque"+(lie?", et son carnet et sa fiche ne seront plus affichés":"")+".",yes:"Oui, retirer"},t,function(){var aftb=function(){S.books=S.books.filter(function(x){return String(x.id)!==bid;});render();};if(DEMO)aftb();else delRow("books",bid,aftb);});return;}
 if(t.getAttribute("data-act")==="book-open"){S.bookOpen=true;render();var bi=document.getElementById("b-title");if(bi)bi.focus();return;}
 if(t.hasAttribute("data-ideaedit")){S.ideaEdit=t.getAttribute("data-ideaedit");render();var fe=document.querySelector('[data-ideaform="'+S.ideaEdit+'"] input');if(fe)fe.focus();return;}
 if(t.hasAttribute("data-ideaeditno")){var ie=S.ideaEdit;brDel("i:"+ie);S.ideaEdit=null;render();var be=document.querySelector('[data-ideaedit="'+ie+'"]');if(be)be.focus();return;}
 if(t.hasAttribute("data-alertok")||t.hasAttribute("data-alertundo")){var aok=t.hasAttribute("data-alertok");setDone(t.getAttribute(aok?"data-alertok":"data-alertundo"),aok);flash("global",aok?"Alerte rangée dans l’historique.":"Alerte remise dans « À vérifier ».");return;}
 if(t.hasAttribute("data-ideaok")||t.hasAttribute("data-ideano")){var okI=t.hasAttribute("data-ideaok"),iid=t.getAttribute(okI?"data-ideaok":"data-ideano");
  var din=document.querySelector('[data-idate="'+iid+'"]');var upd=okI?{status:"ok",date:din&&din.value?din.value:null}:{status:"non"};
  var aft=function(){S.ideas=S.ideas.map(function(x){if(String(x.id)===iid){for(var k in upd)x[k]=upd[k];}return x;});flash("global",okI?"Idée acceptée : elle apparaît chez l’enfant.":"Idée refusée.");};
  if(DEMO)aft();else sb.from("ideas").update(upd).eq("id",iid).then(function(r){if(r.error)flash("global","Erreur : "+r.error.message,true);else aft();});return;}
 if(t.hasAttribute("data-wmode")){S.weekMode=t.getAttribute("data-wmode");if((location.hash||"").indexOf("/edt")>=0){var hc=curView();history.replaceState(null,"","#"+hc+"/semaine");}render();return;}
 if(t.hasAttribute("data-boost")){var bk2=t.getAttribute("data-boost");if(S.confirmBoost!==bk2){S.confirmBoost=bk2;render();return;}S.confirmBoost=null;
  var g2=gradeOf(bk2);if(!g2.next)return;var v2=JSON.parse(JSON.stringify(S.fam));v2.children.forEach(function(x){if(x.id===bk2){x.grade_bonus=(+x.grade_bonus||0)+g2.left;var hist=x.grade_boosts||[];hist.push({at:TODAY,weeks:g2.left,to:g2.next[0]});x.grade_boosts=hist;}});
  saveFam(v2,"boost",(child(bk2)||{}).name+" devient "+g2.next[0]+".");return;}
 if(t.hasAttribute("data-unboost")){var ub=t.getAttribute("data-unboost");var v3=JSON.parse(JSON.stringify(S.fam));v3.children.forEach(function(x){if(x.id===ub){var hs=x.grade_boosts||[],last=hs.pop();var w=last?last.weeks:(+x.grade_bonus||0);x.grade_bonus=Math.max(0,(+x.grade_bonus||0)-w);x.grade_boosts=hs;}});
  saveFam(v3,"boost","Dernier coup de pouce annulé.");return;}
 if(t.hasAttribute("data-editteam")){S.editTeam=t.getAttribute("data-editteam");S.open=S.open||{};S.open.teamf=true;goForm("teamf");return;}
 if(t.hasAttribute("data-delteam")){var dt=t.getAttribute("data-delteam"),xt=S.challenges.filter(function(x){return String(x.id)===dt;})[0]||{};
  askDel({t:"Supprimer ce défi ?",w:xt.title,x:"Il disparaîtra de l’écran Équipe des enfants."},t,function(){var aft3=function(){S.challenges=S.challenges.filter(function(x){return String(x.id)!==dt;});if(String(S.editTeam)===dt)S.editTeam=null;render();};if(DEMO)aft3();else delRow("challenges",dt,aft3);});return;}
 if(t.hasAttribute("data-editstamp")){S.editStamp=t.getAttribute("data-editstamp");S.open=S.open||{};S.open.stampf=true;goForm("stampf");return;}
 if(t.hasAttribute("data-editmsg")){S.editSensei=t.getAttribute("data-editmsg");S.open=S.open||{};S.open.senseif=true;goForm("senseif");return;}
 if(t.hasAttribute("data-delstamp")||t.hasAttribute("data-delmsg")){var isSt=t.hasAttribute("data-delstamp"),did=t.getAttribute(isSt?"data-delstamp":"data-delmsg"),xs=(isSt?S.stamps:S.sensei).filter(function(x){return String(x.id)===did;})[0]||{},qui=child(xs.child);
  askDel({t:isSt?"Supprimer ce sceau ?":"Supprimer ce message ?",w:(qui?qui.name:"Toute la promotion")+" · "+(isSt?xs.title||"":xs.text||""),x:isSt?"Il disparaîtra du parcours de l’enfant.":"Il disparaîtra de la journée et du parcours de l’enfant."},t,function(){
   var aftd=function(){if(isSt){S.stamps=S.stamps.filter(function(x){return String(x.id)!==did;});if(String(S.editStamp)===did)S.editStamp=null;}else{S.sensei=S.sensei.filter(function(x){return String(x.id)!==did;});if(String(S.editSensei)===did)S.editSensei=null;}render();};
   if(DEMO)aftd();else delRow(isSt?"stamps":"sensei_messages",did,aftd);});return;}
 if(t.hasAttribute("data-editnote")){S.editNote=t.getAttribute("data-editnote");S.open=S.open||{};S.open.notef=true;goForm("notef");return;}
 if(t.hasAttribute("data-delnote")){var nid=t.getAttribute("data-delnote"),xn=S.notes.filter(function(x){return String(x.id)===nid;})[0]||{};
  askDel({t:"Supprimer ce retour ?",w:[(child(xn.child)||{name:"Tous"}).name,xn.subject,xn.teacher].filter(Boolean).join(" · "),x:"Le message d’origine, la version pour l’enfant et l’objectif disparaîtront."},t,function(){
   var aftn=function(){S.notes=S.notes.filter(function(n){return String(n.id)!==nid;});if(String(S.editNote)===nid)S.editNote=null;render();};if(DEMO)aftn();else delRow("teacher_notes",nid,aftn);});return;}
 if(t.hasAttribute("data-wstep")){S.ask=null;hideUndo();stepWeek(+t.getAttribute("data-wstep"));return;}
 if(t.hasAttribute("data-point")){hideUndo();S.point={sel:{}};render();var pb=document.querySelector(".pt-back");if(pb)pb.focus();return;}
 if(t.hasAttribute("data-ptclose")){S.point=null;render();var pt=document.querySelector("[data-point]");if(pt)pt.focus({preventScroll:true});return;}
 if(t.hasAttribute("data-ptok")){var pc=child(curView());if(pc)validPoint(pc);return;}
 if(t.hasAttribute("data-undo")){var u=S.undo;hideUndo();S.ask=null;S.rate=null;S.methOpen=null;if(u&&u.fn){u.fn();return;}if(u){u.ids.forEach(function(i){setDone(i,false);});}return;}
 if(t.hasAttribute("data-msgopen")){S.msgOpen=t.getAttribute("data-msgopen");render();var mr=document.querySelector("[data-read]");if(mr)mr.focus({preventScroll:true});return;}
 if(t.hasAttribute("data-read")){var cr=child(curView());if(cr){lsSet("kotsu-msg-lu-"+cr.id,t.getAttribute("data-read"));render();}return;}
 if(t.hasAttribute("data-askpick")){if(S.ask){S.ask.id=t.getAttribute("data-askpick");render();var ap=document.querySelector('[data-askpick][aria-pressed="true"]');if(ap)ap.focus({preventScroll:true});}return;}
 if(t.hasAttribute("data-rate")){var rid=t.getAttribute("data-rate"),rn=+t.getAttribute("data-n");if(rn)setDiff(rid,rn);S.rate=null;if(S.ask&&S.ask.id===rid)S.ask=null;var cvr=child(curView()),bkr=cvr&&blockById(cvr.id,rid);
  if(S.focus&&S.askFocus===rid){S.askFocus=null;if(bkr&&METH_KINDS[bkr.k]&&!S.meth[rid])S.methFocus=rid;else{var nxr=cvr?nextTask(cvr.id,S.day):null;S.focus=nxr?keyOf(nxr):null;if(!nxr)S.msg.global={t:"Journée bouclée ! Tout est fait pour aujourd’hui.",e:false};}render();return;}
  if(bkr&&METH_KINDS[bkr.k]&&!S.meth[rid]&&!S.focus)S.methOpen=rid;render();return;}
 if(t.hasAttribute("data-tipf")){S.tipFilter=t.getAttribute("data-tipf");render();var tb=document.querySelector('[data-tipf="'+S.tipFilter+'"]'),th=document.getElementById("tips-h");if(tb)tb.focus({preventScroll:true});if(th){var nv=document.querySelector(".tipfilter").getBoundingClientRect(),dy=th.getBoundingClientRect().top-nv.bottom;if(dy<0)window.scrollBy(0,dy-8);}return;}
 if(t.hasAttribute("data-grade")){var gi=+t.getAttribute("data-grade");S.gSel={c:curView(),i:gi};render();var gb=document.querySelector('[data-grade="'+gi+'"]');if(gb)gb.focus({preventScroll:true});return;}
 if(settingsClick(t))return;
 if(t.hasAttribute("data-edittip")){S.editTip=t.getAttribute("data-edittip");S.tipDraft=null;goForm("tipf");return;}
 if(t.hasAttribute("data-note2tip")){var n2=S.notes.filter(function(n){return String(n.id)===t.getAttribute("data-note2tip");})[0];if(!n2)return;
  S.editTip=null;brDel("tipf:r");S.tipDraft={title:n2.goal||"Conseil de "+(n2.teacher||"professeur"),body:n2.kid_expect||n2.original||"",source_type:"prof",source:n2.teacher||"",subject:n2.subject||"",moments:"general",child:n2.child};goForm("tipf");return;}
 if(t.hasAttribute("data-deltip")){var tid=t.getAttribute("data-deltip"),xc=S.tips.filter(function(x){return String(x.id)===tid;})[0]||{};
  askDel({t:"Supprimer ce conseil ?",w:xc.title,x:"Il ne s’affichera plus dans l’Académie."},t,function(){var aftt=function(){S.tips=S.tips.filter(function(x){return String(x.id)!==tid;});if(String(S.editTip)===tid)S.editTip=null;render();};if(DEMO)aftt();else delRow("tips",tid,aftt);});return;}
 if(t.hasAttribute("data-mopen")){S.methOpen=t.getAttribute("data-mopen");render();return;}
 if(t.hasAttribute("data-mtog")||t.hasAttribute("data-mmin")){var row=t.closest("[data-mfor]");if(!row)return;
  if(t.hasAttribute("data-mmin")){row.querySelectorAll("[data-mmin]").forEach(function(x){if(x!==t)x.setAttribute("aria-pressed","false");});}
  t.setAttribute("aria-pressed",t.getAttribute("aria-pressed")==="true"?"false":"true");return;}
 if(t.hasAttribute("data-msave")||t.hasAttribute("data-mskip")){var mid=t.getAttribute(t.hasAttribute("data-msave")?"data-msave":"data-mskip");
  if(t.hasAttribute("data-msave")){var mrow=t.closest("[data-mfor]");var ms=[].slice.call(mrow.querySelectorAll('[data-mtog][aria-pressed="true"]')).map(function(x){return x.getAttribute("data-mtog");});var mm=mrow.querySelector('[data-mmin][aria-pressed="true"]');
   if(ms.length||mm)saveMeth(mid,{m:ms,min:mm?+mm.getAttribute("data-mmin"):null});}
  S.methOpen=null;
  if(S.focus&&S.methFocus===mid){S.methFocus=null;var fc2=child(curView());var nx2=fc2?nextTask(fc2.id,S.day):null;S.focus=nx2?keyOf(nx2):null;if(!nx2)S.msg.global={t:"Journée bouclée ! Tout est fait pour aujourd’hui.",e:false};}
  render();return;}
 if(t.hasAttribute("data-rateopen")){S.rate=t.getAttribute("data-rateopen");render();return;}
 if(t.hasAttribute("data-focus")){S.focus=t.getAttribute("data-focus");S.askFocus=null;S.methFocus=null;hideUndo();render();return;}
 if(t.hasAttribute("data-fclose")){var fk=S.focus;S.focus=null;render();var back=document.querySelector('[data-focus="'+(fk||"").replace(/"/g,'\\"')+'"]');if(back)back.focus();return;}
 if(t.hasAttribute("data-fundo")){setDone(t.getAttribute("data-fundo"),false);return;}
 if(t.hasAttribute("data-fdone")){
  var fc0=child(curView()),fid=t.getAttribute("data-fdone"),fbk=fc0&&blockById(fc0.id,fid);
  if(fbk&&RATEABLE[fbk.k]){S.askFocus=fid;setDone(fid,true);return;}
  if(fbk&&METH_KINDS[fbk.k]){S.methFocus=fid;setDone(fid,true);return;}
  S.done[fid]=1;var nx0=fc0?nextTask(fc0.id,S.day):null;S.focus=nx0?keyOf(nx0):null;if(!nx0)S.msg.global={t:"Journée bouclée ! Tout est fait pour aujourd’hui.",e:false};setDone(fid,true);return;}
 if(t.hasAttribute("data-fnext")){
  var fc=child(curView());S.askFocus=null;
  var nx=fc?nextTask(fc.id,S.day):null;
  if(nx&&keyOf(nx)===S.focus){var tl=tasksOf(fc.id,S.day),ix=-1;tl.forEach(function(x,j){if(keyOf(x)===S.focus)ix=j;});nx=tl.slice(ix+1).filter(function(x){return !isDoneB(x);})[0]||null;}
  S.focus=nx?keyOf(nx):null;render();
  return;}
 if(t.hasAttribute("data-cancel")){var cc=t.getAttribute("data-child"),cd=t.getAttribute("data-date");var l=lessonsOf(cc,cd)[+t.getAttribute("data-cancel")];if(!l)return;
  var row={child:cc,date:cd,subject:l.m,start:l.s,reason:"prof absent"};
  var okc=function(x){S.cancels.push(x);flash("global",l.m+" du "+fmtDate(cd)+" annulé. Le planning sera recalculé à la prochaine synchronisation (ou double-cliquez sur « Synchro planning » sur le PC).");};
  if(DEMO){row.id="demo-"+Date.now();okc(row);return;}
  sb.from("cancellations").insert(row).select().then(function(r){if(r.error)flash("global","Erreur : "+r.error.message,true);else okc(r.data[0]);});return;}
 if(t.hasAttribute("data-uncancel")){var uid=t.getAttribute("data-uncancel");var aftu=function(){S.cancels=S.cancels.filter(function(x){return String(x.id)!==uid;});render();};
  if(DEMO)aftu();else sb.from("cancellations").delete().eq("id",uid).then(function(r){if(!r.error)aftu();});return;}
 if(t.getAttribute("data-act")==="print"){S.printing=true;render();setTimeout(function(){window.print();S.printing=false;render();},50);return;}
 if(t.getAttribute("data-act")==="tour"){tourStart(tourKey());return;}
 if(t.getAttribute("data-act")==="wx-off"){WX.d=null;famSet("meteo",function(v){delete v.meteo;});reFocus("#wx-lat");return;}
 if(t.getAttribute("data-act")==="backup"){doBackup();return;}
 if(t.getAttribute("data-act")==="lock-now"){relock();location.hash="#accueil";return;}
 if(t.getAttribute("data-act")==="lock-off"){askDel({t:"Retirer le code parent ?",x:"L’espace Parents et les Paramètres seront ouverts à tous.",yes:"Oui, retirer"},t,function(){saveLock(null,function(){relock();flash("lock","Code retiré : l’espace Parents est de nouveau ouvert à tous.");});});return;}
 if(t.getAttribute("data-act")==="install"){var ev=S.installEvt;if(ev){ev.prompt();ev.userChoice.then(function(){S.installEvt=null;render();});}return;}
 if(t.getAttribute("data-act")==="mis-open"){S.mis={open:true,tab:"one"};render();reFocus("#mi-kind");return;}
 if(t.getAttribute("data-act")==="mis-close"){brDel("misf:"+curView());brDel("misl:"+curView());S.mis=null;render();return;}
 if(t.getAttribute("data-act")==="mis-send"){if(S.mis)misSend(curView(),S.mis.items||[],"misl:"+curView());return;}
 if(t.hasAttribute("data-mistab")){S.mis.tab=t.getAttribute("data-mistab");render();reFocus('[data-mistab="'+S.mis.tab+'"]');return;}
 if(t.hasAttribute("data-misok")){misAccept([t.getAttribute("data-misok")]);return;}
 if(t.hasAttribute("data-misall")){var ma=t.getAttribute("data-misall"),ml=misPend().filter(function(x){return x.child===ma&&x.date>=TODAY;}).map(function(x){return String(x.id);});if(ml.length)misAccept(ml);else flash("misp","Tous les jours sont passés : touchez « Modifier » pour choisir une date.",true);return;}
 if(t.hasAttribute("data-misedit")){if(S.misEdit)brDel("m:"+S.misEdit);S.misEdit=t.getAttribute("data-misedit")||null;render();return;}
 if(t.hasAttribute("data-misno")||t.hasAttribute("data-misdel")){var mno=t.hasAttribute("data-misno"),mid=t.getAttribute(mno?"data-misno":"data-misdel"),mx=S.ideas.filter(function(x){return String(x.id)===mid;})[0];if(!mx)return;
  if(!mno){askDel({t:"Retirer cette mission ?",w:mx.title,x:"Tes parents ne la verront plus.",yes:"Oui, retirer"},t,function(){var af=function(){S.ideas=S.ideas.filter(function(x){return String(x.id)!==mid;});render();};if(DEMO)af();else delRow("ideas",mid,af);});return;}
  var an=function(){S.ideas=S.ideas.map(function(x){if(String(x.id)===mid)x.status="non";return x;});flash("misp","Mission refusée : elle n’entre pas dans le planning.");};
  if(DEMO)an();else sb.from("ideas").update({status:"non"}).eq("id",mid).eq("status","proposee").then(function(r){if(r.error)flash("misp","Erreur : "+(netErr(r.error.message)?"pas de réseau, réessayez dans un moment.":r.error.message),true);else an();},function(){flash("misp","Pas de réseau : réessayez dans un moment.",true);});return;}
 if(t.getAttribute("data-act")==="kidea-open"){S.ideaOpen=true;render();var kt=document.getElementById("ki-title");if(kt)kt.focus();return;}
 if(t.getAttribute("data-act")==="kidea-close"){brDel("kidideaf:"+curView());S.ideaOpen=false;render();return;}
 if(t.getAttribute("data-act")==="tip-cancel"){brDel("tipf:"+(S.editTip||(S.tipDraft?"r":"")));S.editTip=null;S.tipDraft=null;S.open=S.open||{};S.open.tipf=false;render();return;}
 if(t.getAttribute("data-act")==="xedit-cancel"){brDel("x:"+S.editExtra);S.editExtra=null;render();return;}
 if(t.getAttribute("data-act")==="team-cancel"){brDel("teamf:"+(S.editTeam||""));S.editTeam=null;S.open=S.open||{};S.open.teamf=false;render();return;}
 if(t.getAttribute("data-act")==="stamp-cancel"){brDel("stampf:"+(S.editStamp||""));S.editStamp=null;S.open=S.open||{};S.open.stampf=false;render();return;}
 if(t.getAttribute("data-act")==="sensei-cancel"){brDel("senseif:"+(S.editSensei||""));S.editSensei=null;S.open=S.open||{};S.open.senseif=false;render();return;}
 if(t.getAttribute("data-act")==="note-cancel"){brDel("notef:"+(S.editNote||""));S.editNote=null;S.open=S.open||{};S.open.notef=false;render();return;}
 if(t.getAttribute("data-act")==="hint-ok"){lsSet("kotsu-hint-check","1");render();return;}
 if(t.getAttribute("data-act")==="book-close"){brDel("bookf:"+curView());S.bookOpen=false;render();var ob=document.querySelector('[data-act="book-open"]');if(ob)ob.focus();return;}
 if(t.getAttribute("data-act")==="books-all"){S.bookAll=true;render();return;}
 if(t.hasAttribute("data-act")){famOut();sb.auth.signOut().then(function(){location.reload();});return;}
 if(t.hasAttribute("data-xfilter")){S.xFilter=t.getAttribute("data-xfilter");S.editExtra=null;render();return;}
 if(t.hasAttribute("data-editx")){S.editExtra=t.getAttribute("data-editx");render();var fx=document.querySelector('form[data-xform]');if(fx){var dt=fx.closest("details");if(dt)dt.open=true;fx.scrollIntoView({block:"center"});var ta=fx.querySelector("textarea");if(ta)ta.focus();}return;}
 if(t.hasAttribute("data-delx")){var xid=t.getAttribute("data-delx"),xm=S.extras.filter(function(x){return String(x.id)===xid;})[0];if(!xm)return;var xk=child(xm.child);
  askDel({t:"Supprimer cette mission ?",w:(xk?xk.name:"Tous")+" · "+fmtDate(xDoDay(xm),{weekday:"long",day:"numeric",month:"long"})+" · "+(xm.subject?xm.subject+" : ":"")+xm.text,x:"Elle disparaîtra tout de suite de la journée "+(xk?"de "+xk.name:"des enfants")+"."},t,function(){
   var afx=function(){brDel("x:"+xid);S.extras=S.extras.filter(function(x){return String(x.id)!==xid;});if(String(S.editExtra)===xid)S.editExtra=null;flash("xlist","Mission supprimée : elle a disparu de la journée de l’enfant.");};
   if(DEMO)afx();else delRow("extras",xid,afx);});return;}
 if(t.hasAttribute("data-week")){pickWeek(+t.getAttribute("data-week"));return;}
 if(t.hasAttribute("data-go")){S.day=t.getAttribute("data-day");location.hash=t.getAttribute("data-go");return;}
 if(t.hasAttribute("data-view")){S.pmenu=false;var nv=t.getAttribute("data-view");if((location.hash||"").replace("#","")===nv)render();else location.hash=nv;return;}
 if(t.hasAttribute("data-day")){S.ask=null;hideUndo();setDay(t.getAttribute("data-day"));return;}
 if(t.hasAttribute("data-id")){var i=t.getAttribute("data-id");setDone(i,!S.done[i]);}
});
root.addEventListener("toggle",function(e){if(e.target.hasAttribute&&e.target.hasAttribute("data-rl")){S.rlOpen=S.rlOpen||{};S.rlOpen[e.target.getAttribute("data-rl")]=e.target.open;}if(e.target.hasAttribute&&e.target.hasAttribute("data-fold")){S.open=S.open||{};S.open[e.target.getAttribute("data-fold")]=e.target.open;actsOpen();if(e.target.open&&e.target.parentNode.classList.contains("acts")){var w0=e.target.closest(".acts-wrap");if(w0&&w0.getBoundingClientRect().top<0)w0.scrollIntoView({block:"start"});}}if(e.target.classList&&e.target.classList.contains("pmenu"))S.pmenu=e.target.open;if(e.target.classList&&e.target.classList.contains("edt"))S.edtOpen=e.target.open;if(e.target.classList&&e.target.classList.contains("pourtoi"))S.pourOpen=e.target.open;if(e.target.classList&&e.target.classList.contains("ki-mine"))S.kiOpen=e.target.open;},true);
 try{S.standalone=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;}catch(e){}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();S.installEvt=e;if(curView()==="parametres")softRender();});
window.addEventListener("appinstalled",function(){S.installEvt=null;S.standalone=true;flash("global","L’Académie est installée : retrouvez l’icône コツ sur l’écran d’accueil.");});
root.addEventListener("change",function(e){var x=e.target;if(!S.point||!x.hasAttribute||!x.hasAttribute("data-pt"))return;
 if(x.checked)S.point.sel[x.getAttribute("data-pt")]=1;else delete S.point.sel[x.getAttribute("data-pt")];
 var n=root.querySelectorAll("[data-pt]:checked").length,b=root.querySelector("[data-ptok]");if(b){b.disabled=!n;b.textContent=ptText(n);}});
function onSaisie(e){var x=e.target;if(!x||!x.tagName||!x.closest)return;if(x.hasAttribute("data-rk"))rInput(x);else{if(/bulk-(keep|kind)/.test(x.className)&&S.bulk.items){var bi=S.bulk.items[+x.getAttribute("data-i")];if(bi){if(x.type==="checkbox")bi.off=!x.checked;else bi.kind=x.value;}return;}brInput(x);}}
root.addEventListener("input",onSaisie);root.addEventListener("change",onSaisie);
root.addEventListener("focusout",function(e){if(e.target.hasAttribute&&e.target.hasAttribute("data-rk"))rFlush();});
root.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&S.point){S.point=null;render();var pt=document.querySelector("[data-point]");if(pt)pt.focus({preventScroll:true});return;}
 if(e.key==="Tab"&&(S.focus||S.point)){var dlg=document.querySelector(".focus");if(dlg){var fs=[].slice.call(dlg.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')).filter(function(x){return !x.disabled&&x.offsetParent!==null;});
  if(fs.length){var f0=fs[0],fl=fs[fs.length-1];if(!dlg.contains(document.activeElement)){e.preventDefault();f0.focus();return;}if(e.shiftKey&&document.activeElement===f0){e.preventDefault();fl.focus();return;}if(!e.shiftKey&&document.activeElement===fl){e.preventDefault();f0.focus();return;}}}}
 if(e.key==="Escape"&&S.focus){var fk=S.focus;S.focus=null;render();var back=document.querySelector('[data-focus="'+(fk||"").replace(/"/g,'\\"')+'"]');if(back)back.focus();return;}if(e.key==="Escape"&&S.bookOpen&&e.target.closest&&e.target.closest("#bookf")){S.bookOpen=false;render();var ob=document.querySelector('[data-act="book-open"]');if(ob)ob.focus();}});
window.addEventListener("hashchange",function(){S.pmenu=false;if(S.sstKeep)S.sstKeep=false;else{S.sst=null;S.sUndo=null;}S.kdErr=null;S.imp=null;S.gSel=null;S.tipFilter="jour";if(RHIST.length&&RHIST[RHIST.length-1]===location.hash)RHIST.pop();rFlush();S.confBack=null;closeDel();S.rstartOpen=false;S.ideaOpen=false;S.mis=null;S.misEdit=null;var hv=(location.hash||"").replace("#","").split("/")[0];if(hv&&hv!=="parametres"&&hv!=="conseils")lsSet("kotsu-view",hv);S.bookOpen=false;S.focus=null;S.point=null;S.ask=null;S.askFocus=null;S.methFocus=null;S.oriP=null;if(S.undoKeep)S.undoKeep=false;else hideUndo();render();var ar=S.afterRender&&document.getElementById(S.afterRender);S.afterRender=null;if(ar)(ar.closest("details")||ar).scrollIntoView({block:"start"});else window.scrollTo(0,0);});
document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.getAttribute&&d.getAttribute("data-more")){S.open=S.open||{};S.open[d.getAttribute("data-more")]=d.open;if(d.open)pcSeen(d.getAttribute("data-more"));}},true);

/* ------------------------------------------------------------ démarrage */
if(DEMO){if(/[?&]connexion\b/.test(location.search))renderLogin();else loadAll();}
else if(!window.supabase){if(!goOffline())renderError("La bibliothèque Supabase n’a pas pu se charger. Vérifiez la connexion internet.");}
else{
 sb=window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
 sb.auth.getSession().then(function(r){if(r.data&&r.data.session){if(!lsGet(OWN)&&sb.rpc)sb.rpc("current_family").then(function(q){if(!q.error&&q.data)lsSet(OWN,q.data);});loadAll();}else if(!navigator.onLine&&goOffline())return;else if(/^#invitation=/.test(location.hash))renderSignup();else renderLogin();}).catch(function(){if(!goOffline())renderLogin();});
}
if("serviceWorker" in navigator&&!/localhost|127\.0\.0\.1/.test(location.hostname)||("serviceWorker" in navigator&&/[?&]sw=1/.test(location.search))){try{navigator.serviceWorker.register(location.pathname.indexOf("/preview/")>=0?"../sw.js":"sw.js").catch(function(){});}catch(e){}}
// recette : accès au lecteur de la saisie rapide, en mode démo seulement (aucune donnée de la famille)
if(DEMO)window.KZT={S:S,ori:{next:oriSeq,all:oriAll,state:oriState,model:oriModel},weekNeed:weekNeed,weekCalc:weekCalc,render:function(){render();},parseBulk:parseBulk,today:function(d){var o=TODAY;if(d)TODAY=d;return o;},inTeam:inTeam,teamWon:teamWon,clearMsg:function(){S.msg={};}};
})();
