"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function FloatingActions() {
  const pathname = usePathname();
  const [isNearAction, setIsNearAction] = useState(false);

  useEffect(() => {
    setIsNearAction(false);
    if (!("IntersectionObserver" in window)) return;

    const visibleActions = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleActions.add(entry.target);
          } else {
            visibleActions.delete(entry.target);
          }
        });
        setIsNearAction(visibleActions.size > 0);
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll("[data-hide-floating-actions]")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/contact" || pathname === "/devis" || isNearAction) {
    return null;
  }

  return (
    <a
      href={COMPANY_INFO.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-card ring-4 ring-white transition-colors hover:bg-primary-hover sm:bottom-6 sm:right-6"
      aria-label="Échangez directement avec notre équipe sur WhatsApp !"
      title="Échangez directement avec notre équipe sur WhatsApp !"
    >
      <MessageCircle aria-hidden="true" className="h-6 w-6" />
    </a>
  );
}
