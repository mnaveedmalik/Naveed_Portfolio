import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { fadeInUp, staggerContainer, floatAnimation } from '../utils/motionVariants';
import { db } from '../firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';

const Hero = () => {
    const [liveData, setLiveData] = useState({
        bioText: "Loading professional bio...",
        profileImageUrl: "",
        resumeUrl: "#"
    });

    const [imageError, setImageError] = useState(false);

    // Real-time database listener
    useEffect(() => {
        const docRef = doc(db, 'siteSettings', 'globalConfig');

        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();

                setLiveData({
                    bioText: data.bioText || "As a professional Software Engineer specializing in the MERN Stack, Next.js, and TypeScript, I don't just write code—I build high-performance, secure, and scalable web solutions that drive business growth.",
                    profileImageUrl: data.profileImageUrl || "",
                    resumeUrl: data.resumeUrl || "#"
                });

                setImageError(false);
            }
        }, (error) => {
            console.error("Firebase fetch error in Hero.jsx: ", error);
        });

        return () => unsubscribe();
    }, []);

    return (
        <SectionWrapper
            id="home"
           className="relative overflow-hidden pt-32 lg:pt-24 !pb-6 lg:!pb-8"
        >

            {/* Background Animated Floating Blobs */}
            <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-sky-400/10 dark:bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                variants={floatAnimation}
                animate="animate"
                className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-400/10 dark:bg-brand-primary/5 rounded-full blur-3xl pointer-events-none"
            />

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
            >

                {/* Left Side Content Column */}
                <div className="lg:col-span-8 flex flex-col space-y-6 lg:space-y-4 text-center lg:text-left">

                    {/* Availability Indicator */}
                    <motion.div
                        variants={fadeInUp}
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 mx-auto lg:mx-0"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50 animate-ping"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>

                        <span>Open to Full-Time & Freelance Opportunities</span>
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        variants={fadeInUp}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-[42px] xl:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
                    >
                        Hi, I am{' '}
                        <span className="text-brand-primary">
                            Muhammad Naveed
                        </span>
                    </motion.h1>

                    {/* Professional Title */}
                    <motion.h2
                        variants={fadeInUp}
                        className="text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-400"
                    >
                        Software Engineer | Full Stack Web Developer | HEC Research Assistant
                    </motion.h2>

                    {/* Dynamic Bio Text */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-base sm:text-lg text-slate-500 dark:text-slate-400 w-full max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium font-sans text-left"
                    >
                        {liveData.bioText}
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
                    >

                        {/* View My Work */}
                        <a
                            href="#projects"
                            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-6 py-3.5 rounded-2xl font-semibold shadow-lg hover:shadow-slate-500/10 hover:scale-[1.02] active:scale-98 transition-all duration-200 cursor-pointer"
                        >
                            <span>View My Work</span>
                            <i className="bi bi-arrow-up-right text-[16px] leading-none"></i>
                        </a>

                        {/* Download Resume */}
                        <a
                            href={liveData.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-brand-primary text-white border border-transparent px-6 py-3.5 rounded-2xl font-semibold shadow-md shadow-sky-500/15 hover:bg-sky-600 hover:scale-[1.02] active:scale-98 transition-all duration-200 cursor-pointer"
                        >
                            <i className="bi bi-file-earmark-pdf text-[16px] leading-none"></i>
                            <span>Download Resume</span>
                        </a>

                    </motion.div>

                    {/* Core Social Handles */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex items-center justify-center lg:justify-start space-x-4 pt-6"
                    >
                        <a
                            href="https://www.linkedin.com/in/muhammad-naveed-707418284"
                            target="_blank"
                            rel="noreferrer"
                            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-brand-primary hover:border-brand-primary transition-all flex items-center justify-center"
                        >
                            <i className="bi bi-linkedin text-[18px] leading-none"></i>
                        </a>

                        <a
                            href="https://github.com/mnaveedmalik"
                            target="_blank"
                            rel="noreferrer"
                            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center"
                        >
                            <i className="bi bi-github text-[18px] leading-none"></i>
                        </a>

                         {/* YouTube */}
                        <a
                            href="YOUR_YOUTUBE_CHANNEL_URL"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="YouTube"
                            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-500 hover:border-red-500 transition-all flex items-center justify-center"
                        >
                            <i className="bi bi-youtube text-[18px] leading-none"></i>
                        </a>
                    </motion.div>

                </div>

                {/* Right Side Adaptive Photo Column */}
                <div className="lg:col-span-4 flex items-center justify-center relative">

                    <motion.div
                        variants={fadeInUp}
                        className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-3xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 relative bg-slate-100 dark:bg-slate-800 shadow-xl group cursor-pointer flex items-center justify-center"
                    >
                        {liveData.profileImageUrl && !imageError ? (
                            <img
                                src={liveData.profileImageUrl}
                                alt="Muhammad Naveed"
                                loading="eager"
                                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ease-in-out"
                                onError={() => setImageError(true)}
                            />
                        ) : (
                            <div className="text-slate-400 font-semibold text-sm p-6 text-center select-none">
                                <i className="bi bi-person-circle text-4xl block mb-2 text-slate-300 dark:text-slate-700"></i>
                                <span>No Profile Image Found</span>
                            </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </motion.div>

                </div>

            </motion.div>
        </SectionWrapper>
    );
};

export default Hero;
