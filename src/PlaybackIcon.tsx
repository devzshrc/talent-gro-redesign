import { Pause, Play, RotateCcw } from "lucide-react";

export function PlaybackIcon({
  playing,
  replay = false,
}: {
  playing: boolean;
  replay?: boolean;
}) {
  return (
    <span className="playbackIcon" aria-hidden="true">
      <Pause data-show={playing} />
      <RotateCcw data-show={!playing && replay} />
      <Play data-show={!playing && !replay} />
    </span>
  );
}
