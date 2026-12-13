
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, id, className = "" }) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`w-full py-14 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 flex flex-col locked-max-w ${className}`}
        >
            {children}
        </motion.section>
    );
};

export default SectionWrapper;
