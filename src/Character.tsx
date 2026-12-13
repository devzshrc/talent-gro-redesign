import "./character.css";
export function trackEdge(event: React.PointerEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5,
    y = (event.clientY - box.top) / box.height - 0.5;
  card.style.setProperty(
    "--enter",
    Math.abs(x) > Math.abs(y)
      ? "translateX(" + Math.sign(x) * 100 + "%)"
      : "translateY(" + Math.sign(y) * 100 + "%)",
  );
}
