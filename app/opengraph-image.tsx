import { ImageResponse } from "next/og";
import { apps } from "@/content/apps";
import { profile } from "@/content/profile";
import { tints } from "@/content/tints";

export const alt = `${profile.backdrop} — portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * L'image de partage : la manette vue de face, dessinée avec les mêmes
 * couleurs que le site. Générée à la construction, donc rien à maintenir à
 * la main quand les teintes changent.
 */
export default function OpenGraphImage() {
  const huit = apps.slice(0, 8);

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
                padding: 22,
                gap: 18,
                alignContent: "center",
                justifyContent: "center",
                background: "linear-gradient(165deg, #f7fcfe 0%, #eef5f9 52%, #e0edf3 100%)",
              }}
            >
              {huit.map((app) => {
                const tint = tints[app.tint];
                return (
                  <div
                    key={app.slug}
                    style={{
                      width: 104,
                      height: 104,
                      borderRadius: 26,
                      padding: 8,
                      background: "rgba(255,255,255,0.6)",
                      border: "1px solid #ffffff",
                      display: "flex",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 18,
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
