
DROP DATABASE IF EXISTS inpt_digital;
CREATE DATABASE inpt_digital CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE inpt_digital;

CREATE TABLE filiere (
    id_filiere INT AUTO_INCREMENT PRIMARY KEY,
    nom_filiere VARCHAR(100) NOT NULL UNIQUE,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE etudiant (
    id_etudiant INT AUTO_INCREMENT PRIMARY KEY,
    nom_complet VARCHAR(150) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    id_filiere INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_filiere) REFERENCES filiere(id_filiere) ON DELETE CASCADE
);

CREATE TABLE module (
    id_module INT AUTO_INCREMENT PRIMARY KEY,
    nom_module VARCHAR(150) NOT NULL,
    id_filiere INT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_filiere) REFERENCES filiere(id_filiere) ON DELETE CASCADE
);

CREATE TABLE prof (
    id_prof INT AUTO_INCREMENT PRIMARY KEY,
    nom_complet VARCHAR(150) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cours (
    id_post INT AUTO_INCREMENT PRIMARY KEY,
    content_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_module INT NOT NULL,
    type_cours VARCHAR(50),
    lien VARCHAR(255),
    id_prof INT NOT NULL,
    FOREIGN KEY (id_module) REFERENCES module(id_module) ON DELETE CASCADE,
    FOREIGN KEY (id_prof) REFERENCES prof(id_prof) ON DELETE CASCADE
);

CREATE TABLE sabonner (
    id_etudiant INT NOT NULL,
    id_module INT NOT NULL,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_etudiant, id_module),
    FOREIGN KEY (id_etudiant) REFERENCES etudiant(id_etudiant) ON DELETE CASCADE,
    FOREIGN KEY (id_module) REFERENCES module(id_module) ON DELETE CASCADE
);


INSERT INTO filiere (nom_filiere) VALUES
('ASEDS'),('ICCN'),('DATA'),('CLOUD'),('SESNUM'),('SMART'),('AMOA');

INSERT INTO etudiant (nom_complet, username, password, id_filiere, created_at) VALUES
('Abderrahmane Garie', 'abdo_garie', 'AbdoGarie2025',1,'2025-12-03'),
('Mustapha Benmoussa', 'mustpha_bnmoussa', 'Benmoussa2025',1,'2025-12-04'),
('Chawki Chatibi', '99z_chawki', 'Chawki2005',2,'2025-12-09'),
('Ilyas El Qastalani', 'ily_9sta', '99staa2025',3,'2025-12-16'),
('Mohamed Reda Zafer', 'med_zafer', 'zaferreda1',7,'2025-12-18'),
('Achraf Achkaf', 'achraf_achk', 'achrafkaf005',6,'2025-12-28'),
('Aymane Sadri', 'aymaane_sdri', 'SdriSdri26',5,'2026-01-01'),
('Aymane El Atouga', 'el_atouga', 'Elatouga2026',6,'2026-01-02');

INSERT INTO module (nom_module, id_filiere) VALUES
('Programation Orientée Objet',1),('Bases de développement Web',1),("Sécurité de l'informatique",2),
('Language C',7),('Electronique',5),('Réseau Informatique',6),
('Base de données relationnels',3),('Télécommunication des portables',6),('Algorithmique',1),
('Cloud et Iot',4);

INSERT INTO prof (nom_complet, username, password, created_at) VALUES
('Mohamed El Idrissi', 'med_elidrissi', 'medidrissi2025','2025-12-01'),
('Yahya Louafi', 'yahya_elouafi', 'yhyawafi2025','2025-12-01'),
('Khalid Adelli', 'khalid_adli', 'khaldadli2005','2025-12-03'),
('Hassan Taamaoui', 'hssn_taamaoui', 'hssntamawi2025','2025-12-13'),
('Achraf Darif', 'achrf_darif', 'achrfdarif1','2025-12-26');

