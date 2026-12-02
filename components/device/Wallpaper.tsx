/**
 * Le fond d'écran de la dalle tactile : des couches de dégradés, dessinées
 * ici, qui donnent une profondeur sans peser un seul kilo-octet d'image.
 */
export function Wallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 18% -10%, #2b4ea8 0%, transparent 55%)," +
            "radial-gradient(90% 85% at 92% 8%, #7a3fc4 0%, transparent 52%)," +
            "radial-gradient(110% 100% at 50% 120%, #0a7f9c 0%, transparent 58%)," +
            "linear-gradient(170deg, #121a33 0%, #0b1020 60%, #080b16 100%)",
        }}
      />
      {/* Grille fine, presque invisible : elle fixe l'oeil sur la dalle. */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px)," +
            "linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
    </div>
  );
}
