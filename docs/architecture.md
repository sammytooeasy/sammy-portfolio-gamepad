# Comment c'est bâti

Les choix d'architecture, et surtout **pourquoi** : ce document garde la
raison de chaque décision, pour que personne — moi compris, dans six mois —
ne la défasse en croyant simplifier.

Pour écrire du contenu, c'est le [README](../README.md) qu'il faut. Ce
document-ci est pour qui veut toucher au code.


- **Next.js 16** en App Router, **TypeScript** strict, **Tailwind v4**,
  **Framer Motion**, **Three.js** via React Three Fiber et drei.
- La coque est **modélisée**, pas dessinée : `components/device/three/`. Toutes
  les cotes sont dans `mesures.ts`, en centimètres, et chaque pièce s'y réfère —
  déplacer un bouton, c'est changer un nombre. Aucun modèle n'est téléchargé ;
  l'éclairage non plus, ce sont cinq panneaux lumineux construits dans la scène.
- **La dalle n'est pas dans le canevas.** Elle reste dans le DOM de la page et
  se pose par-dessus, inclinée du même angle que la coque. C'est ce qui garde
  les liens, le routeur, le clavier et les technologies d'assistance intacts :
  une interface rendue dans une racine React détachée les perdrait tous. Un
  seul calcul d'angle sert aux deux, donc ils ne peuvent pas se désaligner.
- Le placement de la dalle se **déduit de la caméra** (`CAMERA` dans
  `mesures.ts`) : reculer la caméra déplace la dalle avec elle, sans retoucher
  un seul pourcentage à la main.
- **Trois dimensions seulement quand ça a du sens** : à partir de 768 px et si
  le navigateur a du WebGL. En portrait et sans WebGL, c'est la coquille plate
  de `GamePadPlat.tsx` — même dalle, même contenu. Three.js est chargé à la
  demande et n'est jamais rendu côté serveur, donc il ne pèse pas sur le
  premier affichage.
- Le canevas est en **rendu à la demande** : il ne dessine que pendant le
  balancement, et s'arrête dès que la page est au repos.
- **Les formules s'écrivent entre dollars**, partout dans /content :
  `$\lambda^k$` en ligne, `$$ … $$` en bloc. Elles marchent donc dans une
  intro, une ligne de fiche, une page de carnet, sans que /content ait à
  connaître un type de plus. KaTeX compose en **MathML**, pas en HTML : le
  navigateur s'en charge avec ses propres polices, donc pas de feuille de
  style ni de vingt-trois fichiers de police à embarquer, et les lecteurs
  d'écran lisent des mathématiques au lieu d'ânonner des lettres.
- **KaTeX n'est chargé que par les pages qui en ont une.** Il pèse plus de
  deux cent cinquante kilo-octets et la plupart des pages n'ont pas une
  formule. Le rendu serveur reste entier — le MathML est dans le HTML servi —
  et le paquet n'est récupéré que pour reprendre la main sur une page qui en
  contient. Vérifié par un test.
- **Les textes longs sont des `.mdx`** (`content/textes/`), un par langue, avec
  un registre qui ne contient que leurs métadonnées — titre, résumé, date, app.
  Cette séparation n'est pas cosmétique : elle permet à la suite de tests, qui
  tourne dans Node et ne compile pas le MDX, de lire le registre, et à une app
  de lister ses textes sans embarquer leur contenu. Chaque texte a son adresse,
  `/en/notes/mon-texte`, et le bouton B y ramène à l'app, pas à l'accueil.
- **Une manette physique pilote le site** (`lib/manette.ts`). L'API Gamepad ne
  prévient de rien : elle ne donne qu'un instantané qu'il faut relire soi-même,
  image par image. Toute la difficulté est là. Les boutons n'ont pas de fronts
  — un bouton tenu est « enfoncé » à chaque image, et ouvrir une app soixante
  fois par seconde n'est pas ce qu'on veut —, et le stick n'a même pas de
  boutons, il a une position. On lui fabrique donc des fronts avec un seuil et
  une hystérésis (0,55 pour déclencher, 0,35 pour relâcher, sinon la main qui
  tremble produit vingt déplacements), et maintenu il répète comme une touche :
  une fois, une pause de 400 ms, puis toutes les 150 ms.
