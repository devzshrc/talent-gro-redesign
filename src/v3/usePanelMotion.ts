import { useLayoutEffect, useRef } from "react";

export type PanelSource = { element: HTMLElement; rect: DOMRect };
export function sourceFor(element: HTMLElement): PanelSource {
  return { element, rect: element.getBoundingClientRect() };
}

// The panel travels as one surface. Clip its edges to keep the type at native size.
export function usePanelMotion(
  open: boolean,
  source: PanelSource | null,
  close: () => void,
) {
  const overlay = useRef<HTMLDivElement>(null);
  const dismiss = useRef(close);
  const done = useRef(close);
  done.current = close;
  useLayoutEffect(() => {
    const layer = overlay.current;
    const panel = layer?.firstElementChild as HTMLElement | null;
    if (!open || !layer || !panel) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const animations: Animation[] = [];
    let closing = false;
    const finish = () => done.current();
    const easing = getComputedStyle(layer)
      .getPropertyValue("--ease-smooth-out")
      .trim();
    const shade = getComputedStyle(layer).backgroundColor;
    const clear = "rgba(20,22,26,0)";
    const expanded = {
      transform: "translate3d(0,0,0)",
      clipPath: "inset(-96px -96px -120px -96px round 14px)",
      opacity: 1,
    };
    // Keep the shadow outside the moving edge until the surface settles.
    const edge = { clipPath: "inset(0px 0px 0px 0px round 14px)" };
    function origin(box: DOMRect, start?: DOMRect) {
      if (!start?.width || !start.height)
        return { ...expanded, transform: "translateY(-8px)", opacity: 0 };
      const inset = (box.width - start.width) / 2;
      const x = start.left - box.left - inset;
      const y = start.top - box.top;
      return {
        transform: `translate3d(${x}px,${y}px,0)`,
        clipPath: `inset(0px ${inset}px calc(100% - ${start.height}px) ${inset}px round 12px)`,
        opacity: 0,
      };
    }
    if (!reduce.matches) {
      const from = origin(panel.getBoundingClientRect(), source?.rect);
      animations.push(
        panel.animate(
          [
            from,
            { opacity: 1, offset: 0.28 },
            { ...edge, offset: 0.9 },
            expanded,
          ],
          { duration: 350, easing },
        ),
        layer.animate(
          [{ backgroundColor: clear }, { backgroundColor: shade }],
          { duration: 250, easing },
        ),
      );
    }
    dismiss.current = () => {
      if (closing) return;
      closing = true;
      if (!animations.length || reduce.matches) {
        finish();
        return;
      }
      // Capture the visible frame before cancelling an interrupted entrance.
      const settled = animations[0]?.playState === "finished";
      const style = getComputedStyle(panel);
      const current = {
        transform:
          style.transform === "none" ? expanded.transform : style.transform,
        clipPath:
          style.clipPath === "none" ? expanded.clipPath : style.clipPath,
        opacity: Number(style.opacity),
      };
      const backgroundColor = getComputedStyle(layer).backgroundColor;
      for (const animation of animations) animation.cancel();
      const trigger = source?.element;
      const target =
        trigger?.getClientRects().length && !trigger.closest("[inert]")
          ? trigger
          : document.querySelector<HTMLElement>(".wl-nav-search");
      const to = origin(
        panel.getBoundingClientRect(),
        target?.getBoundingClientRect(),
      );
      const timing = {
        duration: 250,
        easing: "cubic-bezier(.36,0,.2,1)",
        fill: "forwards" as const,
      };
      const exit = panel.animate(
        [
          current,
          ...(settled ? [{ ...edge, offset: 0.1 }] : []),
          { opacity: current.opacity * 0.96, offset: 0.78 },
          to,
        ],
        timing,
      );
      animations.push(
        exit,
        layer.animate(
          [{ backgroundColor }, { backgroundColor: clear }],
          timing,
        ),
      );
      exit.onfinish = finish;
    };
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const controls = panel.querySelectorAll<HTMLElement>(
        "input,textarea,button:not(:disabled),a[href]",
      );
      const first = controls[0],
        last = controls[controls.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && e.target === first) {
        e.preventDefault();
        last.focus();
      }
      if (!e.shiftKey && e.target === last) {
        e.preventDefault();
        first.focus();
      }
    };
    layer.addEventListener("keydown", onTab);
    return () => {
      layer.removeEventListener("keydown", onTab);
      document.documentElement.style.overflow = oldOverflow;
      for (const a of animations) {
        a.onfinish = null;
        a.cancel();
      }
      const trigger = source?.element;
      const target =
        trigger?.isConnected &&
        trigger.getClientRects().length &&
        !trigger.closest("[inert]")
          ? trigger
          : document.querySelector<HTMLElement>(".wl-nav-search");
      target?.focus({ preventScroll: true });
    };
  }, [open]);
  return { overlay, onClose: () => dismiss.current() };
}
