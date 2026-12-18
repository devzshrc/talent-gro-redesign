import { useEffect, useRef } from "react";
export function usePageMotion(organization: boolean, profile: string) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const main = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (target.matches(".partners"))
          target.classList.toggle("inView", isIntersecting);
        if (isIntersecting) {
          target.classList.add("arrived");
          if (target.parentElement === main) visible.add(target);
          else observer.unobserve(target);
        } else visible.delete(target);
      }
    });
    let lookFrame = 0;
    let button: HTMLElement | null = null;
    function reset() {
      button?.style.removeProperty("translate");
      button = null;
    }
    function point(event: PointerEvent) {
      if (!fine.matches || motion.matches || event.pointerType !== "mouse")
        return;
      cancelAnimationFrame(lookFrame);
      lookFrame = requestAnimationFrame(() => {
        const { clientX: x, clientY: y } = event;
        const target = (event.target as Element).closest<HTMLElement>(
          "main a.btn",
        );
        const bounds = target?.getBoundingClientRect();
        const eyes = [...visible].flatMap((section) =>
          Array.from(
            section.querySelectorAll<SVGElement>(
              ":is(.faqCrew,.routeArt,.journey,.prompt) .eyes",
            ),
            (face) => ({
              face,
              rect: face.parentElement!.getBoundingClientRect(),
            }),
          ),
        );
        if (button !== target) reset();
        if (target && bounds) {
          button = target;
          target.style.translate =
            ((x - bounds.left) / bounds.width - 0.5) * 6 +
            "px " +
            ((y - bounds.top) / bounds.height - 0.5) * 5 +
            "px";
        }
        for (const { face, rect } of eyes) {
          const dx = x - rect.left - rect.width / 2,
            dy = y - rect.top - rect.height / 2;
          const distance = Math.max(70, Math.hypot(dx, dy));
          face.style.translate = `${(dx / distance) * 1.8}px ${(dy / distance) * 1.9}px`;
        }
      });
    }
    function leave() {
      cancelAnimationFrame(lookFrame);
      reset();
      main
        .querySelectorAll<SVGElement>(".eyes")
        .forEach((eye) => eye.style.removeProperty("translate"));
    }
    function setup() {
      leave();
      main.classList.toggle("choreographed", !motion.matches);
      observer.disconnect();
      visible.clear();
      if (!motion.matches) {
        main.querySelectorAll(":scope > *").forEach((s) => observer.observe(s));
        main
          .querySelectorAll(".grid a,.scene")
          .forEach((item) => observer.observe(item));
      }
    }
    setup();
    document.addEventListener("pointermove", point);
    document.documentElement.addEventListener("pointerleave", leave);
    motion.addEventListener("change", setup);
    return () => {
      observer.disconnect();
      reset();
      cancelAnimationFrame(lookFrame);
      document.removeEventListener("pointermove", point);
      document.documentElement.removeEventListener("pointerleave", leave);
      motion.removeEventListener("change", setup);
    };
  }, [organization, profile]);
  return ref;
}
