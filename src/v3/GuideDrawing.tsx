import { Artwork, steps } from "./StudioArt";
export type Drawing = keyof typeof steps;
export function GuideDrawing({ name }: { name: Drawing }) {
  return <Artwork className="guide-drawing">{steps[name]}</Artwork>;
}
