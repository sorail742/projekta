"use client";

import { useEffect } from "react";

/**
 * Cycle 49 (animation, demande de Sory le 23 décembre 2026 : des ombres
 * dessus et dessous, et une ombre qui réagit quand le curseur bouge ;
 * références Active Theory, Lusion, Rive adaptées, aucun design copié).
 *
 * Un seul écouteur délégué suit le pointeur : quand il passe sur une
 * carte, un grand bouton ou une grande image, l'élément reçoit la
 * position du curseur en variables CSS (--shadow-mx/my en pourcentages,
 * --shadow-dx/dy entre -1 et 1). Le CSS de globals.css s'en sert pour
 * déplacer l'ombre portée à l'opposé du curseur et faire suivre un halo
 * vert/bleu doux, comme si l'élément se soulevait vers la lumière.
 *
 * Garde-fous : pointeur fin uniquement (souris), prefers-reduced-motion
 * coupe tout, requestAnimationFrame pour ne jamais bloquer le défilement,
 * aucun état React, transform/box-shadow uniquement côté CSS.
 */
const TARGET_SELECTOR =
  "article, details, .shadow-card, .shadow-soft, a.min-h-14, button.min-h-14";
const EXCLUDED_SELECTOR = ".loader-screen, .mobile-nav-sheet";

export function LivingShadows() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    let current: HTMLElement | null = null;
    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const clearCurrent = () => {
      if (current) {
        current.classList.remove("shadow-live");
        current.style.removeProperty("--shadow-mx");
        current.style.removeProperty("--shadow-my");
        current.style.removeProperty("--shadow-dx");
        current.style.removeProperty("--shadow-dy");
        current = null;
      }
    };

    const apply = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) {
        return;
      }
      const origin = event.target as Element | null;
      const target =
        origin && typeof origin.closest === "function"
          ? (origin.closest(TARGET_SELECTOR) as HTMLElement | null)
          : null;

      if (!target || target.closest(EXCLUDED_SELECTOR)) {
        clearCurrent();
        return;
      }

      if (target !== current) {
        clearCurrent();
        current = target;
        current.classList.add("shadow-live");
      }

      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }
      const ratioX = (event.clientX - rect.left) / rect.width;
      const ratioY = (event.clientY - rect.top) / rect.height;
      target.style.setProperty("--shadow-mx", `${(ratioX * 100).toFixed(1)}%`);
      target.style.setProperty("--shadow-my", `${(ratioY * 100).toFixed(1)}%`);
      target.style.setProperty("--shadow-dx", (ratioX * 2 - 1).toFixed(3));
      target.style.setProperty("--shadow-dy", (ratioY * 2 - 1).toFixed(3));
    };

    const onPointerMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };

    const onPointerLeaveWindow = () => {
      lastEvent = null;
      clearCurrent();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeaveWindow);
    window.addEventListener("blur", onPointerLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeaveWindow,
      );
      window.removeEventListener("blur", onPointerLeaveWindow);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      clearCurrent();
    };
  }, []);

  return null;
}
