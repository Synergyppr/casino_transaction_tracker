export function PropertyBuildingIcon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 100 112"
      width={32}
      height={32}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color }}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M44 16 50 3l6 13M50 3v13M32 20v-4h36v4"/>
      <rect x="12" y="20" width="76" height="20" rx="6"/>
      {/* Vector lettering keeps the CASINO sign independent of installed fonts. */}
      <g strokeWidth="1.8">
        <path d="M26 26h-3a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h3M31 34l3-8h1l3 8m-6-3h5M49 26h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4M54 26h5m-2.5 0v8M54 34h5M64 34v-8l6 8v-8M79 26h-1a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h1a3 3 0 0 0 3-3v-2a3 3 0 0 0-3-3Z"/>
      </g>
      <path d="M30 40v63M34 40v63M66 40v63M70 40v63M10 103V49h20M70 49h20v54M17 49v-9m66 9v-9"/>
      <path d="M4 103h92v6H4zM46 103V91h8v12M50 91v12"/>
      <g strokeWidth="2">
        <path d="M40 50v4m10-4v4m10-4v4M40 61v4m10-4v4m10-4v4M40 72v4m10-4v4m10-4v4M40 83v4m10-4v4m10-4v4M40 94v4m20-4v4"/>
        <path d="M17 57v4m6-4v4M17 69v4m6-4v4M17 81v4m6-4v4M17 93v4m6-4v4M77 57v4m6-4v4M77 69v4m6-4v4M77 81v4m6-4v4M77 93v4m6-4v4"/>
      </g>
    </svg>
  );
}
