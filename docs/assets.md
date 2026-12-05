# Registre des ressources

## Règle

**Aucune ressource extraite d'une console du commerce n'est utilisée, ni
téléchargée, ni redistribuée dans ce dépôt.** Cela vaut pour les modèles 3D
de manette trouvés sur les plateformes de modèles, pour les images
d'interface et pour les sons du système, y compris ceux cités dans le brief.
Ces fichiers sont des extractions d'une œuvre protégée : les republier ferait
du site une contrefaçon, quelle que soit la licence affichée par le site qui
les héberge.

Le site est un projet indépendant, sans affiliation avec Nintendo, et ne
porte aucune marque, aucun logo et aucun nom de produit qui ne soit le sien.

## Ce que contient le dépôt

| Ressource | Origine | Licence | Où |
|---|---|---|---|
| Coque en volume | Modélisée ici, géométrie par géométrie | Projet | `components/device/three/` |
| Coque plate | Dessinée ici, en CSS et SVG | Projet | `components/device/GamePadPlat.tsx` |
| Éclairage de la scène | Cinq panneaux construits dans la scène | Projet | `components/device/three/SceneManette.tsx` |
| 24 glyphes d'icônes | Dessinés ici, grille 48 × 48 | Projet | `components/home/IconArt.tsx` |
| 9 pictogrammes météo | Dessinés ici | Projet | `components/home/IconArt.tsx` |
| Fond du menu | Dégradés CSS et SVG | Projet | `components/device/Wallpaper.tsx` |
| Bips de l'interface | Synthétisés à la volée (WebAudio) | Projet | `lib/sound.ts` |
| Image de partage | Générée à la construction (`next/og`) | Projet | `app/[locale]/opengraph-image.tsx` |
| Ambiance sonore | Synthétisée à la volée (WebAudio) | Projet | `lib/sound.ts` |
| Réverbération | Fabriquée ici, bruit à décroissance | Projet | `lib/sound.ts` |
| Textes longs | Écrits ici, en MDX | Projet | `content/textes/` |
| Geist, Geist Mono | Vercel, via `next/font` | SIL OFL 1.1 | `app/[locale]/layout.tsx` |
| Données météo | Open-Meteo, API publique sans clé | CC BY 4.0 | `lib/weather.ts` |
| KaTeX | Khan Academy, composition des formules | MIT | `components/ui/Formule.tsx` |

**Aucune police de KaTeX n'est chargée.** KaTeX sait produire deux sorties :
du HTML, mieux composé mais qui réclame sa feuille de style et vingt-trois
fichiers de police, et du MathML, que le navigateur compose avec ses propres
polices. C'est le MathML qui est utilisé ici. Rien à télécharger, rien à
redistribuer, et les technologies d'assistance lisent les formules comme des
mathématiques.

Aucun fichier binaire d'image, de modèle ou de son n'est versionné à ce jour,
et la coque en volume n'en charge aucun à l'exécution : ni fichier `.glb`, ni
texture, ni image d'environnement HDR. Les bibliothèques `three`,
`@react-three/fiber` et `@react-three/drei` sont du code sous licence MIT, pas
des ressources.

## Si une ressource externe est ajoutée un jour

Elle n'entre dans le dépôt qu'avec, dans ce tableau : son nom, son URL
d'origine, son auteur, sa licence exacte, l'attribution exigée, l'endroit où
elle sert, et le droit de redistribution. Aucune ressource payante n'est
achetée sans l'accord explicite de Sammy.
