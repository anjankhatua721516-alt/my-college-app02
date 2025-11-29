import React, { useState, useEffect } from 'react';
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Faculty from './pages/Faculty';
import Placements from './pages/Placements';
import Notices from './pages/Notices';
import Admin from './pages/Admin';
import Resources from './pages/Resources';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Syllabus from './pages/Syllabus';
import { api } from './services/api';

function App() {
  // Data States
  const [facultyData, setFacultyData] = useState<any[]>([]);
  const [placementData, setPlacementData] = useState<any[]>([]);
  const [noticeData, setNoticeData] = useState<any[]>([]);
  const [resourceData, setResourceData] = useState<any[]>([]);
  const [galleryData, setGalleryData] = useState<any[]>([]);
  const [heroSlides, setHeroSlides] = useState<any[]>([]); // Slides might be hardcoded or fetched, keeping empty for now
  const [syllabusData, setSyllabusData] = useState<any[]>([]);

  // Global Site Config (Header/Logo/Socials)
  const [siteConfig, setSiteConfig] = useState({
    logoText: "MEDINIPUR.BCA",
    logoImage: "", 
    twitterUrl: "https://twitter.com",
    linkedinUrl: "https://linkedin.com",
    facebookUrl: "https://facebook.com"
  });

  // Contact Messages State
  const [messages, setMessages] = useState<any[]>([]);

  // Hero Section Text
  const [heroUI, setHeroUI] = useState({
    sticker1: "ADMISSIONS OPEN 2025",
    sticker2: "SYSTEM_READY",
    title1: "Speak",
    title2: "Loud",
    codeTag: "< IN_CODE />",
    subtitle: "Medinipur College BCA Department. Where Innovation meets Execution."
  });

  // Home Page Statistics
  const [homeStats, setHomeStats] = useState({
    placementRate: "92%",
    facultyCount: "15+",
    labTitle: "Future Ready Labs",
    labDesc: "Equipped with i7 Workstations, IoT Kits, and Cloud Infrastructure access.",
    resourceTitle: "Student Resources",
    resourceDesc: "// ACCESS: Unlimited digital library, PYQs, and recorded lectures."
  });

  // Fetch Data on Mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          faculty, placement, notices, resources, gallery, syllabus, msgs, config, hero
        ] = await Promise.all([
          api.faculty.getAll(),
          api.placements.getAll(),
          api.notices.getAll(),
          api.resources.getAll(),
          api.gallery.getAll(),
          api.syllabus.getAll(),
          api.messages.getAll(),
          api.siteConfig.get(),
          api.hero.get()
        ]);

        setFacultyData(faculty);
        setPlacementData(placement);
        setNoticeData(notices);
        setResourceData(resources);
        setGalleryData(gallery);
        setSyllabusData(syllabus);
        setMessages(msgs);
        
        if (config) setSiteConfig(config);
        if (hero) {
          if (hero.heroUI) setHeroUI(hero.heroUI);
          if (hero.homeStats) setHomeStats(hero.homeStats);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };

    fetchData();
  }, []);

  const handleNewMessage = async (msg: any) => {
    try {
      const savedMsg = await api.messages.create(msg);
      setMessages(prev => [savedMsg, ...prev]);
    } catch (error) {
      console.error("Failed to send message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <MemoryRouter>
      <Routes>
        <Route path="/admin" element={
          <Admin 
            facultyData={facultyData} setFacultyData={setFacultyData}
            placementData={placementData} setPlacementData={setPlacementData}
            noticeData={noticeData} setNoticeData={setNoticeData}
            resourceData={resourceData} setResourceData={setResourceData}
            galleryData={galleryData} setGalleryData={setGalleryData}
            heroSlides={heroSlides} setHeroSlides={setHeroSlides}
            heroUI={heroUI} setHeroUI={setHeroUI}
            homeStats={homeStats} setHomeStats={setHomeStats}
            messages={messages} setMessages={setMessages}
            syllabusData={syllabusData} setSyllabusData={setSyllabusData}
            siteConfig={siteConfig} setSiteConfig={setSiteConfig} 
          />
        } />
        
        <Route path="*" element={
          <Layout siteConfig={siteConfig}>
            <Routes>
              <Route path="/" element={<Home heroUI={heroUI} homeStats={homeStats} />} />
              <Route path="/faculty" element={<Faculty facultyData={facultyData} />} />
              <Route path="/placements" element={<Placements placementData={placementData} />} />
              <Route path="/gallery" element={<Gallery galleryData={galleryData} />} />
              <Route path="/notices" element={<Notices noticeData={noticeData} />} />
              <Route path="/resources" element={<Resources resourceData={resourceData} />} />
              <Route path="/syllabus" element={<Syllabus syllabusData={syllabusData} />} />
              <Route path="/contact" element={<Contact onSubmit={handleNewMessage} siteConfig={siteConfig} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </MemoryRouter>
  );
}

export default App;