INSERT INTO cours (content_text, id_module, type_cours, lien, id_prof, created_at) VALUES
('Introduction à la POO: Dans ce cours, nous allons découvrir les concepts fondamentaux de la programmation orientée objet : classes, objets, encapsulation et abstraction. Vous comprendrez comment structurer votre code de manière modulaire et réutilisable.', 1, 'Théorie', 'https://drive.google.com/file/d/1a2b3c4d5e6f/poo-introduction.pdf', 1, '2025-01-05 09:00:00'),
('Les Classes et Objets en Java: Apprenez à créer des classes, instancier des objets, définir des attributs et des méthodes. Nous verrons également les constructeurs et la surcharge de méthodes avec des exemples pratiques.', 1, 'Pratique', 'https://github.com/elidrissi-med/poo-java-exemples', 1, '2025-01-08 10:30:00'),
('Héritage et Polymorphisme: Découvrez comment créer des hiérarchies de classes avec l''héritage, utiliser le polymorphisme pour écrire du code flexible, et comprendre les concepts de classe abstraite et d''interface.', 1, 'Théorie', 'https://www.youtube.com/watch?v=poo-heritage-polymorphisme', 1, '2025-01-12 14:00:00'),
('HTML5 et Structure Web: Introduction au HTML5 moderne. Découvrez les balises sémantiques, la structure d''une page web, les formulaires, les tableaux et les bonnes pratiques pour créer des sites accessibles.', 2, 'Théorie', 'https://codepen.io/yahya-louafi/pen/html5-introduction', 2, '2025-01-06 09:00:00'),
('CSS3 - Styliser vos pages: Maîtrisez les sélecteurs CSS, le box model, flexbox et grid pour créer des mises en page modernes et responsives. Nous verrons également les animations et transitions CSS.', 2, 'Pratique', 'https://jsfiddle.net/yahyalouafi/css3-flexbox-grid', 2, '2025-01-09 11:00:00'),
('JavaScript - Interactivité Web: Apprenez les bases de JavaScript : variables, fonctions, événements DOM, manipulation du HTML/CSS dynamiquement. Créez des pages web interactives et dynamiques.', 2, 'Pratique', 'https://replit.com/@yahyalouafi/javascript-dom-manipulation', 2, '2025-01-13 15:00:00'),
('Responsive Design et Mobile First: Techniques pour créer des sites web adaptatifs fonctionnant sur tous les appareils : media queries, unités relatives, images responsives et frameworks CSS comme Bootstrap.', 2, 'TD', 'https://drive.google.com/file/d/responsive-design-tp.pdf', 2, '2025-01-16 10:00:00'),
('Introduction à la Cybersécurité: Vue d''ensemble des menaces informatiques actuelles, les types d''attaques (phishing, malware, ransomware), et les principes fondamentaux de la sécurité : confidentialité, intégrité, disponibilité.', 3, 'Théorie', 'https://www.slideshare.net/khalidadelli/cybersecurity-introduction', 3, '2025-01-07 08:30:00'),
('Cryptographie Symétrique et Asymétrique: Comprendre les algorithmes de chiffrement (AES, RSA), les fonctions de hachage (SHA-256), les signatures numériques et les certificats SSL/TLS pour sécuriser les communications.', 3, 'Théorie', 'https://github.com/khalid-adelli/cryptographie-exemples', 3, '2025-01-10 09:00:00'),
('Sécurité des Réseaux: Firewalls, VPN, IDS/IPS, segmentation réseau. Apprenez à protéger votre infrastructure réseau contre les intrusions et les attaques. Configuration pratique de pare-feu et détection d''anomalies.', 3, 'Pratique', 'https://drive.google.com/file/d/securite-reseaux-lab.pdf', 3, '2025-01-14 14:30:00'),
('Tests de Pénétration Éthiques: Introduction au pentesting : reconnaissance, scanning, exploitation des vulnérabilités. Découverte des outils comme Nmap, Metasploit, Burp Suite dans un environnement contrôlé et légal.', 3, 'TP', 'https://www.youtube.com/watch?v=pentesting-ethical-hacking', 3, '2025-01-17 16:00:00'),
('Bases du Langage C: Syntaxe fondamentale du C, types de données, variables, opérateurs arithmétiques et logiques. Premier programme "Hello World" et compilation avec GCC. Structure d''un programme C.', 4, 'Théorie', 'https://replit.com/@hassantaamaoui/langage-c-bases', 4, '2025-01-05 10:00:00'),
('Structures de Contrôle en C: Instructions conditionnelles (if, else, switch), boucles (for, while, do-while), instructions de saut (break, continue, goto). Exercices pratiques sur les algorithmes de base.', 4, 'Pratique', 'https://github.com/hassan-taamaoui/c-structures-controle', 4, '2025-01-08 11:30:00'),
('Tableaux et Chaînes de Caractères: Manipulation de tableaux unidimensionnels et multidimensionnels, parcours et opérations. Gestion des chaînes de caractères avec les fonctions de string.h (strlen, strcpy, strcmp).', 4, 'Pratique', 'https://drive.google.com/file/d/c-tableaux-exercices.pdf', 4, '2025-01-11 09:00:00'),
('Pointeurs et Gestion Mémoire: Concepts de pointeurs, arithmétique des pointeurs, allocation dynamique (malloc, calloc, free). Comprendre la mémoire stack vs heap et éviter les fuites mémoire.', 4, 'Théorie', 'https://www.youtube.com/watch?v=c-pointeurs-memoire', 4, '2025-01-15 14:00:00'),
('Fonctions et Modularité: Déclaration et définition de fonctions, passage de paramètres par valeur et par référence, fonctions récursives. Organisation du code en fichiers header (.h) et source (.c).', 4, 'Pratique', 'https://github.com/hassan-taamaoui/c-fonctions-modularite', 4, '2025-01-18 10:30:00'),
('Composants Électroniques de Base: Étude des résistances, condensateurs, inductances, diodes et transistors. Loi d''Ohm, lois de Kirchhoff, analyse de circuits simples en courant continu et alternatif.', 5, 'Théorie', 'https://drive.google.com/file/d/composants-electroniques-cours.pdf', 4, '2025-01-06 13:00:00'),
('Circuits Analogiques: Amplificateurs opérationnels, filtres actifs et passifs, oscillateurs. Conception et analyse de circuits amplificateurs, comparateurs et régulateurs de tension avec des AOP.', 5, 'Pratique', 'https://www.tinkercad.com/things/circuits-analogiques-simulations', 4, '2025-01-09 15:00:00'),
('Électronique Numérique: Portes logiques, algèbre de Boole, circuits combinatoires et séquentiels. Bascules, compteurs, registres. Introduction aux microcontrôleurs et circuits intégrés numériques.', 5, 'Théorie', 'https://www.slideshare.net/hassantaamaoui/electronique-numerique', 4, '2025-01-13 11:00:00'),
('Simulation et Prototypage: Utilisation de logiciels de simulation (Proteus, LTSpice) pour concevoir et tester des circuits électroniques. Réalisation pratique sur breadboard et soudure de circuits imprimés (PCB).', 5, 'TP', 'https://github.com/hassan-taamaoui/proteus-projets-electronique', 4, '2025-01-16 14:00:00'),
('Architecture des Réseaux: Modèle OSI et TCP/IP, topologies réseau (bus, étoile, anneau, maillée), équipements réseau (switch, routeur, hub). Comprendre comment les données transitent sur un réseau.', 6, 'Théorie', 'https://drive.google.com/file/d/architecture-reseaux-cours.pdf', 5, '2025-01-07 09:00:00'),
('Protocoles TCP/IP: Étude approfondie des protocoles : IP, TCP, UDP, ICMP, ARP, DNS, DHCP. Adressage IPv4 et IPv6, subnetting, routage. Configuration d''adresses IP statiques et dynamiques.', 6, 'Théorie', 'https://www.youtube.com/watch?v=protocoles-tcp-ip-complet', 5, '2025-01-10 10:30:00'),
('Configuration de Routeurs et Switchs: Travaux pratiques sur Cisco Packet Tracer. Configuration de VLANs, routage statique et dynamique (RIP, OSPF), NAT/PAT. Mise en place d''une infrastructure réseau complète.', 6, 'TP', 'https://drive.google.com/file/d/packet-tracer-labs.pkt', 5, '2025-01-14 15:30:00'),
('Sécurité et Administration Réseau: Mise en place de pare-feu, ACL (Access Control Lists), VPN pour connexions sécurisées. Monitoring réseau avec Wireshark, analyse de paquets et détection d''anomalies.', 6, 'Pratique', 'https://github.com/achraf-darif/wireshark-analysis-labs', 5, '2025-01-17 13:00:00'),
('Modèle Relationnel et Conception: Introduction aux SGBD relationnels, modèle entité-association, normalisation (1NF, 2NF, 3NF, BCNF). Création de MCD et MLD pour concevoir une base de données efficace.', 7, 'Théorie', 'https://www.lucidchart.com/documents/view/modele-relationnel-exemple', 5, '2025-01-05 14:00:00'),
('SQL - Langage de Requêtes: Maîtrise du SQL : CREATE, INSERT, UPDATE, DELETE, SELECT. Requêtes avec WHERE, ORDER BY, GROUP BY, HAVING. Jointures (INNER, LEFT, RIGHT, FULL) et sous-requêtes.', 7, 'Pratique', 'https://sqlfiddle.com/#!9/achrafdarif/sql-requetes-exercices', 5, '2025-01-08 15:00:00'),
('Fonctions Avancées SQL: Fonctions d''agrégation (COUNT, SUM, AVG, MAX, MIN), vues, procédures stockées, triggers, transactions et gestion de la concurrence (ACID). Optimisation de requêtes complexes.', 7, 'Pratique', 'https://github.com/achraf-darif/sql-advanced-examples', 5, '2025-01-11 16:00:00'),
('Administration de Bases de Données: Gestion des utilisateurs et permissions, sauvegarde et restauration, indexation pour améliorer les performances. Maintenance et monitoring d''une base de données MySQL/PostgreSQL.', 7, 'TD', 'https://drive.google.com/file/d/admin-bdd-guide-complet.pdf', 5, '2025-01-15 10:00:00'),
('Systèmes de Communication Mobile: Évolution des réseaux mobiles : 2G (GSM), 3G (UMTS), 4G (LTE), 5G. Architecture réseau, cellules, handover, roaming. Comprendre le fonctionnement des communications sans fil.', 8, 'Théorie', 'https://www.slideshare.net/medelidrissi/telecom-mobile-evolution', 1, '2025-01-06 11:00:00'),
('Propagation des Ondes Radio: Phénomènes de propagation : atténuation, réflexion, diffraction, effet Doppler. Calcul du bilan de liaison, zones de Fresnel. Antennes et leur rôle dans les télécommunications.', 8, 'Théorie', 'https://drive.google.com/file/d/propagation-ondes-radio.pdf', 1, '2025-01-09 13:00:00'),
('Modulation et Codage: Techniques de modulation numérique (QPSK, QAM, OFDM), codage correcteur d''erreurs, multiplexage fréquentiel et temporel. Applications dans les réseaux 4G et 5G.', 8, 'Pratique', 'https://www.mathworks.com/matlabcentral/modulation-ofdm-simulation', 1, '2025-01-12 15:00:00'),
('Sécurité des Réseaux Mobiles: Authentification, chiffrement des communications (A5, AES), protocoles de sécurité (SIM, USIM). Vulnérabilités des réseaux mobiles et mesures de protection contre les attaques.', 8, 'TD', 'https://www.youtube.com/watch?v=securite-reseaux-mobiles', 1, '2025-01-16 09:30:00'),
('Introduction à l''Algorithmique: Notion d''algorithme, complexité temporelle et spatiale (notation Big O), pseudocode. Premiers algorithmes : recherche linéaire, recherche binaire, tri à bulles.', 9, 'Théorie', 'https://visualgo.net/en/sorting', 2, '2025-01-05 08:00:00'),
('Structures de Données Fondamentales: Tableaux, listes chaînées, piles, files, arbres binaires, tables de hachage. Opérations de base et choix de la structure adaptée selon le problème.', 9, 'Théorie', 'https://www.cs.usfca.edu/~galles/visualization/Algorithms.html', 2, '2025-01-08 09:30:00'),
('Algorithmes de Tri: Étude des algorithmes de tri efficaces : tri rapide (QuickSort), tri fusion (MergeSort), tri par tas (HeapSort). Comparaison des performances et cas d''utilisation optimaux.', 9, 'Pratique', 'https://github.com/yahya-louafi/algorithmes-tri-implementations', 2, '2025-01-11 14:00:00'),
('Graphes et Parcours: Représentation de graphes (matrice d''adjacence, liste d''adjacence), parcours en profondeur (DFS) et largeur (BFS). Algorithmes de plus court chemin (Dijkstra, Bellman-Ford).', 9, 'Pratique', 'https://replit.com/@yahyalouafi/graphes-algorithmes', 2, '2025-01-14 11:00:00'),
('Programmation Dynamique: Principe d''optimalité, mémorisation, approche bottom-up. Résolution de problèmes classiques : suite de Fibonacci, sac à dos, plus longue sous-séquence commune.', 9, 'Théorie', 'https://drive.google.com/file/d/programmation-dynamique-cours.pdf', 2, '2025-01-17 10:00:00'),
('Introduction au Cloud Computing: Modèles de service (IaaS, PaaS, SaaS), modèles de déploiement (public, privé, hybride). Principaux fournisseurs : AWS, Azure, Google Cloud. Avantages et défis du cloud.', 10, 'Théorie', 'https://www.slideshare.net/khalidadelli/cloud-computing-introduction', 3, '2025-01-06 10:00:00'),
('Services Cloud AWS: Découverte des services AWS : EC2 (machines virtuelles), S3 (stockage), RDS (bases de données), Lambda (serverless). Création et déploiement d''une application cloud-native.', 10, 'Pratique', 'https://github.com/khalid-adelli/aws-cloud-projects', 3, '2025-01-09 14:00:00'),
('Introduction à l''IoT: Objets connectés, capteurs et actionneurs, protocoles IoT (MQTT, CoAP, HTTP). Architecture IoT : edge computing, passerelles, plateformes cloud. Cas d''usage : domotique, industrie 4.0.', 10, 'Théorie', 'https://www.youtube.com/watch?v=introduction-iot-complet', 3, '2025-01-12 09:00:00'),
('Projet IoT avec Arduino/Raspberry Pi: Réalisation d''un projet complet : collecte de données de capteurs (température, humidité), envoi vers le cloud, visualisation sur dashboard. Programmation en Python et C++.', 10, 'TP', 'https://github.com/khalid-adelli/arduino-iot-projects', 3, '2025-01-15 16:00:00'),
('Sécurité IoT et Cloud: Authentification des devices, chiffrement des données, gestion des clés, mises à jour OTA (Over-The-Air). Bonnes pratiques pour sécuriser une infrastructure IoT et cloud.', 10, 'TD', 'https://drive.google.com/file/d/securite-iot-cloud-guide.pdf', 3, '2025-01-18 11:00:00');

INSERT INTO sabonner (id_etudiant, id_module) VALUES
(1,1),(1,2),(1,9),(2,1),(2,2),(2,9),(3,3),(4,7),(5,4),(6,6),(6,8),(7,5),(8,6),(8,8);