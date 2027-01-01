import type { gallery } from "@/data/gallery";

/** Simple line-and-shape scenes that stand in for the clinic photos. */
export function GalleryArt({ id }: { id: (typeof gallery)[number]["id"] }) {
  const s = { fill: "none", stroke: "var(--link)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden className="absolute inset-0 size-full">
      <path fill="var(--men)" d="M0 0h600v400H0z" />
      <path fill="var(--women)" d="M0 318h600v82H0z" />
      {id === "reception" && (
        <g transform="translate(66 48) scale(.82)">
          <rect x="70" y="70" width="110" height="130" rx="55" fill="var(--bg)" />
          <path {...s} d="M125 70v130M70 140h110" opacity=".5" />
          <path fill="var(--brand)" d="M230 214h290a14 14 0 0 1 14 14v90H216v-90a14 14 0 0 1 14-14Z" />
          <path fill="var(--royal)" d="M216 318v-60c90 0 120 60 210 60Z" />
          <rect x="380" y="158" width="86" height="56" rx="8" fill="var(--bg)" stroke="var(--link)" strokeWidth="3" />
          <path {...s} d="M285 214v-26m0 0c-20 0-26-14-26-28 18 0 26 12 26 28Zm0-8c0-18 8-32 28-34 2 20-10 34-28 34Z" />
          <path {...s} d="M300 90h180" /><circle cx="330" cy="104" r="14" fill="var(--bg)" stroke="var(--link)" strokeWidth="3" /><circle cx="450" cy="104" r="14" fill="var(--bg)" stroke="var(--link)" strokeWidth="3" />
        </g>
      )}
      {id === "treatment" && (
        <g>
          <rect x="390" y="56" width="140" height="150" rx="20" fill="var(--bg)" /><path {...s} d="M460 56v150M390 130h140" opacity=".5" />
          <rect x="90" y="214" width="380" height="40" rx="20" fill="var(--brand)" />
          <path fill="var(--royal)" d="M90 234c0-34 22-50 60-50h34v50Z" />
          <path {...s} d="m140 254 40 86m0-86-40 86m240-86 40 86m0-86-40 86" />
          <path {...s} d="M60 60v120c20-20 40-20 60 0V60" opacity=".5" />
        </g>
      )}
      {id === "equipment" && (
        <g>
          <circle cx="160" cy="246" r="86" fill="var(--brand)" /><path d="M92 196c40-24 100-22 136 6" {...s} stroke="var(--bg)" opacity=".8" />
          <path {...s} strokeWidth="7" d="M300 330V200h230v130M345 330V200m140 130V200" />
          <rect x="280" y="96" width="120" height="14" rx="7" fill="var(--royal)" /><rect x="266" y="74" width="22" height="58" rx="9" fill="var(--royal)" /><rect x="392" y="74" width="22" height="58" rx="9" fill="var(--royal)" />
          <rect x="270" y="326" width="280" height="16" rx="8" fill="var(--bg)" />
        </g>
      )}
      {id === "care" && (
        <g transform="translate(132 126) scale(.58)">
          <circle cx="212" cy="118" r="34" fill="var(--royal)" /><path fill="var(--royal)" d="M150 318c-6-90 14-148 62-148 30 0 50 18 78 46l60 34-14 24-74-26v70Z" />
          <circle cx="410" cy="150" r="32" fill="var(--brand)" /><path fill="var(--brand)" d="M350 318c-4-74 16-122 60-122 46 0 66 48 62 122Z" />
          <rect x="300" y="300" width="240" height="26" rx="13" fill="var(--bg)" />
        </g>
      )}
    </svg>
  );
}
