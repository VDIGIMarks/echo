import { useState, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from 'lucide-react';
import imageSrc from "../../assets/masterplan-popup.png";
import MasterPlanLightbox from "../Common/MasterPlanLightbox";

export default function MasterPlanS() {
    const [selectedHotspot, setSelectedHotspot] = useState(null);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [panPosition, setPanPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    // Touch gesture tracking state
    const touchDistanceRef = useRef(null);

    const zones = [
        { id: 'resort', name: 'Resort Zone', color: 'bg-blue-600' },
        { id: 'villa', name: 'Villa Zone', color: 'bg-amber-600' },
        { id: 'plot', name: 'Plot Zone', color: 'bg-[#C2A34E]' },
        { id: 'landscape', name: 'Landscape Zone', color: 'bg-[#557A3C]' },
    ];

    const mapFeatures = [
        { id: 1, title: 'Resort Zone', description: '5 acre resort zone with 2 lawns, water body lake & green area' },
        { id: 2, title: 'Villa Zone', description: '5.63 acres villa area featuring 115 villas & 1 club house' },
        { id: 3, title: 'Club House & Lawns', description: 'Central club house, Lawn 1 with water body & Lawn 2 green space' },
        { id: 4, title: 'Landscape Zone', description: '3.37 acres green forest area with curved paths & nature walks' },
    ];

    const resetZoom = () => {
        setZoomLevel(1);
        setPanPosition({ x: 0, y: 0 });
    };

    const adjustZoom = (delta) => {
        setZoomLevel((prev) => {
            const next = Math.min(Math.max(prev + delta, 1), 4);
            if (next === 1) setPanPosition({ x: 0, y: 0 });
            return next;
        });
    };

    // Helper: Distance between two touch points
    const getTouchDistance = (touches) => {
        const dx = touches[0].clientX - touches[1].clientX;
        const dy = touches[0].clientY - touches[1].clientY;
        return Math.hypot(dx, dy);
    };

    // Touch Event Handlers (2 Fingers Pinch-to-Zoom & 1 Finger Pan)
    const handleTouchStart = (e) => {
        if (e.touches.length === 2) {
            touchDistanceRef.current = getTouchDistance(e.touches);
        } else if (e.touches.length === 1 && zoomLevel > 1) {
            setIsDragging(true);
            setDragStart({
                x: e.touches[0].clientX - panPosition.x,
                y: e.touches[0].clientY - panPosition.y,
            });
        }
    };

    const handleTouchMove = (e) => {
        if (e.touches.length === 2 && touchDistanceRef.current !== null) {
            const newDistance = getTouchDistance(e.touches);
            const delta = newDistance - touchDistanceRef.current;
            adjustZoom(delta * 0.01);
            touchDistanceRef.current = newDistance;
        } else if (e.touches.length === 1 && isDragging && zoomLevel > 1) {
            setPanPosition({
                x: e.touches[0].clientX - dragStart.x,
                y: e.touches[0].clientY - dragStart.y,
            });
        }
    };

    const handleTouchEnd = () => {
        touchDistanceRef.current = null;
        setIsDragging(false);
    };

    // Mouse Controls
    const handleWheelZoom = (e) => {
        e.preventDefault();
        adjustZoom(e.deltaY < 0 ? 0.25 : -0.25);
    };

    const handleMouseDown = (e) => {
        if (zoomLevel > 1) {
            setIsDragging(true);
            setDragStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
        }
    };

    const handleMouseMove = (e) => {
        if (isDragging && zoomLevel > 1) {
            setPanPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
        }
    };

    const handleMouseUp = () => setIsDragging(false);

    const handleDoubleClick = () => {
        if (zoomLevel > 1) {
            resetZoom();
        } else {
            setZoomLevel(2.2);
        }
    };

    return (
        <div className="bg-[#FAF7F2] px-3 sm:px-6 md:px-8 py-8 md:py-12 font-sans">
            <div className="max-w-7xl mx-auto space-y-5 md:space-y-6">

                {/* Header */}
                <div className="text-center">
                    <div className="flex items-center justify-center space-x-3 text-[#1C3026]">
                        <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-widest uppercase">
                            MASTER PLAN
                        </h1>
                        <div className="flex items-center space-x-1">
                            <span className="h-[1px] w-6 bg-amber-700/40"></span>
                            <span className="text-xs text-amber-800">❖</span>
                            <span className="h-[1px] w-6 bg-amber-700/40"></span>
                        </div>
                    </div>
                </div>

                {/* Full-Width Panoramic Master Plan Card (zero extra empty space) */}
                <div className="rounded-2xl overflow-hidden border border-[#C6A15B]/35 bg-[#0A1A12] shadow-lg">
                    {/* Zoom Controls Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2 border-b border-[#C6A15B]/20 bg-[#0D2117]">
                        <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#E8CE9A] font-medium">
                            Interactive Master Plan
                        </span>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => adjustZoom(-0.5)}
                                disabled={zoomLevel <= 1}
                                aria-label="Zoom out"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A15B]/40 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] disabled:opacity-35 transition-colors cursor-pointer"
                            >
                                <ZoomOut size={14} />
                            </button>
                            <span className="min-w-[42px] text-center text-[11px] font-medium text-[#E8CE9A] tabular-nums">
                                {Math.round(zoomLevel * 100)}%
                            </span>
                            <button
                                type="button"
                                onClick={() => adjustZoom(0.5)}
                                disabled={zoomLevel >= 4}
                                aria-label="Zoom in"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A15B]/40 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] disabled:opacity-35 transition-colors cursor-pointer"
                            >
                                <ZoomIn size={14} />
                            </button>
                            <button
                                type="button"
                                onClick={resetZoom}
                                aria-label="Reset zoom"
                                title="Reset zoom"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A15B]/40 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] transition-colors cursor-pointer"
                            >
                                <RotateCcw size={13} />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsLightboxOpen(true)}
                                aria-label="Open full screen master plan"
                                title="Full screen"
                                className="ml-1 inline-flex items-center gap-1 px-2.5 h-7 rounded-full border border-[#C6A15B]/50 bg-[#C6A15B]/15 text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] text-[11px] font-medium transition-colors cursor-pointer"
                            >
                                <Maximize2 size={12} />
                                <span className="hidden sm:inline">Full View</span>
                            </button>
                        </div>
                    </div>

                    {/* Map Viewport tightly matched to image aspect ratio */}
                    <div
                        className={`relative w-full aspect-[1498/384] overflow-hidden bg-[#0A1A12] select-none touch-none ${
                            zoomLevel > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
                        }`}
                        onWheel={handleWheelZoom}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onDoubleClick={handleDoubleClick}
                        onClick={() => {
                            if (zoomLevel === 1) setIsLightboxOpen(true);
                        }}
                    >
                        <img
                            src={imageSrc}
                            alt="Master Plan showing 5.63 acres villa area, 5 acre resort zone, club house, lawns, water body lake, and 3.37 acres green forest area"
                            draggable={false}
                            className="w-full h-full object-contain block transition-transform duration-150 ease-out origin-center"
                            style={{
                                transform: `translate(${panPosition.x}px, ${panPosition.y}px) scale(${zoomLevel})`,
                            }}
                        />
                    </div>

                    {/* Legend Bar */}
                    <div className="bg-[#101D17] border-t border-stone-800 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-around gap-3 text-white text-xs">
                        {zones.map((zone) => (
                            <div key={zone.id} className="flex items-center space-x-2">
                                <span className={`w-3 h-3 rounded-xs ${zone.color} shadow-xs`}></span>
                                <span className="font-medium text-stone-200 text-[11px]">
                                    {zone.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Map Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {mapFeatures.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => setSelectedHotspot(item.id)}
                            className={`flex items-start space-x-3 p-4 rounded-xl cursor-pointer transition-all bg-[#102319] text-stone-100 border ${
                                selectedHotspot === item.id
                                    ? 'border-[#C6A15B] shadow-md'
                                    : 'border-[#1a3325] hover:border-[#C6A15B]/50'
                            }`}
                        >
                            <div className="w-7 h-7 rounded-full border border-amber-300/80 text-amber-300 flex items-center justify-center text-xs font-serif font-bold flex-shrink-0 mt-0.5">
                                {item.id}
                            </div>
                            <div>
                                <h4 className="text-xs font-semibold text-[#E8CE9A] leading-tight">
                                    {item.title}
                                </h4>
                                <p className="text-[11px] text-stone-300 leading-snug mt-1">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <MasterPlanLightbox
                isOpen={isLightboxOpen}
                onClose={() => setIsLightboxOpen(false)}
                src={imageSrc}
                alt="Master Plan showing 5.63 acres villa area, 5 acre resort zone, club house, lawns, water body lake, and 3.37 acres green forest area"
            />
        </div>
    );
}
