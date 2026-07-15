import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase/config';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, doc, setDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';

const AdminDashboard = () => {
    // Security States
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);
    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [authError, setAuthError] = useState("");

    // Functional States
    const [activeTab, setActiveTab] = useState('global');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: null, message: "" });
    const [messages, setMessages] = useState([]);
    const [msgLoading, setMsgLoading] = useState(true);

    // Forms States
    const [globalForm, setGlobalForm] = useState({ bioText: '', resumeUrl: '', profileImageUrl: '' });

    // Project Form States
    const [projectForm, setProjectForm] = useState({ title: '', description: '', category: 'full stack', githubUrl: '', liveUrl: '', tags: '', features: '', imageUrl: '' });
    const [skillForm, setSkillForm] = useState({ name: '', proficiency: '', category: 'frontend' });

    // 💡 FIX: Mapped initial form state to 'core certifications' to sync with frontend filters seamlessly
    const [certForm, setCertForm] = useState({ title: '', issuer: '', date: '', category: 'core certifications', imageUrl: '' });

    const [expForm, setExpForm] = useState({ role: '', organization: '', startDate: '', endDate: '', responsibilities: '', tags: '', isCurrent: false, certificateUrl: '' });
    const [eduForm, setEduForm] = useState({ degree: '', institution: '', category: 'University', startDate: '', endDate: '', isCurrent: false, imageUrl: '' });

    // Security Guard: Check if admin is logged in or not
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setAuthLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // Fetch existing global settings
    useEffect(() => {
        if (!user) return;
        const docRef = doc(db, 'siteSettings', 'globalConfig');
        const unsubscribe = onSnapshot(docRef, (docSnap) => {
            if (docSnap.exists()) {
                setGlobalForm(docSnap.data());
            }
        });
        return () => unsubscribe();
    }, [user]);

    // Real-time Messages Listener
    useEffect(() => {
        if (!user) return;
        setMsgLoading(true);
        const msgCollection = collection(db, 'messages');
        const q = query(msgCollection, orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgsMatrix = snapshot.docs.map(doc => ({
                docId: doc.id,
                ...doc.data()
            }));
            setMessages(msgsMatrix);
            setMsgLoading(false);
        }, (error) => {
            console.error(error);
            setMsgLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    // Handle Admin Login
    const handleLogin = async (e) => {
        e.preventDefault();
        setAuthError("");
        try {
            await signInWithEmailAndPassword(auth, loginForm.email, loginForm.password);
        } catch (error) {
            setAuthError("Security Refusal: Invalid Admin Credentials.");
        }
    };

    // Handle Admin Logout
    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    // Save Global Settings
    const handleSaveGlobal = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: "" });
        try {
            await setDoc(doc(db, 'siteSettings', 'globalConfig'), {
                ...globalForm,
                updatedAt: serverTimestamp()
            });
            setStatus({ type: "success", message: "Global configuration locked successfully!" });
        } catch (error) {
            setStatus({ type: "error", message: error.message });
        } finally {
            setLoading(false);
        }
    };

    // Generic Submit for Collections
    const handleSubmit = async (e, collectionName, formData, setFormReset, initialFormState) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: "" });

        try {
            let processedData = { ...formData, createdAt: serverTimestamp() };
            if (formData.tags && typeof formData.tags === 'string') processedData.tags = formData.tags.split(',').map(t => t.trim());
            if (formData.features && typeof formData.features === 'string') processedData.features = formData.features.split(',').map(f => f.trim());
            if (formData.proficiency) processedData.proficiency = Number(formData.proficiency);

            await addDoc(collection(db, collectionName), processedData);
            setStatus({ type: "success", message: `Data injected into ${collectionName} successfully!` });
            if (setFormReset) setFormReset(initialFormState);
        } catch (error) {
            setStatus({ type: "error", message: error.message });
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-400 text-sm">Verifying Security Protocol...</div>;
    }

    if (!user) {
        return (
            <section className="w-full min-h-screen flex items-center justify-center pt-20 px-4 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
                    <div className="text-center space-y-1">
                        <i className="bi bi-shield-lock text-3xl text-brand-primary block"></i>
                        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Admin Authentication</h2>
                        <p className="text-xs text-slate-400">Access restricted to authorized full-stack engineers only</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="flex flex-col space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase">Admin Email</label>
                            <input required type="email" placeholder="admin@domain.com" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm dark:text-white focus:outline-none" />
                        </div>
                        <div className="flex flex-col space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase">Secure Password</label>
                            <input required type="password" placeholder="••••••••" value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm dark:text-white focus:outline-none" />
                        </div>
                        <button type="submit" className="w-full bg-brand-primary text-white py-3 rounded-xl font-bold text-xs hover:bg-sky-600 border-none cursor-pointer">Unlock Control Panel</button>
                    </form>
                </div>
            </section>
        );
    }

    return (
        <section className="w-full min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-5xl mx-auto space-y-8">

                <div className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                        <i className="bi bi-sliders text-brand-primary"></i> Control Panel Dashboard
                    </h1>
                    <button onClick={handleLogout} className="bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-xl font-bold text-xs hover:bg-red-500 hover:text-white transition-all cursor-pointer flex items-center gap-1">
                        <i className="bi bi-box-arrow-right"></i> Secure Log Out
                    </button>
                </div>

                {status.message && (
                    <div className={`p-4 rounded-xl text-xs font-bold border flex items-center gap-2 ${status.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
                        <i className={`bi ${status.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-triangle'}`}></i>
                        <span>{status.message}</span>
                    </div>
                )}

                <div className="flex flex-wrap gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-max">
                    {[
                        { id: 'global', label: 'Global Variables (Bio/Resume)' },
                        { id: 'inbox', label: `User Messages (${messages.length})` },
                        { id: 'projects', label: 'Manage Projects' },
                        { id: 'skills', label: 'Manage Skills' },
                        { id: 'certificates', label: 'Manage Certifications' },
                        { id: 'experience', label: 'Manage Experience' },
                        { id: 'education', label: 'Manage Education' }
                    ].map((tab) => (
                        <button key={tab.id} onClick={() => { setActiveTab(tab.id); setStatus({ type: null, message: "" }); }} className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTab === tab.id ? 'bg-white dark:bg-slate-950 text-brand-primary shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>{tab.label}</button>
                    ))}
                </div>

                <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm">

                    {/* GLOBAL CONFIG FORM */}
                    {activeTab === 'global' && (
                        <form onSubmit={handleSaveGlobal} className="space-y-5">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Modify Site Identity & Assets</h3>
                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Live Resume PDF URL</label>
                                <input required type="text" placeholder="https://..." value={globalForm.resumeUrl} onChange={(e) => setGlobalForm({ ...globalForm, resumeUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm dark:text-white focus:outline-none" />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Profile Photo Display URL</label>
                                <input required type="text" placeholder="https://..." value={globalForm.profileImageUrl} onChange={(e) => setGlobalForm({ ...globalForm, profileImageUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm dark:text-white focus:outline-none" />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">About Me Professional Bio Paragraph</label>
                                <textarea required rows={5} placeholder="Update details here..." value={globalForm.bioText} onChange={(e) => setGlobalForm({ ...globalForm, bioText: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-sm dark:text-white focus:outline-none resize-none" />
                            </div>
                            <button disabled={loading} type="submit" className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-xs hover:bg-sky-600 border-none cursor-pointer ml-auto block">{loading ? "Locking Variables..." : "Push Settings Live"}</button>
                        </form>
                    )}

                    {/* INBOX TAB PANEL */}
                    {activeTab === 'inbox' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Real-Time Inquiries Inbox</h3>
                                <span className="text-xs font-semibold bg-sky-500/10 text-brand-primary px-3 py-1 rounded-full">{messages.length} Total</span>
                            </div>
                            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                                {messages.map((msg) => (
                                    <div key={msg.docId} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col space-y-3 shadow-sm">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-900">
                                            <div>
                                                <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">{msg.name}</h4>
                                                <a href={`mailto:${msg.email}`} className="text-xs text-brand-primary hover:underline font-medium"><i className="bi bi-envelope-at"></i> {msg.email}</a>
                                            </div>
                                        </div>
                                        <div className="text-sm font-bold text-slate-800 dark:text-slate-200">Subject: {msg.subject || "No Subject"}</div>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800/60">{msg.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* PROJECTS FORM */}
                    {activeTab === 'projects' && (
                        <form onSubmit={(e) => handleSubmit(e, 'projects', projectForm, setProjectForm, { title: '', description: '', category: 'full stack', githubUrl: '', liveUrl: '', tags: '', features: '', imageUrl: '' })} className="space-y-5">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Deploy New Case Study</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Project Title</label><input required type="text" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                                    <select value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white">
                                        <option value="full stack">Full Stack MERN / Next.js</option>
                                        <option value="react core">React Core (Frontend/Local)</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Thumbnail Image URL</label><input type="text" value={projectForm.imageUrl} onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">GitHub Repo URL</label><input type="text" value={projectForm.githubUrl} onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Live Demo URL</label><input type="text" value={projectForm.liveUrl} onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            </div>
                            <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Tech Dependencies</label><input required type="text" value={projectForm.tags} onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Features</label><input type="text" value={projectForm.features} onChange={(e) => setProjectForm({ ...projectForm, features: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Description</label><textarea required rows={4} value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-sm focus:outline-none dark:text-white resize-none" /></div>
                            <button disabled={loading} type="submit" className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-xs hover:bg-sky-600 border-none cursor-pointer ml-auto block">{loading ? "Uploading..." : "Commit Project"}</button>
                        </form>
                    )}

                    {/* SKILLS FORM */}
                    {activeTab === 'skills' && (
                        <form onSubmit={(e) => handleSubmit(e, 'skills', skillForm, setSkillForm, { name: '', proficiency: '', category: 'frontend' })} className="space-y-5">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Inject Technical Tool</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Skill Name</label><input required type="text" value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Proficiency (%)</label><input required type="number" value={skillForm.proficiency} onChange={(e) => setSkillForm({ ...skillForm, proficiency: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                                    <select value={skillForm.category} onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white">
                                        <option value="frontend">Frontend Engine</option>
                                        <option value="backend">Backend Core</option>
                                        <option value="database">Database Layer</option>
                                        <option value="tools">Tools & DevOps</option>
                                    </select>
                                </div>
                            </div>
                            <button disabled={loading} type="submit" className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-xs border-none cursor-pointer ml-auto block">Commit Skill</button>
                        </form>
                    )}

                    {/* CERTIFICATES FORM */}
                    {activeTab === 'certificates' && (
                        <form onSubmit={(e) => handleSubmit(e, 'certificates', certForm, setCertForm, { title: '', issuer: '', date: '', category: 'core certifications', imageUrl: '' })} className="space-y-5">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Register Credential</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Title</label><input required type="text" value={certForm.title} onChange={(e) => setCertForm({ ...certForm, title: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Issuer</label><input required type="text" value={certForm.issuer} onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Timeline Date / Achievement Date</label><input required type="text" placeholder="e.g., May 2026" value={certForm.date} onChange={(e) => setCertForm({ ...certForm, date: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5">
                                    <label className="text-xs font-bold text-slate-400 uppercase">Classification</label>
                                    {/* 💡 FIX: Drodown values strictly synced with your actual frontend filtering strings */}
                                    <select value={certForm.category} onChange={(e) => setCertForm({ ...certForm, category: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white">
                                        <option value="core certifications">Core Certifications</option>
                                        <option value="workshops & seminars">Workshops & Seminars</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Certificate Image URL (Postimages Direct Link)</label>
                                <input type="text" placeholder="https://i.postimg.cc/... (ends in .png/.jpg)" value={certForm.imageUrl} onChange={(e) => setCertForm({ ...certForm, imageUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" />
                            </div>

                            <button disabled={loading} type="submit" className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-xs hover:bg-sky-600 border-none cursor-pointer ml-auto block">{loading ? "Uploading..." : "Commit Certificate"}</button>
                        </form>
                    )}

                    {/* EXPERIENCE FORM */}
                    {activeTab === 'experience' && (
                        <form onSubmit={(e) => handleSubmit(e, 'experience', expForm, setExpForm, { role: '', organization: '', startDate: '', endDate: '', responsibilities: '', tags: '', isCurrent: false, certificateUrl: '' })} className="space-y-5">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Record Corporate Milestone</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Position Role</label><input required type="text" value={expForm.role} onChange={(e) => setExpForm({ ...expForm, role: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Company Anchor</label><input required type="text" value={expForm.organization} onChange={(e) => setExpForm({ ...expForm, organization: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Start Date</label><input required type="text" value={expForm.startDate} onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">End Date</label><input disabled={expForm.isCurrent} required={!expForm.isCurrent} type="text" value={expForm.isCurrent ? "" : expForm.endDate} onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white disabled:bg-slate-200/50" /></div>
                                <div className="flex items-center space-x-2 pt-5 h-full"><input type="checkbox" id="current_job" checked={expForm.isCurrent} onChange={(e) => setExpForm({ ...expForm, isCurrent: e.target.checked })} className="w-4 h-4 rounded border-slate-300 accent-brand-primary" /><label htmlFor="current_job" className="text-xs font-bold text-slate-500 uppercase cursor-pointer select-none">Current</label></div>
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Certificate Image URL (Postimages Direct Link)</label>
                                <input type="text" placeholder="https://i.postimg.cc/... (ends in .png/.jpg)" value={expForm.certificateUrl} onChange={(e) => setExpForm({ ...expForm, certificateUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" />
                            </div>
                            <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Responsibilities</label><textarea required rows={4} value={expForm.responsibilities} onChange={(e) => setExpForm({ ...expForm, responsibilities: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-sm focus:outline-none dark:text-white resize-none" /></div>
                            <button disabled={loading} type="submit" className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-xs hover:bg-sky-600 border-none cursor-pointer ml-auto block">{loading ? "Uploading..." : "Commit Experience"}</button>
                        </form>
                    )}

                    {/* EDUCATION FORM SYSTEM PANEL */}
                    {activeTab === 'education' && (
                        <form onSubmit={(e) => handleSubmit(e, 'education', eduForm, setEduForm, { degree: '', institution: '', category: 'University', startDate: '', endDate: '', isCurrent: false, imageUrl: '' })} className="space-y-5">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">Record Educational Milestone</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Degree Title / Program</label><input required type="text" placeholder="e.g., BS Software Engineering" value={eduForm.degree} onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Institute Name</label><input required type="text" placeholder="e.g., NUML, Islamabad" value={eduForm.institution} onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Institute Category</label>
                                    <select value={eduForm.category} onChange={(e) => setEduForm({ ...eduForm, category: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white">
                                        <option value="University">University</option>
                                        <option value="College">College</option>
                                        <option value="School">School</option>
                                    </select>
                                </div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Start Date / Year</label><input required type="text" value={eduForm.startDate} onChange={(e) => setEduForm({ ...eduForm, startDate: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                                <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">End Date / Year</label><input disabled={eduForm.isCurrent} required={!eduForm.isCurrent} type="text" value={eduForm.isCurrent ? "" : eduForm.endDate} onChange={(e) => setEduForm({ ...eduForm, endDate: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white disabled:bg-slate-200/50" /></div>
                                <div className="flex items-center space-x-2 pt-5 h-full"><input type="checkbox" id="current_edu" checked={eduForm.isCurrent} onChange={(e) => setEduForm({ ...eduForm, isCurrent: e.target.checked })} className="w-4 h-4 rounded border-slate-300 accent-brand-primary" /><label htmlFor="current_edu" className="text-xs font-bold text-slate-500 uppercase cursor-pointer select-none">Currently Studying</label></div>
                            </div>
                            <div className="flex flex-col space-y-1.5"><label className="text-xs font-bold text-slate-400 uppercase">Institute Logo Image URL</label><input type="text" placeholder="https://i.postimg.cc/...png" value={eduForm.imageUrl} onChange={(e) => setEduForm({ ...eduForm, imageUrl: e.target.value })} className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm focus:outline-none dark:text-white" /></div>
                            <button disabled={loading} type="submit" className="bg-brand-primary text-white px-6 py-3 rounded-xl font-bold text-xs border-none cursor-pointer ml-auto block">Commit Educational Milestone</button>
                        </form>
                    )}

                </div>
            </div>
        </section>
    );
};

export default AdminDashboard;