- **Elle ne contourne rien** : elle tire sur les mêmes actions que le clavier
  et que les boutons de la coque, donc la machine à états la garde comme le
  reste. Elle ne peut pas faire ce que le clavier ne pourrait pas.
- **Les boutons de la coque s'enfoncent avec les vrais** : A, B, X, Y et la
  croix suivent ce qui est tenu sur la manette. C'est le même appareil des deux
  côtés.
- La boucle ne tourne **que lorsqu'une manette est branchée** : sans ça, elle
  réveillerait le navigateur soixante fois par seconde pour ne rien lire. Et le
  menu HOME dit quelle manette est détectée, ou qu'il n'y en a pas.
- **Le moteur sonore** (`lib/sound.ts`) est entièrement synthétisé : aucun
  fichier audio, donc rien d'emprunté à personne et rien à télécharger. La
  réverbération elle-même est fabriquée à partir de bruit qui décroît, ce qui
  pose les bips dans une pièce au lieu de les coller à l'oreille. Trois bus —
  effets, ambiance, maître —, et les deux premiers ont leur volume, réglable
  dans Réglages et retenu dans le navigateur.
- **L'ambiance suit l'appareil** (`lib/ambiance.ts`) : une nappe de quatre voix
  légèrement désaccordées dans un filtre qui respire, sans mélodie ni boucle,
  et de loin en loin une note cristalline à un intervalle tiré au hasard — donc
  jamais en rythme, donc jamais une boucle qu'on reconnaît. Son niveau est
  déduit de l'état de la console : plein sur le menu et sur la place, à moitié
  dans une app où l'on lit, muet en veille et pendant l'allumage.
- Le son reste **coupé par défaut** et ne démarre jamais sans un geste : c'est
  ce que les navigateurs exigent, et c'est de toute façon la politesse.
- **Il n'y a pas de notifications.** Le brief en demandait ; le site n'a rien
  à notifier — ni message, ni téléchargement, ni visiteur. Un son d'alerte sans
  alerte serait un décor sonore.
- **La place** (`components/home/Place.tsx`) est une carte de ce qui est
  écrit. Une console affichait là une foule de personnages portant ce que les
  joueurs disaient de chaque jeu ; ici il n'y a ni joueurs ni foule, et en
  inventer serait fabriquer une activité qui n'existe pas. La place est donc
  peuplée par le contenu lui-même : un jeton par app, et **sa distance au
  centre est la part de l'app qui est réellement écrite**. Les apps nourries
  viennent devant, grandes et vives ; celles qui n'ont encore que des
  « à compléter » dérivent au bord, pâles et petites. C'est la seule vue du
  site qui montre son propre avancement d'un coup d'œil, et elle ne peut pas
  mentir : `remplissage()` compte les champs de /content — un `duo` ou un `fr`
  est écrit, un `todo` ne l'est pas —, elle ne les décrit pas.
- La place donne enfin un écran au bloc `tv` de chaque app, écrit depuis le
  début dans /content et que rien n'affichait : la bulle du jeton survolé
  porte son titre, sa phrase, et le compte écrit / à écrire.
- Les quinze jetons sont posés à **l'angle d'or**, comme les graines d'un
  tournesol : ils ne se superposent pas et ne forment aucune rangée visible,
  sans qu'on écrive quinze positions à la main. L'anneau s'étire dans le sens
  le plus long de la dalle — X en paysage, Y en portrait — pour la remplir au
  lieu d'y tracer un cercle perdu au milieu.
