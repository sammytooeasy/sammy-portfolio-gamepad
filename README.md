# Sammy's GamePad

Le portfolio de Sammy Touil, présenté comme une **console à deux écrans** :
chaque section est une app de l'écran d'accueil, chacune a son adresse, et
l'appareil tout entier — coque, icônes, sons — est dessiné pour ce site.

![L'écran d'accueil](docs/images/accueil.png)

> **Projet indépendant, sans affiliation.** Aucune ressource d'une console du
> commerce n'entre dans ce dépôt : la coque est modélisée ici, les vingt-quatre
> icônes sont dessinées ici, et les sons sont synthétisés à la volée. Le
> registre complet est dans [`docs/assets.md`](./docs/assets.md).

## Ce qui le distingue d'un portfolio ordinaire

**Rien n'est inventé, et les trous se voient.** Ce qui n'est pas encore écrit
s'affiche en ambre, « à compléter ». Une note de concours rapportée porte la
mention « déclaré » ; un projet en cours ne se fait pas passer pour un projet
publié. La vitrine à trophées se dessine **vide** tant que rien n'est obtenu,
et l'album compte ses emplacements manquants.

**L'appareil dit la vérité sur lui-même.** La séquence d'allumage affiche un
inventaire — mode de rendu, taille de la fenêtre, nombre d'apps, nombre de
champs restant à écrire — et ce sont de vraies lectures, prises à l'instant
où elles s'affichent.

**La place est une carte de ce qui est écrit.** Un jeton par app, et sa
distance au centre est la part réellement rédigée. Les apps nourries viennent
devant ; celles qui n'ont que des « à compléter » dérivent au bord.

| | |
|---|---|
| ![Une app](docs/images/app-profil.png) | ![La place](docs/images/place.png) |

## Ce qu'on peut faire

Ouvrir les quinze apps au clavier, à la souris, aux boutons dessinés de la
coque ou **à une vraie manette** branchée en USB — les boutons à l'écran
s'enfoncent avec les vrais. Basculer entre **anglais et français**, la langue
étant le premier segment de l'adresse. Lire des **formules mathématiques** et
des **textes longs en MDX**. Mettre l'écran en veille, rejouer l'allumage,
régler séparément le volume des effets et celui de l'ambiance — une nappe
synthétisée qui suit l'état de l'appareil.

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
| `content/apps.ts` | l'ordre des quinze icônes et la forme de la grille (5 × 3) |
| `content/tints.ts` | les couleurs des icônes et des bandeaux d'app |
| `app/globals.css` | les deux habillages de la dalle, en bas du fichier |
| `content/profil.ts`, `recherche.ts`, … | une app par fichier, quinze en tout |
| `content/types.ts` | les types, c'est-à-dire ce qui est permis |

## Deux langues

L'anglais est la langue principale, le français est le même site. **La langue
est le premier segment de l'adresse** — `/en/profil`, `/fr/profil` — et non un
réglage caché : chaque page se partage dans la langue où on l'a lue, les deux
versions sont pré-rendues et indexables, `<html lang>` dit vraiment ce que la
page affiche, et chaque page porte un lien `hreflang` vers son équivalent. La
racine `/` redirige vers `/en`. Le bouton **Langue** du menu HOME bascule de
l'une à l'autre sans quitter la page.

Un champ de texte de `/content` accepte quatre formes :

| Écriture | Ce que ça veut dire |
|---|---|
| `"Python"` | identique dans les deux langues : un nom propre, un chiffre |
| `duo("Back", "Retour")` | traduit |
| `fr("…")` | écrit en français, pas encore traduit |
| `todo("…")` | pas encore écrit du tout |

**Les deux manques se voient, et ne se ressemblent pas** : un `todo` s'affiche
en ambre « À compléter », un `fr` non traduit affiche quand même la phrase
française, précédée d'une pastille bleue « À traduire » et marquée `lang="fr"`
pour les lecteurs d'écran. Mieux vaut une phrase lisible signalée qu'une page
à trous : tu traduis au fil de l'eau, et le site dit où tu en es.

Les mots de l'interface — boutons, rappels, pastilles, jusqu'aux sérigraphies
gravées sur la coque — vivent dans `content/ui.ts`, où **les deux langues sont
obligatoires** : une interface à moitié traduite n'aurait pas de sens. Les
indications des « à compléter », elles, restent en français : elles te sont
adressées, pas au visiteur.

Chaque app est une liste de **sections typées**. Les génériques d'abord —
`intro`, `timeline`, `cards`, `gallery`, `figures`, `links`, `note`, `soon` —
puis sept qui reprennent chacune la grammaire d'une app du système :

