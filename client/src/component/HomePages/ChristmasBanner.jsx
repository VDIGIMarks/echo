export default function ChristmasBanner() {
    return (
        <div className="relative inline-flex flex-col items-center pt-6 pb-3 select-none pointer-events-none">
            {/* Soft warm ambient glow behind the crest */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -inset-x-6 -inset-y-2 rounded-full blur-2xl opacity-55"
                style={{
                    background:
                        "radial-gradient(ellipse at center, rgba(226, 180, 92, 0.55) 0%, rgba(160, 20, 30, 0.35) 50%, rgba(0, 0, 0, 0) 78%)",
                }}
            />

            {/* Main Ornate Crest */}
            <div className="relative flex flex-col items-center px-9 sm:px-12 pt-6 pb-5 sm:pt-7 sm:pb-5">
                {/* SVG Ornamental Frame */}
                <svg
                    viewBox="0 0 420 150"
                    className="absolute inset-0 w-full h-full drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="echoCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#9E1420" stopOpacity="0.96" />
                            <stop offset="48%" stopColor="#6D0A14" stopOpacity="0.97" />
                            <stop offset="100%" stopColor="#42050B" stopOpacity="0.98" />
                        </linearGradient>
                        <linearGradient id="echoGold" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFF0B8" />
                            <stop offset="35%" stopColor="#E4B95F" />
                            <stop offset="68%" stopColor="#B8822D" />
                            <stop offset="100%" stopColor="#F5D78E" />
                        </linearGradient>
                    </defs>

                    {/* Outer scalloped royal crest */}
                    <path
                        d="M210 10 C255 10, 295 22, 340 24 C372 25, 396 42, 398 75 C396 108, 372 125, 340 126 C295 128, 255 140, 210 140 C165 140, 125 128, 80 126 C48 125, 24 108, 22 75 C24 42, 48 25, 80 24 C125 22, 165 10, 210 10 Z"
                        fill="url(#echoCrimson)"
                        stroke="url(#echoGold)"
                        strokeWidth="3.5"
                    />
                    {/* Inner delicate gold filigree border */}
                    <path
                        d="M210 18 C252 18, 290 29, 335 31 C364 32, 386 47, 388 75 C386 103, 364 118, 335 119 C290 121, 252 132, 210 132 C168 132, 130 121, 85 119 C56 118, 34 103, 32 75 C34 47, 56 32, 85 31 C130 29, 168 18, 210 18 Z"
                        fill="none"
                        stroke="url(#echoGold)"
                        strokeWidth="1.2"
                        strokeOpacity="0.85"
                    />

                    {/* Side gold swirls */}
                    <path
                        d="M22 75 C8 60, 4 42, 16 32 C22 27, 26 35, 20 41"
                        fill="none"
                        stroke="url(#echoGold)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                    <path
                        d="M22 75 C8 90, 4 108, 16 118 C22 123, 26 115, 20 109"
                        fill="none"
                        stroke="url(#echoGold)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                    <path
                        d="M398 75 C412 60, 416 42, 404 32 C398 27, 394 35, 400 41"
                        fill="none"
                        stroke="url(#echoGold)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                    <path
                        d="M398 75 C412 90, 416 108, 404 118 C398 123, 394 115, 400 109"
                        fill="none"
                        stroke="url(#echoGold)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Top decorative gold star & holly accent */}
                <svg
                    viewBox="0 0 120 34"
                    className="absolute -top-5 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
                    aria-hidden="true"
                >
                    <path
                        d="M60 22 C44 10, 28 10, 14 22 C28 28, 44 28, 60 22 Z"
                        fill="#1E6B38"
                        stroke="#E4B95F"
                        strokeWidth="1.2"
                    />
                    <path
                        d="M60 22 C76 10, 92 10, 106 22 C92 28, 76 28, 60 22 Z"
                        fill="#1E6B38"
                        stroke="#E4B95F"
                        strokeWidth="1.2"
                    />
                    {/* Red berries */}
                    <circle cx="52" cy="24" r="3.4" fill="#D91E2A" stroke="#F5D78E" strokeWidth="0.7" />
                    <circle cx="68" cy="24" r="3.4" fill="#D91E2A" stroke="#F5D78E" strokeWidth="0.7" />
                    <circle cx="60" cy="27" r="3.4" fill="#B8121E" stroke="#F5D78E" strokeWidth="0.7" />
                    {/* 8-point North Star */}
                    <path
                        d="M60 0 L63 9 L72 12 L63 15 L60 24 L57 15 L48 12 L57 9 Z"
                        fill="#FFF0B8"
                        stroke="#C69438"
                        strokeWidth="0.8"
                    />
                </svg>

                {/* Text Content */}
                <span
                    className="relative z-10 text-3xl sm:text-4xl md:text-[2.7rem] leading-[1.2] py-0.5 px-1 tracking-wide whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
                    style={{
                        fontFamily: "'Great Vibes', 'Playfair Display', Georgia, serif",
                        background:
                            "linear-gradient(180deg, #FFF6D2 0%, #F2D28B 48%, #C9963C 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    Merry Christmas
                </span>

                <div className="relative z-10 flex items-center gap-2 mt-1">
                    <span className="w-6 sm:w-8 h-px bg-gradient-to-r from-transparent to-[#F2D28B]" />
                    <span
                        className="text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            color: "#F8E3AE",
                        }}
                    >
                        &amp; Happy New Year
                    </span>
                    <span className="w-6 sm:w-8 h-px bg-gradient-to-l from-transparent to-[#F2D28B]" />
                </div>

                {/* Bottom gold star medallion */}
                <svg
                    viewBox="0 0 60 24"
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 sm:w-14 h-auto drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)]"
                    aria-hidden="true"
                >
                    <path
                        d="M30 2 L33 9 L41 12 L33 15 L30 22 L27 15 L19 12 L27 9 Z"
                        fill="#FFF0B8"
                        stroke="#C69438"
                        strokeWidth="0.9"
                    />
                    <circle cx="10" cy="12" r="2.2" fill="#E4B95F" />
                    <circle cx="50" cy="12" r="2.2" fill="#E4B95F" />
                </svg>
            </div>
        </div>
    );
}
