import { useEffect, useLayoutEffect, useRef, useState } from "react";

export type PanelSource = { element: HTMLElement; rect: DOMRect };

export function sourceFor(element: HTMLElement): PanelSource {
  return { element, rect: element.getBoundingClientRect() };
}

/**
 * Interruptible, compositor-driven modal presence & focus management.
 * - State changes immediately on close; pointer-events release on frame 0 so clicks
 *   behind a closing modal are never swallowed.
 * - Keyboard-initiated opens (instant = true) appear in 0ms with zero delay.
 * - Pointer-initiated opens scale smoothly from 0.96 -> 1 at center.
 * - Scrollbar width is compensated during body scroll lock to prevent layout shift.
 */
export function usePanelMotion(
  open: boolean,
  source: PanelSource | null,
  close: () => void,
  instant = false,
) {
  const overlay = useRef<HTMLDivElement>(null);
  const [present, setPresent] = useState(open);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeReason = useRef<"keyboard" | "button" | "backdrop" | "external">(
    "external",
  );

  if (open && !present) {
    setPresent(true);
  }

  useLayoutEffect(() => {
    if (!open) return;
    lastTrigger.current =
      source?.element ?? (document.activeElement as HTMLElement | null);
    closeReason.current = "external";

    const layer = overlay.current;
    const panel = layer?.firstElementChild;
    if (source && panel) {
      const box = panel.getBoundingClientRect();
      const origin = (start: number, size: number, target: number) =>
        Math.max(0, Math.min(size, target - start)) + "px";
      const x = origin(box.left, box.width, source.rect.left + source.rect.width / 2);
      const y = origin(box.top, box.height, source.rect.top + source.rect.height / 2);
      layer?.style.setProperty("--tray-origin", x + " " + y);
    }
    const viewport = window.visualViewport;
    const fitViewport = () => {
      if (!layer || !viewport) return;
      layer.style.setProperty("--panel-viewport-height", viewport.height + "px");
      layer.style.setProperty("--panel-viewport-top", viewport.offsetTop + "px");
    };
    fitViewport();
    viewport?.addEventListener("resize", fitViewport);
    viewport?.addEventListener("scroll", fitViewport);

    const doc = document.documentElement;
    const scrollbar = window.innerWidth - doc.clientWidth;
    const prevOverflow = doc.style.overflow;
    const prevPadding = doc.style.paddingRight;
    doc.style.overflow = "hidden";
    if (scrollbar > 0) {
      doc.style.paddingRight = `${scrollbar}px`;
    }

    return () => {
      viewport?.removeEventListener("resize", fitViewport);
      viewport?.removeEventListener("scroll", fitViewport);
      doc.style.overflow = prevOverflow;
      doc.style.paddingRight = prevPadding;

      // Restore focus to the trigger when closed via Escape or close button,
      // but never yank focus away if the user clicked a different element behind the backdrop.
      if (closeReason.current !== "backdrop") {
        const trigger = lastTrigger.current;
        const target =
          trigger?.isConnected &&
          trigger.getClientRects().length &&
          getComputedStyle(trigger).visibility === "visible" &&
          !trigger.closest("[inert]")
            ? trigger
            : document.querySelector<HTMLElement>(".wl-nav-search");
        target?.focus({ preventScroll: true });
      }
    };
  }, [open, source]);

  // Keep DOM mounted briefly while closing so CSS transition can finish cleanly.
  // Cancels immediately if re-opened mid-close.
  useEffect(() => {
    if (open) {
      setPresent(true);
      return;
    }
    if (!present) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant || reduced || closeReason.current === "keyboard") {
      setPresent(false);
      return;
    }
    const timer = window.setTimeout(() => setPresent(false), 180);
    return () => window.clearTimeout(timer);
  }, [open, present, instant]);

  // Trap Tab focus inside the open modal dialog.
  useEffect(() => {
    const layer = overlay.current;
    if (!open || !layer) return;
    const panel = layer.firstElementChild as HTMLElement | null;
    if (!panel) return;
    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const controls = Array.from(panel.querySelectorAll<HTMLElement>(
        "input,textarea,select,button,a[href],[tabindex]",
      )).filter(control =>
        control.tabIndex >= 0 &&
        !control.matches(":disabled") &&
        !control.closest("[inert]") &&
        control.getClientRects().length > 0 &&
        getComputedStyle(control).visibility === "visible",
      );
      const first = controls[0];
      const last = controls.at(-1);
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    layer.addEventListener("keydown", onTab);
    return () => layer.removeEventListener("keydown", onTab);
  }, [open, present]);

  const onClose = (
    reason: "keyboard" | "button" | "backdrop" | "external" = "button",
  ) => {
    closeReason.current = reason;
    close();
  };

  return {
    overlay,
    present,
    state: open ? ("open" as const) : ("closing" as const),
    instant,
    onClose,
  };
}
