# Landing VSL · Puissance AI

Landing page de campagne (pubs Meta « interview V3 ») qui présente la VSL de Salah-Eddine et mène à la réservation d'un **diagnostic IA offert** (30 min en visio, via iClosed).

Site **statique** : HTML, CSS et JavaScript, sans build, sans framework et sans npm.

## Pages

| Adresse | Fichier | Rôle |
|---|---|---|
| `/` | `index.html` | La landing : VSL + bouton « Réserver mon diagnostic IA offert » |
| `/merci` | `merci.html` | Page de remerciement après la réservation iClosed (conversion Meta `Schedule`) |

Les deux pages sont en `noindex` (pages de campagne).

## Arborescence

```
.
├── index.html            # landing (CSS + JS inclus)
├── merci.html            # page de remerciement
├── config.js             # ⚙️ LE SEUL FICHIER À MODIFIER au quotidien
├── assets/
│   ├── fonts/            # Archivo, DM Sans
│   ├── img/              # logos clients, photo, poster de la VSL, favicon
│   ├── js/tracking.js    # bandeau cookies ; charge pixel Meta et Clarity après accord (ne pas modifier)
│   └── video/vsl-salah.mp4   # VSL provisoire (720p, 4:52, 14 Mo)
├── vercel.json           # URL sans .html + cache (Vercel)
├── netlify.toml          # équivalent pour Netlify
├── LISEZMOI.md           # notes de fonctionnement détaillées
└── MISE-EN-LIGNE.md      # procédure GitHub + Vercel pas à pas
```

## Réglages : `config.js`

Coller chaque valeur entre les guillemets. Une ligne vide laisse la page fonctionner comme aujourd'hui.

| Clé | Contenu | Si vide |
|---|---|---|
| `bookingUrl` | Lien de l'agenda iClosed | Emplacement provisoire affiché |
| `videoUrl` | Lien Wistia de la VSL (actuel : `https://fast.wistia.com/embed/medias/ckz4nd4evc`), lien Vimeo ou lien **direct** Bunny (`.m3u8` / `.mp4`) | `assets/video/vsl-salah.mp4` |
| `videoPoster` | Image avant lecture | `assets/img/vsl-poster.jpg` |
| `thanksVideoUrl` | Vidéo sur la page merci (YouTube, Vimeo, Bunny, `.mp4`) | Pas de bloc vidéo |
| `metaPixel` | Identifiant du pixel Meta | Pas de pixel |
| `clarity` | Identifiant Microsoft Clarity | Pas de Clarity |

Modifier `config.js` directement sur github.com suffit : une fois le dépôt relié à Vercel, le site est à jour en une minute environ.

## Suivi

- **Landing :** `PageView`, puis `vsl_start`, `vsl_25`, `vsl_50`, `vsl_75`, `vsl_complete`, `cta_click` (dans `dataLayer` et en `trackCustom` Meta).
- **Cache :** sur pme.puissance.ai, les navigateurs gardent `config.js` 4 h. Après chaque modification, augmenter le numéro dans `config.js?v=3` (`index.html` et `merci.html`). Même règle pour `tracking.js?v=2`.
- **Page merci :** événement Meta standard **`Schedule`** (conversion à utiliser dans les campagnes) et `booking_confirmed` dans `dataLayer`.

## Aperçu en local

```bash
python3 -m http.server 8791
# puis http://localhost:8791 et http://localhost:8791/merci.html
```

Le serveur Python ne gère pas l'avance rapide dans la vidéo ; Vercel, si.

## Mise en ligne

Le dépôt est relié au projet Vercel **`pme`** (équipe Puissance AI) : chaque push sur `main` redéploie le site en production. Les URL `*.vercel.app` sont protégées par Vercel Authentication ; seul un domaine personnalisé sera public. Détail de la procédure dans [MISE-EN-LIGNE.md](MISE-EN-LIGNE.md).

## À faire avant le lancement

- [ ] `bookingUrl` renseigné, et redirection iClosed après réservation vers `https://pme.puissance.ai/merci`
- [x] `videoUrl` : VSL finale hébergée sur Wistia
- [x] `clarity` renseigné
- [x] `metaPixel` renseigné
- [x] Bandeau cookies (CNIL) : rien ne se charge avant accord, choix gardé 6 mois, lien « Gérer les cookies » en pied de page
- [ ] Politique de confidentialité complétée : Clarity, Meta, Wistia, iClosed
- [x] `og:image` en URL absolue (https://pme.puissance.ai)
- [ ] Éviter le double comptage si iClosed envoie lui-même l'événement au pixel Meta
- [ ] Domaine branché sur Vercel

---

© Puissance AI · dépôt privé, usage interne.
