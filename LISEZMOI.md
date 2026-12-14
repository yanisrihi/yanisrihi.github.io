# Site personnel de Yanis Rihi

Ce dossier contient tout le site. Il n'utilise aucun kit ni aucun outil à installer.

| Fichier | Rôle |
|---|---|
| `data.js` | **Tout le contenu** : profil, liens, publications, conférences (`talks`), enseignements (`teaching`), responsabilités (`service`), terrains, financements, formation, et contributions mises de côté (`onHold`, non affichées). C'est le seul fichier à modifier au quotidien. |
| `CV_RIHI_Yanis_EN.pdf` | CV téléchargeable depuis la page About. Pour le mettre à jour, remplacer ce fichier en gardant le même nom. |
| `index.html` | Structure des pages et textes fixes (page About, page Contact). |
| `style.css` | Apparence : couleurs (en haut du fichier), polices, mise en page. |
| `app.js` | Fonctionnement (filtres, navigation). Il n'y a pas besoin d'y toucher. |
| `img/` | Images. |

## Ajouter une publication

1. Les images des contributions sont dans `img/photo/` (photos et couvertures, en .jpg) et `img/art/` (illustration dessinée de DWISE, en .svg). Pour une nouvelle contribution, vous pouvez déposer dans `img/photo/` n'importe quelle image (.jpg, .png ou .svg, format paysage 16:10) et indiquer son chemin dans `img`. Sans image (`img: null`), une couverture bleue est dessinée automatiquement.
2. Dans `data.js`, copiez un bloc `{ ... },` de la liste `contributions`, collez-le juste en dessous de `contributions: [` puis changez les valeurs.
3. L'`id` doit être unique, en minuscules et avec des tirets (il sert d'adresse : `#p-mon-id`).

La publication apparaît alors automatiquement sur l'accueil, dans Writing, dans les chiffres et dans les filtres.

## Mettre le site en ligne sur GitHub Pages (gratuit)

1. Créez un compte sur github.com.
2. Créez un dépôt **public** nommé exactement `VOTRE-IDENTIFIANT.github.io`.
3. Sur la page du dépôt, cliquez sur « uploading an existing file » et glissez-y **le contenu** de ce dossier (pas le dossier lui-même).
4. Validez (« Commit changes »). Après une ou deux minutes, le site est visible à l'adresse `https://VOTRE-IDENTIFIANT.github.io`.

Pour une mise à jour, il suffit ensuite de modifier `data.js` directement sur GitHub (icône crayon) ou de déposer de nouveau le fichier.

## Voir le site sur votre ordinateur

Ouvrez simplement `index.html` dans votre navigateur.

## Options utiles dans `data.js`

- `direct: true` : la contribution n'a pas de page sur le site, la carte renvoie directement vers son premier lien (c'est le cas du working paper sur HAL).
- `status: "Forthcoming"` : affiche l'étiquette « à paraître ».
- `featured: true` : met la contribution en avant dans le bandeau d’accueil (deux au maximum pour garder un bandeau équilibré).
- `credit: { text: "…", url: "…" }` : ajoute une ligne de crédit sous l’image de la publication.
- `onHold` (en bas du fichier) : contributions retirées du site mais conservées, comme l’ancien working paper sur les transitions justes.
- `lang: "FR"` : affiche « In French » sur la carte et un avertissement sur la page de la contribution.
