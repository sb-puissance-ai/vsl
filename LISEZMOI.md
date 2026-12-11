# Landing Puissance AI · pubs « interview V3 » · v2 (09/12/2026)

Site statique, à héberger sur Vercel (ou Netlify). Deux pages :

- `index.html` : la landing (CSS + JS inclus).
- `merci.html` : la page de remerciement, après la réservation iClosed (adresse `/merci` sur Vercel).
- **`config.js` : LE SEUL FICHIER À MODIFIER** pour brancher iClosed, la vidéo hébergée, la vidéo de remerciement, le pixel Meta et Clarity. Une ligne vide = la page marche comme aujourd'hui.
- `assets/js/tracking.js` : charge le pixel Meta et Clarity si leurs identifiants sont remplis (ne pas modifier).
- `assets/video/vsl-salah.mp4` : VSL provisoire (720p, 4:52, 14 Mo), utilisée tant que `videoUrl` est vide.
- `assets/img/vsl-poster.jpg` : écran « 21:00 », le même que dans la pub.
- `vercel.json` : adresses sans .html (`/merci`) et cache. `netlify.toml` : équivalent si Netlify.

Lecteur : la VSL tourne sans le son (comme dans la pub). « Regarder la vidéo » la relance du début avec le son ;
le bouton devient « Réserver mon diagnostic IA offert » (« 30 min · en visio »), que l'on clique sur le bouton ou sur la vidéo.

Suivi :
- Landing : PageView + événements vsl_start, vsl_25/50/75, vsl_complete, cta_click (dataLayer et pixel Meta en trackCustom).
- Page merci : événement Meta standard **Schedule** (conversion à utiliser dans les campagnes) + booking_confirmed dans dataLayer.

À faire avant la mise en ligne :
1. `bookingUrl` : lien iClosed. Puis, dans iClosed, régler la redirection après réservation vers https://<domaine>/merci.
2. `videoUrl` : lien direct de la VSL finale (Bunny : .m3u8 ou .mp4). Un lien de page Vimeo/YouTube ne marche pas ici.
3. `metaPixel` et `clarity` : identifiants.
4. Bandeau cookies : obligatoire en France (CNIL) avant d'activer le pixel Meta et Clarity. À décider.
5. `og:image` en URL absolue dans index.html une fois le domaine connu.
6. Si iClosed envoie lui-même un événement au pixel, éviter de compter la réservation deux fois.
Option : `thanksVideoUrl` pour la vidéo de Salah sur la page merci (YouTube, Vimeo, Bunny ou .mp4).

Mise à jour : idéalement le dossier est sur GitHub, relié à Vercel. Modifier config.js sur github.com = site à jour en une minute.

Aperçu local : `python3 -m http.server 8791` dans ce dossier, puis http://localhost:8791 et http://localhost:8791/merci.html
(le serveur Python ne gère pas l'avance rapide dans la vidéo ; Vercel oui).
