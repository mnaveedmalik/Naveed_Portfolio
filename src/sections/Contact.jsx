
import { useRef, useState, useEffect } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState({ type: null, message: "" });
    const [loading, setLoading] = useState(false);

    // Automatically hide success/error messages after 5 seconds
    useEffect(() => {
        if (!status.type) return;

        const timer = setTimeout(() => {
            setStatus({ type: null, message: "" });
        }, 5000);

        return () => clearTimeout(timer);
    }, [status]);

    // Dynamic state management for real-time input fields tracking
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        subject: '',
        message: ''
    });

    // Dynamic input changes handler
    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Hybrid direct Firestore + EmailJS notification engine
    const handleSendEmail = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: "" });

        try {
            const cleanName = formData.user_name.trim();
            const cleanEmail = formData.user_email.trim();
            const cleanSubject = formData.subject.trim();
            const cleanMessage = formData.message.trim();
            const currentTimeString = new Date().toLocaleString('en-US', {
                timeZone: 'Asia/Karachi',
                dateStyle: 'medium',
                timeStyle: 'short'
            });

            // 1. Cloud Pipeline: Save message in Firestore
            await addDoc(collection(db, 'messages'), {
                name: cleanName,
                email: cleanEmail,
                subject: cleanSubject,
                message: cleanMessage,
                createdAt: serverTimestamp()
            });

            // 2. EmailJS Notification Pipeline
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

            // Template parameters mapping
            const templateParams = {
                name: cleanName,
                email: cleanEmail,
                subject: cleanSubject,
                message: cleanMessage,
                time: currentTimeString
            };

            // Send email notification
            await emailjs.send(serviceId, templateId, templateParams, publicKey);

            // Success notification
            setStatus({
                type: "success",
                message: "Thank you for reaching out! Your message has been received successfully. I'll get back to you soon."
            });

            // Reset form after successful submission
            setFormData({ user_name: '', user_email: '', subject: '', message: '' });
            if (formRef.current) formRef.current.reset();

        } catch (err) {
            console.error("Hybrid transmission pipeline failure: ", err);
            setStatus({
                type: "error",
                message: "Data dispatch failed. However, you can write directly to muhammadnaveedmalik278@gmail.com."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <SectionWrapper id="contact" className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto w-full">

                {/* Left Side Connect Details Content panel */}
                <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
                    <div className="inline-flex items-center space-x-2 text-brand-primary text-sm font-semibold tracking-wider uppercase">
                        <i className="bi bi-chat-left-text text-[15px] leading-none"></i>
                        <span>Inquiries</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        Let's Start a Project Together.
                    </h2>

                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                        Have an open vacancy, full-stack software system assignment, or workflow automation requirement? Drop a message, and let's jump on a discovery call.
                    </p>

                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center space-x-3 max-w-max mx-auto lg:mx-0">
                        <i className="bi bi-envelope text-brand-primary text-[18px] leading-none"></i>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">muhammadnaveedmalik278@gmail.com</span>
                    </div>
                </div>

                {/* Right Side Secure Form Architecture input block */}
                <div className="lg:col-span-7 w-full">
                    <form
                        ref={formRef}
                        onSubmit={handleSendEmail}
                        className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-5 flex flex-col w-full"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Your Name</label>
                                <input required type="text" name="user_name" value={formData.user_name} onChange={handleInputChange} placeholder="John Doe" className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary" />
                            </div>

                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                                <input required type="email" name="user_email" value={formData.user_email} onChange={handleInputChange} placeholder="john@example.com" className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary" />
                            </div>
                        </div>

                        <div className="flex flex-col space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Subject</label>
                            <input required type="text" name="subject" value={formData.subject} onChange={handleInputChange} placeholder="Project Partnership/Job Role" className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary" />
                        </div>

                        <div className="flex flex-col space-y-1.5">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Message Details</label>
                            <textarea required rows={5} name="message" value={formData.message} onChange={handleInputChange} placeholder="Describe the scope of your project or job opening..." className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary resize-none" />
                        </div>

                        {/* Response Banner Feedback alerts notifications */}
                        {status.type && (
                            <div className={`p-4 rounded-xl text-xs font-bold flex items-center space-x-2 border ${status.type === 'success'
                                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                                : 'bg-red-500/10 border-red-500/20 text-red-500'
                                }`}>
                                {status.type === 'success' ? (
                                    <i className="bi bi-check-circle text-[16px] leading-none"></i>
                                ) : (
                                    <i className="bi bi-exclamation-circle text-[16px] leading-none"></i>
                                )}
                                <span>{status.message}</span>
                            </div>
                        )}

                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full sm:w-max ml-auto inline-flex items-center justify-center space-x-2 bg-brand-primary text-white px-6 py-3.5 rounded-xl font-bold text-xs shadow-md shadow-sky-500/10 hover:bg-sky-600 disabled:bg-slate-400 active:scale-98 transition-all cursor-pointer border-none outline-none"
                        >
                            <span>{loading ? "Routing Message..." : "Transmit Message"}</span>
                            <i className="bi bi-send text-[13px] leading-none"></i>
                        </button>
                    </form>
                </div>

            </div>
        </SectionWrapper>
    );
};

export default Contact;
