import React from 'react';

interface BrandMarkProps {
  className?: string;
  color?: string;
}

/**
 * Geometric Twin-D Monogram faithfully vectorised from the official Dream Design studio mark.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-9 h-9',
  color = 'currentColor',
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left interlocking D block */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 10H31C41 10 47.5 16.5 47.5 27V44H25.5V56.5C25.5 68 34.5 75.5 47.5 75.5V90H34C20.5 90 12 80.5 12 66V10Z"
        fill={color}
      />
      {/* Left inner inverted eye/D stroke */}
      <path
        d="M32.5 51.5L46.5 65.5C40.5 70 31.5 68.5 28.5 62C26.5 57.5 28.5 53.5 32.5 51.5Z"
        stroke={color}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Right interlocking D block */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M88 90H69C59 90 52.5 83.5 52.5 73V56H74.5V43.5C74.5 32 65.5 24.5 52.5 24.5V10H66C79.5 10 88 19.5 88 34V90Z"
        fill={color}
      />
      {/* Right inner inverted eye/D stroke */}
      <path
        d="M67.5 48.5L53.5 34.5C59.5 30 68.5 31.5 71.5 38C73.5 42.5 71.5 46.5 67.5 48.5Z"
        stroke={color}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};
