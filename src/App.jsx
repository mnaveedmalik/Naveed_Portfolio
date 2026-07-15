import React, { useState, useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importing All Single Page Application (SPA) Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import PortfolioProjects from './sections/PortfolioProjects';
import Credentials from './sections/Credentials';
import Contact from './sections/Contact';

// 💡 STEP 1: Admin Dashboard ko yahan import kiya
import AdminDashboard from './sections/AdminDashboard';

function App() {
  // 💡 STEP 2: Ek URL path checker state banayi jo browser ke address bar ko check karegi
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Listen for path variations inside window lifecycle
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  return (
    <MainLayout>
      {/* Global Responsive Navigation Bar */}
      <Navbar />

      {/* 💡 STEP 3: Conditional Render Check - Agar URL `/admin` ho toh dashboard dikhao, warna poora portfolio */}
      {currentPath === '/admin' ? (
        <AdminDashboard />
      ) : (
        <div className="w-full flex flex-col items-center justify-start">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <PortfolioProjects />
          <Credentials />
          <Contact />
        </div>
      )}

      {/* Global Layout Footer Connectors */}
      <Footer />
    </MainLayout>
  );
}

export default App; scrollBy