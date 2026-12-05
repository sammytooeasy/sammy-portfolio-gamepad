# Mettre le site en ligne

Le site est prêt à être déployé. **Rien n'a été déployé**, et rien ne le sera
sans ton accord explicite — c'est la règle posée au début du projet.

Ce document dit ce qui est fait, ce que je ne peux pas faire à ta place, et
dans quel ordre s'y prendre.

---

## 1. Ce que j'ai vérifié

| Point | État |
|---|---|
| `next build` | passe, 38 routes pré-rendues |
| `tsc --noEmit`, `eslint` | propres |
| Suite Playwright | 85 tests passent, deux formats d'écran |
| Secrets, clés, jetons dans le dépôt | aucun |
| Fichiers `.env` suivis par git | aucun |
| Chemins de ta machine dans le code | aucun |
| Traces de débogage (`console.log`) | aucune |
| Données personnelles | ton nom et ton GitHub public, que tu m'as donnés. Rien d'autre |
| `robots.txt`, `sitemap.xml` | créés, 34 entrées, avec les équivalents de langue |
| Métadonnées par page | titre, description, canonique et `hreflang`, dans les deux langues |
| Image de partage | générée à la construction, une par langue |

**Aucune ressource d'une console du commerce n'est dans ce dépôt.** Le détail
est dans [`assets.md`](./assets.md).

---

## 2. Ce que je ne peux pas faire à ta place

Trois choses, et elles demandent toutes un compte qui est le tien.

### Un dépôt GitHub

Le projet est un dépôt git local, sur la branche `master`, sans dépôt distant.
Vercel se branche sur GitHub : il faut donc y pousser le code.

```bash
gh repo create sammy-gamepad --private --source=. --push
```

Ou, sans l'outil `gh` : crée le dépôt sur github.com, puis

```bash
git remote add origin https://github.com/sammytooeasy/sammy-gamepad.git
git push -u origin master
```

**Privé ou public, à toi de voir.** Privé marche très bien avec Vercel, et
c'est ce que je ferais tant que le contenu est à moitié écrit.

### Un compte Vercel, et l'import du dépôt

Sur [vercel.com](https://vercel.com), « Add New → Project », choisis le dépôt.
Vercel reconnaît Next.js tout seul : **aucun réglage à changer**, pas de
commande de construction à écrire, pas de variable d'environnement à poser.

### Un domaine, si tu en veux un

Sans rien faire, le site sera sur `quelque-chose.vercel.app`. C'est
parfaitement utilisable. Un domaine à toi — `sammytouil.fr`, par exemple — se
règle dans Vercel après coup, et ne change rien au code.

---

## 3. Variables d'environnement

**Aucune n'est nécessaire.** C'est voulu : la météo passe par Open-Meteo, qui
n'a pas de clé, et rien d'autre n'appelle de service extérieur.

Une seule est facultative :

| Variable | Quand |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | seulement si le site vit à une adresse que Vercel ne connaît pas — derrière un proxy, par exemple. Sinon, laisse vide : Vercel donne la bonne adresse tout seul |

---

## 4. Avant d'appuyer, lis ça

Le site est fini ; **le contenu ne l'est pas**. Il reste 96 champs
« à compléter », affichés en ambre, et trois adresses vides : ton e-mail, ton
LinkedIn et ton CV.

Mis en ligne tel quel, quelqu'un verra un appareil très abouti et beaucoup de
trous. Ce n'est pas un défaut — c'est le choix que tu as posé au début, ne
rien inventer —, mais c'est une impression.

**Mon conseil :** remplis d'abord les trois apps qu'on lit en premier.

1. **Profil** — ta ville, les deux lignes de parcours.
2. **Contact** — l'e-mail que tu veux rendre public, ton LinkedIn.
3. **Recherche** — la question de recherche, en deux phrases.

Ça fait une petite dizaine de champs, tous dans `/content`, et le site passe
de « démonstration technique » à « portfolio ». Le reste peut se remplir
ensuite, site déjà en ligne : chaque modification de `/content` se redéploie
toute seule au `git push`.

Et si tu écris en français sans traduire tout de suite, utilise `fr("…")` au
lieu de `duo(…)` : le texte s'affichera, marqué « à traduire », au lieu de
manquer.

---

## 5. Après la mise en ligne

- **Vérifie la page en vrai sur un téléphone.** Le site a été testé en 375 ×
  812, mais un vrai téléphone a un vrai doigt.
- **Écoute le son.** Il est coupé par défaut ; active-le dans Réglages. Les
  fréquences de l'ambiance ont été choisies à la lecture, pas à l'oreille :
  je n'ai jamais pu les entendre. Si la nappe est trop présente, le curseur
  est là, et les constantes sont en haut de `lib/sound.ts`.
- **Branche une manette**, si tu en as une. Le mappage est testé, le confort
  ne l'est pas.
- **Regarde le démarrage**, pour la même raison : je ne l'ai jamais vu jouer
  ailleurs que dans la suite de tests.
