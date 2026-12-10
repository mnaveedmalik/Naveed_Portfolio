import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="w-full bg-white dark:bg-[#0f172a] border-t border-slate-200 dark:border-slate-800 py-8 px-4 sm:px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Left Side Info */}
                <div className="text-center md:text-left">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        &copy; {currentYear} Muhammad Naveed. All rights reserved.
                    </p>
                </div>

                {/* Center Quick Nav / Info Links */}
                <div className="flex space-x-6 text-sm text-slate-500 dark:text-slate-400">
                    <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
                    <a href="#projects" className="hover:text-brand-primary transition-colors">Projects</a>
                    <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
                </div>

                {/* Right Side Social Connect + Back To Top */}
                <div className="flex items-center space-x-4">
                    <a
                        href="https://github.com/mnaveedmalik"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 transition-all hover:scale-105 flex items-center justify-center"
                        aria-label="GitHub"
                    >
                        {/* Direct HTML CDN Class Vector Implementation */}
                        <i className="bi bi-github text-[18px] leading-none"></i>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/muhammad-naveed-707418284"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-brand-primary dark:hover:text-sky-400 bg-slate-100 dark:bg-slate-800 transition-all hover:scale-105 flex items-center justify-center"
                        aria-label="LinkedIn"
                    >
                        {/* Direct HTML CDN Class Vector Implementation */}
                        <i className="bi bi-linkedin text-[18px] leading-none"></i>
                    </a>

                    <button
                        onClick={scrollToTop}
                        className="p-2 rounded-xl bg-brand-primary text-white hover:bg-sky-600 shadow-md hover:shadow-sky-500/20 active:scale-95 transition-all cursor-pointer border-none outline-none flex items-center justify-center"
                        aria-label="Back to top"
                    >
                        {/* Direct HTML CDN Class Vector Implementation */}
                        <i className="bi bi-arrow-up text-[18px] leading-none"></i>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;