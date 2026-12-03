/**
 * Le fond de la dalle : un dégradé et de grandes formes pâles qui dérivent
 * lentement derrière les tuiles. Les couleurs viennent de la piste active,
 * jamais d'ici. Tout est dessiné, rien n'est chargé.
 */
export function Wallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[image:var(--menu-fond)]" />

      {/* Trois silhouettes de manette, très pâles, en lente dérive. */}
      <svg
        viewBox="0 0 100 56"
        preserveAspectRatio="xMidYMid slice"
        className="derive absolute inset-0 h-full w-full text-[color:var(--menu-trace)] opacity-[var(--menu-trace-opacite)]"
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.7">
          <g transform="translate(74 8) rotate(18)">
            <rect x="0" y="0" width="26" height="14" rx="5" />
            <rect x="7" y="3" width="12" height="8" rx="1.4" />
            <circle cx="3.6" cy="3.6" r="1.5" />
            <circle cx="22.4" cy="3.6" r="1.5" />
          </g>
          <g transform="translate(-6 34) rotate(-12)">
            <rect x="0" y="0" width="34" height="18" rx="6" />
            <rect x="9" y="4" width="16" height="10" rx="1.6" />
            <circle cx="4.6" cy="4.6" r="1.9" />
            <circle cx="29.4" cy="4.6" r="1.9" />
          </g>
          <g transform="translate(40 40) rotate(6)">
            <rect x="0" y="0" width="20" height="11" rx="4" />
            <circle cx="3" cy="3" r="1.2" />
            <circle cx="17" cy="3" r="1.2" />
          </g>
        </g>
      </svg>

      {/* Un voile qui adoucit le tout. */}
      <div className="absolute inset-0 bg-[image:var(--menu-voile)]" />
    </div>
  );
}
