import { ImageResponse } from "next/og";
import { apps } from "@/content/apps";
import { profile } from "@/content/profile";
import { tints } from "@/content/tints";

import { LANGUES } from "@/lib/langue";

/** Une image par langue, pré-rendue : rien à calculer à la demande. */
export function generateStaticParams() {
  return LANGUES.map((locale) => ({ locale }));
}

export const alt = `${profile.backdrop} — portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * L'image de partage : la manette vue de face, dessinée avec les mêmes
 * couleurs que le site. Générée à la construction, donc rien à maintenir à
 * la main quand les teintes changent.
 */
export default function OpenGraphImage() {
  const dix = apps.slice(0, 10);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "linear-gradient(160deg, #ffffff 0%, #eef1f7 55%, #e2e7f2 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            fontSize: 150,
            fontWeight: 800,
            letterSpacing: -6,
            color: "#dbe1ef",
            display: "flex",
          }}
        >
          {profile.backdrop}
        </div>

        {/* La coque */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
            padding: 26,
            borderRadius: 54,
            background: "linear-gradient(172deg, #ffffff 0%, #f2f4f9 45%, #dfe3ee 100%)",
            boxShadow: "0 40px 70px rgba(18,24,45,0.28)",
            border: "1px solid #ffffff",
          }}
        >
          {/* Commandes de gauche */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 999,
                background: "#d6dae6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 999, background: "#ffffff" }} />
            </div>
            <div style={{ display: "flex", width: 76, height: 76, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 26,
                  top: 0,
                  width: 24,
                  height: 76,
                  borderRadius: 8,
                  background: "#dde1ec",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 26,
                  width: 76,
                  height: 24,
                  borderRadius: 8,
                  background: "#dde1ec",
                }}
              />
            </div>
          </div>

          {/* La dalle et ses icônes */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              padding: 10,
              borderRadius: 22,
              background: "#14161d",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                width: 560,
                height: 315,
                borderRadius: 14,
                padding: 20,
                gap: 13,
                alignContent: "center",
                justifyContent: "center",
                background: "linear-gradient(168deg, #16263a 0%, #0d1726 55%, #070c15 100%)",
              }}
            >
              {dix.map((app) => {
                const tint = tints[app.tint];
                return (
                  <div
                    key={app.slug}
                    style={{
                      width: 88,
                      height: 100,
                      borderRadius: 20,
                      padding: 7,
                      paddingBottom: 13,
                      background: "rgba(226,244,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.28)",
                      display: "flex",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: 74,
                        borderRadius: 15,
                        background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`,
                        display: "flex",
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Commandes de droite */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ display: "flex", width: 76, height: 76, position: "relative" }}>
              {[
                { left: 26, top: 0, color: "#38bdf8" },
                { left: 0, top: 26, color: "#34d399" },
                { left: 52, top: 26, color: "#fb7185" },
                { left: 26, top: 52, color: "#fbbf24" },
              ].map((bouton) => (
                <div
                  key={`${bouton.left}-${bouton.top}`}
                  style={{
                    position: "absolute",
                    left: bouton.left,
                    top: bouton.top,
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    background: "#ffffff",
                    border: `3px solid ${bouton.color}`,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 999,
                background: "#d6dae6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 999, background: "#ffffff" }} />
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
