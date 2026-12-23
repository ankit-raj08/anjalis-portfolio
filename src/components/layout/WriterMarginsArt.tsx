export function WriterMarginsArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden lg:block"
    >
      {/* Left margin */}
      <svg
        viewBox="0 0 180 4200"
        preserveAspectRatio="xMinYMin slice"
        className="absolute left-0 top-0 h-full w-44"
        fill="none"
      >
        <defs>
          <filter id="margins-chalk-left" x="-15%" y="-5%" width="130%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g filter="url(#margins-chalk-left)">
          <path
            d="M34 780 Q 82 765 124 784 M42 798 Q 88 786 118 802"
            stroke="#9CA29A"
            strokeOpacity="0.42"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M24 960 L110 925 M32 978 L120 942 M27 996 L100 964"
            stroke="#A5ABA0"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text
            x="40"
            y="1120"
            fill="#5A615B"
            fillOpacity="0.28"
            fontSize="20"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(-5 40 1120)"
          >
            {"//"}
          </text>
          <path
            d="M42 1320 C 78 1295, 120 1335, 94 1365 C 72 1388, 38 1355, 68 1335"
            stroke="#9CA29A"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M64 1620 C 48 1620, 48 1648, 36 1662 C 48 1676, 48 1704, 64 1704"
            stroke="#5A615B"
            strokeOpacity="0.38"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M26 1920 Q 85 1908 138 1922 M34 1936 Q 95 1926 132 1938"
            stroke="#FF3B0A"
            strokeOpacity="0.25"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text
            x="54"
            y="2200"
            fill="#5A615B"
            fillOpacity="0.28"
            fontSize="22"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(4 54 2200)"
          >
            ¶
          </text>
          <path
            d="M32 2460 C 68 2430, 112 2485, 138 2450 C 100 2480, 58 2495, 38 2475"
            stroke="#A5ABA0"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M45 2780 L122 2755 M52 2800 L130 2774 M48 2820 L108 2800"
            stroke="#9CA29A"
            strokeOpacity="0.4"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M38 3120 Q 78 3095 114 3125 M102 3126 L116 3126 L112 3112"
            stroke="#5A615B"
            strokeOpacity="0.38"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="48"
            y="3400"
            fill="#FF3B0A"
            fillOpacity="0.28"
            fontSize="21"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(-4 48 3400)"
          >
            *
          </text>
          <path
            d="M30 3680 C 72 3655, 108 3715, 76 3740 C 46 3760, 28 3710, 62 3695"
            stroke="#A5ABA0"
            strokeOpacity="0.42"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Right margin */}
      <svg
        viewBox="0 0 180 4200"
        preserveAspectRatio="xMaxYMin slice"
        className="absolute right-0 top-0 h-full w-44"
        fill="none"
      >
        <defs>
          <filter id="margins-chalk-right" x="-15%" y="-5%" width="130%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              seed="17"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.1"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <g filter="url(#margins-chalk-right)">
          <path
            d="M68 790 C 52 790, 52 818, 40 832 C 52 846, 52 874, 68 874"
            stroke="#5A615B"
            strokeOpacity="0.38"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M50 1000 C 88 978, 132 1012, 105 1042 C 82 1064, 48 1035, 78 1015"
            stroke="#FF3B0A"
            strokeOpacity="0.25"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <text
            x="75"
            y="1240"
            fill="#5A615B"
            fillOpacity="0.28"
            fontSize="21"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(5 75 1240)"
          >
            *
          </text>
          <path
            d="M45 1480 L135 1455 M55 1498 L145 1472 M62 1516 L128 1495"
            stroke="#A5ABA0"
            strokeOpacity="0.45"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <text
            x="65"
            y="1780"
            fill="#5A615B"
            fillOpacity="0.28"
            fontSize="21"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(-4 65 1780)"
          >
            note:
          </text>
          <path
            d="M70 2060 Q 108 2038 138 2062"
            stroke="#9CA29A"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M55 2380 L70 2395 L102 2358"
            stroke="#5A615B"
            strokeOpacity="0.38"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M52 2700 C 90 2670, 135 2720, 100 2750 C 70 2772, 35 2730, 72 2710"
            stroke="#A5ABA0"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text
            x="78"
            y="3020"
            fill="#5A615B"
            fillOpacity="0.28"
            fontSize="21"
            fontFamily="var(--font-handwritten), cursive"
            transform="rotate(3 78 3020)"
          >
            ^
          </text>
          <path
            d="M48 3300 Q 95 3285 142 3302 M58 3316 Q 102 3304 135 3316"
            stroke="#FF3B0A"
            strokeOpacity="0.25"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M60 3620 L128 3595 M68 3638 L138 3612 M58 3655 L115 3632"
            stroke="#9CA29A"
            strokeOpacity="0.42"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