- **Un seul état** (`lib/console.ts`). L'appareil avait quatre morceaux d'état
  indépendants — l'étape du démarrage, la veille, le menu HOME, le lancement —
  et l'écran s'en sortait par des `z-index` : chaque voile décidait seul de se
  montrer, et c'est l'empilement qui tranchait. Ça cassait dès qu'on appuyait
  sur Veille pendant l'allumage : l'appareil s'endormait **sous** le voile, et
  on ne le découvrait qu'à la fin de la séquence. Désormais un seul état, calculé
  à partir des morceaux, avec la priorité écrite une fois : l'allumage passe
  avant tout, puis la veille, puis le menu HOME, puis le lancement, puis l'app
  ou le menu. Les voiles ne décident plus rien, ils s'affichent dans l'état qui
  est le leur. L'état courant est posé sur la dalle en `data-etat`.
- **Onze états**, pas quinze : `eteint`, `eveil`, `marque`, `controles`, `salut`
  pour l'allumage ; `menu`, `place`, `lancement`, `app` pour l'usage ; `home`
  et `veille` par-dessus. Je n'en ai pas inventé pour arriver à un compte rond —
  un état qu'aucune commande n'atteint serait une décoration.
- **La table des transitions est une garde, pas un commentaire.** Chaque
  commande — dormir, HOME, ouvrir, naviguer — consulte `permis()` avant d'agir,
  donc une transition absente de la table ne peut pas arriver : le bouton
  Veille ne répond pas pendant l'allumage, les flèches ne déplacent pas un
  curseur invisible pendant la veille, et on ne lance pas une seconde app
  pendant qu'une première arrive.
- **Le démarrage** (`lib/demarrage.ts`, `components/device/Demarrage.tsx`) est
  une machine à états de cinq pas — éteint, éveil, marque, contrôles, salut —
  tenue hors de React pour trois raisons : le rendu serveur et le premier rendu
  client partent du même pas, donc l'hydratation ne diverge pas ; le voile est
  déjà dans le HTML, donc aucune image du menu ne passe avant lui ; et les
  minuteurs appartiennent au document, donc passer du volume au plat en cours
  de route ne relance rien. Il se joue **une fois par onglet**, n'importe
  quelle touche le saute, un lien direct vers une app n'en montre que le début,
  et `prefers-reduced-motion` l'annule entièrement — imposer deux secondes
  d'animation est exactement ce que ce réglage refuse. Réglages le rejoue.
- **Les lignes du démarrage sont de vraies lectures**, prises à l'instant où
  elles s'affichent : mode de rendu, taille de la fenêtre, état du son, nombre
  d'apps, et le compte des `todo(...)` restants dans `/content`. Un diagnostic
  inventé ne serait qu'un décor ; celui-ci dit aussi ce qui manque au site.
- Le menu **attend la fin du démarrage** pour se mettre en place : la cascade
  des tuiles est la première chose qu'on voit quand le voile se lève, pas
  quelque chose qui s'est déjà joué derrière lui.
- **L'écran de lancement** (`components/device/Lancement.tsx`) s'intercale
  entre l'icône et l'app : la couleur de l'app jaillit de sa tuile — la même
  mesure que celle du zoom d'ouverture —, la remplit, porte son nom, puis
  s'efface. Il ne meuble pas : il **couvre la navigation vers l'app** et s'en
  va dès qu'elle est arrivée, pas au bout d'un compte à rebours décidé
  d'avance. Un minimum de 460 ms l'empêche de clignoter quand la route est
  déjà en cache, un plafond de 2,2 s l'empêche de bloquer la dalle si la
  navigation se perd, et sa barre est **indéterminée** exprès : elle dit que ça
  travaille, elle ne prétend pas connaître un pourcentage qu'elle n'a pas.
  Sous `prefers-reduced-motion` elle ne se joue pas : il n'y a plus rien à
  couvrir en douceur, on va droit à l'app.
