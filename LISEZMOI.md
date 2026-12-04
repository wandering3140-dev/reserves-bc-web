# Réserves BC — version iPhone / iPad (web installable)

## Mise en ligne (une seule fois, 5 min)
1. Sur GitHub : + → Nouveau dépôt. Nom : `reserves-bc-web`. Coche **Public** (obligatoire pour GitHub Pages gratuit ; le dépôt ne contient que l'application, aucune donnée de chantier).
2. Lien « téléchargez un fichier existant » → glisse **tous les fichiers** du dossier → Valider les modifications.
3. Onglet **Settings / Paramètres** → **Pages** → Source : « Deploy from a branch » → Branche : `main` / `(root)` → Save.
4. Après 1 à 2 minutes, l'adresse s'affiche : `https://TON-PSEUDO.github.io/reserves-bc-web/`

## Installer sur l'iPhone
1. Ouvre l'adresse dans **Safari** (pas Chrome).
2. Bouton **Partager** (carré avec flèche) → **Sur l'écran d'accueil** → Ajouter.
3. Ouvre l'app depuis son icône. Elle marche ensuite sans réseau.

## Enregistrer un export sur l'iPhone
Exporter → « Enregistrer / envoyer » → **Enregistrer dans Fichiers** (ou Mail, WhatsApp…).

## Passer un projet entre Android et iPhone
Projet → Enregistrer le projet (.json) sur un appareil → envoie le fichier (mail, Drive, AirDrop…) → Projet → Charger un projet (.json) sur l'autre.

## Mettre à jour
Renvoie les fichiers modifiés sur GitHub, puis dans `sw.js` change `reserves-bc-v1` en `v2`, `v3`… L'iPhone prend la mise à jour à la prochaine ouverture avec réseau.