| Section | À quoi ça ressemble | Qui s'en sert |
|---|---|---|
| `fiche` | la fiche d'identité : vignette, nom, puis des rubriques de lignes libellé / valeur | Profil, Contact, Recherche, Expériences |
| `barres` | le relevé d'activité : une barre par ligne, `valeur` sur `max`, et `affiche` au bout | Relevé, Athlétisme |
| `reglages` | les lignes de réglage : nom, explication, et soit un vrai interrupteur, soit où se trouve la commande | Réglages |
| `boutique` | la liste d'une boutique : vignette, nom, et à droite, là où va le prix, ce qu'on peut en faire | Code, Quant, Compétitions |
| `carnet` | les pages d'un carnet : numéro et date en marge, texte en regard | Maths, Notes, Recherche |
| `vitrine` | les socles d'une vitrine à trophées, dessinés **vides** tant que rien n'est obtenu | Vitrine |
| `etagere` | une tranche par ouvrage, dont la couleur dit où en est la lecture | Lectures |

Une app peut aussi porter `coque: "fiche"` : sa carte d'identité passe alors en
vis-à-vis du reste, comme les fiches du système. C'est le cas de Profil, de
Contact et de Recherche.

Deux de ces grammaires réagissent à ce qui n'est pas encore écrit. Un socle de
`vitrine` dont le titre est encore un `todo(...)` se dessine vide, cerclé de
pointillés : une vitrine sans rien dedans doit se voir comme telle, pas se
remplir de cadres. Et une `gallery` compte ses emplacements — « Album vide :
trois emplacements en attente d'une image » — pour que trois cadres vides ne
passent jamais pour trois photos.

`barres` sépare exprès ce qui trace la barre de ce qui s'écrit au bout : les
records d'athlétisme tracent l'allure moyenne, qui se compare d'une distance à
l'autre, et affichent le temps. Ajouter une ligne d'expérience
ou une fiche projet, c'est éditer un tableau. Ajouter une app, c'est créer un
fichier et l'ajouter à la liste de `content/apps.ts` : la route, la page et
l'icône suivent toutes seules.

### D'où vient une information

Chaque ligne de frise, chaque fiche et chaque chiffre peut porter un `statut` :

| Valeur | Ce que le site affiche | Ce que ça veut dire |
|---|---|---|
| `verifie` | Vérifié | vérifiable directement sur le site |
| `declare` | Déclaré | rapporté par toi, sans justificatif publié ici |
| `en-cours` | En cours | travail en cours, rien n'est publié |
| `prevu` | À venir | rien n'a encore eu lieu, l'entrée attend son contenu |

C'est la règle de fond du site : une note de concours que tu rapportes ne doit
jamais passer pour un relevé officiel, et une recherche en cours ne doit jamais
passer pour une publication. Les notes de la BCE 2026 et les records
d'athlétisme sont donc en `declare`.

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
| flèches, croix, sticks | déplacent la sélection |
| Entrée, bouton A, bouton + | ouvre l'app sélectionnée |
| Échap, bouton B, bouton − | revient à l'accueil |
| bouton HOME, touche H | ouvre et referme le menu HOME, par-dessus ce qui est à l'écran |
| manette : croix et stick | déplacent · A ouvre · B revient · X le son · Y et gâchettes les pages · guide le menu HOME |
| B, Échap, le menu HOME ouvert | le referment et reprennent où on en était |
| bouton X, bouton Son | coupe ou active les sons (coupés par défaut) |
| bouton Y | page suivante de l'accueil |
| bouton Veille | éteint la dalle ; un clic la rallume |
| n'importe quelle touche, un clic | saute le démarrage |
| souris sur la page | incline la manette, faiblement, et encore moins quand une app est ouverte |

Les boutons de la coque en volume sont cliquables : ils s'enfoncent et font
exactement ce que fait leur équivalent au clavier.

Le son n'est jamais joué sans une action explicite, et le choix est retenu
dans le navigateur. `prefers-reduced-motion` est respecté : plus de zoom ni de
glissement, seulement des fondus très courts.

## Comment c'est bâti, en bref

- **Next.js 16** en App Router, **TypeScript** strict, **Tailwind v4**,
  **Framer Motion**, **Three.js** via React Three Fiber.
- La coque est **modélisée**, pas dessinée, et toutes ses cotes sont en
  centimètres dans un seul fichier : déplacer un bouton, c'est changer un
  nombre.
- **La dalle n'est pas dans le canevas.** Elle reste dans le DOM et se pose
  par-dessus, inclinée du même angle. C'est ce qui garde les liens, le
  routeur, le clavier et les technologies d'assistance intacts.
- **Un seul état de console**, déduit de tous les morceaux, avec une table de
  transitions qui sert de garde : une commande absente de la table ne peut
  pas arriver.
