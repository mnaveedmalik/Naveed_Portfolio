import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SkeletonLoader from '../components/SkeletonLoader';
import ProjectCard from '../components/ProjectCard'; // 💡 1. Directly bound and synchronized project card layout element
import { db } from '../firebase/config'; // 💡 2. Live trigger direct Firestore implementation 
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';

const PortfolioProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    // Web-Exclusive Filter Layout Schema Match
    const filterOptions = [
        { label: "All Projects", key: "all" },
        { label: "Full Stack", key: "full stack" },
        { label: "React Projects", key: "react core" }
    ];

    // Real-time Cloud Synchronization Listener
    useEffect(() => {
        setLoading(true);
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedProjects = snapshot.docs.map(doc => ({
                docId: doc.id,
                ...doc.data()
            }));
            setProjects(fetchedProjects);
            setLoading(false);
            setError(null);
        }, (err) => {
            console.error("Firestore sync crash: ", err);
            setError(err.message);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // 💡 3. Safe computational filtering processing array matrix
    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category?.toLowerCase().trim() === filter.trim());

    return (
        <SectionWrapper id="projects" className="bg-slate-100/30 dark:bg-slate-900/5">
            {/* Segment Intro Headings */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="space-y-3 text-center lg:text-left">
                    <div className="inline-flex items-center space-x-2 text-brand-primary text-sm font-semibold tracking-wider uppercase">
                        <i className="bi bi-folder text-[16px] leading-none"></i>
                        <span>My Works</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Featured Case Studies & Projects
                    </h2>
                    <div className="h-1 w-20 bg-brand-primary rounded-full mx-auto lg:mx-0" />
                </div>

                {/* Tab Filters Controllers Bar layout */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                    {filterOptions.map((opt) => (
                        <button
                            key={opt.key}
                            onClick={() => setFilter(opt.key)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer focus:outline-none ${filter === opt.key
                                ? 'bg-brand-primary border-brand-primary text-white shadow-md shadow-sky-500/10'
                                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Core Render logic blocks matrix conditional layout */}
            {loading ? (
                <SkeletonLoader type="card" count={3} />
            ) : error ? (
                <div className="w-full p-6 text-center text-red-500 bg-red-500/10 border border-red-500/20 rounded-2xl text-sm">
                    Failed to assemble dynamic projects grid view: {error}
                </div>
            ) : filteredProjects.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl w-full col-span-full">
                    <i className="bi bi-folder-x text-3xl text-slate-300 dark:text-slate-700 block mb-2"></i>
                    <p className="text-sm text-slate-400 font-medium">No projects found inside this category yet!</p>
                </div>
            ) : (
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.docId || project.title}
                                variants={fadeInUp}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                onClick={() => setSelectedProject(project)}
                                className="h-full"
                            >
                                {/* 💡 4. Embedded our unified structured card handler */}
                                <ProjectCard project={project} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}

            {/* POPUP OVERLAY SYSTEM MODAL CORE */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto"
                    >
                        <motion.div
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="bg-white dark:bg-[#1e293b] rounded-3xl w-full max-w-2xl border border-slate-200 dark:border-slate-700/50 shadow-2xl overflow-hidden flex flex-col relative my-8"
                        >
                            {/* Close Button Anchor Icon */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-900/10 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:scale-105 active:scale-95 transition-all cursor-pointer border-none outline-none flex items-center justify-center"
                            >
                                <i className="bi bi-x text-[20px] leading-none"></i>
                            </button>

                            {/* Large Image Showcase area inside modal */}
                            <div className="w-full h-64 sm:h-72 bg-slate-100 dark:bg-slate-800 relative">
                                <img
                                    src={selectedProject.imageUrl}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentNode.classList.add('flex', 'items-center', 'justify-center', 'bg-slate-950', 'text-slate-600', 'p-6');
                                        e.target.parentNode.innerHTML = `<div class="flex flex-col items-center space-y-2"><span class="text-2xl text-brand-primary"><i class="bi bi-gear"></i></span><span class="text-xs font-bold uppercase tracking-widest text-slate-400 text-center">${selectedProject.title} Technical Study</span></div>`;
                                    }}
                                />
                            </div>

                            {/* Modal Core Detailed Information Text Area Body */}
                            <div className="p-6 sm:p-8 space-y-5 overflow-y-auto max-h-[calc(100vh-20rem)]">
                                <div>
                                    <span className="text-xs font-bold tracking-widest uppercase text-brand-primary">
                                        {selectedProject.category === 'full stack' ? 'Full Stack MERN / Next.js' : 'React Core Frontend'}
                                    </span>
                                    <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tracking-tight">{selectedProject.title}</h3>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Architecture & Overview</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">{selectedProject.description}</p>
                                </div>

                                {/* Features list loop */}
                                {selectedProject.features && selectedProject.features.length > 0 && selectedProject.features[0] !== "" && (
                                    <div className="space-y-2">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Engineering Features</h4>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-4">
                                            {selectedProject.features.map((feat, index) => (
                                                <li key={index} className="leading-tight">{feat}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Tech Ecosystem mapping */}
                                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ecosystem Dependencies</h4>
                                    <div className="flex flex-wrap gap-1.5">
                                        {selectedProject.tags?.map((tag, index) => (
                                            <span key={index} className="text-xs bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-lg font-medium text-slate-700 dark:text-slate-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom Actions Buttons */}
                                <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                                    {selectedProject.githubUrl && (
                                        <a
                                            href={selectedProject.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-5 py-3 rounded-xl font-semibold text-xs shadow-md hover:scale-[1.02] active:scale-98 transition-all cursor-pointer border-none outline-none"
                                        >
                                            <i className="bi bi-github text-[16px] leading-none"></i>
                                            <span>Explore Source Git Repository</span>
                                        </a>
                                    )}

                                    {selectedProject.liveUrl && selectedProject.liveUrl !== "" ? (
                                        <a
                                            href={selectedProject.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-brand-primary text-white px-5 py-3 rounded-xl font-semibold text-xs shadow-md shadow-sky-500/10 hover:bg-sky-600 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer border-none outline-none"
                                        >
                                            <i className="bi bi-box-arrow-up-right text-[14px] leading-none"></i>
                                            <span>Launch Live Production Deployment</span>
                                        </a>
                                    ) : (
                                        <div className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 px-5 py-3 rounded-xl font-semibold text-xs border border-slate-200/40 dark:border-slate-700/40 cursor-not-allowed">
                                            <i className="bi bi-dash-circle text-[14px] leading-none"></i>
                                            <span>Local Dev Deployment Only</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </SectionWrapper>
    );
};

export default PortfolioProjects;