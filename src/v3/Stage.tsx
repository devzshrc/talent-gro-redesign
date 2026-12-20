import { useEffect, useRef } from "react";

export function Stage({ org }: { org: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let dispose: (() => void) | undefined;
    let active = true;
    import("./World")
      .then(({ mountWorld }) => {
        if (active) dispose = mountWorld(canvas, org);
      })
      .catch(() => (canvas.dataset.ready = "fallback"));
    return () => {
      active = false;
      dispose?.();
    };
  }, [org]);
  return (
    <canvas
      key={String(org)}
      ref={ref}
      aria-hidden="true"
      className="tg-world"
    />
  );
}
