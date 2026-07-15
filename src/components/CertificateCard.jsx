import React from 'react';

const CertificateCard = ({ cert }) => {
    if (!cert) return null;

    // Destructure dynamic properties with robust structural fallbacks
    const {
        title = "Untitled Credential",
        issuer = "Unknown Issuer",
        date = "Date N/A",
        category = "core", // Fallback to 'core' if undefined
        imageUrl = ""
    } = cert;

    // 💡 FIX: Robust lowercase and trimmed check to handle any dynamic DB inputs safely
    const formattedCategory = category ? String(category).toLowerCase().trim() : 'core';

    return (
        <div className="group rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full overflow-hidden hover:translate-y-[-2px]">

            {/* 🖼️ Certificate Graphic Image Container Frame */}
            <div className="w-full aspect-[4/3] overflow-hidden relative bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-b border-slate-100 dark:border-slate-800/60">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={`${title} Graphic Preview`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300 dark:text-slate-700 select-none p-4">
                        <i className="bi bi-award text-4xl mb-1 text-slate-200 dark:text-slate-800"></i>
                        <span className="text-[10px] font-bold uppercase tracking-wider">Institutional Credential</span>
                    </div>
                )}

                {/* 💡 FIX: Standard badges matching exactly what dashboard saves in DB ('core' / 'workshop') */}
                <span className={`absolute top-3 left-3 text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md border backdrop-blur-md bg-slate-950/80 border-slate-800 z-10 ${formattedCategory === 'core'
                        ? 'text-brand-primary border-brand-primary/20'
                        : 'text-emerald-400 border-emerald-500/20'
                    }`}>
                    {formattedCategory === 'core' ? 'Core Certification' : 'Workshop / Seminar'}
                </span>
            </div>

            {/* 📝 Details Content Layer */}
            <div className="p-5 flex flex-col flex-grow space-y-3">
                <div className="space-y-1.5 flex-grow">
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-brand-primary transition-colors duration-200">
                        {title}
                    </h3>

                    <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <i className="bi bi-patch-check-fill text-brand-primary text-[13px] leading-none flex-shrink-0"></i>
                        <span>Issued by {issuer}</span>
                    </div>
                </div>

                <div className="flex-grow" />

                {/* Bottom Meta Duration Row matching timelines data layer format */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-slate-400 dark:text-slate-500 text-[11px] font-bold uppercase tracking-wider">
                    <div className="inline-flex items-center space-x-1.5">
                        <i className="bi bi-calendar3 text-[12px] leading-none"></i>
                        <span>Achieved: {date}</span>
                    </div>

                    <span className="inline-flex items-center gap-1 select-none">
                        <i className="bi bi-shield-check text-emerald-500 text-[13px] leading-none"></i> Verified
                    </span>
                </div>
            </div>

        </div>
    );
};

export default CertificateCard;