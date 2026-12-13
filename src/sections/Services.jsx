
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';

const services = [
    {
        title: 'Full Stack Web Development',
        description:
            'Building secure, scalable, and complete web applications using the MERN Stack, Next.js, and TypeScript.',
        image:
            'https://edu-versity.in/wp-content/uploads/2022/03/fullstack-development.png',
        icon: 'bi-code-slash',
    },
    {
        title: 'Frontend Development',
        description:
            'Creating responsive, modern, and user-friendly interfaces with React.js, Next.js, Tailwind CSS, and JavaScript.',
        image:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIuzPxNNMj4qBvccdTR7l3IenBIaPv-xQzrJpPz7TXHg&s=10',
        icon: 'bi-window',
    },
    {
        title: 'Backend & API Development',
        description:
            'Developing secure REST APIs, server-side applications, authentication systems, and role-based access control.',
        image:
            'https://miro.medium.com/v2/resize:fit:1400/0*PRa6j7nM8dKeQbhf',
        icon: 'bi-server',
    },
    {
        title: 'Database Design & Development',
        description:
            'Designing and managing efficient database structures, schemas, relationships, and queries using MongoDB and MySQL.',
        image:
            'https://img-c.udemycdn.com/course/480x270/6117841_b608_3.jpg?w=3840&q=75',
        icon: 'bi-database',
    },
    {
        title: 'Web Application Security',
        description:
            'Implementing security practices such as authentication, authorization, protected routes, and secure API development.',
        image:
            'https://media.licdn.com/dms/image/v2/D4D12AQHEEs3mGDoAZg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1656072762852?e=2147483647&v=beta&t=YRJoh_2zMG257pD4iK2ZlNu79c5GF5KBaMgYTnZQ5Hk',
        icon: 'bi-shield-lock',
    },
    {
        title: 'Programming Education',
        description:
            'Teaching programming concepts and web development through beginner-friendly tutorials on my YouTube channel.',
        image:
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        icon: 'bi-mortarboard',
        link: 'YOUR_YOUTUBE_CHANNEL_URL',
    },
];

const Services = () => {
    return (
        <SectionWrapper id="services">
            <div className="w-full">

                {/* Section Heading */}
                <motion.div
                    variants={fadeInUp}
                    className="text-center mb-10"
                >
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-3">
                        My Services
                    </h2>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >

                            {/* Service Image */}
                            <div className="relative h-40 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors duration-300" />
                            </div>

                            {/* Service Content */}
                            <div className="p-5">

                                <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary mb-4">
                                    <i className={`bi ${service.icon} text-xl`}></i>
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                    {service.title}
                                </h3>

                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {service.description}
                                </p>

                                {service.link && (
                                    <a
                                        href={service.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-brand-primary hover:text-sky-500 transition-colors"
                                    >
                                        Watch Tutorials
                                        <i className="bi bi-arrow-up-right"></i>
                                    </a>
                                )}

                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </SectionWrapper>
    );
};

export default Services;
