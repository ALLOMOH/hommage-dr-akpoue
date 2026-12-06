# In Memoriam · Dr AKPOUE BROU Jean-Marie

Site d'hommage (03 octobre 1957 – 27 novembre 2026) : enveloppe animée avec colombes,
puis un livret à faire défiler verticalement, en 6 parties (couverture, faire-part, hommage, programme des obsèques,
souvenirs, remerciements).

Site statique : HTML, CSS et JavaScript, sans dépendance ni étape de construction.

## Voir le site en local

```powershell
python -m http.server 5520
```

Puis ouvrir http://localhost:5520

## Modifier le contenu

- Textes : `index.html` (une balise `<article class="page">` par page)
- Couleurs et mise en page : `css/style.css` (variables en haut du fichier)
- Animations : `js/main.js`
- Photos : `assets/img/` · Annonces d'origine : `assets/originaux/`

## Ajouter une musique

1. Déposer le fichier, par exemple `assets/audio/musique.mp3`
2. Dans `index.html`, écrire son chemin dans `data-src` :
   `<audio id="music" data-src="assets/audio/musique.mp3" ...>`

Un bouton musique apparaît alors en haut à droite ; la musique démarre à l'ouverture de l'enveloppe.

## Liens directs

`#page-4` fait défiler directement jusqu’au programme des obsèques, par exemple
`https://<compte>.github.io/hommage-dr-akpoue/#page-4`.

## Mise en ligne (GitHub Pages)

Le site est publié depuis la branche `main`, dossier racine.
Toute modification poussée sur `main` est en ligne en une à deux minutes.
