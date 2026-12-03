# Banc d'essai

Ce que j'ai regardé avant de coder, et ce que j'en retiens. Phase 2 du brief
SammyOS.

## 1. bradfo.me — le portfolio comme système d'exploitation

Visité le 3 décembre 2026, au navigateur, pas en lecture de code source.

Ce que fait le site : un iPhone au centre d'un fond très clair, le nom du
propriétaire en géant et très pâle derrière, une grille d'icônes, un widget
météo, un dock de quatre liens, une barre de recherche.

**Le principe que mon site ratait, et qui change tout :** chaque app n'est pas
une « page de portfolio avec un thème ». C'est une **imitation fidèle de
l'app système correspondante**. Contacts affiche une fiche de contact iOS :
photo ronde, rubriques `PERSONAL INFO`, `EDUCATION`, `SOCIALS`, lignes
grises à puces colorées. On reconnaît l'app avant de lire le contenu.

Conséquence pour SammyOS : chaque app doit emprunter la grammaire visuelle
d'une app système de la console — le relevé d'activité et ses barres, le
créateur d'avatar, l'album, la boutique, les réglages — et non une mise en
page de fiches générique. C'est le chantier principal qui reste.

Autres relevés : les apps ont chacune leur URL ; l'appareil ne se remonte
jamais ; le fond du site est clair et l'écran sombre ; le dock est hors de la
grille.

## 2. adam-a-dumont.vercel.app — le portfolio comme territoire

Visité le 3 décembre 2026.

Un canevas sombre, infini, qu'on attrape à la souris. Dessus : des polaroïds
inclinés, des badges, des drapeaux, des autocollants de technologies, des
mots-slogans. Au centre, une carte façon terminal avec un pagineur « 1 / 10 »
et deux boutons, « My story » et « Resume ». En bas, un bouton « Overview »
qui dézoome sur l'ensemble, et un bouton de son dans le coin.

Ce que j'en retiens :

- Le fond n'est pas un décor, c'est le contenu. Chaque objet est un vrai
  souvenir, incliné à la main, pas une forme abstraite.
- Une carte centrale sert de colonne vertébrale narrative : on peut tout
  comprendre sans explorer, l'exploration est un bonus.
- « Overview » est indispensable : sans lui on se perd dans un canevas
  infini.
- Le son est coupé par défaut et se rallume d'un bouton visible.

C'est le modèle direct de la place du §8 du brief. Elle n'est pas commencée.

## 3. Portfolios académiques

Les douze adresses de la liste du brief n'ont pas été ouvertes une par une :
elles servent de modèle d'organisation du contenu, pas de modèle visuel, et
le contenu de Sammy est pour l'instant presque entièrement à écrire. Ce qui
est déjà appliqué, et qui vient de la convention de ces sites :

- le statut de publication est affiché, jamais sous-entendu ;
- participation, classement et distinction sont trois choses distinctes ;
- les notes et les temps rapportés par l'auteur sont signalés comme tels.

C'est ce que fait la pastille de provenance (`statut` dans `/content`).

## 4. La console

Les deux photographies fournies par Sammy — la manette de face, et une
capture du menu — ont servi de référence unique. Les dépôts d'assets extraits
du système (modèles, sons, images d'interface) n'ont pas été utilisés : voir
`docs/assets.md`.

Ce qui en a été repris, de la capture du menu : grille de cinq colonnes sur
trois lignes, cadre de verre plus haut que large avec deux bandes, nom et
« Start » qui n'apparaissent que sur la tuile sélectionnée, bulle au-dessus,
vignette du propriétaire dans le coin, points de page au centre, grande
flèche translucide au bord, pastilles du dock posées à même le fond, bouton
rond en bas à droite.

De la console encore, mais pas de la capture : la **séquence d'allumage**. Une
console affiche une mention légale avant de rendre la main ; ici c'est à cet
endroit, et seulement là, que le site dit ce qu'il est — un projet indépendant,
sans affiliation, dont l'interface est dessinée ici. Le reste de la séquence a
été écrit contre le modèle plutôt qu'avec lui : là où une console affiche un
diagnostic décoratif, celle-ci relit vraiment ce dont elle dispose et annonce
combien de champs de `/content` restent à écrire.

Ce qui n'en a pas encore été repris : le menu HOME en surimpression, les
écrans de lancement d'app, la place animée, et l'ambiance sonore.
