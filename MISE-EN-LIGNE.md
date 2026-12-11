# Mise en ligne · Landing Puissance AI (Vercel + GitHub)

Site **statique** : du HTML, du CSS et du JavaScript. Pas de build, pas de framework, pas de npm.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | La landing (page des pubs) |
| `merci.html` | Page de remerciement après la réservation iClosed → servie sur `/merci` |
| `config.js` | **Seul fichier à modifier au quotidien** : lien iClosed, vidéo, pixel Meta, Clarity |
| `assets/` | Polices, images, vidéo provisoire (14 Mo), `js/tracking.js` |
| `vercel.json` | Adresses sans `.html` (`/merci`) + cache |
| `LISEZMOI.md` | Notes de fonctionnement et liste des réglages en attente |

## 1. GitHub

1. Créer un dépôt **privé**, par exemple `puissance-ai-landing`.
2. Y envoyer le contenu de ce dossier **à la racine** : `index.html` doit être à la racine du dépôt, pas dans un sous-dossier.
3. Donner à David un accès en écriture au dépôt (Settings → Collaborators).

## 2. Vercel

1. Add New → Project → importer le dépôt GitHub.
2. Framework Preset : **Other**. Build Command : vide. Output Directory : vide (racine).
3. Deploy.
4. Domaine : brancher le domaine ou le sous-domaine choisi (Settings → Domains).

Chaque modification envoyée sur la branche principale du dépôt met le site à jour automatiquement.

## 3. Après la mise en ligne

- **Vérifier :** `https://<domaine>/` et `https://<domaine>/merci` répondent tous les deux.
- **iClosed :** régler la redirection après réservation vers `https://<domaine>/merci`. C'est ce qui déclenche la conversion Meta (événement `Schedule`).
- **`config.js` :** remplir les lignes au fur et à mesure (iClosed, vidéo, pixel, Clarity). Une ligne vide ne casse rien.
- **`index.html` :** remplacer `og:image` par l'URL absolue `https://<domaine>/assets/img/vsl-poster.jpg` (aperçu du lien sur WhatsApp, LinkedIn…).

## Points d'attention

- **Cookies (CNIL) :** le pixel Meta et Clarity ne doivent être activés qu'après le consentement du visiteur. Un bandeau cookies est à prévoir avant de remplir `metaPixel` et `clarity`.
- **Double comptage :** si iClosed envoie lui-même l'événement au pixel Meta, désactiver l'un des deux pour ne pas compter deux fois chaque réservation.
- **Vidéo :** `videoUrl` attend un lien **direct** (Bunny Stream : `.m3u8` ou `.mp4`). Un lien de page Vimeo ou YouTube ne fonctionne pas dans le lecteur de la landing.
- **Indexation :** les deux pages sont en `noindex` (pages de campagne).
