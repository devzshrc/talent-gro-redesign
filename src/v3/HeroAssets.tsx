/**
 * Purposeful, distinct Hero Visual Assets for Organizations vs Individuals.
 * - Organizations: Clean corporate/campus architecture + executive planning whiteboard (Cobalt Blue accent).
 * - Individuals: Expressive, student & parent friendly career studio objects (HubSpot Orange accent).
 * Zero random decorative clutter lines.
 */

export function OrgHeroAssets() {
  return (
    <div className="wl-hero-assets wl-hero-assets-org" aria-hidden="true">
      {/* Left Asset: Modern Corporate & Campus Architecture */}
      <svg
        className="wl-asset-left"
        viewBox="0 0 260 320"
        fill="none"
      >
        {/* Subtle blueprint base shadow */}
        <ellipse cx="122" cy="294" rx="94" ry="12" fill="#1d4ed8" fillOpacity="0.08" />

        {/* Back Glass Tower */}
        <rect x="92" y="42" width="104" height="248" rx="10" fill="#eef4ff" stroke="#1e293b" strokeWidth="2" />
        <rect x="106" y="60" width="76" height="18" rx="4" fill="#2563eb" fillOpacity="0.16" />
        {/* Clean window facade matrix */}
        {[92, 122, 152, 182, 212].map((y) => (
          <g key={y}>
            <rect x="108" y={y} width="20" height="18" rx="3" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.4" />
            <rect x="135" y={y} width="20" height="18" rx="3" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.4" />
            <rect x="162" y={y} width="20" height="18" rx="3" fill="#ffffff" stroke="#1d4ed8" strokeWidth="1.4" />
          </g>
        ))}

        {/* Front Executive Wing */}
        <rect x="28" y="132" width="96" height="158" rx="10" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
        <path d="M28 158h96" stroke="#1e293b" strokeWidth="1.8" />
        <rect x="40" y="141" width="44" height="8" rx="4" fill="#2563eb" />
        {[172, 198, 224].map((y) => (
          <g key={y}>
            <rect x="42" y={y} width="28" height="16" rx="3" fill="#eff6ff" stroke="#1e293b" strokeWidth="1.4" />
            <rect x="80" y={y} width="28" height="16" rx="3" fill="#2563eb" fillOpacity="0.15" stroke="#1d4ed8" strokeWidth="1.4" />
          </g>
        ))}
        {/* Entrance Lobby */}
        <rect x="62" y="254" width="28" height="36" rx="4" fill="#1d4ed8" />
        <path d="M76 254v36" stroke="#ffffff" strokeWidth="1.5" />

        {/* Architectural Tag Pill */}
        <g transform="translate(116 14)">
          <rect width="122" height="32" rx="8" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="5" fill="#2563eb" />
          <rect x="28" y="12" width="76" height="8" rx="4" fill="#dbeafe" />
        </g>
      </svg>

      {/* Right Asset: Executive Planning Whiteboard */}
      <svg
        className="wl-asset-right"
        viewBox="0 0 270 320"
        fill="none"
      >
        <ellipse cx="142" cy="292" rx="92" ry="11" fill="#1d4ed8" fillOpacity="0.08" />

        {/* Whiteboard Easel Legs */}
        <path d="M84 226L68 286M200 226L216 286M142 226v58" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

        {/* Whiteboard Frame */}
        <rect x="26" y="44" width="224" height="182" rx="14" fill="#ffffff" stroke="#1e293b" strokeWidth="2.2" />
        {/* Top Blue Rail */}
        <path d="M26 76h224" stroke="#e2e8f0" strokeWidth="1.6" />
        <circle cx="44" cy="60" r="4.5" fill="#2563eb" />
        <rect x="56" y="56" width="84" height="8" rx="4" fill="#1e293b" fillOpacity="0.85" />
        <rect x="184" y="53" width="52" height="14" rx="7" fill="#dbeafe" />

        {/* Clean Progress Bars & Stage Roadmap on Whiteboard */}
        <rect x="42" y="92" width="112" height="58" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
        <path d="M54 134l22-18 18 10 26-22 22 8" stroke="#2563eb" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="120" cy="104" r="4" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />

        {/* Right Sticky Note / Milestone Check Card */}
        <rect x="166" y="92" width="68" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" />
        <path d="M178 108h44M178 122h32M178 136h38" stroke="#1d4ed8" strokeWidth="2.2" strokeLinecap="round" />

        {/* Bottom 3 Cohort Columns */}
        {[
          { x: 42, fill: "#2563eb", w: 48 },
          { x: 106, fill: "#10b981", w: 54 },
          { x: 174, fill: "#6366f1", w: 46 },
        ].map((b) => (
          <g key={b.x}>
            <rect x={b.x} y="164" width="56" height="44" rx="7" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.4" />
            <rect x={b.x + 8} y="176" width={b.w - 14} height="7" rx="3.5" fill={b.fill} />
            <rect x={b.x + 8} y="190" width="32" height="6" rx="3" fill="#cbd5e1" />
          </g>
        ))}

        {/* Marker Tray */}
        <rect x="86" y="220" width="104" height="10" rx="5" fill="#1e293b" />
        <rect x="98" y="216" width="24" height="5" rx="2.5" fill="#2563eb" />
        <rect x="130" y="216" width="24" height="5" rx="2.5" fill="#10b981" />
      </svg>
    </div>
  );
}

