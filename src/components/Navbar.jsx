
import { useState, useEffect } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', id: '#home' },
        { name: 'About', id: '#about' },
        { name: 'Skills', id: '#skills' },
        { name: 'Services', id: '#services' },
        { name: 'Experience', id: '#experience' },
        { name: 'Projects', id: '#projects' },
        { name: 'Certifications', id: '#credentials' },
        { name: 'Contact', id: '#contact' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-900 shadow-sm'
                    : 'bg-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                {/* Left Side Empty Spacer */}
                <div className="flex-shrink-0 w-10">
                    <a
                        href="#home"
                        className="text-xl font-bold tracking-wider text-slate-900 dark:text-white"
                    >
                        {/* Logo */}
                    </a>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.id}
                            className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-primary dark:hover:text-brand-primary transition-colors duration-200"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* Right Side Empty Spacer */}
                <div className="hidden md:flex items-center space-x-4 w-10">
                    {/* ThemeToggle and Resume elements */}
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors border-none outline-none flex items-center justify-center"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isOpen ? (
                            <i className="bi bi-x text-[24px] leading-none"></i>
                        ) : (
                            <i className="bi bi-list text-[24px] leading-none"></i>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer Menu */}
            <div
                className={`fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-white dark:bg-slate-950 p-6 shadow-xl border-l border-slate-200 dark:border-slate-900 transition-transform duration-300 transform md:hidden ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
                style={{ top: '64px', height: 'calc(100vh - 64px)' }}
            >
                <div className="flex flex-col space-y-6 mt-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.id}
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-brand-primary transition-colors duration-200"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
