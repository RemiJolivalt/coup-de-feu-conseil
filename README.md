# Coup de Feu Conseil — site web

**Nom provisoire, à valider par Luc et Jérôme.** « Coup de Feu Conseil » n'est
pas le nom définitif de l'activité : il est indiqué comme tel en bas de chaque
page. Les autres pistes du brief : Reprise en Main, Le Passe, Plan de Table.

Site statique en français, construit à partir du brief « Accompagnement des
restaurateurs » (13 décembre 2026). Photos réelles de La Tonnelle en local
(dossier `images/`, voir ci-dessous) ; les portraits de Luc et Jérôme restent
en initiales (LJ / JF) en attendant leurs vraies photos — aucun portrait
trouvé en ligne n'a pu être vérifié comme étant le leur.
Aucun texte inventé : ni SIRET, ni téléphone, ni e-mail, ni adresse, ni lien
de réservation réel, ni témoignage, ni nom de maison gastronomique.

## Photos (`images/`)

- `la-tonnelle-salle.jpg` — la salle de La Tonnelle à Maurepas (poutres en bois,
  tables dressées). Source : site officiel restaurant-latonnelle.fr
  (`wp-content/uploads/2023/10/20230829_091554-3-1024x612.jpg`, photo du
  29/08/2023). Utilisée : accueil (section Qui sommes-nous), Qui sommes-nous
  (galerie), Difficulté, Méthode.
- `la-tonnelle-terrasse-soir.jpg` — la terrasse de La Tonnelle le soir, après
  sa transformation de 2023 (guirlandes lumineuses). Source : diso-design.com,
  projet « Transformation du restaurant La Tonnelle à Maurepas »
  (`wp-content/uploads/2023/04/photo-terrasse-2.jpg`). Utilisée : accueil
  (hero en bandeau + bandeau avant l'appel à l'action), Qui sommes-nous
- `luc-jolivalt.jpg` — portrait de Luc Jolivalt (chemise bleue, dans son
  restaurant). Source : brief PDF de Luc Jolivalt, page 3 (image extraite du
  PDF le 20/12/2026). Utilisée : accueil (Qui sommes-nous), Qui sommes-nous.
- `jerome-finot.jpg` — portrait de Jérôme Finot (photo informelle). Source :
  brief PDF de Luc Jolivalt, page 4 (image extraite du PDF le 20/12/2026).
  Utilisée : accueil (Qui sommes-nous), Qui sommes-nous.
  (galerie), Accompagnements, Contact.
- Portraits de Luc Jolivalt et Jérôme Finot : **non trouvés en ligne de façon
  vérifiable** (voir « À compléter »). LinkedIn de Luc bloqué par un captcha ;
  l'image du post Baresto de juillet 2025 est un bandeau logo, pas un portrait ;
  les recherches d'images renvoient d'autres personnes ou d'autres chefs.
  La photo de terrasse de defovisit.com n'a pas pu être récupérée (403,
  protection anti-hotlink) — non utilisée.
- Aucune photo de banque d'images, aucun hotlink : toutes les images du site
  sont hébergées localement dans `images/`.

## Pages

- `index.html` — promesse, signaux d'alerte, parcours en 3 étapes, 4 domaines, fondateurs, engagements
- `difficulte.html` — baisse de couverts, trésorerie, dettes URSSAF/fournisseurs, équipe instable, chef qui part ; encadré « Vous n'êtes pas seul »
- `accompagnements.html` — parcours en 3 étapes, grille de prix, 4 domaines en détail
- `methode.html` — déroulement du diagnostic, livrables, confidentialité
- `qui-sommes-nous.html` — Luc Jolivalt et Jérôme Finot, parcours, citations
- `temoignages.html` — page présente mais vide de faux témoignages (s'ouvrira avec de vrais témoignages autorisés)
- `contact.html` — formulaire court (5 champs), sans backend pour l'instant
- `mentions-legales.html`, `confidentialite.html`, `cookies.html` — pages annexes
- `styles.css`, `script.js` (menu mobile, bandeau cookies, formulaire)
- `.nojekyll`, `sitemap.xml`, `robots.txt` (domaine `coup-de-feu-conseil.example` à remplacer par le vrai domaine)

## Tarifs affichés (HT, « à partir de »)

- Appel de 30 min : offert
- Diagnostic à distance : à partir de 190 €
- Diagnostic sur place : à partir de 390 € (déduits si suivi ensuite)
- Forfait thématique : 290 à 490 € selon le sujet
- Suivi « Essentiel » : à partir de 190 €/mois
- Suivi « Terrain » : à partir de 390 €/mois
- Demi-journée sur place (option) : à partir de 250 €
- Engagement 3 mois sur les suivis, paiement mensuel, résiliable ensuite.

## À compléter avant la mise en ligne

- [ ] Nom définitif de l'activité et nom de domaine
- [ ] Structure juridique, SIRET, adresse, directeur de la publication, hébergeur (mentions légales)
- [ ] Téléphone dédié (bouton d'appel direct)
- [ ] E-mail dédié (formulaire de contact)
- [ ] Lien de prise de rendez-vous (Calendly / Cal.com) et agendas à connecter
- [ ] Lien WhatsApp
- [ ] Zone d'intervention (Yvelines, Île-de-France, France en visio — à trancher)
- [ ] Règle pour les frais de déplacement (ex. inclus jusqu'à 50 km de Maurepas — à valider)
- [x] Portraits de Luc et Jérôme — extraits du brief PDF (pages 3 et 4), en place sur Accueil et Qui sommes-nous. Reste éventuellement à remplacer la photo informelle de Jérôme par une photo de lui en cuisine, en veste, si Luc et Jérôme en fournissent une.
- [ ] Bio détaillée de Jérôme et noms des maisons où il a travaillé (s'il est d'accord pour les citer)
- [ ] Phrases personnelles de Luc et Jérôme sur « pourquoi on fait ça »
- [ ] 2 ou 3 situations difficiles déjà redressées (sans nommer les établissements)
- [ ] Vrais témoignages autorisés (page Témoignages)
- [ ] Fiche Google Business Profile
- [ ] Domaine réel dans `sitemap.xml` et `robots.txt`

## Publication

Site 100 % statique : déposer le contenu du dossier sur n'importe quel
hébergement statique (par exemple GitHub Pages : dépôt public, branche
principale, dossier racine). Aucune compilation, aucune base de données.