export function LearnerHeroAssets() {
  return (
    <div className="wl-hero-assets wl-hero-assets-ind" aria-hidden="true">
      {/* Left Asset: Playful Student Studio Stack (Grad Cap + Idea Bulb + Paper Plane) */}
      <svg
        className="wl-asset-left"
        viewBox="0 0 260 320"
        fill="none"
      >
        <ellipse cx="122" cy="292" rx="84" ry="11" fill="#ff5c35" fillOpacity="0.1" />

        {/* Floating Paper Plane */}
        <g className="wl-float-a" transform="translate(154 20) rotate(-10)">
          <path d="M4 26L68 6L42 52L29 33L4 26Z" fill="#ff5c35" stroke="#262521" strokeWidth="2" strokeLinejoin="round" />
          <path d="M68 6L29 33L27 49" stroke="#262521" strokeWidth="1.8" strokeLinejoin="round" />
        </g>

        {/* Glowing Idea Lightbulb Sticker Card */}
        <g className="wl-float-b" transform="translate(20 68) rotate(-5)">
          <rect width="106" height="106" rx="22" fill="#fff2ec" stroke="#262521" strokeWidth="2.2" />
          <circle cx="53" cy="46" r="22" fill="#ffdd03" stroke="#262521" strokeWidth="2" />
          <path d="M45 66h16v8a4 4 0 01-4 4h-8a4 4 0 01-4-4v-8z" fill="#ffffff" stroke="#262521" strokeWidth="2" />
          <path d="M53 16v5M24 46h5M77 46h5M32 25l3.5 3.5M74 25l-3.5 3.5" stroke="#ff5c35" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* Stacked Colorful Books + Graduation Cap */}
        <g transform="translate(46 186)">
          {/* Bottom Book */}
          <rect x="6" y="64" width="154" height="32" rx="7" fill="#63f6b5" stroke="#262521" strokeWidth="2.2" />
          <rect x="24" y="75" width="76" height="9" rx="4.5" fill="#ffffff" />
          {/* Top Book */}
          <rect x="18" y="34" width="142" height="30" rx="7" fill="#ff5c35" stroke="#262521" strokeWidth="2.2" />
          <rect x="34" y="45" width="64" height="8" rx="4" fill="#fff2ec" />
          {/* Graduation Cap on top */}
          <path d="M28 18L90 -6L152 18L90 40L28 18Z" fill="#262521" stroke="#262521" strokeWidth="2" strokeLinejoin="round" />
          <path d="M142 22v22" stroke="#ffdd03" strokeWidth="3" strokeLinecap="round" />
          <circle cx="142" cy="46" r="5" fill="#ffdd03" stroke="#262521" strokeWidth="1.6" />
        </g>
      </svg>

      {/* Right Asset: Career Compass Badge + Rocket + Sketch Card */}
      <svg
        className="wl-asset-right"
        viewBox="0 0 270 320"
        fill="none"
      >
        <ellipse cx="142" cy="292" rx="84" ry="11" fill="#ff5c35" fillOpacity="0.1" />

        {/* Career Compass Dial Card */}
        <g className="wl-float-b" transform="translate(116 32) rotate(5)">
          <rect width="124" height="124" rx="26" fill="#ffffff" stroke="#262521" strokeWidth="2.2" />
          <circle cx="62" cy="62" r="42" fill="#fff2ec" stroke="#262521" strokeWidth="2" />
          <path d="M62 24v8M62 92v8M24 62h8M92 62h8" stroke="#262521" strokeWidth="2" strokeLinecap="round" />
          <path d="M82 42L69 69L42 82L55 55L82 42Z" fill="#ff5c35" stroke="#262521" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="62" cy="62" r="5" fill="#ffffff" stroke="#262521" strokeWidth="2" />
        </g>

        {/* Launch Rocket & Star Sticker */}
        <g className="wl-float-a" transform="translate(26 112) rotate(-8)">
          <rect width="98" height="98" rx="22" fill="#ff5c35" stroke="#262521" strokeWidth="2.2" />
          <path d="M60 36L74 22c-12-2-23 3-30 12L34 45l18 18 11-10c9-7 14-18 12-30z" fill="#ffffff" stroke="#262521" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="55" cy="42" r="5" fill="#ffdd03" stroke="#262521" strokeWidth="1.8" />
          <path d="M32 66L22 76M42 71L35 78" stroke="#ffdd03" strokeWidth="3.2" strokeLinecap="round" />
        </g>

        {/* Portfolio / Skill Milestone Pill Card */}
        <g transform="translate(76 218)">
          <rect width="166" height="64" rx="16" fill="#ffffff" stroke="#262521" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="15" fill="#63f6b5" stroke="#262521" strokeWidth="2" />
          <path d="M26 32l4 4 8-8" stroke="#262521" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="58" y="20" width="84" height="10" rx="5" fill="#262521" />
          <rect x="58" y="37" width="60" height="8" rx="4" fill="#ff5c35" fillOpacity="0.35" />
        </g>
      </svg>
    </div>
  );
}
