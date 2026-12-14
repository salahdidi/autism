# Fondation Medjdoub

Site React et Vite pour la Fondation Medjdoub, avec des contenus en français, en arabe et en anglais. Le français est affiché par défaut. Le sélecteur de langue conserve le choix du visiteur et le paramètre d’URL permet de partager une version précise (par exemple `?lang=ar#contact`).

## Développement

Avec Node.js 22.12 ou une version ultérieure, exécuter les commandes suivantes.

```sh
npm ci
npm run dev
```

`npm run build` produit le site statique dans `dist/`. `npm run preview` permet de vérifier cette version avant sa mise en ligne. Le build utilise des chemins relatifs, compatibles avec un hébergement GitHub Pages dans un sous-dossier.

## Contenu

Les traductions sont dans `src/content.js`. Les coordonnées publiques, l’adresse et les liens figurent dans `src/app.jsx`. L’adresse, les horaires et les numéros de téléphone proviennent du site existant de la fondation. Les demandes d’accueil, de bénévolat, de stage et de contribution passent par téléphone.

Le visuel de la page d’accueil est une image illustrative générée. La FAQ s’appuie sur la fiche de l’Organisation mondiale de la Santé sur l’autisme. Avant publication, la fondation peut valider le contenu institutionnel, les modalités d’accueil et les moyens de contribution à communiquer.
