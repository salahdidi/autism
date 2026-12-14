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

## Déploiement avec Apache

La configuration sert le contenu du build à l’adresse `http://IP_DU_SERVEUR/autism/`. Copiez le **contenu** de `dist/` sur le serveur pour que la page d’entrée se trouve à `/home/ubuntu/autism/index.html`. Adaptez les deux chemins dans `deploy/apache/autism.conf` si le dossier de déploiement est différent.

Sur Debian ou Ubuntu, copiez le fichier `deploy/apache/autism.conf` sur le serveur, puis lancez les commandes suivantes depuis le dossier qui le contient.

```sh
sudo install -m 644 autism.conf /etc/apache2/conf-available/autism.conf
sudo a2enconf autism
sudo apache2ctl configtest && sudo systemctl reload apache2
curl --fail --silent --show-error --location --output /dev/null http://127.0.0.1/autism
```

Le compte qui exécute Apache doit pouvoir traverser les répertoires parents et lire les fichiers de `/home/ubuntu/autism`.
