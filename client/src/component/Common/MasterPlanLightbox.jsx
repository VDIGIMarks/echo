import { useEffect, useRef, useState } from "react";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 5;

export default function MasterPlanLightbox({ isOpen, onClose, src, alt = "Master Plan" }) {
    const [zoom, setZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);

    const dragStartRef = useRef({ x: 0, y: 0 });
    const touchDistanceRef = useRef(null);

    const resetView = () => {
        setZoom(1);
        setPan({ x: 0, y: 0 });
    };

    const handleClose = () => {
        resetView();
        setIsDragging(false);
        touchDistanceRef.current = null;
        onClose();
    };

    const clampZoom = (value) => Math.min(Math.max(value, MIN_ZOOM), MAX_ZOOM);

    const handleZoomChange = (delta) => {
        setZoom((prev) => {
            const next = clampZoom(prev + delta);
            if (next === 1) setPan({ x: 0, y: 0 });
            return next;
        });
    };

    useEffect(() => {
        if (!isOpen) return undefined;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.stopPropagation();
                setZoom(1);
                setPan({ x: 0, y: 0 });
                setIsDragging(false);
                touchDistanceRef.current = null;
                onClose();
            } else if (event.key === "+" || event.key === "=") {
                setZoom((prev) => Math.min(prev + 0.5, MAX_ZOOM));
            } else if (event.key === "-") {
                setZoom((prev) => {
                    const next = Math.max(prev - 0.5, MIN_ZOOM);
                    if (next === 1) setPan({ x: 0, y: 0 });
                    return next;
                });
            } else if (event.key === "0") {
                setZoom(1);
                setPan({ x: 0, y: 0 });
            }
        };

        window.addEventListener("keydown", handleKeyDown, true);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown, true);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const getTouchDistance = (touches) => {
        const dx = touches[0].clientX - touches[1].clientX;
        const dy = touches[0].clientY - touches[1].clientY;
        return Math.hypot(dx, dy);
    };

    const handleWheel = (event) => {
        event.preventDefault();
        const delta = event.deltaY < 0 ? 0.35 : -0.35;
        handleZoomChange(delta);
    };

    const handleMouseDown = (event) => {
        if (zoom <= 1) return;
        setIsDragging(true);
        dragStartRef.current = {
            x: event.clientX - pan.x,
            y: event.clientY - pan.y,
        };
    };

    const handleMouseMove = (event) => {
        if (!isDragging || zoom <= 1) return;
        setPan({
            x: event.clientX - dragStartRef.current.x,
            y: event.clientY - dragStartRef.current.y,
        });
    };

    const handleMouseUp = () => setIsDragging(false);

    const handleTouchStart = (event) => {
        if (event.touches.length === 2) {
            setIsDragging(false);
            touchDistanceRef.current = getTouchDistance(event.touches);
        } else if (event.touches.length === 1 && zoom > 1) {
            setIsDragging(true);
            dragStartRef.current = {
                x: event.touches[0].clientX - pan.x,
                y: event.touches[0].clientY - pan.y,
            };
        }
    };

    const handleTouchMove = (event) => {
        if (event.touches.length === 2 && touchDistanceRef.current !== null) {
            const newDistance = getTouchDistance(event.touches);
            const delta = (newDistance - touchDistanceRef.current) * 0.01;
            handleZoomChange(delta);
            touchDistanceRef.current = newDistance;
        } else if (event.touches.length === 1 && isDragging && zoom > 1) {
            setPan({
                x: event.touches[0].clientX - dragStartRef.current.x,
                y: event.touches[0].clientY - dragStartRef.current.y,
            });
        }
    };

    const handleTouchEnd = () => {
        touchDistanceRef.current = null;
        setIsDragging(false);
    };

    const handleDoubleClick = () => {
        if (zoom > 1) {
            resetView();
        } else {
            setZoom(2.5);
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Full screen Master Plan viewer"
            className="fixed inset-0 z-[120] flex flex-col bg-black/95 backdrop-blur-sm"
        >
            {/* Top Controls Bar */}
            <div className="flex items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3 border-b border-[#C6A15B]/25 bg-[#07130D]/95">
                <span className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#E8CE9A] truncate">
                    Master Plan
                </span>

                <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                        type="button"
                        onClick={() => handleZoomChange(-0.5)}
                        disabled={zoom <= MIN_ZOOM}
                        aria-label="Zoom out"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A15B]/40 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#E8CE9A] transition-colors cursor-pointer"
                    >
                        <ZoomOut size={16} />
                    </button>

                    <span className="min-w-[46px] text-center text-xs font-medium text-[#E8CE9A] tabular-nums">
                        {Math.round(zoom * 100)}%
                    </span>

                    <button
                        type="button"
                        onClick={() => handleZoomChange(0.5)}
                        disabled={zoom >= MAX_ZOOM}
                        aria-label="Zoom in"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A15B]/40 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#E8CE9A] transition-colors cursor-pointer"
                    >
                        <ZoomIn size={16} />
                    </button>

                    <button
                        type="button"
                        onClick={resetView}
                        aria-label="Reset zoom"
                        title="Reset zoom"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A15B]/40 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] transition-colors cursor-pointer"
                    >
                        <RotateCcw size={15} />
                    </button>

                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close full screen master plan"
                        className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A15B]/55 bg-[#12271D] text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] transition-colors cursor-pointer"
                    >
                        <X size={16} />
                    </button>
                </div>
            </div>

            {/* Interactive Zoom/Pan Canvas */}
            <div
                onWheel={handleWheel}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onDoubleClick={handleDoubleClick}
                className={`flex-1 relative overflow-hidden flex items-center justify-center p-2 sm:p-4 select-none touch-none ${
                    zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
                }`}
            >
                <img
                    src={src}
                    alt={alt}
                    draggable={false}
                    className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-150 ease-out"
                    style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    }}
                />
            </div>
        </div>
    );
}
