
import { useState } from 'react';

const DynamicTimeline = ({ items = [], type = "work" }) => {
    const [selectedImage, setSelectedImage] = useState(null); // For fullscreen view modal

    return (
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-2 md:ml-6 space-y-10 w-full max-w-4xl mx-auto py-4">
            {(items || []).map((item, index) => {
                // Safe checking for edge-case ongoing status conditions
                const isOngoing = item.isCurrent || item.status?.toLowerCase() === 'ongoing' || item.status?.toLowerCase() === 'continue';

                // 💡 FIX: type 'work' aur 'experience' dono ko support karta hai ab!
                const isWorkType = type === "work" || type === "experience";

                const hasGraphic = isWorkType
                    ? (item.certificateUrl && item.certificateUrl !== "")
                    : (item.imageUrl && item.imageUrl !== "");

                const graphicSrc = isWorkType ? item.certificateUrl : item.imageUrl;

                return (
                    <div key={item.id || item.docId || index} className="relative pl-6 md:pl-10 group min-w-0">
                        {/* Timeline Pulsating Node Indicator Anchor */}
                        <span className="absolute left-[-9px] top-1.5 bg-white dark:bg-[#0f172a] border-2 border-brand-primary rounded-full w-4 h-4 group-hover:scale-125 transition-transform duration-200 flex items-center justify-center z-10">
                            <span className={`w-1.5 h-1.5 rounded-full bg-brand-primary ${isOngoing ? 'animate-ping' : ''}`} />
                        </span>

                        {/* Main Milestone Content Box Card */}
                        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-all duration-300">

                            {/* Flex Grid for Text & Image logo alignment */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                                {/* Left Side: Central Meta Text Details */}
                                <div className={`space-y-4 ${hasGraphic ? 'md:col-span-9' : 'md:col-span-12'}`}>
                                    {/* Card Meta Row Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                        <div className="space-y-1">
                                            {/* Category/Type Identifier Badges */}
                                            {type === "education" && item.category && (
                                                <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 dark:bg-sky-500/5 text-brand-primary px-2.5 py-0.5 rounded-md inline-block mb-1">
                                                    {item.category}
                                                </span>
                                            )}
                                            <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight leading-snug">
                                                {isWorkType ? (item.role || item.title) : item.degree}
                                            </h3>
                                            <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
                                                {isWorkType ? (
                                                    <i className="bi bi-building text-[14px] leading-none text-slate-400"></i>
                                                ) : (
                                                    <i className="bi bi-mortarboard text-[14px] leading-none text-slate-400"></i>
                                                )}
                                                <span className="font-semibold">{item.organization || item.institution || item.university}</span>
                                            </div>
                                        </div>

                                        {/* Duration Badging Segment */}
                                        <div className="inline-flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 max-w-max self-start">
                                            <i className="bi bi-calendar3 text-[12px] leading-none text-slate-400"></i>
                                            <span>{item.duration || `${item.startDate} - ${isOngoing ? 'Present' : (item.endDate || 'Completed')}`}</span>
                                        </div>
                                    </div>

                                    {/* Responsibilities or Course details summary description layer */}
                                    {(item.responsibilities || item.description || item.coursework) && (
                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line font-sans">
                                            {item.responsibilities || item.description || (item.coursework && `Core Coursework: ${item.coursework}`)}
                                        </p>
                                    )}

                                    {/* Dynamic Tags Engine Tracking (Technologies or Performance Metrics) */}
                                    {isWorkType && item.tags && item.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-1">
                                            {item.tags.map((tag, tIdx) => (
                                                <span key={tIdx} className="text-[10px] uppercase tracking-wider font-bold bg-sky-500/10 dark:bg-sky-500/5 text-brand-primary px-2.5 py-1 rounded-md">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {item.cgpa && (
                                        <div className="text-xs font-bold text-brand-primary">
                                            Performance/CGPA: <span className="bg-sky-500/10 dark:bg-sky-500/5 px-2 py-1 rounded-md">{item.cgpa}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Right Side: Logo preview asset or Certificate Thumbnail layout */}
                                {hasGraphic && (
                                    <div className="md:col-span-3 flex flex-col items-center justify-center md:items-end">
                                        <div
                                            onClick={() => setSelectedImage(graphicSrc)}
                                            className={`w-full max-w-[120px] relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:scale-105 transition-all duration-300 cursor-zoom-in group/img ${type === "education" ? "aspect-square rounded-2xl p-2 flex items-center justify-center" : "aspect-[4/3] rounded-xl"
                                                }`}
                                        >
                                            <img
                                                src={graphicSrc}
                                                alt="Journey Resource Visual Asset"
                                                className={`max-w-full max-h-full ${type === "education" ? "object-contain" : "w-full h-full object-cover"}`}
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 flex items-center justify-center text-white transition-opacity duration-200">
                                                <i className="bi bi-zoom-in text-lg"></i>
                                            </div>
                                        </div>
                                        <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5 font-semibold tracking-wide text-center">
                                            {isWorkType ? "View Document" : "Institute Logo"}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Sticky Dynamic Verification Bottom Actions Bar */}
                            <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                                {isOngoing ? (
                                    <div className="inline-flex items-center space-x-1.5 text-amber-500 text-xs font-semibold">
                                        <i className="bi bi-exclamation-triangle text-[14px] leading-none"></i>
                                        <span>Status: Currently In Progress (Continuing)</span>
                                    </div>
                                ) : isWorkType && item.certificateUrl ? (
                                    <button
                                        onClick={() => setSelectedImage(item.certificateUrl)}
                                        className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center space-x-1 bg-transparent border-none outline-none cursor-pointer"
                                    >
                                        <i className="bi bi-patch-check text-[14px] leading-none"></i>
                                        <span>Click to View Verified Credential</span>
                                    </button>
                                ) : (
                                    <span className="text-xs text-slate-400 dark:text-slate-500 italic inline-flex items-center gap-1">
                                        <i className="bi bi-shield-check-fill text-emerald-500"></i> Document verification complete
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}

            {/* Lightbox / Popup modal logic for Fullscreen Preview */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[999] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-2xl w-full max-h-[80vh] flex items-center justify-center bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl">
                        <img
                            src={selectedImage}
                            alt="Fullscreen Asset View"
                            className="max-w-full max-h-[75vh] rounded-lg object-contain"
                        />
                        <button
                            className="absolute -top-12 right-0 text-white hover:text-brand-primary text-3xl font-extrabold bg-transparent border-none outline-none cursor-pointer"
                            onClick={() => setSelectedImage(null)}
                        >
                            &times;
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DynamicTimeline;
