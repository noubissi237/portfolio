# Portfolio

Portfolio en Angular, publié avec GitHub Pages.

## En local

```
npm install
npm start
```

Le site s'ouvre sur http://localhost:4200.

## Modifier

- Textes, projets et liens : `src/app/content.ts`
- Couleurs et police : `src/styles.scss`
- Page « Pas disponible » : `offline/index.html`

## Allumer ou éteindre le site

1. Une seule fois : **Settings > Pages > Source > GitHub Actions**.
2. **Actions > Site ON / OFF > Run workflow**, puis `ON` ou `OFF`.

Le site est éteint au départ. Un push sur `main` ne le rallume pas.
Après un changement ON / OFF, faire `git pull` avant de continuer.
