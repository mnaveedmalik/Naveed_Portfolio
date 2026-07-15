import React from 'react';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-slate-50 text-slate-900 dark:bg-[#0f172a] dark:text-slate-100 transition-colors duration-300 flex flex-col overflow-x-hidden">
            {/* Target Container for standard sizing across 4K, Desktops, and Mobiles */}
            <div className="w-full flex-grow flex flex-col items-center">
                <main className="w-full max-w-7xl flex flex-col items-center justify-start">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;