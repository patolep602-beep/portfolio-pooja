import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import ProjectsGrid from './components/ProjectsGrid';
import ProjectModal from './components/ProjectModal';
import Certificates from './components/Certificates';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(null);

  const handleExploreProject = (idx) => {
    setSelectedProjectIdx(idx);
    document.body.style.overflow = 'hidden'; // Disable background scrolling when modal is open
  };

  const handleCloseModal = () => {
    setSelectedProjectIdx(null);
    document.body.style.overflow = 'auto'; // Enable scrolling back
  };

  return (
    <>
      {/* Background blobs for premium glow styling */}
      <div className="bg-blob blob-purple"></div>
      <div className="bg-blob blob-blue"></div>
      <div className="bg-blob blob-pink"></div>

      <Navbar />
      
      <main>
        <Hero onScrollToProjects={() => {
          const el = document.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }} />
        
        <About />
        
        <Timeline />
        
        <Skills />
        
        <FeaturedProject onExplore={handleExploreProject} />
        
        <ProjectsGrid onExplore={handleExploreProject} />
        
        <Certificates />
        
        <Resume />
        
        <Contact />
      </main>

      <Footer />

      {/* Case Study Project Modal Overlay */}
      {selectedProjectIdx !== null && (
        <ProjectModal 
          projectIdx={selectedProjectIdx} 
          onClose={handleCloseModal} 
        />
      )}
    </>
  );
}

export default App;
