/**
 * Le fond de la dalle : un blanc bleuté très clair, et de grandes formes
 * pâles qui dérivent lentement derrière les tuiles. Tout est dessiné ici,
 * rien n'est chargé.
 */
export function Wallpaper() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 70% at 18% 0%, #ffffff 0%, transparent 60%)," +
            "radial-gradient(80% 80% at 100% 100%, #d7ecf5 0%, transparent 62%)," +
            "linear-gradient(165deg, #f7fcfe 0%, #eef5f9 52%, #e3eef4 100%)",
        }}
      />

      {/* Trois silhouettes de manette, très pâles, en lente dérive. */}
      <svg
        viewBox="0 0 100 56"
        preserveAspectRatio="xMidYMid slice"
        className="derive absolute inset-0 h-full w-full text-white"
      >
        <g fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.6">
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

      {/* Un voile blanc qui adoucit le tout. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_38%,rgba(255,255,255,0.3)_100%)]" />
    </div>
  );
}
