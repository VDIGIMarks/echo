import React from "react";
import { Link } from "react-router-dom";
import {
    TreePine,
    Home,
    TrendingUp,
    MapPin,
    ShieldCheck,
    Waves,
    Mountain,
    Milestone,
    Rocket,
    Download,
    Phone,
} from "lucide-react";

// 1. Import your PDF file

import christmasHeroBg from "../../assets/christmas-hero-bg.jpg";
import christmasHeroMobile from "../../assets/christmas-hero-mobile.jpg";
import ChristmasBanner from "./ChristmasBanner";

const palette = {
    forestDeep: "#16241C",
    gold: "#C6A15B",
    goldSoft: "#E8CE9A",
    ivory: "#F4EFE6",
    charcoal: "#0E0E0D",
};

const navLinks = [
    "Home",
    "About Us",
    "Villas",
    "Amenities",
    "Investment",
    "Gallery",
    "Location",
    "Contact Us",
];

const statBar = [
    {
        icon: TreePine,
        title: "Nature",
        desc: "Surrounded by Lush Greenery",
    },
    {
        icon: Home,
        title: "Luxury Villas",
        desc: "Premium Living Redefine",
    },
    {
        icon: TrendingUp,
        title: "High Returns",
        desc: "Best Investment Opportunity",
    },
    {
        icon: MapPin,
        title: "Prime Location",
        desc: "Near Jim Corbett National Park",
    },
    {
        icon: ShieldCheck,
        title: "Secure Investment",
        desc: "Gated Community with 24/7 Security",
    },
];

const highlights = [
    {
        icon: Home,
        title: "Luxury Villas",
        desc: "Spacious & Premium Living",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    },
    {
        icon: Waves,
        title: "World Class Amenities",
        desc: "Experience Comfort & Luxury",
        image:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop",
    },
    {
        icon: Mountain,
        title: "Scenic Location",
        desc: "Close to Nature, Close to Peace",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1IWjSMNvWu6XWz4yHv0zIAt35AqkgjNDrgnO_7CI9pA&s=10",
    },
    {
        icon: Milestone,
        title: "International Flavours",
        desc: "Taste the world, beautifully curated for you.",
        image:
            "https://st2.depositphotos.com/25797126/49426/i/1600/depositphotos_494268048-stock-photo-laid-table-food-breakfast-terrace.jpg",
    },
];

