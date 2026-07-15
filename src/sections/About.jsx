import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';

const About = () => {
    // Configured cleanly using standard Bootstrap HTML CDN vector icon classes
    const highlights = [
        { iconClass: "bi bi-award text-[18px]", title: "Core Focus", desc: "Full Stack Web Developer" },
        { iconClass: "bi bi-lightning-charge text-[18px]", title: "Passion", desc: "AI Workflow Automations & High-Performance Cloud Architectures" },
        { iconClass: "bi bi-check-circle text-[18px]", title: "Strengths", desc: "Optimized REST APIs, Clean Data Pipelines & Scalable Design Patterns" }
    ];

    return (
        <SectionWrapper id="about" className="bg-slate-100/50 dark:bg-slate-900/10">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
                {/* Left Layout Heading Matrix */}
                <div className="lg:col-span-4 space-y-3">
                    <div className="inline-flex items-center space-x-2 text-brand-primary text-sm font-semibold tracking-wider uppercase">
                        {/* Render direct HTML CDN Vector element */}
                        <i className="bi bi-person text-[16px] leading-none"></i>
                        <span>About Me</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Engineering Code That Scales.
                    </h2>
                    <div className="h-1 w-20 bg-brand-primary rounded-full" />
                </div>

                {/* Right Layout Details Matrix */}
                <div className="lg:col-span-8 flex flex-col space-y-6">
                    <motion.p variants={fadeInUp} className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        I am a final-year Software Engineering student at National University of Modern Languages (NUML), specializing in production-ready full-stack web engineering. My engineering foundation is backed by a 3-month intensive MERN Stack Certification from NAVTTC and hands-on professional internship experience where I built real-world applications. I am someone who genuinely loves to code and write clean architecture daily. For me, software engineering isn't just a career—it’s a daily practice of solving complex business problems and turning creative ideas into scalable, high-performance web solutions that deliver real value to clients.
                    </motion.p>

                    {/* Quick Highlights Grid */}
                    <motion.div
                        variants={staggerContainer}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4"
                    >
                        {highlights.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                className="p-5 rounded-2xl bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col space-y-3 shadow-sm hover:shadow-md transition-all duration-300 hover:translate-y-[-2px]"
                            >
                                <div className="text-brand-primary p-2 bg-sky-500/10 dark:bg-sky-500/5 rounded-xl max-w-max flex items-center justify-center">
                                    <i className={`${item.iconClass} leading-none`}></i>
                                </div>
                                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{item.title}</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>
        </SectionWrapper>
    );
};

export default About;