"use client";

import { useMemo, useState, type ReactNode } from "react";
import { profile } from "@/content/profile";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import { AVANT, COQUE, DALLE, PIECES, rapport, rectangleArrondi, textureTexte } from "./mesures";

/* ------------------------------------------------------------- matières */

const plastique = {
  color: "#f6f7f9",
  roughness: 0.26,
  metalness: 0,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
} as const;

const plastiqueGris = {
  color: "#ccd2db",
  roughness: 0.34,
  metalness: 0,
  clearcoat: 0.8,
  clearcoatRoughness: 0.22,
} as const;

const plastiqueSombre = {
  color: "#23262c",
  roughness: 0.45,
  metalness: 0.1,
  clearcoat: 0.9,
  clearcoatRoughness: 0.18,
} as const;

const metalBrosse = {
  color: "#c9cdd5",
  roughness: 0.32,
  metalness: 0.75,
} as const;

/* ------------------------------------------------------------- poussoir */

/**
 * Un bouton qu'on peut vraiment presser : il s'enfonce tant que le doigt est
 * dessus, et déclenche son action au relâchement. Le curseur passe en main
 * au survol, pour qu'on voie que la pièce est vivante.
 */
function Poussoir({
  enfoncement = 0.07,
  action,
  children,
}: {
  enfoncement?: number;
  action?: () => void;
  children: ReactNode;
}) {
  const [presse, setPresse] = useState(false);

  const survol = (actif: boolean) => {
    if (typeof document !== "undefined") {
      document.body.style.cursor = actif && action ? "pointer" : "";
    }
  };

  return (
    <group
      position-z={presse ? -enfoncement : 0}
      onPointerOver={(e) => {
        e.stopPropagation();
        survol(true);
      }}
      onPointerOut={() => {
        setPresse(false);
        survol(false);
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        setPresse(true);
      }}
      onPointerUp={(e) => {
        e.stopPropagation();
        setPresse(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        action?.();
      }}
    >
      {children}
    </group>
  );
}

/* ------------------------------------------------------------- gravures */

/** Un texte sérigraphié, posé à plat sur le plastique. */
function Gravure({
  texte,
  position,
  hauteur = 0.34,
  couleur = "#b4bac4",
  suivi = 0,
}: {
  texte: string;
  position: [number, number, number];
  hauteur?: number;
  couleur?: string;
  suivi?: number;
}) {
  const texture = useMemo(
    () => textureTexte(texte, { couleur, suivi }),
    [texte, couleur, suivi],
  );
  if (!texture) return null;

  return (
    <mesh position={position}>
      <planeGeometry args={[hauteur * rapport(texture), hauteur]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/* ---------------------------------------------------------------- pièces */

function Corps() {
  const forme = useMemo(
    () => rectangleArrondi(COQUE.largeur, COQUE.hauteur, COQUE.rayon),
    [],
  );
  const dos = useMemo(
    () => rectangleArrondi(COQUE.largeur - 1.6, COQUE.hauteur - 0.9, COQUE.rayon - 0.4),
    [],
  );

  return (
    <group>
      <mesh position-z={-COQUE.epaisseur / 2} castShadow receiveShadow>
        <extrudeGeometry
          args={[
            forme,
            {
              depth: COQUE.epaisseur,
              bevelEnabled: true,
              bevelThickness: COQUE.biseau,
              bevelSize: COQUE.biseau,
              bevelSegments: 6,
              curveSegments: 28,
            },
          ]}
        />
        <meshPhysicalMaterial {...plastique} />
      </mesh>

      {/* La bosse arrière : elle n'apparaît qu'au mouvement, mais c'est elle
          qui donne son épaisseur à la silhouette. */}
      <mesh position-z={-COQUE.epaisseur - 0.9} castShadow>
        <extrudeGeometry
          args={[
            dos,
            {
              depth: 0.9,
              bevelEnabled: true,
              bevelThickness: 0.5,
              bevelSize: 0.5,
              bevelSegments: 5,
              curveSegments: 24,
            },
          ]}
        />
        <meshPhysicalMaterial {...plastique} />
      </mesh>
    </group>
  );
}

function CadreDalle() {
  const lisere = useMemo(
    () =>
      rectangleArrondi(
        DALLE.largeur + 2 * (DALLE.cadreMarge + DALLE.lisereMarge),
        DALLE.hauteur + 2 * (DALLE.cadreMarge + DALLE.lisereMarge),
        0.6,
      ),
    [],
  );
  const cadre = useMemo(
    () =>
      rectangleArrondi(
        DALLE.largeur + 2 * DALLE.cadreMarge,
        DALLE.hauteur + 2 * DALLE.cadreMarge,
        0.42,
      ),
    [],
  );

  return (
    <group position={[0, DALLE.centreY, 0]}>
      <mesh position-z={AVANT - 0.02}>
        <shapeGeometry args={[lisere]} />
        <meshPhysicalMaterial {...metalBrosse} />
      </mesh>
      <mesh position-z={AVANT - 0.01}>
        <shapeGeometry args={[cadre]} />
        <meshPhysicalMaterial {...plastiqueSombre} />
      </mesh>
    </group>
  );
}

function Stick({ cote }: { cote: 1 | -1 }) {
  const { deplacer } = useNavigation();
  const { x, y, rayon } = PIECES.stick;

  return (
    <group position={[cote * x, y, AVANT]}>
      {/* Le logement creusé dans la coque. */}
      <mesh position-z={0.006}>
        <circleGeometry args={[rayon, 48]} />
        <meshPhysicalMaterial color="#c0c7d2" roughness={0.5} />
      </mesh>

      {/* Le capuchon. Un clic au bord déplace la sélection de ce côté. */}
      <Poussoir enfoncement={0.05} action={() => deplacer(cote === 1 ? "droite" : "gauche")}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position-z={0.16} castShadow>
          <cylinderGeometry args={[rayon * 0.72, rayon * 0.78, 0.34, 48]} />
          <meshPhysicalMaterial {...plastique} />
        </mesh>
        <mesh position-z={0.33}>
          <circleGeometry args={[rayon * 0.5, 40]} />
          <meshPhysicalMaterial {...plastique} roughness={0.5} />
        </mesh>
      </Poussoir>
    </group>
  );
}

function Croix() {
  const { deplacer } = useNavigation();
  const { x, y, branche, largeurBranche } = PIECES.croix;
  const demi = branche / 2;

  const branches = [
    { nom: "haut" as const, position: [0, demi * 0.52, 0] as const, taille: [largeurBranche, demi] },
    { nom: "bas" as const, position: [0, -demi * 0.52, 0] as const, taille: [largeurBranche, demi] },
    { nom: "gauche" as const, position: [-demi * 0.52, 0, 0] as const, taille: [demi, largeurBranche] },
    { nom: "droite" as const, position: [demi * 0.52, 0, 0] as const, taille: [demi, largeurBranche] },
  ];

  return (
    <group position={[x, y, AVANT]}>
      {branches.map((b) => (
        <Poussoir key={b.nom} action={() => deplacer(b.nom)}>
          <mesh position={[b.position[0], b.position[1], 0.15]} castShadow>
            <boxGeometry args={[b.taille[0], b.taille[1], 0.3]} />
            <meshPhysicalMaterial {...plastiqueGris} clearcoat={1} roughness={0.3} />
          </mesh>
        </Poussoir>
      ))}

      {/* Le moyeu, qui réunit les quatre branches. */}
      <mesh position-z={0.15}>
        <boxGeometry args={[largeurBranche, largeurBranche, 0.3]} />
        <meshPhysicalMaterial {...plastiqueGris} clearcoat={1} roughness={0.3} />
      </mesh>
    </group>
  );
}

function BoutonsAction() {
  const { valider, retour, accueil, slugOuvert, basculerSon, allerPage, page } = useNavigation();
  const { x, y, ecart, rayon } = PIECES.action;

  const boutons = [
    { nom: "X", dx: 0, dy: ecart, action: basculerSon, aide: "Son" },
    { nom: "Y", dx: -ecart, dy: 0, action: () => allerPage(page + 1), aide: "Page suivante" },
    { nom: "A", dx: ecart, dy: 0, action: valider, aide: "Ouvrir" },
    { nom: "B", dx: 0, dy: -ecart, action: () => (slugOuvert ? retour() : accueil()), aide: "Retour" },
  ];

  return (
    <group position={[x, y, AVANT]}>
      {boutons.map((b) => (
        <group key={b.nom} position={[b.dx, b.dy, 0]}>
          {/* Le trou dans la coque. */}
          <mesh position-z={0.006}>
            <circleGeometry args={[rayon * 1.14, 36]} />
            <meshPhysicalMaterial color="#c5ccd6" roughness={0.5} />
          </mesh>
          <Poussoir action={b.action}>
            <mesh rotation={[Math.PI / 2, 0, 0]} position-z={0.09} castShadow>
              <cylinderGeometry args={[rayon, rayon, 0.18, 32]} />
              <meshPhysicalMaterial {...plastique} />
            </mesh>
            <Gravure texte={b.nom} position={[0, 0, 0.185]} hauteur={0.52} couleur="#8d939e" />
          </Poussoir>
        </group>
      ))}
    </group>
  );
}

function PlusMoins() {
  const { valider, retour, accueil, slugOuvert } = useNavigation();
  const { x, yPlus, yMoins, rayon } = PIECES.plusMoins;

  const petits = [
    { nom: "Start", y: yPlus, signe: "+", action: valider },
    { nom: "Select", y: yMoins, signe: "−", action: () => (slugOuvert ? retour() : accueil()) },
  ];

  return (
    <group position={[x, 0, AVANT]}>
      {petits.map((p) => (
        <group key={p.nom} position={[0, p.y, 0]}>
          <Poussoir enfoncement={0.05} action={p.action}>
            <mesh rotation={[Math.PI / 2, 0, 0]} position-z={0.07} castShadow>
              <cylinderGeometry args={[rayon, rayon, 0.14, 28]} />
              <meshPhysicalMaterial {...plastique} />
            </mesh>
            <Gravure texte={p.signe} position={[0, 0, 0.145]} hauteur={0.36} couleur="#8d939e" />
          </Poussoir>
          <Gravure
            texte={p.nom.toUpperCase()}
            position={[0, -rayon - 0.3, 0.01]}
            hauteur={0.2}
            couleur="#b9bec8"
            suivi={6}
          />
        </group>
      ))}
    </group>
  );
}

function BarreCamera() {
  const { y, largeur, hauteur } = PIECES.camera;
  const forme = useMemo(() => rectangleArrondi(largeur, hauteur, hauteur / 2), [largeur, hauteur]);

  return (
    <group position={[0, y, AVANT]}>
      <mesh>
        <shapeGeometry args={[forme]} />
        <meshPhysicalMaterial color="#5c636f" roughness={0.3} metalness={0.4} clearcoat={1} />
      </mesh>
      <mesh position-z={0.005}>
        <circleGeometry args={[hauteur * 0.3, 28]} />
        <meshPhysicalMaterial color="#14181e" roughness={0.12} metalness={0.3} clearcoat={1} />
      </mesh>
      <mesh position-z={0.01}>
        <circleGeometry args={[hauteur * 0.13, 20]} />
        <meshPhysicalMaterial color="#2c3f57" roughness={0.05} metalness={0.6} clearcoat={1} />
      </mesh>
    </group>
  );
}

function Nfc() {
  const { x, y, largeur, hauteur } = PIECES.nfc;
  const exterieur = useMemo(() => rectangleArrondi(largeur, hauteur, 0.3), [largeur, hauteur]);

  return (
    <group position={[x, y, AVANT]}>
      <mesh>
        <shapeGeometry args={[exterieur]} />
        <meshBasicMaterial color="#b9c0cb" />
      </mesh>
      <mesh position-z={0.004}>
        <shapeGeometry args={[rectangleArrondi(largeur - 0.22, hauteur - 0.22, 0.22)]} />
        <meshBasicMaterial color="#f3f4f7" />
      </mesh>
    </group>
  );
}

function HautParleurs() {
  const { x, y, largeur, hauteur } = PIECES.hautParleur;
  const fente = useMemo(() => rectangleArrondi(largeur, hauteur, hauteur / 2), [largeur, hauteur]);

  return (
    <>
      {[-1, 1].map((cote) => (
        <mesh key={cote} position={[cote * x, y, AVANT]}>
          <shapeGeometry args={[fente]} />
          <meshPhysicalMaterial color="#6b7280" roughness={0.6} />
        </mesh>
      ))}
    </>
  );
}

function RangeeSysteme() {
  const { basculerMenuHome, basculerSon, sonActif, enVeille, basculerVeille } = useNavigation();
  const mots = useMots();
  const { y } = PIECES.rangee;

  return (
    <group position={[0, y, AVANT]}>
      {/* Micro : une simple perforation. */}
      <mesh position={[-4.0, 0.12, 0]}>
        <circleGeometry args={[0.07, 16]} />
        <meshPhysicalMaterial color="#8a919c" roughness={0.7} />
      </mesh>
      <Gravure texte={mots.graveMic} position={[-4.0, -0.42, 0.01]} hauteur={0.19} suivi={5} />

      {/* HOME : le gros bouton bleu. Il ouvre le menu posé par-dessus l'écran,
          comme sur une console, et le referme au deuxième appui. */}
      <group position={[-1.4, 0.14, 0]}>
        <mesh position-z={-0.01}>
          <circleGeometry args={[0.56, 36]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.3} clearcoat={1} />
        </mesh>
        <Poussoir enfoncement={0.05} action={basculerMenuHome}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position-z={0.07}>
            <cylinderGeometry args={[0.44, 0.44, 0.14, 36]} />
            <meshPhysicalMaterial
              color="#2ba7e0"
              roughness={0.2}
              clearcoat={1}
              emissive="#1d82b4"
              emissiveIntensity={0.45}
            />
          </mesh>
        </Poussoir>
      </group>
      <Gravure texte={mots.graveHome} position={[-1.4, -0.56, 0.01]} hauteur={0.19} suivi={5} />

      {/* Témoin de charge : ambre quand la dalle dort. */}
      <mesh position={[1.4, 0.12, 0]}>
        <circleGeometry args={[0.09, 20]} />
        <meshBasicMaterial color={enVeille ? "#fbbf24" : "#34d399"} toneMapped={false} />
      </mesh>
      <Gravure texte={mots.graveBatterie} position={[1.4, -0.42, 0.01]} hauteur={0.19} suivi={5} />

      {/* Son. */}
      <group position={[3.1, 0.12, 0]}>
        <Poussoir enfoncement={0.05} action={basculerSon}>
          <mesh position-z={0.05}>
            <shapeGeometry args={[rectangleArrondi(0.72, 0.52, 0.14)]} />
            <meshPhysicalMaterial
              color={sonActif ? "#bfeaf8" : "#eef0f4"}
              roughness={0.3}
              clearcoat={1}
            />
          </mesh>
        </Poussoir>
      </group>
      <Gravure texte={mots.graveSon} position={[3.1, -0.42, 0.01]} hauteur={0.19} suivi={5} />

      {/* Veille. */}
      <group position={[4.7, 0.12, 0]}>
        <Poussoir enfoncement={0.05} action={basculerVeille}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position-z={0.06}>
            <cylinderGeometry args={[0.32, 0.32, 0.12, 28]} />
            <meshPhysicalMaterial color="#f3f4f7" roughness={0.3} clearcoat={1} />
          </mesh>
        </Poussoir>
      </group>
      <Gravure texte={mots.graveVeille} position={[4.7, -0.42, 0.01]} hauteur={0.19} suivi={5} />
    </group>
  );
}

/* ----------------------------------------------------------------- coque */

/**
 * La manette entière, sans sa dalle : celle-ci reste dans le DOM de la page
 * et se pose par-dessus. Rien n'est importé — chaque pièce est une géométrie
 * construite à partir des cotes de `mesures.ts`, et les boutons déclenchent
 * les mêmes actions que leurs équivalents au clavier.
 */
export function Coque() {
  return (
    <group>
      <Corps />
      <CadreDalle />
      <BarreCamera />
      <Stick cote={-1} />
      <Stick cote={1} />
      <Croix />
      <BoutonsAction />
      <PlusMoins />
      <Nfc />
      <HautParleurs />
      <RangeeSysteme />
      <Gravure
        texte={profile.deviceName}
        position={[PIECES.nom.x, PIECES.nom.y, AVANT + 0.01]}
        hauteur={0.52}
        couleur="#c3c8d1"
      />
    </group>
  );
}
