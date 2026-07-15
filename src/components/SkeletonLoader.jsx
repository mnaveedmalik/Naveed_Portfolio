import React from 'react';

const SkeletonLoader = ({ type = "card", count = 3 }) => {
    const skeletons = Array(count).fill(0);

    if (type === "card") {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {skeletons.map((_, index) => (
                    <div key={index} className="w-full bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 animate-pulse flex flex-col space-y-4">
                        <div className="w-full h-48 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
                        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-md w-3/4"></div>
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-full"></div>
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-5/6"></div>
                        <div className="flex space-x-3 pt-2">
                            <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-xl w-24"></div>
                            <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-xl w-24"></div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (type === "timeline") {
        return (
            <div className="space-y-8 w-full max-w-3xl mx-auto animate-pulse">
                {skeletons.map((_, index) => (
                    <div key={index} className="flex space-x-4 items-start">
                        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-4 w-4 mt-2 flex-shrink-0"></div>
                        <div className="space-y-3 flex-1 bg-white dark:bg-slate-800/30 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
                            <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return null;
};

export default SkeletonLoader;