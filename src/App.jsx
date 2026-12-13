
import { useState, useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importing All Single Page Application (SPA) Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Experience from './sections/Experience';
import PortfolioProjects from './sections/PortfolioProjects';
import Credentials from './sections/Credentials';
import Contact from './sections/Contact';

// Admin Dashboard
import AdminDashboard from './sections/AdminDashboard';

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);

    useEffect(() => {
        const handleLocationChange = () => {
            setCurrentPath(window.location.pathname);
        };

        window.addEventListener('popstate', handleLocationChange);

        return () => window.removeEventListener('popstate', handleLocationChange);
    }, []);

    return (
        <MainLayout>
            <Navbar />

            {currentPath === '/admin' ? (
                <AdminDashboard />
            ) : (
                <div className="w-full flex flex-col items-center justify-start">
                    <Hero />
                    <About />
                    <Skills />
                    <Services />
                    <Experience />
                    <PortfolioProjects />
                    <Credentials />
                    <Contact />
                </div>
            )}

            <Footer />
        </MainLayout>
    );
}

export default App;
