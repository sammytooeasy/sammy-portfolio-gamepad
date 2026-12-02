# Sammy's GamePad

Portfolio personnel présenté comme une console à deux écrans : une
manette-tablette au centre, une « TV » au-dessus sur grand écran, et une app
par section. Chaque app a son URL.

Tout est dessiné en CSS et en SVG. Aucun asset, logo, son ni nom de marque
emprunté à qui que ce soit : les icônes, la coque, les pictogrammes météo et
les quelques bips sont originaux, et les bips sont synthétisés à la volée par
WebAudio.

## Lancer

```bash
npm install
npm run dev     # http://localhost:3210
```

| Commande | Effet |
|---|---|
| `npm run dev` | serveur de développement sur le port 3210 |
| `npm run build` | construction de production |
| `npm start` | sert la construction |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | vérification des types |

## Écrire le contenu

**Tout le contenu éditorial vit dans `/content`. Il n'y a aucun texte dans les
composants.**

| Fichier | Ce qu'il contient |
|---|---|
| `content/profile.ts` | ton nom, le mot géant du fond, ton e-mail, les liens du dock |
| `content/apps.ts` | l'ordre des icônes et le nombre d'icônes par page |
| `content/tints.ts` | les couleurs des icônes et des aperçus TV |
| `content/about.ts`, `projects.ts`, … | une app par fichier |
| `content/types.ts` | les types, c'est-à-dire ce qui est permis |

Chaque app est une liste de **sections typées** : `intro`, `timeline`, `cards`,
`gallery`, `figures`, `links`, `note`, `soon`. Ajouter une ligne d'expérience
ou une fiche projet, c'est éditer un tableau. Ajouter une app, c'est créer un
fichier et l'ajouter à la liste de `content/apps.ts` : la route, la page et
l'icône suivent toutes seules.

### Les « à compléter »

Rien n'a été inventé sur toi. Partout où un texte manque, le contenu appelle
`todo("ce qu'il faut mettre")`, et le site affiche un encadré ambre bien
visible au lieu de meubler. Remplacer l'appel par une chaîne de caractères
suffit :

```ts
// avant
title: todo("intitulé du poste"),
// après
title: "Ingénieur recherche",
```

Pour la galerie, dépose les images dans `/public/photos` puis renseigne `src`
dans `content/photos.ts`.

Trois choses t'attendent en particulier :

1. `profile.email` est vide — tant qu'il l'est, la tuile e-mail du dock est
   affichée mais désactivée, avec une pastille ambre.
2. `profile.dock` n'a pas d'URL LinkedIn.
3. Les dix apps sont pleines de `todo(...)`.

## Commandes du site

| Entrée | Effet |
|---|---|
| flèches, croix, stick | déplacent la sélection |
| Entrée, bouton A | ouvre l'app sélectionnée |
| Échap, bouton B | revient à l'accueil |
| bouton Home | revient à l'accueil |
| bouton X | coupe ou active les sons (coupés par défaut) |
| bouton Y | page suivante de l'accueil |

Le son n'est jamais joué sans une action explicite, et le choix est retenu
dans le navigateur. `prefers-reduced-motion` est respecté : plus de zoom ni de
glissement, seulement des fondus très courts.

## Comment c'est bâti

- **Next.js 16** en App Router, **TypeScript** strict, **Tailwind v4**,
  **Framer Motion**.
- La coquille (`components/device/DeviceShell.tsx`) ne se remonte jamais d'une
  page à l'autre : la dalle garde son état et l'ouverture peut s'animer depuis
  l'icône.
- L'app ouverte se **déduit de l'URL**, jamais d'un état parallèle, donc le
  bouton retour du navigateur fait ce qu'on attend et chaque page est
  pré-rendue.
- La géométrie est bornée par la hauteur disponible (coque au ratio 1,9, dalle
  au ratio 16/9) pour que l'appareil tienne dans la fenêtre sans défilement.
- En portrait, la dalle prend tout l'écran, la TV disparaît et les commandes
  se rangent dans une barre discrète en bas. C'est la **même** dalle : rien
  n'est dupliqué dans le DOM.
- La météo vient d'**Open-Meteo**, sans clé ni compte.

## Mettre en ligne

Le projet se déploie sur Vercel sans configuration. Une seule variable est
utile, pour que l'image Open Graph porte une URL absolue :

```
NEXT_PUBLIC_SITE_URL=https://ton-domaine.fr
```

Sans elle, l'URL est déduite du déploiement Vercel.
