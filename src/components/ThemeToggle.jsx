import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl transition-all duration-300 cursor-pointer focus:outline-none border
        bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-sky-600
        dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800 dark:hover:bg-slate-800 dark:hover:text-sky-400 flex items-center justify-center"
            aria-label="Toggle Dynamic Theme"
        >
            {/* Render direct HTML vector fonts using standard bootstrap icon classes */}
            {isDarkMode ? (
                <i className="bi bi-sun-fill text-[18px] leading-none"></i>
            ) : (
                <i className="bi bi-moon-fill text-[18px] leading-none"></i>
            )}
        </button>
    );
};

export default ThemeToggle;