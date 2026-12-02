"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { tints } from "@/content/tints";
import { profile } from "@/content/profile";
import { doux } from "@/lib/motion";
import { useNavigation } from "@/lib/navigation";
import { IconArt } from "@/components/home/IconArt";
import { Txt } from "@/components/ui/Txt";

/**
 * La TV du salon : le second écran. Elle montre l'app sous le curseur, ou
 * l'app ouverte. Elle n'existe que sur grand écran.
 */
export function Tv() {
  const { appMiseEnAvant, slugOuvert } = useNavigation();
  const reduit = useReducedMotion();
  const app = appMiseEnAvant;
  const tint = app ? tints[app.tint] : null;

  return (
    <div className="hidden w-[min(46vw,560px,60vh)] shrink-0 flex-col items-center lg:flex">
      <div className="relative w-full rounded-[16px] bg-bezel p-[6px] shadow-[0_26px_50px_-24px_rgba(18,24,45,0.65),0_2px_0_rgba(255,255,255,0.7)]">
        <div className="vignette glass relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-screen">
          {/* Lueur de la teinte de l'app, derrière le texte. */}
          <motion.div
            key={app?.slug ?? "vide"}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduit ? { duration: 0.12 } : doux}
            style={{
              background: tint
                ? `radial-gradient(85% 120% at 12% 0%, ${tint.glow}55 0%, transparent 62%),
                   radial-gradient(70% 100% at 100% 100%, ${tint.from}3d 0%, transparent 60%)`
                : undefined,
            }}
          />

          <div className="relative flex h-full flex-col justify-between gap-2 overflow-hidden p-[4.5%]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[clamp(8px,1.1vw,11px)] font-semibold tracking-[0.22em] text-white/40 uppercase">
                {profile.deviceName} · {slugOuvert ? "en cours" : "aperçu"}
              </p>
              {app && tint ? (
                <span
                  className="flex h-[clamp(20px,2.4vw,30px)] w-[clamp(20px,2.4vw,30px)] items-center justify-center rounded-[28%]"
                  style={{ background: `linear-gradient(155deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
                >
                  <IconArt name={app.icon} className="h-[62%] w-[62%]" />
                </span>
              ) : null}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={app?.slug ?? "vide"}
                initial={reduit ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduit ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={reduit ? { duration: 0.12 } : doux}
                className="min-h-0 shrink"
              >
                {app ? (
                  <>
                    <h2 className="line-clamp-2 text-[clamp(13px,1.7vw,22px)] leading-tight font-semibold text-white">
                      <Txt value={app.tv.headline} />
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-[clamp(9px,1.2vw,13px)] leading-snug text-white/65">
                      <Txt value={app.tv.blurb} />
                    </p>
                  </>
                ) : null}
              </motion.div>
            </AnimatePresence>

            {app?.tv.figures?.length ? (
              <dl className="flex flex-wrap gap-x-5 gap-y-1 border-t border-white/10 pt-2">
                {app.tv.figures.map((figure, index) => (
                  <div key={index} className="min-w-0">
                    <dt className="text-[clamp(7px,0.85vw,10px)] tracking-[0.14em] text-white/35 uppercase">
                      <Txt value={figure.label} />
                    </dt>
                    <dd className="truncate text-[clamp(9px,1.1vw,12px)] text-white/80">
                      <Txt value={figure.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="h-2" />
            )}
          </div>
        </div>
      </div>

      {/* Pied de la TV. */}
      <div className="h-[10px] w-[14%] bg-gradient-to-b from-shell-300 to-shell-400" aria-hidden="true" />
      <div
        className="h-[6px] w-[32%] rounded-full bg-gradient-to-b from-shell-200 to-shell-400 shadow-[0_6px_12px_-6px_rgba(18,24,45,0.6)]"
        aria-hidden="true"
      />
    </div>
  );
}
