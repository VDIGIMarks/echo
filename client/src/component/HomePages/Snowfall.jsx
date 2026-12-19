import { useEffect, useRef } from "react";

function createSoftFlakeSprite(size = 32) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const c = size / 2;

    // Subtle cool-frost halo so flakes remain visible over light ivory sections
    const halo = ctx.createRadialGradient(c, c, size * 0.14, c, c, c);
    halo.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    halo.addColorStop(0.45, "rgba(240, 248, 255, 0.85)");
    halo.addColorStop(0.7, "rgba(180, 200, 215, 0.22)");
    halo.addColorStop(1, "rgba(180, 200, 215, 0)");

    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(c, c, c, 0, Math.PI * 2);
    ctx.fill();

    return canvas;
}

function createCrystalFlakeSprite(size = 48) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const c = size / 2;
    const r = size * 0.36;

    ctx.translate(c, c);

    // Subtle frost shadow for contrast on bright backgrounds
    ctx.shadowColor = "rgba(22, 36, 28, 0.22)";
    ctx.shadowBlur = 3;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineCap = "round";

    for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);

        // Main arm
        ctx.lineWidth = size * 0.042;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.stroke();

        // Upper V-branches
        ctx.lineWidth = size * 0.03;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(-r * 0.24, -r * 0.8);
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(r * 0.24, -r * 0.8);
        ctx.stroke();

        ctx.restore();
    }

    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.055, 0, Math.PI * 2);
    ctx.fill();

    return canvas;
}

function createFlake(width, height, startAnywhere = false) {
    const isCrystal = Math.random() < 0.25;
    const size = isCrystal
        ? Math.random() * 14 + 12
        : Math.random() * 7 + 3;

    return {
        x: Math.random() * width,
        y: startAnywhere ? Math.random() * height : -size - Math.random() * 40,
        size,
        isCrystal,
        speedY: (isCrystal ? 0.5 : 0.4) + Math.random() * 1.15,
        swayAmp: 0.28 + Math.random() * 0.72,
        swayFreq: 0.008 + Math.random() * 0.016,
        swayOffset: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.3,
        opacity: isCrystal
            ? 0.62 + Math.random() * 0.35
            : 0.5 + Math.random() * 0.48,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.018,
    };
}

export default function Snowfall() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const prefersReducedMotion = window.matchMedia?.(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const softSprite = createSoftFlakeSprite(32);
        const crystalSprite = createCrystalFlakeSprite(48);

        let width = window.innerWidth;
        let height = window.innerHeight;
        let flakes = [];
        let animationFrameId = 0;
        let tick = 0;

        const getTargetCount = (w) => Math.max(55, Math.min(145, Math.floor(w / 10)));

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const targetCount = getTargetCount(width);
            if (flakes.length === 0) {
                flakes = Array.from({ length: targetCount }, () =>
                    createFlake(width, height, true)
                );
            } else if (flakes.length < targetCount) {
                while (flakes.length < targetCount) {
                    flakes.push(createFlake(width, height, true));
                }
            } else if (flakes.length > targetCount) {
                flakes.length = targetCount;
            }
        };

        const drawFrame = () => {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                const sprite = f.isCrystal ? crystalSprite : softSprite;

                ctx.save();
                ctx.globalAlpha = f.opacity;
                ctx.translate(f.x, f.y);
                if (f.isCrystal) {
                    ctx.rotate(f.rotation);
                }
                ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
                ctx.restore();
            }
        };

        const animate = () => {
            tick += 1;

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.y += f.speedY;
                f.x +=
                    Math.sin(tick * f.swayFreq + f.swayOffset) * f.swayAmp +
                    f.driftX;

                if (f.isCrystal) {
                    f.rotation += f.rotationSpeed;
                }

                if (f.y > height + f.size) {
                    flakes[i] = createFlake(width, height, false);
                } else if (f.x > width + f.size) {
                    f.x = -f.size;
                } else if (f.x < -f.size) {
                    f.x = width + f.size;
                }
            }

            drawFrame();
            animationFrameId = window.requestAnimationFrame(animate);
        };

        resize();
        window.addEventListener("resize", resize);

        if (prefersReducedMotion) {
            drawFrame();
        } else {
            animationFrameId = window.requestAnimationFrame(animate);
        }

        return () => {
            window.removeEventListener("resize", resize);
            if (animationFrameId) {
                window.cancelAnimationFrame(animationFrameId);
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 w-full h-full pointer-events-none z-40"
        />
    );
}
