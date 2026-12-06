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

## Musique de fond

La musique est `assets/audio/melodie-hommage.mp3` : Erik Satie, *Gymnopédie n°1*, au piano par
Robin Alciatore (Musopen), enregistrement du **domaine public**
([source Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg)).

Elle démarre en fondu à l'ouverture de l'enveloppe et tourne en boucle. Le bouton note de musique, en haut à droite,
la coupe ou la relance. Pour la changer, remplacer le fichier ou écrire un autre chemin dans `data-src`
(`<audio id="music" data-src="...">` dans `index.html`). Laisser `data-src` vide la retire.

## Liens directs

`#page-4` fait défiler directement jusqu’au programme des obsèques, par exemple
`https://<compte>.github.io/hommage-dr-akpoue/#page-4`.

## Mise en ligne (GitHub Pages)

Le site est publié depuis la branche `main`, dossier racine.
Toute modification poussée sur `main` est en ligne en une à deux minutes.
