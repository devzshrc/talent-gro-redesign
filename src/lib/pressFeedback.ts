import type { PointerEvent } from "react";

function release(event: PointerEvent<HTMLElement>) {
  delete event.currentTarget.dataset.pressed;
}

// Touch browsers can defer :active until the finger lifts. Keep native scrolling
// and link handling, and clear the preview if the gesture becomes a scroll.
export const pressFeedback = {
  onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" && event.isPrimary && event.button === 0)
      event.currentTarget.dataset.pressed = "";
  },
  onPointerUp: release,
  onPointerCancel: release,
  onPointerLeave: release,
  onLostPointerCapture: release,
};
