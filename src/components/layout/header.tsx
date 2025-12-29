import Link from 'next/link';

const AiclexLogo = () => (
  <svg
    width="120"
    height="36"
    viewBox="0 0 140 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_102_2)">
      <path
        d="M20.3734 1.93359L0.5 38.0001H8.46875L15.3535 25.1328H34.5508L41.4355 38.0001H49.4043L29.5293 1.93359H20.3734ZM30.9316 19.5312L24.9512 8.33984L18.9707 19.5312H30.9316Z"
        fill="url(#paint0_linear_102_2)"
      />
      <path
        d="M20.3734 1.93359L0.5 38.0001H8.46875L15.3535 25.1328H34.5508L41.4355 38.0001H49.4043L29.5293 1.93359H20.3734ZM30.9316 19.5312L24.9512 8.33984L18.9707 19.5312H30.9316Z"
        fill="url(#paint1_linear_102_2)"
      />
      <text
        x="45"
        y="30"
        fontFamily="Poppins, sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="#0A1E5C"
      >
        AICLEX
      </text>
    </g>
    <defs>
      <linearGradient
        id="paint0_linear_102_2"
        x1="24.9521"
        y1="1.93359"
        x2="24.9521"
        y2="38.0001"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#FF8C00" />
        <stop offset="1" stopColor="#FFA500" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_102_2"
        x1="24.9521"
        y1="1.93359"
        x2="24.9521"
        y2="38.0001"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#4A90E2" />
        <stop offset="1" stopColor="#50E3C2" />
      </linearGradient>
      <clipPath id="clip0_102_2">
        <rect width="140" height="40" fill="white" />
      </clipPath>
    </defs>
  </svg>
);


export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <AiclexLogo />
        </Link>
      </div>
    </header>
  );
}
