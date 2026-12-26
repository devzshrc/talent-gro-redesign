export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Move the image as a single texture. Its visible window changes independently
// so that faces never stretch between the viewport and the card crop.
function crop(img: HTMLImageElement, rect: DOMRect, align: number, focusX = .5, radius = 0) {
  const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
  const spareX = img.naturalWidth - rect.width / scale;
  const x = spareX * focusX;
  const spare = img.naturalHeight - rect.height / scale;
  const y = spare * align;
  return {
    transform: `translate3d(${rect.x - x*scale}px,${rect.y - y*scale}px,0) scale(${scale})`,
    clipPath: `inset(${y}px ${spareX-x}px ${spare-y}px ${x}px round ${radius / scale}px)`,
  };
}

export function revealBrand() {
  const strip = document.querySelector<HTMLElement>(".portrait-strip");
  if (!strip || reduced() || location.hash || scrollY || document.hidden) return;
  const originals = Array.from(strip.querySelectorAll("img"));
  if (!originals.length) return;
  try {
    if (sessionStorage.getItem("tg:intro")) return;
    sessionStorage.setItem("tg:intro", "1");
  } catch { return; }

  const overlay = document.createElement("div");
  overlay.className = "brand-intro";
  overlay.inert = true;
  const gallery = document.createElement("div");
  gallery.className = "intro-gallery";
  const mark = document.createElement("div");
  mark.className = "intro-mark";
  const images = originals.map(img => img.cloneNode(false) as HTMLImageElement);
  gallery.append(...images);
  overlay.append(gallery, mark);
  document.body.append(overlay);
  gallery.style.visibility = "hidden";
  strip.style.opacity = "0";
  const controller = new AbortController();
  let captions: Animation | undefined;
  const finish = () => {
    if (controller.signal.aborted) return;
    captions?.cancel();
    controller.abort();
    strip.style.removeProperty("opacity");
    overlay.remove();
  };
  for (const event of ["pointerdown", "keydown", "scroll", "resize", "wheel", "touchstart"]) {
    window.addEventListener(event, finish, { signal: controller.signal, passive: true });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) finish();
  }, { signal: controller.signal });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", event => {
    if (event.matches) finish();
  }, { signal: controller.signal });
  // Skip the intro on a slow load. Once started, allow the full reveal to settle.
  let timeout = window.setTimeout(finish, 650);
  controller.signal.addEventListener("abort", () => clearTimeout(timeout));
  const ready = [...originals, ...images].map(img => img.decode());
  Promise.all([...ready, document.fonts.ready, new Promise(resolve => setTimeout(resolve, 180))])
    .then(() => {
      if (!overlay.isConnected) return;
      clearTimeout(timeout);
      timeout = window.setTimeout(finish, 1250);
      const {width, height} = gallery.getBoundingClientRect();
      const stacked = matchMedia("(max-width:760px)").matches;
      const count = images.length;
      const align = count === 3 ? .24 : .5;
      // Read every destination before changing the gallery layout.
      const targets = originals.map(img => ({
        rect: img.getBoundingClientRect(),
        radius: parseFloat(getComputedStyle(img.parentElement!).borderTopLeftRadius) || 0,
      }));
      if (targets.some(({rect}) => !rect.width || !rect.height)) return finish();
      const settle = {delay:400, duration:560, easing:"cubic-bezier(.45,0,.15,1)", fill:"both"} as const;
      const moves = images.map((img, i) => {
        const {rect, radius} = targets[i]!;
        const full = stacked
          ? new DOMRect(0, i*height/count, width, height/count)
          : new DOMRect(i*width/count, 0, width/count, height);
        img.style.width = img.naturalWidth+"px";
        img.style.height = img.naturalHeight+"px";
        return img.animate([
          // Keep the speaker in frame in the narrow government panel.
          crop(img, full, stacked ? .32 : align, i === 3 ? .1 : .5),
          crop(img, rect, align, .5, radius),
        ], settle);
      });
      // Expand the actual logo silhouette into the full-bleed gallery.
      const outline = [[1,5],[34,5],[29,12],[19,12],[13,31],[5,31],[11,12],[1,12],[1,5],[22,15],[34,15],[29,31],[17,31],[22,15],[1,5]];
      const logo = outline.map(([x,y]) =>
        `${width/2+(x!-18)*86/36}px ${height/2+(y!-18)*86/36}px`).join(",");
      const frame = "0% 0%,50% 0%,50% 25%,50% 50%,50% 100%,0% 100%,0% 75%,0% 25%,0% 0%,50% 0%,100% 0%,100% 100%,50% 100%,50% 0%,0% 0%";
      gallery.style.visibility = "visible";
      gallery.animate([{clipPath:`polygon(${logo})`},{clipPath:`polygon(${frame})`}],
        {duration:360,easing:"cubic-bezier(.55,0,.18,1)"});
      mark.animate([{opacity:1},{opacity:0}], {duration:140,fill:"forwards"});
      overlay.animate([{backgroundColor:"white"},{backgroundColor:"transparent"}],
        {delay:360,duration:100,fill:"forwards"});
      captions = strip.animate([{opacity:0},{opacity:1}],{delay:820,duration:140,fill:"both"});
      Promise.all(moves.map(move => move.finished)).then(finish, finish);
    }).catch(finish);
  return finish;
}
