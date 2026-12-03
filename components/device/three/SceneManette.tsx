"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, type RefObject } from "react";
import * as THREE from "three";
import { NavigationContext, type Navigation } from "@/lib/navigation";
import { CAMERA } from "./mesures";
import { Coque } from "./Coque";

/** Les deux angles du balancement, en radians. Écrits hors du canevas. */
export type Angles = { x: number; y: number };

/**
 * La coque suit les angles calculés dans la page. Un seul calcul pour les
 * deux rendus : la géométrie et la dalle HTML ne peuvent pas se désaligner.
 */
function Balancement({
  angles,
  children,
}: {
  angles: RefObject<Angles>;
  children: React.ReactNode;
}) {
  const { invalidate } = useThree();

  // Tant que la page bouge, il faut redemander une image : le canevas est en
  // rendu à la demande et ne tourne pas tout seul.
  useEffect(() => {
    const reveiller = () => invalidate();
    window.addEventListener("pointermove", reveiller);
    return () => window.removeEventListener("pointermove", reveiller);
  }, [invalidate]);

  useFrame(({ scene }) => {
    const groupe = scene.getObjectByName("manette");
    if (!groupe) return;
    const reste =
      Math.abs(angles.current.x - groupe.rotation.x) +
      Math.abs(angles.current.y - groupe.rotation.y);
    groupe.rotation.x = angles.current.x;
    groupe.rotation.y = angles.current.y;
    if (reste > 0.00005) invalidate();
  });

  return <group name="manette">{children}</group>;
}

/** L'éclairage : quatre panneaux lumineux, construits ici. Aucune image HDR. */
function Studio() {
  return (
    <>
      {/* Très peu d'ambiante : c'est elle qui aplatit un rendu. Le relief
          vient des panneaux et de la lumière rasante. */}
      <ambientLight intensity={0.16} />
      <directionalLight position={[7, 12, 14]} intensity={1.5} />
      <directionalLight position={[-9, -4, 8]} intensity={0.35} color="#cfe0f5" />
      <Environment resolution={512}>
        {/* Le grand panneau du dessus : c'est lui qu'on voit filer sur le
            plastique quand la manette s'incline. */}
        <Lightformer form="rect" intensity={7} position={[0, 9, 10]} scale={[26, 5, 1]} />
        <Lightformer form="rect" intensity={4} position={[-3, 14, 4]} scale={[18, 3, 1]} />
        <Lightformer
          form="rect"
          intensity={3.4}
          position={[-18, 2, 9]}
          rotation-y={Math.PI / 3}
          scale={[10, 14, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[18, -5, 9]}
          rotation-y={-Math.PI / 3}
          scale={[10, 14, 1]}
        />
        <Lightformer form="ring" intensity={2.2} position={[-6, -10, 6]} scale={7} />
      </Environment>
    </>
  );
}

/**
 * La scène : la coque seule. La dalle n'est pas dedans — elle reste dans le
 * DOM de la page, posée par-dessus. C'est ce qui garde les liens, le routeur,
 * le clavier et les technologies d'assistance intacts : une interface rendue
 * dans une racine React détachée les perdrait tous.
 *
 * Le contexte de navigation est reposé ici pour les boutons de la coque :
 * React Three Fiber monte sa propre racine, et le contexte de la page ne la
 * traverse pas.
 */
export function SceneManette({
  navigation,
  angles,
}: {
  navigation: Navigation;
  angles: RefObject<Angles>;
}) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.NeutralToneMapping,
      }}
      camera={{ fov: CAMERA.champ, position: [0, 0, CAMERA.recul], near: 1, far: 160 }}
      style={{ touchAction: "none" }}
    >
      <NavigationContext.Provider value={navigation}>
        <Studio />
        <Balancement angles={angles}>
          <Coque />
        </Balancement>
        <ContactShadows
          position={[0, -7.25, 0]}
          opacity={0.34}
          scale={44}
          blur={2.8}
          far={7}
          resolution={512}
          color="#1b2a3c"
        />
      </NavigationContext.Provider>
    </Canvas>
  );
}
