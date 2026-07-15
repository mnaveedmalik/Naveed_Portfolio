import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SkeletonLoader from '../components/SkeletonLoader';
import { db } from '../firebase/config'; // 💡 Direct Firestore implementation
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';

const Skills = () => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Hardcoded Categories mapping icons
    const categories = {
        frontend: { label: "Frontend Engine", iconClass: "bi bi-terminal text-[18px]" },
        backend: { label: "Backend Core", iconClass: "bi bi-cpu text-[18px]" },
        database: { label: "Database Layer", iconClass: "bi bi-database text-[18px]" },
        tools: { label: "Tools & DevOps", iconClass: "bi bi-sliders text-[18px]" }
    };

    // 💡 Direct Real-time Firebase database listener
    useEffect(() => {
        setLoading(true);
        const q = query(collection(db, 'skills'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedSkills = snapshot.docs.map(doc => ({
                docId: doc.id,
                ...doc.data()
            }));
            setSkills(fetchedSkills);
            setLoading(false);
            setError(null);
        }, (err) => {
            console.error("Error fetching skills directly: ", err);
            setError(err.message);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Grouping method with safe lowercase fallback
    const groupedSkills = skills.reduce((acc, skill) => {
        const cat = skill.category?.toLowerCase() || 'tools';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(skill);
        return acc;
    }, {});

    return (
        <SectionWrapper id="skills" className="w-full">
            {/* Header Info */}
            <div className="flex flex-col space-y-3 mb-12 text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 text-brand-primary text-sm font-semibold tracking-wider uppercase mx-auto lg:mx-0">
                    <span>My Toolkit</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Technical Skills & Proficiency
                </h2>
                <div className="h-1 w-20 bg-brand-primary rounded-full mx-auto lg:mx-0" />
            </div>

            {/* Loading Framework Check */}
            {loading ? (
                <SkeletonLoader type="card" count={3} />
            ) : error ? (
                <div className="w-full p-6 text-center text-red-500 bg-red-500/10 rounded-2xl border border-red-500/20 text-sm">
                    Error loading components from Firebase: {error}
                </div>
            ) : skills.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                    <i className="bi bi-cpu text-3xl text-slate-300 dark:text-slate-700 block mb-2"></i>
                    <p className="text-sm text-slate-400 font-medium">No skills inside your database yet. Try adding some from control panel!</p>
                </div>
            ) : (
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
                >
                    {Object.keys(categories).map((catKey) => {
                        const catInfo = categories[catKey];
                        const skillsInCat = groupedSkills[catKey] || [];

                        if (skillsInCat.length === 0) return null; // Skips empty lists

                        return (
                            <motion.div
                                key={catKey}
                                variants={fadeInUp}
                                className="p-6 rounded-2xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
                            >
                                {/* Category Header */}
                                <div className="flex items-center space-x-3 text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800/80 pb-3">
                                    <div className="text-brand-primary flex items-center justify-center">
                                        <i className={`${catInfo.iconClass} leading-none`}></i>
                                    </div>
                                    <h3 className="font-bold text-base tracking-tight">{catInfo.label}</h3>
                                </div>

                                {/* Skills Level Range Line Bars */}
                                <div className="space-y-4">
                                    {skillsInCat.map((skill) => (
                                        <div key={skill.docId || skill.name} className="flex flex-col space-y-1.5">
                                            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                                                <span>{skill.name}</span>
                                                <span className="text-brand-primary">{skill.proficiency || "80"}%</span>
                                            </div>

                                            {/* Outer Track */}
                                            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.proficiency || 80}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, ease: "easeOut" }}
                                                    className="h-full bg-gradient-to-r from-brand-primary to-indigo-500 rounded-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            )}
        </SectionWrapper>
    );
};

export default Skills;