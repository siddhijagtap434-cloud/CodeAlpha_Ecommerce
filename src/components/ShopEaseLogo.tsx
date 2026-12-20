export function ShopEaseLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <svg
      width={inverted ? '24' : '28'}
      height={inverted ? '24' : '28'}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" rx="8" fill={inverted ? '#FAF8F5' : '#1F2124'} />
      <path
        d="M9 11V9.5C9 7.01472 11.0147 5 13.5 5H14.5C16.9853 5 19 7.01472 19 9.5V11"
        stroke="#C69749"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect
        x="6.5"
        y="10.5"
        width="15"
        height="12"
        rx="3"
        stroke={inverted ? '#1F2124' : '#FAF8F5'}
        strokeWidth="1.8"
      />
    </svg>
  );
}