- **Le menu HOME** (`components/device/MenuHome.tsx`) se pose par-dessus ce
  qui est à l'écran, comme sur une console : il nomme l'app ouverte, dit depuis
  combien de temps elle l'est, donne les quatre commandes rapides — toutes
  réelles — et rappelle les apps déjà ouvertes dans cet onglet. C'est une vraie
  boîte de dialogue modale : le focus y entre à l'ouverture, la tabulation
  tourne dedans, et il revient d'où il venait à la fermeture. Il ne prétend pas
  suspendre l'app : une page web ne se suspend pas, et le menu l'écrit plutôt
  que de laisser croire le contraire.
- La durée d'ouverture et la liste des apps récentes sont relevées à la
  première image et à chaque ouverture. Le bouton retour du navigateur n'y
  passe pas : c'est noté dans le code, à reprendre le jour où ce suivi vivra
  dans un dépôt externe comme le son et le démarrage.
- Une app ouverte a le châssis d'un logiciel de console, pas d'une page web :
  bandeau à la couleur de l'app avec le gros bouton **B Retour** à gauche, et
  barre de rappel des boutons en bas avec l'heure. Les rappels ne listent que
  des commandes qui marchent vraiment une fois l'app ouverte.
- Aucun bouton décoratif : dans Réglages, le son est un vrai interrupteur, et
  les lignes dont la commande est ailleurs affichent où elle se trouve au lieu
  d'une bascule morte. Dans la boutique, la mention de droite — là où une
  boutique met le prix — dit ce qu'on peut faire aujourd'hui (« Ouvrir »,
  « En cours », « Simulation », « Sans classement ») et n'est un lien que
  quand il y en a un.
- **Chaque app a la grammaire de son genre**, pas une mise en page générique :
  Recherche est la fiche d'un document, Maths et Notes sont des carnets, Code
  et Quant des boutiques, Vitrine une vitrine, Lectures une étagère, Album une
  pellicule. C'est ce qui rend une app reconnaissable avant d'être lue.
- La coquille (`components/device/DeviceShell.tsx`) ne se remonte jamais d'une
  page à l'autre : la dalle garde son état et l'ouverture peut s'animer depuis
  l'icône.
- Sur grand écran, chaque pièce de la coque est posée en pourcentage dans une
  boîte au ratio 1,9 : la manette garde exactement les mêmes proportions quelle
  que soit la taille de la fenêtre.
- Le menu ne porte aucune couleur en dur : il lit des variables `--menu-…`
  posées par l'habillage actif sur la dalle. Deux existent, **nuit** (celui
  affiché) et **vitrine**, le même menu en clair ; `?piste=vitrine` dans
  l'adresse bascule de l'un à l'autre.
- La grille vient de `COLONNES` et `LIGNES` dans `content/apps.ts` : la mise en
  page comme le déplacement du curseur en découlent, il n'y a pas deux
  endroits à changer.
- L'app ouverte se **déduit de l'URL**, jamais d'un état parallèle, donc le
  bouton retour du navigateur fait ce qu'on attend et chaque page est
  pré-rendue.
- La géométrie est bornée par la hauteur disponible (coque au ratio 1,9, dalle
  au ratio 16/9) pour que l'appareil tienne dans la fenêtre sans défilement.
- En portrait, la dalle prend tout l'écran et les commandes se rangent dans une
  barre discrète en bas. C'est la **même** dalle : rien n'est dupliqué dans le
  DOM.
- Les animations du menu — cascade des tuiles, bulle du nom, glissement des
  pages, ouverture en zoom depuis l'icône, dérive du fond — ne touchent que
  l'opacité et la transformation : rien n'est remis en page pendant qu'elles
  jouent. `MotionConfig reducedMotion="user"` les coupe dès que le système le
  demande, sans changer ce qui est rendu.
- La météo vient d'**Open-Meteo**, sans clé ni compte.