export default function EchoHome() {
    return (
        <div style={{ backgroundColor: palette.ivory }}>
            {/* ============ HERO (MOBILE) ============ */}
            <section
                className="relative w-full min-h-[100svh] md:hidden flex flex-col justify-between overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(180deg, rgba(4,10,24,0.45) 0%, rgba(4,10,24,0.06) 24%, rgba(4,10,24,0.02) 54%, rgba(6,14,20,0.45) 74%, rgba(6,14,18,0.86) 100%), url(${christmasHeroMobile})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center top",
                }}
            >
                {/* MERRY CHRISTMAS & HAPPY NEW YEAR CREST (sits in top starry sky above Santa) */}
                <div className="relative z-20 w-full flex justify-center pt-[74px] sm:pt-[84px]">
                    <div className="scale-[0.74] sm:scale-[0.84] origin-top">
                        <ChristmasBanner />
                    </div>
                </div>

                {/* OPEN CENTER WINDOW: keeps Santa sleigh, Christmas tree, gifts & glowing pool unobstructed */}
                <div className="flex-1 min-h-[190px] sm:min-h-[260px]" aria-hidden="true" />

                {/* HERO CONTENT (cleanly anchored at the bottom foreground) */}
                <div className="relative z-10 w-full px-6 sm:px-10 pt-8 pb-10 text-center">
                    <p
                        className="uppercase tracking-[0.24em] text-[10px] sm:text-xs font-medium mb-2.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]"
                        style={{ color: palette.goldSoft }}
                    >
                        Echo The Jungle Resort &amp; Villa
                    </p>
                    <h1
                        className="text-white text-[2.3rem] sm:text-5xl leading-[1.08] mb-3.5 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                        Where Nature
                        <br />
                        Meets Opportunity
                    </h1>

                    <p className="text-white/95 text-sm sm:text-base mb-6 leading-relaxed max-w-sm mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                        A Premium Resort &amp; Villa &amp; Destination Near By Jim Corbett
                    </p>

                    <Link
                        to="/resort"
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-[1.03] hover:brightness-105"
                        style={{ backgroundColor: palette.goldSoft, color: palette.charcoal }}
                    >
                        <Rocket size={17} />
                        Explore Project
                    </Link>
                </div>
            </section>

            {/* ============ HERO (DESKTOP) ============ */}
            <section
                className="relative hidden md:flex w-full min-h-screen flex-col justify-center overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(180deg, rgba(6,14,28,0.42) 0%, rgba(10,14,20,0.14) 40%, rgba(8,12,18,0.28) 100%), linear-gradient(90deg, rgba(8,12,18,0.58) 0%, rgba(8,12,18,0.3) 42%, rgba(8,12,18,0) 72%), url(${christmasHeroBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                {/* MERRY CHRISTMAS & HAPPY NEW YEAR CREST */}
                <div className="absolute top-[94px] lg:top-[88px] left-[48%] lg:left-[44%] -translate-x-1/2 z-20 scale-[0.76] lg:scale-[0.8] origin-top">
                    <ChristmasBanner />
                </div>

                {/* HERO CONTENT */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-10 lg:px-14 pt-60 pb-20">
                    <div className="max-w-2xl">
                        <p
                            className="uppercase tracking-[0.28em] text-xs font-medium mb-5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                            style={{ color: palette.goldSoft }}
                        >
                            Echo The Jungle Resort &amp; Villa
                        </p>
                        <h1
                            className="text-white text-6xl md:text-[4.6rem] leading-[1.06] mb-7 drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]"
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                            Where Nature
                            <br />
                            Meets Opportunity
                        </h1>

                        <p className="text-white text-lg md:text-[1.22rem] mb-10 leading-relaxed font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.92)] max-w-xl">
                            A Premium Resort &amp; Villa &amp; Destination Near By Jim Corbett
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/resort"
                                className="inline-flex items-center gap-2.5 px-9 py-4 text-sm font-semibold rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-[1.03] hover:brightness-105"
                                style={{ backgroundColor: palette.goldSoft, color: palette.charcoal }}
                            >
                                <Rocket size={17} />
                                Explore Project
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ STAT BAR ============ */}
            <div
                className="relative z-10 w-full grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 px-6 md:px-14 py-8"
                style={{ backgroundColor: palette.forestDeep }}
            >
                {statBar.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-3">
                        <Icon size={26} style={{ color: palette.gold, flexShrink: 0 }} />
                        <div>
                            <p className="text-sm font-semibold" style={{ color: palette.goldSoft }}>
                                {title}
                            </p>
                            <p className="text-xs mt-0.5" style={{ color: "rgba(244,239,230,0.75)" }}>
                                {desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* ============ PROJECT HIGHLIGHTS ============ */}
            <section className="px-6 md:px-14 py-20">
                <div className="text-center mb-12">
                    <h2
                        className="text-4xl md:text-5xl"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif", color: palette.forestDeep }}
                    >
                        Our Project Highlights
                    </h2>
                    <div className="flex items-center justify-center gap-3 mt-4" style={{ color: palette.gold }}>
                        <span className="w-10 h-px" style={{ backgroundColor: palette.gold }} />
                        <TreePine size={16} />
                        <span className="w-10 h-px" style={{ backgroundColor: palette.gold }} />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {highlights.map(({ icon: Icon, title, desc, image }) => (
                        <div
                            key={title}
                            className="relative rounded-xl overflow-hidden group h-80"
                        >
                            <img
                                src={image}
                                alt={title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(14,20,14,0.9) 100%)",
                                }}
                            />
                            <div
                                className="absolute top-4 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: palette.forestDeep }}
                            >
                                <Icon size={18} style={{ color: palette.goldSoft }} />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                                <p className="text-base font-semibold" style={{ color: palette.goldSoft }}>
                                    {title}
                                </p>
                                <p className="text-xs mt-1" style={{ color: "rgba(244,239,230,0.85)" }}>
                                    {desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
