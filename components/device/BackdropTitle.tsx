import { profile } from "@/content/profile";

/** Le nom géant et très pâle, posé derrière l'appareil. Purement décoratif. */
export function BackdropTitle() {
  return (
    <p
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none
        text-center text-[clamp(2.75rem,12.5vw,11rem)] leading-none font-extrabold tracking-[-0.04em]
        whitespace-nowrap text-ghost"
    >
      {profile.backdrop}
    </p>
  );
}
