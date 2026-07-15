import React, { useState, useEffect } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import DynamicTimeline from '../components/DynamicTimeline';
import { db } from '../firebase/config'; // 💡 Direct Firebase connection
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

const Experience = () => {
    // Toggle state between professional experience and academic education
    const [activeTab, setActiveTab] = useState('work');

    // States for Live Firebase Data
    const [experience, setExperience] = useState([]);
    const [education, setEducation] = useState([]);
    const [expLoading, setExpLoading] = useState(true);
    const [eduLoading, setEduLoading] = useState(true);

    // 💡 Real-time Listeners for Work Experience & Education
    useEffect(() => {
        // Fetch Work Experience
        const expQuery = query(collection(db, 'experience'), orderBy('startDate', 'desc'));
        const unsubscribeExp = onSnapshot(expQuery, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setExperience(data);
            setExpLoading(false);
        }, (error) => {
            console.error("Error loading experience in live timeline: ", error);
            setExpLoading(false);
        });

        // Fetch Education Track
        const eduQuery = query(collection(db, 'education'), orderBy('startDate', 'desc'));
        const unsubscribeEdu = onSnapshot(eduQuery, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setEducation(data);
            setEduLoading(false);
        }, (error) => {
            console.error("Error loading education in live timeline: ", error);
            setEduLoading(false);
        });

        return () => {
            unsubscribeExp();
            unsubscribeEdu();
        };
    }, []);

    const isLoading = activeTab === 'work' ? expLoading : eduLoading;
    const currentItems = activeTab === 'work' ? experience : education;

    return (
        <SectionWrapper id="experience" className="w-full bg-white dark:bg-slate-950/40">
            {/* Header section wrapper layout */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="space-y-3 text-center md:text-left">
                    <div className="inline-flex items-center space-x-2 text-brand-primary text-sm font-semibold tracking-wider uppercase">
                        {activeTab === 'work' ? (
                            <i className="bi bi-briefcase text-[16px] leading-none"></i>
                        ) : (
                            <i className="bi bi-mortarboard text-[16px] leading-none"></i>
                        )}
                        <span>My Journey</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Experience & Education Timeline
                    </h2>
                    <div className="h-1 w-20 bg-brand-primary rounded-full mx-auto md:mx-0" />
                </div>

                {/* Switch Tabs Controllers Matrix UI Layout */}
                <div className="flex items-center justify-center">
                    <div className="p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex space-x-2">
                        <button
                            onClick={() => setActiveTab('work')}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border-none outline-none visual-buttons ${activeTab === 'work'
                                ? 'bg-white dark:bg-slate-800 text-brand-primary shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            Work Experience
                        </button>
                        <button
                            onClick={() => setActiveTab('edu')}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border-none outline-none visual-buttons ${activeTab === 'edu'
                                ? 'bg-white dark:bg-slate-800 text-brand-primary shadow-sm'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                }`}
                        >
                            Education Track
                        </button>
                    </div>
                </div>
            </div>

            {/* Dynamic Timeline Component handling filtered streams */}
            <div className="max-w-4xl mx-auto w-full">
                <DynamicTimeline
                    items={currentItems}
                    type={activeTab === 'work' ? 'experience' : 'education'}
                    loading={isLoading}
                />
            </div>
        </SectionWrapper>
    );
};

export default Experience;