- **Tout le contenu dans `/content`**, dans les deux langues, avec les trous
  visibles plutôt que meublés.

Le détail, et la raison de chaque choix, sont dans
[`docs/architecture.md`](./docs/architecture.md).


## Les tests

```bash
npm test
```

Playwright construit le site, le sert, et le pilote dans un vrai Chromium.
C'est la première fois que ce projet s'exécute dans un navigateur qui **dessine
vraiment** : le panneau dans lequel il a été construit ne délivre aucune image
d'animation et force « mouvement réduit ». La suite voit donc ce que je n'ai
jamais vu — la séquence d'allumage se jouer, les tuiles cascader, la boucle de
la manette tourner d'elle-même.

Soixante et onze tests, en deux formats d'écran : 1180 × 760 et un téléphone.

| Fichier | Ce qu'il tient |
|---|---|
| `routes.spec.ts` | la racine mène à l'anglais, les deux langues s'annoncent et se citent, les trente pages répondent, les quinze liens sont dans le HTML |
| `console.spec.ts` | l'allumage se joue et avale les commandes, le menu HOME garde le clavier, la veille bloque la navigation, l'écran de lancement s'intercale |
| `honnetete.spec.ts` | l'inventaire compte juste, les deux langues montrent autant de trous, la vitrine est vide, aucun texte ne se rend en `[object Object]` |
| `place-manette.spec.ts` | un jeton par app, l'app la plus écrite plus près du centre que la moins écrite, et une manette simulée qui déplace, ouvre et appelle le menu HOME |
| `visuel.spec.ts` | seize captures de référence |

### Ce que « comparaison visuelle » veut dire ici

**Rien n'est comparé avec une console du commerce.** Aucune capture d'un
système existant n'entre dans ce dépôt. `visuel.spec.ts` compare les écrans du
site **avec eux-mêmes**, tels qu'ils étaient à la dernière mise à jour des
références : il attrape le changement qu'on n'a pas voulu, celui qui se glisse
à côté de celui qu'on voulait. Pour accepter un changement voulu :

```bash
npm run test:visuel
```

On ne photographie que la dalle, pas la page : la coque en volume est rendue
par la carte graphique, donc ses pixels varient d'une machine à l'autre sans
que rien n'ait changé. L'heure, la date et la météo sont masquées — une
référence qui périme toutes les minutes ne sert à rien.

### Trois choses apprises en écrivant ces tests

- **Deux travailleurs, pas huit.** Chaque test ouvre un appareil complet avec
  son contexte WebGL. Mesuré : un test qui passe en 227 ms seul expire à huit
  en parallèle. Les échecs étaient des délais, pas des défauts.
- **On n'active pas un jeton de la place à la souris.** Déplacer le pointeur
  fait basculer la manette entière — c'est voulu —, donc tout ce que porte la
  dalle bouge, et Playwright refuse de cliquer une cible qui n'est pas
  immobile deux images de suite. Le test l'active au clavier, ce qui vérifie
  en prime que les jetons sont atteignables sans souris.
- **La touche qui saute l'allumage ne doit rien faire d'autre.** L'outillage
  appuyait sur Échap ; quand la séquence était déjà finie, Échap quittait
  l'app et les tests comptaient sur la mauvaise page. C'est Maj désormais.

## Documents

- [`docs/architecture.md`](./docs/architecture.md) — comment c'est bâti, et
  **pourquoi** : la raison de chaque choix, pour que personne ne la défasse
  en croyant simplifier.
- [`docs/mise-en-ligne.md`](./docs/mise-en-ligne.md) — la marche à suivre pour
  déployer, et ce qui vaut mieux être écrit avant d'appuyer.
- [`docs/banc-dessai.md`](./docs/banc-dessai.md) — ce qui a été regardé avant
  de coder, et ce qui en a été repris.
- [`docs/assets.md`](./docs/assets.md) — le registre des ressources. Règle
  courte : aucune ressource extraite d'une console du commerce n'entre dans
  ce dépôt.

## Mettre en ligne

**Rien n'est déployé**, et rien ne le sera sans l'accord de Sammy.

Le projet se déploie sur Vercel sans configuration : il n'y a **aucune
variable d'environnement à poser**, parce que rien n'appelle de service qui
demande une clé. La marche à suivre, ce qu'il reste à faire côté compte
GitHub et Vercel, et ce qu'il vaut mieux écrire avant d'appuyer, sont dans
[`docs/mise-en-ligne.md`](./docs/mise-en-ligne.md).

Le site publie un `robots.txt` et un `sitemap.xml` construits depuis
`/content` : l'accueil, les quinze apps et les textes longs, dans les deux
langues, chacun déclarant son équivalent par `hreflang`. Ajouter une app ou
un texte les met à jour sans qu'on y pense.
