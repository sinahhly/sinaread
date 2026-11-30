# SinaRead — PWA

Liseuse web installable, utilisable hors-ligne.

## Mettre en ligne avec GitHub Pages
1. Crée un dépôt GitHub, puis envoie **tous** les fichiers de ce dossier à la racine (Add file → Upload files).
2. Settings → Pages → Source : *Deploy from a branch* → branche `main`, dossier `/ (root)` → Save.
3. Après ~1 minute, ouvre `https://TON-PSEUDO.github.io/NOM-DU-DEPOT/` sur le téléphone.

## Installer
- **Android (Chrome)** : menu ⋮ → « Installer l'application ».
- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil ».

Ouvre l'appli une fois avec du réseau : elle se met alors en cache et fonctionne ensuite sans connexion.

## Mises à jour
Remplace `index.html` sur GitHub : l'appli récupère la nouvelle version en arrière-plan et l'affiche au lancement suivant.
(Si tu ajoutes/renommes des fichiers, change `CACHE_VERSION` dans `sw.js`.)
