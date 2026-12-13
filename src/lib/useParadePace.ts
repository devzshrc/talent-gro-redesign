import { useLayoutEffect, useRef, type RefObject } from "react";

export const audienceDuration = 400;

export function useParadePace(
  loops: RefObject<Animation[]>,
  organization: boolean,
  paused: boolean,
  visible: boolean,
) {
  const previous = useRef(organization);
  const pace = useRef(1);

  useLayoutEffect(() => {
    const switched = previous.current !== organization;
    previous.current = organization;
    const animations = loops.current;
    if (!animations.length) return;

    function setRate(rate: number) {
      pace.current = rate;
      for (const loop of animations) loop.updatePlaybackRate(rate);
    }

    if (paused || !visible) {
      setRate(1);
      for (const loop of animations) loop.pause();
      return;
    }

    for (const loop of animations) {
      if (loop.playState === "paused") loop.play();
    }
    if (!switched) return;

    // Keep the original stride and phase, even during rapid switches.
    const initial = pace.current;
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const t = Math.max(0, (now - start) / audienceDuration);
      if (t >= 1) {
        setRate(1);
        return;
      }
      const rising = t < 0.3;
      const u = rising ? t / 0.3 : (1 - t) / 0.7;
      const base = rising ? initial : 1;
      setRate(base + (1.8 - base) * u * u * (3 - 2 * u));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [organization, paused, visible, loops]);
}
