import { useEffect, useState } from "react";
import { X, Map } from "lucide-react";
import masterPlanPopupImg from "../../assets/masterplan-popup.png";
import MasterPlanLightbox from "./MasterPlanLightbox";

const MASTER_PLAN_ALT =
    "Master plan overview showing 5.63 acres villa area, 5 acre resort zone, club house, lawns, water body lake, and 3.37 acres green forest area";

export default function MasterPlanPopup() {
    const [isOpen, setIsOpen] = useState(true);
    const [isZoomOpen, setIsZoomOpen] = useState(false);

    useEffect(() => {
        if (!isOpen || isZoomOpen) return undefined;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, isZoomOpen]);

    if (!isOpen) return null;

    const handleClose = () => {
        setIsZoomOpen(false);
        setIsOpen(false);
    };

    return (
        <>
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Master Plan"
                onClick={handleClose}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
            >
                <div
                    onClick={(event) => event.stopPropagation()}
                    className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#C6A15B]/50 bg-[#0A1A12] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 border-b border-[#C6A15B]/25">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/50 bg-[#C6A15B]/15 text-[#E8CE9A]">
                                <Map size={13} />
                            </span>
                            <h2 className="text-xs sm:text-sm uppercase tracking-[0.2em] font-medium text-[#E8CE9A] whitespace-nowrap">
                                Master Plan
                            </h2>
                        </div>

                        <button
                            type="button"
                            onClick={handleClose}
                            aria-label="Close master plan popup"
                            className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/45 bg-[#12271D] text-[#E8CE9A] hover:bg-[#C6A15B] hover:text-[#0A1A12] transition-colors cursor-pointer"
                        >
                            <X size={15} />
                        </button>
                    </div>

                    {/* Image (click to open full-screen zoom viewer) */}
                    <div className="p-2.5 sm:p-4 bg-[#0A1A12]">
                        <button
                            type="button"
                            onClick={() => setIsZoomOpen(true)}
                            title="Click to view full screen and zoom"
                            aria-label="Click to view full screen and zoom Master Plan"
                            className="group block w-full overflow-hidden rounded-lg cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8CE9A]"
                        >
                            <img
                                src={masterPlanPopupImg}
                                alt={MASTER_PLAN_ALT}
                                className="w-full h-auto block object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                            />
                        </button>
                    </div>
                </div>
            </div>

            <MasterPlanLightbox
                isOpen={isZoomOpen}
                onClose={() => setIsZoomOpen(false)}
                src={masterPlanPopupImg}
                alt={MASTER_PLAN_ALT}
            />
        </>
    );
}
