interface RobotAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 'size-9',
  md: 'size-12',
  lg: 'size-16',
};

export const RobotAvatar = ({ size = 'lg', animated = true, className = '' }: RobotAvatarProps) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${sizeMap[size]} ${animated ? 'sjr-bot-float' : ''} ${className}`}
  >
    <defs>
      <linearGradient id="sjrRobotShell" x1="16" y1="18" x2="80" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1f8a59" />
        <stop offset="100%" stopColor="#123826" />
      </linearGradient>
      <linearGradient id="sjrRobotVisor" x1="26" y1="36" x2="70" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0e2a1d" />
        <stop offset="100%" stopColor="#163e2c" />
      </linearGradient>
    </defs>

    {/* Subtle ambient shadow */}
    <ellipse cx="48" cy="88" rx="22" ry="4" fill="#153b2a" fillOpacity="0.18" />

    {/* Robot Torso */}
    <rect x="28" y="61" width="40" height="22" rx="10" fill="url(#sjrRobotShell)" stroke="#d6e6dc" strokeWidth="2" />
    {/* Chest core badge */}
    <circle cx="48" cy="72" r="5" fill="#ff8c00" />
    <circle cx="48" cy="72" r="2.2" fill="#fff7eb" />

    {/* Friendly side arms */}
    <rect x="18" y="64" width="8" height="14" rx="4" fill="#177249" stroke="#d6e6dc" strokeWidth="1.5" />
    <rect x="70" y="64" width="8" height="14" rx="4" fill="#177249" stroke="#d6e6dc" strokeWidth="1.5" />

    {/* Animated Head Group */}
    <g className={animated ? 'sjr-bot-head' : ''}>
      {/* Antenna */}
      <line x1="48" y1="14" x2="48" y2="24" stroke="#153b2a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="48" cy="12" r="4.5" fill="#ff8c00" />
      <circle cx="48" cy="12" r="2" fill="#fff6e6" />

      {/* Ear sensors */}
      <rect x="16" y="37" width="6" height="14" rx="3" fill="#ff8c00" />
      <rect x="74" y="37" width="6" height="14" rx="3" fill="#ff8c00" />

      {/* Head casing */}
      <rect x="21" y="23" width="54" height="40" rx="16" fill="url(#sjrRobotShell)" stroke="#ffffff" strokeWidth="2.5" />

      {/* Visor */}
      <rect x="27" y="31" width="42" height="24" rx="10" fill="url(#sjrRobotVisor)" stroke="#4ade80" strokeOpacity="0.4" strokeWidth="1.2" />

      {/* Blinking Eyes */}
      <ellipse cx="39" cy="41" rx="4" ry="4.5" fill="#ffcf80" className={animated ? 'sjr-bot-eye' : ''} />
      <ellipse cx="57" cy="41" rx="4" ry="4.5" fill="#ffcf80" className={animated ? 'sjr-bot-eye' : ''} />
      <circle cx="37.8" cy="39.5" r="1.2" fill="#ffffff" />
      <circle cx="55.8" cy="39.5" r="1.2" fill="#ffffff" />

      {/* Welcoming Smile */}
      <path
        d="M42 49.5C44.5 52 51.5 52 54 49.5"
        stroke="#4ade80"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  </svg>
);
