import type { ReactNode } from "react";

/**
 * Signature Wavelength multi-color metro/wave track SVGs.
 * Exact Wavelength palette:
 *   Purple  #a184fa | Magenta #f677fd | Orange #f9720d
 *   Yellow  #ffdd03 | Mint    #63f6b5 | Blue   #678efd
 *   Ink     #262521
 */

export function HeroTracks() {
  return (
    <div className="wl-hero-tracks" aria-hidden="true">
      {/* Left rail complex */}
      <svg
        className="wl-track-left"
        viewBox="0 0 260 880"
        fill="none"
        preserveAspectRatio="xMinYMin meet"
      >
        {/* Top curved orange & mint feeder pipes */}
        <path
          d="M 88 -10 C 88 70, 42 86, 42 160 V 210"
          stroke="#262521"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 88 -10 C 88 70, 42 86, 42 160 V 210"
          stroke="#f9720d"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M 88 -10 C 88 70, 42 86, 42 160 V 210"
          className="wl-dash wl-dash-dark"
          strokeWidth="2.5"
          strokeDasharray="6 14"
          strokeLinecap="round"
        />

        <path
          d="M 118 -10 C 118 78, 72 98, 72 170 V 210"
          stroke="#262521"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 118 -10 C 118 78, 72 98, 72 170 V 210"
          stroke="#63f6b5"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M 118 -10 C 118 78, 72 98, 72 170 V 210"
          className="wl-dash wl-dash-dark wl-dash-slow"
          strokeWidth="2.5"
          strokeDasharray="4 16"
          strokeLinecap="round"
        />

        {/* Diagonal striped junction block */}
        <g transform="translate(26 172)">
          <rect
            width="62"
            height="58"
            rx="6"
            fill="#f9720d"
            stroke="#262521"
            strokeWidth="2.5"
          />
          <path
            d="M 4 52 L 54 4 M 22 54 L 58 18 M 4 30 L 30 4"
            stroke="#fff"
            strokeWidth="7"
            strokeLinecap="square"
          />
          <rect
            width="62"
            height="58"
            rx="6"
            fill="none"
            stroke="#262521"
            strokeWidth="2.5"
          />
        </g>

        {/* Main vertical 3-lane magenta / purple / magenta trunk curving down-right */}
        <path
          d="M 38 230 V 530 C 38 615, 92 675, 138 775 L 185 885"
          stroke="#262521"
          strokeWidth="22"
        />
        <path
          d="M 38 230 V 530 C 38 615, 92 675, 138 775 L 185 885"
          stroke="#f677fd"
          strokeWidth="17"
        />
        <path
          d="M 38 230 V 530 C 38 615, 92 675, 138 775 L 185 885"
          className="wl-dash wl-dash-white"
          strokeWidth="2.5"
          strokeDasharray="3 13"
          strokeLinecap="round"
        />

        <path
          d="M 58 230 V 525 C 58 605, 112 666, 158 765 L 206 885"
          stroke="#262521"
          strokeWidth="22"
        />
        <path
          d="M 58 230 V 525 C 58 605, 112 666, 158 765 L 206 885"
          stroke="#a184fa"
          strokeWidth="17"
        />
        <path
          d="M 58 230 V 525 C 58 605, 112 666, 158 765 L 206 885"
          className="wl-dash wl-dash-dark wl-dash-reverse"
          strokeWidth="2.2"
          strokeDasharray="4 14"
          strokeLinecap="round"
        />

        <path
          d="M 78 230 V 520 C 78 594, 132 656, 178 756 L 228 885"
          stroke="#262521"
          strokeWidth="22"
        />
        <path
          d="M 78 230 V 520 C 78 594, 132 656, 178 756 L 228 885"
          stroke="#f9720d"
          strokeWidth="17"
        />
        <path
          d="M 78 230 V 520 C 78 594, 132 656, 178 756 L 228 885"
          className="wl-dash wl-dash-white wl-dash-slow"
          strokeWidth="2.2"
          strokeDasharray="5 15"
          strokeLinecap="round"
        />
      </svg>

      {/* Right rail complex */}
      <svg
        className="wl-track-right"
        viewBox="0 0 280 880"
        fill="none"
        preserveAspectRatio="xMaxYMin meet"
      >
        {/* Upper elbow sweeping in from the right edge */}
        <path
          d="M 290 218 H 92 C 56 218, 38 236, 38 272 V 560"
          stroke="#262521"
          strokeWidth="20"
        />
        <path
          d="M 290 218 H 92 C 56 218, 38 236, 38 272 V 560"
          stroke="#f677fd"
          strokeWidth="15"
        />
        <path
          d="M 290 218 H 92 C 56 218, 38 236, 38 272 V 560"
          className="wl-dash wl-dash-white"
          strokeWidth="2.5"
          strokeDasharray="4 14"
          strokeLinecap="round"
        />

        <path
          d="M 290 238 H 100 C 72 238, 58 252, 58 280 V 560"
          stroke="#262521"
          strokeWidth="20"
        />
        <path
          d="M 290 238 H 100 C 72 238, 58 252, 58 280 V 560"
          stroke="#ffdd03"
          strokeWidth="15"
        />
        <path
          d="M 290 238 H 100 C 72 238, 58 252, 58 280 V 560"
          className="wl-dash wl-dash-dark wl-dash-slow"
          strokeWidth="2.5"
          strokeDasharray="3 13"
          strokeLinecap="round"
        />

        <path
          d="M 290 258 H 108 C 88 258, 78 268, 78 288 V 560"
          stroke="#262521"
          strokeWidth="20"
        />
        <path
          d="M 290 258 H 108 C 88 258, 78 268, 78 288 V 560"
          stroke="#a184fa"
          strokeWidth="15"
        />
        <path
          d="M 290 258 H 108 C 88 258, 78 268, 78 288 V 560"
          className="wl-dash wl-dash-white wl-dash-reverse"
          strokeWidth="2.2"
          strokeDasharray="5 15"
          strokeLinecap="round"
        />

        {/* Lower stacked spectrum vertical pillar (mint / orange / yellow / pink / blue) */}
        <g transform="translate(152 575)">
          <rect
            x="0"
            y="0"
            width="66"
            height="48"
            rx="10"
            fill="#63f6b5"
            stroke="#262521"
            strokeWidth="2.5"
          />
          <path d="M 6 24 L 60 24" stroke="#262521" strokeWidth="3" />
          <path d="M 10 12 L 56 12" stroke="#262521" strokeWidth="2" strokeDasharray="6 6" />
        </g>
        <path
          d="M 176 623 V 880"
          stroke="#262521"
          strokeWidth="26"
        />
        <path
          d="M 176 623 V 880"
          stroke="#f9720d"
          strokeWidth="21"
        />
        <path
          d="M 198 623 V 880"
          stroke="#262521"
          strokeWidth="24"
        />
        <path
          d="M 198 623 V 880"
          stroke="#ffdd03"
          strokeWidth="19"
        />
        <path
          d="M 176 623 V 880"
          className="wl-dash wl-dash-white"
          strokeWidth="3"
          strokeDasharray="5 14"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function ScaleTracks() {
  return (
    <div className="wl-scale-tracks" aria-hidden="true">
      <svg
        className="wl-scale-left"
        viewBox="0 0 220 200"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M -10 20 C 30 78, 70 92, 230 92"
          stroke="#a184fa"
          strokeWidth="26"
        />
        <path
          d="M -10 46 C 30 104, 70 118, 230 118"
          stroke="#f677fd"
          strokeWidth="26"
        />
        <path
          d="M -10 72 C 30 130, 70 144, 230 144"
          stroke="#63f6b5"
          strokeWidth="24"
        />
        <path
          d="M -10 72 C 30 130, 70 144, 230 144"
          className="wl-dash wl-dash-dark"
          strokeWidth="3.5"
          strokeDasharray="3 16"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="wl-scale-right"
        viewBox="0 0 220 200"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M 230 20 C 190 78, 150 92, -10 92"
          stroke="#f9720d"
          strokeWidth="26"
        />
        <path
          d="M 230 46 C 190 104, 150 118, -10 118"
          stroke="#ffdd03"
          strokeWidth="26"
        />
        <path
          d="M 230 72 C 190 130, 150 144, -10 144"
          stroke="#f677fd"
          strokeWidth="24"
        />
        <path
          d="M 230 72 C 190 130, 150 144, -10 144"
          className="wl-dash wl-dash-dark wl-dash-reverse"
          strokeWidth="3.5"
          strokeDasharray="3 16"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function TestimonialTrack({
  variant,
}: {
  variant: "yellow" | "mint" | "orange" | "hubspot";
}) {
  const color =
    variant === "yellow"
      ? "#ffdd03"
      : variant === "mint"
        ? "#63f6b5"
        : variant === "hubspot"
          ? "#ff5c35"
          : "#f9720d";
  const path1 =
    variant === "orange"
      ? "M -20 56 L 130 18 Q 160 10, 190 22 L 420 96"
      : "M -20 96 L 105 34 Q 130 22, 165 22 L 420 22";
  const path2 =
    variant === "orange"
      ? "M -20 82 L 130 44 Q 160 36, 190 48 L 420 122"
      : "M -20 122 L 105 60 Q 130 48, 165 48 L 420 48";

  return (
    <svg
      className="wl-quote-track"
      viewBox="0 0 400 140"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={path1} stroke={color} strokeWidth="20" strokeLinecap="round" />
      <path
        d={path1}
        className="wl-dash wl-dash-dark"
        strokeWidth="4.5"
        strokeDasharray="2 14"
        strokeLinecap="round"
      />
      <path d={path2} stroke={color} strokeWidth="20" strokeLinecap="round" />
      <path
        d={path2}
        className="wl-dash wl-dash-dark wl-dash-reverse"
        strokeWidth="4.5"
        strokeDasharray="2 14"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BentoTracks({
  kind,
}: {
  kind: "pane" | "insights" | "routing" | "rollout";
}) {
  if (kind === "pane") {
    return (
      <svg
        className="wl-bento-svg"
        viewBox="0 0 640 320"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M 412 -10 V 170" stroke="#63f6b5" strokeWidth="10" />
        <path
          d="M 426 -10 V 170"
          stroke="#262521"
          strokeWidth="2.5"
          strokeDasharray="3 12"
          className="wl-dash"
        />
        <path d="M 442 -10 V 170" stroke="#f9720d" strokeWidth="10" />
        <path d="M -10 236 H 210" stroke="#a184fa" strokeWidth="10" />
        <path d="M -10 254 H 210" stroke="#262521" strokeWidth="2" />
        <path
          d="M -10 254 H 210"
          stroke="#262521"
          strokeWidth="5"
          strokeDasharray="2 18"
          strokeLinecap="round"
          className="wl-dash"
        />
        <path d="M -10 272 H 210" stroke="#63f6b5" strokeWidth="10" />
      </svg>
    );
  }
  if (kind === "insights") {
    return (
      <svg
        className="wl-bento-svg"
        viewBox="0 0 420 320"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M 332 -10 V 175" stroke="#a184fa" strokeWidth="22" />
        <path
          d="M 332 -10 V 175"
          stroke="#262521"
          strokeWidth="3"
          strokeDasharray="3 11"
          className="wl-dash"
        />
        <path d="M 358 -10 V 175" stroke="#f9720d" strokeWidth="16" />
        <path d="M -10 220 H 110" stroke="#f9720d" strokeWidth="18" />
        <path
          d="M -10 220 H 110"
          stroke="#ffdd03"
          strokeWidth="4"
          strokeDasharray="4 14"
          strokeLinecap="round"
          className="wl-dash"
        />
      </svg>
    );
  }
  if (kind === "routing") {
    return (
      <svg
        className="wl-bento-svg"
        viewBox="0 0 420 320"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M 278 -14 L 434 156" stroke="#f677fd" strokeWidth="24" />
        <path
          d="M 278 -14 L 434 156"
          stroke="#ffdd03"
          strokeWidth="8"
          strokeDasharray="6 14"
          className="wl-dash"
        />
        <rect
          x="322"
          y="38"
          width="38"
          height="50"
          rx="6"
          transform="rotate(-42 322 38)"
          fill="#ffdd03"
          stroke="#262521"
          strokeWidth="3"
        />
      </svg>
    );
  }
  return (
    <svg
      className="wl-bento-svg"
      viewBox="0 0 640 320"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M 505 -10 V 175" stroke="#f9720d" strokeWidth="30" />
      <path
        d="M 505 -10 V 175"
        stroke="#ffdd03"
        strokeWidth="5"
        strokeDasharray="7 18"
        strokeLinecap="round"
        className="wl-dash"
      />
      <path
        d="M -10 278 C 12 204, 72 192, 190 192"
        stroke="#f677fd"
        strokeWidth="26"
      />
      <path
        d="M -10 278 C 12 204, 72 192, 190 192"
        stroke="#ffdd03"
        strokeWidth="4.5"
        strokeDasharray="5 16"
        strokeLinecap="round"
        className="wl-dash wl-dash-reverse"
      />
    </svg>
  );
}

export function FooterTracks() {
  return (
    <svg
      className="wl-footer-tracks"
      viewBox="0 0 1440 340"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Vertical feeds from top right */}
      <path d="M 1298 -10 V 105" stroke="#63f6b5" strokeWidth="18" />
      <path d="M 1344 -10 V 115" stroke="#f9720d" strokeWidth="18" />

      {/* Sweeping curved rail 1 (magenta -> purple) */}
      <path
        d="M 1450 86 H 1045 C 972 86, 938 118, 938 185 V 256 C 938 292, 912 310, 868 310 H -10"
        stroke="#f677fd"
        strokeWidth="20"
      />
      {/* Yellow dotted core rail */}
      <path
        d="M 1450 118 H 1055 C 1004 118, 976 144, 976 196 V 268 C 976 300, 948 318, 902 318 H -10"
        stroke="#ffdd03"
        strokeWidth="9"
        strokeDasharray="4 14"
        strokeLinecap="round"
        className="wl-dash"
      />
      {/* Purple inner rail */}
      <path
        d="M 1450 150 H 1068 C 1034 150, 1012 170, 1012 208 V 274 C 1012 308, 986 332, 930 332 H 630"
        stroke="#a184fa"
        strokeWidth="20"
      />
      {/* Bottom accent bar transition */}
      <path d="M 620 310 H 1040" stroke="#ffdd03" strokeWidth="20" />
      <path d="M 1036 310 C 1110 310, 1142 280, 1142 214 V 180 H 1450" stroke="#a184fa" strokeWidth="20" />
      <path d="M 1072 340 C 1152 340, 1184 304, 1184 234 V 210 H 1450" stroke="#f677fd" strokeWidth="20" />
    </svg>
  );
}

export function PlatformNetworkSvg({
  children,
}: {
  children?: ReactNode;
}) {
  return (
    <div className="wl-network-canvas">
      <svg
        className="wl-network-svg"
        viewBox="0 0 920 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Top orange + mint express rail */}
        <path
          d="M 412 330 V 126 C 412 62, 456 38, 526 38 H 930"
          stroke="#f9720d"
          strokeWidth="20"
        />
        <path
          d="M 434 330 V 136 C 434 86, 468 62, 526 62 H 930"
          stroke="#63f6b5"
          strokeWidth="16"
        />
        <path
          d="M 434 330 V 136 C 434 86, 468 62, 526 62 H 930"
          stroke="#262521"
          strokeWidth="4"
          strokeDasharray="3 16"
          strokeLinecap="round"
          className="wl-dash"
        />

        {/* Junction stripe box at center */}
        <g transform="translate(396 205)">
          <rect width="54" height="50" rx="6" fill="#f9720d" stroke="#262521" strokeWidth="2.5" />
          <path d="M 4 44 L 46 4 M 22 46 L 50 18 M 4 24 L 24 4" stroke="#fff" strokeWidth="6" />
          <rect width="54" height="50" rx="6" fill="none" stroke="#262521" strokeWidth="2.5" />
        </g>

        {/* Bottom horizontal multi-segment trunk (magenta -> yellow -> orange) */}
        <path
          d="M 10 420 L 76 348 C 92 330, 114 322, 146 322 H 498 C 534 322, 560 330, 594 348 L 732 420"
          stroke="#f677fd"
          strokeWidth="26"
        />
        <path
          d="M 220 322 H 498"
          stroke="#ffdd03"
          strokeWidth="26"
        />
        <path
          d="M 498 322 C 534 322, 560 330, 594 348 L 732 420"
          stroke="#f9720d"
          strokeWidth="26"
        />
        <path
          d="M 10 420 L 76 348 C 92 330, 114 322, 146 322 H 498 C 534 322, 560 330, 594 348 L 732 420"
          stroke="#262521"
          strokeWidth="5"
          strokeDasharray="2 16"
          strokeLinecap="round"
          className="wl-dash wl-dash-slow"
        />

        {/* Right vertical magenta + yellow spur */}
        <path
          d="M 790 420 V 214 C 790 176, 816 154, 856 154 H 930"
          stroke="#f677fd"
          strokeWidth="20"
        />
        <path
          d="M 790 420 V 214 C 790 176, 816 154, 856 154 H 930"
          stroke="#262521"
          strokeWidth="3.5"
          strokeDasharray="3 14"
          strokeLinecap="round"
          className="wl-dash wl-dash-reverse"
        />
        <path
          d="M 848 420 V 262 C 848 228, 868 206, 902 206 H 930"
          stroke="#ffdd03"
          strokeWidth="16"
        />
        <path
          d="M 848 420 V 262 C 848 228, 868 206, 902 206 H 930"
          stroke="#262521"
          strokeWidth="3.5"
          strokeDasharray="2 12"
          strokeLinecap="round"
          className="wl-dash"
        />
      </svg>
      {children}
    </div>
  );
}
