import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import SkeletonLoader from '../components/SkeletonLoader';
import CertificateCard from '../components/CertificateCard';
import { db } from '../firebase/config';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { fadeInUp, staggerContainer } from '../utils/motionVariants';

const Credentials = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [certs, setCerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 💡 FIX: Keys are now perfectly synchronized with AdminDashboard database strings
    const tabOptions = [
        { label: "All", key: "all" },
        { label: "Core Certifications", key: "core certifications" },
        { label: "Workshops & Seminars", key: "workshops & seminars" }
    ];

    // Real-time Database synchronization pipeline
    useEffect(() => {
        setLoading(true);
        const q = query(collection(db, 'certificates'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedCerts = snapshot.docs.map(doc => ({
                docId: doc.id,
                ...doc.data()
            }));
            setCerts(fetchedCerts);
            setLoading(false);
            setError(null);
        }, (err) => {
            console.error("Firestore certifications crash: ", err);
            setError(err.message);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // 💡 FIX: Removed double arrow callback bug and added absolute backward compatibility support
    const filteredCerts = activeTab === 'all'
        ? certs
        : certs.filter(c => {
            const dbCategory = c.category ? String(c.category).toLowerCase().trim() : '';
            const activeFilter = activeTab.toLowerCase().trim();

            // Supports both older short keys and newer long database strings simultaneously
            if (activeFilter === 'core certifications') {
                return dbCategory === 'core' || dbCategory === 'core certifications';
            }
            if (activeFilter === 'workshops & seminars') {
                return dbCategory === 'workshop' || dbCategory === 'workshops & seminars';
            }
            return dbCategory === activeFilter;
        });

    return (
        <SectionWrapper id="credentials" className="w-full bg-slate-100/50 dark:bg-slate-900/10">
            {/* Structural Headers */}
            <div className="flex flex-col space-y-4 mb-12 text-center">
                <div className="inline-flex items-center space-x-2 text-brand-primary text-sm font-semibold tracking-wider uppercase mx-auto">
                    <i className="bi bi-award text-[16px] leading-none"></i>
                    <span>Verifications</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Certifications & Professional Training
                </h2>

                {/* Tab Selection Filter Control Node with exact keys matching structure */}
                <div className="flex items-center justify-center pt-2">
                    <div className="p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/40 dark:border-slate-800 flex flex-wrap justify-center gap-1">
                        {tabOptions.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border-none outline-none ${activeTab === tab.key
                                    ? 'bg-white dark:bg-slate-900 text-brand-primary shadow-sm'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid Execution Elements */}
            {loading ? (
                <SkeletonLoader type="card" count={3} />
            ) : error ? (
                <div className="w-full p-6 text-center text-red-500 bg-red-500/10 border border-red-500/20 rounded-2xl text-sm">
                    Cloud database streaming error: {error}
                </div>
            ) : filteredCerts.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl w-full col-span-full">
                    <i className="bi bi-patch-exclamation text-3xl text-slate-300 dark:text-slate-700 block mb-2"></i>
                    <p className="text-sm text-slate-400 font-medium">No certified credentials loaded inside this tab view!</p>
                </div>
            ) : (
                <motion.div
                    layout
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredCerts.map((cert) => (
                            <motion.div
                                layout
                                tokens={{ layoutDependency: activeTab }}
                                key={cert.docId || cert.title}
                                variants={fadeInUp}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="h-full"
                            >
                                <CertificateCard cert={cert} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </SectionWrapper>
    );
};

export default Credentials;