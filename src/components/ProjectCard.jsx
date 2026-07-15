import React from 'react';

const ProjectCard = ({ project }) => {
    if (!project) return null;

    // Destructure properties safely with default fallbacks
    const {
        title = "Untitled Project",
        description = "",
        category = "full stack",
        githubUrl = "",
        liveUrl = "",
        tags = [],
        features = [],
        imageUrl = ""
    } = project;

    // 💡 Safe lowercase formatting for robust category checking
    const formattedCategory = category?.toLowerCase().trim();

    return (
        <div className="group rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full overflow-hidden">

            {/* 🖼️ Project Thumbnail Container */}
            <div className="w-full aspect-video overflow-hidden relative bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-b border-slate-100 dark:border-slate-800/60">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={`${title} Thumbnail`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300 dark:text-slate-700 select-none p-4">
                        <i className="bi bi-code-slash text-4xl mb-1 text-slate-200 dark:text-slate-800"></i>
                        <span className="text-xs font-semibold">No Preview Cover Available</span>
                    </div>
                )}

                {/* 💡 FIX: Standard badges matching exactly what dashboard saves in DB */}
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-brand-primary px-2.5 py-1 rounded-md border border-slate-800">
                    {formattedCategory === 'full stack' || formattedCategory === 'fullstack'
                        ? 'Full Stack MERN / Next.js'
                        : 'React Core Frontend'}
                </span>
            </div>

            {/* 📝 Project Details Content Block */}
            <div className="p-5 flex flex-col flex-grow space-y-4">

                {/* Title & Action Links Row */}
                <div className="flex items-start justify-between gap-4">
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-brand-primary transition-colors duration-200">
                        {title}
                    </h3>

                    {/* Action Buttons Matrix */}
                    <div className="flex items-center space-x-2 flex-shrink-0 pt-0.5">
                        {githubUrl && (
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-700 transition-all flex items-center justify-center"
                                title="View Source Code"
                            >
                                <i className="bi bi-github text-[16px] leading-none"></i>
                            </a>
                        )}
                        {liveUrl && (
                            <a
                                href={liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-lg bg-brand-primary text-white hover:bg-sky-600 transition-all flex items-center justify-center shadow-sm shadow-sky-500/10"
                                title="Launch Live Demo"
                            >
                                <i className="bi bi-arrow-up-right text-[16px] leading-none"></i>
                            </a>
                        )}
                    </div>
                </div>

                {/* Core Description Text */}
                {description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans line-clamp-3">
                        {description}
                    </p>
                )}

                {/* Key Features Bullet Points Grid */}
                {features && features.length > 0 && features[0] !== "" && (
                    <div className="space-y-1.5 pt-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Key Modules:</span>
                        <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400 pl-0 list-none">
                            {features.slice(0, 3).map((feat, fIdx) => (
                                <li key={fIdx} className="flex items-center space-x-2">
                                    <i className="bi bi-patch-check-fill text-brand-primary text-[12px] leading-none flex-shrink-0"></i>
                                    <span className="truncate font-medium">{feat}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="flex-grow" />

                {/* 🏷️ Technology Stack Badges Container */}
                {tags && tags.length > 0 && tags[0] !== "" && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                        {tags.map((tag, tIdx) => (
                            <span
                                key={tIdx}
                                className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-md"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectCard;