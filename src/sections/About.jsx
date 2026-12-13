import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';

const About = () => {
    // Configured cleanly using standard Bootstrap HTML CDN vector icon classes
    const highlights = [
        { iconClass: "bi bi-award text-[18px]", title: "Specialization", desc: "Full Stack Web Developer" },
        { iconClass: "bi bi-lightning-charge text-[18px]", title: "Research Focus", desc: "AI in Education, Cognitive Load Monitoring & Intelligent Learning Systems" },
        { iconClass: "bi bi-check-circle text-[18px]", title: "Technical Strengths", desc: "Secure REST APIs, Database Design & Performance Optimization" }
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
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                        Building, Researching & Sharing Knowledge
                    </h2>
                    <div className="h-1 w-20 bg-brand-primary rounded-full" />
                </div>

                {/* Right Layout Details Matrix */}
                <div className="lg:col-span-8 flex flex-col space-y-6">
    <motion.p
        variants={fadeInUp}
        className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
    >
        I am a Software Engineer and NAVTTC-certified Full Stack Web Developer, currently pursuing my BS in Software Engineering at the National University of Modern Languages (NUML), Islamabad. I specialize in MERN Stack, Next.js, TypeScript, and SQL, focusing on building secure and scalable web applications.{" "}

        I also work as an HEC Research Assistant and run{" "}
        <a
            href="YOUR_YOUTUBE_CHANNEL_URL"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-primary hover:text-sky-500  transition-colors duration-200"
        >
            NaveedDevZone
        </a>
        , my YouTube channel where I teach programming to students.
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

                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {item.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                </p>
            </motion.div>
        ))}
    </motion.div>
</div>
            </motion.div>
        </SectionWrapper>
    );
};

export default About;