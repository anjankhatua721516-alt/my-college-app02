import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, LogOut, Plus, Search, Edit, Trash2, Briefcase, Home, Layout, Lock, ShieldAlert, Image, MonitorPlay, BookOpen, Upload, X, AlertTriangle, Save, Mail, Reply, MapPin, Book, Type, CheckCircle, Share2, PlusCircle, Link as LinkIcon } from 'lucide-react';
import { api } from '../services/api';

interface AdminProps {
  facultyData: any[]; setFacultyData: (d: any) => void;
  placementData: any[]; setPlacementData: (d: any) => void;
  noticeData: any[]; setNoticeData: (d: any) => void;
  resourceData: any[]; setResourceData: (d: any) => void;
  galleryData: any[]; setGalleryData: (d: any) => void;
  heroSlides: any[]; setHeroSlides: (d: any) => void;
  heroUI: any; setHeroUI: (d: any) => void;
  homeStats: any; setHomeStats: (d: any) => void;
  messages: any[]; setMessages: (d: any) => void;
  syllabusData: any[]; setSyllabusData: (d: any) => void;
  siteConfig: any; setSiteConfig: (d: any) => void;
}

const Admin: React.FC<AdminProps> = ({
  facultyData, setFacultyData,
  placementData, setPlacementData,
  noticeData, setNoticeData,
  resourceData, setResourceData,
  galleryData, setGalleryData,
  heroSlides, setHeroSlides,
  heroUI, setHeroUI,
  homeStats, setHomeStats,
  messages, setMessages,
  syllabusData, setSyllabusData,
  siteConfig, setSiteConfig
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>({}); 
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  
  // Temporary state for the URL input in Gallery
  const [galleryInputUrl, setGalleryInputUrl] = useState('');
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [tempHeroUI, setTempHeroUI] = useState(heroUI);
  const [tempHomeStats, setTempHomeStats] = useState(homeStats);
  const [tempSiteConfig, setTempSiteConfig] = useState(siteConfig);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === 'ARPAN900') {
      setIsLoggedIn(true);
    } else {
      alert('Access Denied: Incorrect Passkey');
      setPassword('');
    }
  };

  const triggerSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000); 
  };

  const confirmDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setItemToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    const idToDelete = String(itemToDelete);
    const filterFn = (i: any) => String(i._id || i.id) !== idToDelete; // Support both _id and id

    try {
      const key = activeTab.toLowerCase();
      // @ts-ignore
      if (api[key] && api[key].delete) {
        // @ts-ignore
        await api[key].delete(idToDelete);
      }

      if(activeTab === 'Faculty') setFacultyData(facultyData.filter(filterFn));
      if(activeTab === 'Placements') setPlacementData(placementData.filter(filterFn));
      if(activeTab === 'Notices') setNoticeData(noticeData.filter(filterFn));
      if(activeTab === 'Resources') setResourceData(resourceData.filter(filterFn));
      if(activeTab === 'Gallery') setGalleryData(galleryData.filter(filterFn));
      if(activeTab === 'Messages') setMessages(messages.filter(filterFn));
      if(activeTab === 'Syllabus') setSyllabusData(syllabusData.filter(filterFn));
      
      setIsDeleteModalOpen(false);
      setItemToDelete(null);
      triggerSuccess(); 
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete item.");
    }
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Don't set ID manually, let backend handle it for new items
    const newItem: any = { ...editItem };

    if (activeTab === 'Placements') {
      newItem.packageLPA = parseFloat(newItem.packageLPA);
      newItem.year = parseInt(newItem.year);
    }

    try {
      const key = activeTab.toLowerCase();
      let savedItem;
      
      // @ts-ignore
      if (api[key]) {
        if (editItem._id || editItem.id) {
           // Update
           const id = editItem._id || editItem.id;
           // @ts-ignore
           savedItem = await api[key].update(id, newItem);
        } else {
           // Create
           // @ts-ignore
           savedItem = await api[key].create(newItem);
        }
      }

      const updateState = (current: any[], set: any) => {
        if (editItem._id || editItem.id) {
          set(current.map(i => (String(i._id) === String(savedItem._id) || String(i.id) === String(savedItem.id)) ? savedItem : i));
        } else {
          set([...current, savedItem]);
        }
      };

      if(activeTab === 'Faculty') updateState(facultyData, setFacultyData);
      if(activeTab === 'Placements') updateState(placementData, setPlacementData);
      if(activeTab === 'Notices') updateState(noticeData, setNoticeData);
      if(activeTab === 'Resources') updateState(resourceData, setResourceData);
      if(activeTab === 'Gallery') updateState(galleryData, setGalleryData);
      if(activeTab === 'Syllabus') updateState(syllabusData, setSyllabusData);

      setIsModalOpen(false);
      setEditItem({});
      triggerSuccess(); 
    } catch (error) {
      console.error("Save failed:", error);
      alert("Failed to save item.");
    }
  };

  const handleHeroUISave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.hero.update({ heroUI: tempHeroUI, homeStats: tempHomeStats });
      setHeroUI(tempHeroUI);
      setHomeStats(tempHomeStats);
      triggerSuccess(); 
    } catch (error) {
      console.error("Hero save failed:", error);
      alert("Failed to save Hero settings.");
    }
  };

  const handleHeaderSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.siteConfig.update(tempSiteConfig);
      setSiteConfig(tempSiteConfig);
      triggerSuccess();
    } catch (error) {
      console.error("Header save failed:", error);
      alert("Failed to save Header settings.");
    } 
  };

  // File Upload for Single Image (Faculty, Notices, etc.)
  // File Upload for Single Image (Faculty, Notices, etc.)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        
        if (activeTab === 'Header') {
          setTempSiteConfig({ ...tempSiteConfig, logoImage: url });
          return;
        }
        
        const updates = { ...editItem };
        if (activeTab === 'Faculty') updates.image = url;
        else if (activeTab === 'Notices') updates.link = url; 
        else if (activeTab === 'Resources' || activeTab === 'Syllabus') updates.downloadUrl = url; 
        else updates.imageUrl = url; 
        setEditItem(updates);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Gallery Image Upload
  const handleGalleryFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const url = reader.result as string;
        const currentImages = editItem.images || [];
        setEditItem({ ...editItem, images: [...currentImages, url] });
      };
      reader.readAsDataURL(file);
    }
  };

  // Add URL to Gallery Array
  const addGalleryUrl = () => {
    if (!galleryInputUrl) return;
    const currentImages = editItem.images || [];
    setEditItem({ ...editItem, images: [...currentImages, galleryInputUrl] });
    setGalleryInputUrl(''); // Clear input
  };

  const removeGalleryImage = (indexToRemove: number) => {
    const currentImages = editItem.images || [];
    const newImages = currentImages.filter((_: any, index: number) => index !== indexToRemove);
    setEditItem({ ...editItem, images: newImages });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditItem({ ...editItem, [e.target.name]: e.target.value });
  };

  const getData = () => {
    switch(activeTab) {
      case 'Faculty': return facultyData;
      case 'Placements': return placementData;
      case 'Notices': return noticeData;
      case 'Resources': return resourceData;
      case 'Gallery': return galleryData;
      case 'Messages': return messages;
      case 'Syllabus': return syllabusData;
      default: return [];
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4 font-sans text-white">
        <div className="neo-card p-10 max-w-md w-full bg-black border-2 border-white shadow-neo-white">
          <div className="flex justify-center mb-8"><div className="bg-rez-pink p-4 border-2 border-white sticker-1"><Lock size={32} className="text-white" /></div></div>
          <h2 className="text-4xl font-black text-white text-center mb-2 uppercase italic">Admin<br/>Console</h2>
          <form onSubmit={handleLogin} className="space-y-4"><input type="password" placeholder="ENTER PASSKEY" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black border-2 border-white p-3 text-white focus:shadow-neo transition-shadow outline-none font-mono text-center tracking-widest" /><button className="w-full neo-btn py-4 mt-6 text-xl tracking-widest border-white text-white bg-black hover:bg-white hover:text-black">UNLOCK_SYSTEM</button></form>
          <div className="mt-6 text-center"><Link to="/" className="text-xs font-mono text-gray-500 hover:text-white border-b border-dashed border-gray-500 hover:border-white">Back to Website</Link></div>
        </div>
      </div>
    );
  }

  const renderFormFields = () => {
    switch(activeTab) {
        case 'Gallery': return (
          <>
             <label className="text-xs font-mono text-gray-400 mb-1 block uppercase">Album Title</label>
             <input name="caption" value={editItem.caption || ''} onChange={handleInputChange} placeholder="e.g. Freshers 2024" className="w-full p-3 bg-black border border-white mb-4 text-white focus:border-rez-pink outline-none" required />
             
             <label className="text-xs font-mono text-gray-400 mb-2 block uppercase">Images ({editItem.images?.length || 0})</label>
             
             {/* Image List Preview */}
             <div className="grid grid-cols-3 gap-2 mb-4">
                {editItem.images?.map((img: string, idx: number) => (
                   <div key={idx} className="relative aspect-square border border-white group">
                      <img src={img} className="w-full h-full object-cover" />
                      <button type="button" onClick={() => removeGalleryImage(idx)} className="absolute top-0 right-0 bg-red-500 text-white p-1 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"><X size={12}/></button>
                   </div>
                ))}
             </div>

             {/* Add URL Input */}
             {/* Add URL Input */}
             <div className="flex gap-2 mb-4">
                <input 
                   value={galleryInputUrl} 
                   onChange={(e) => setGalleryInputUrl(e.target.value)} 
                   placeholder="Paste Image URL here..." 
                   className="w-full p-3 bg-black border border-white text-white focus:border-rez-pink outline-none" 
                />
                <button type="button" onClick={addGalleryUrl} className="bg-rez-purple text-white px-4 border-2 border-white hover:bg-white hover:text-black font-bold transition-colors">
                   ADD
                </button>
                <label className="cursor-pointer bg-white text-black border-2 border-white px-4 hover:bg-rez-pink hover:text-white transition-colors flex items-center justify-center">
                   <Upload size={20} />
                   <input type="file" hidden accept="image/*" onChange={handleGalleryFileUpload} />
                </label>
             </div>

             <label className="text-xs font-mono text-gray-400 mb-1 block uppercase">Category</label>
             <select name="category" value={editItem.category || 'Event'} onChange={handleInputChange} className="w-full p-3 bg-black border border-white mb-2 text-white uppercase font-bold focus:border-rez-pink outline-none">
                <option value="Event">Event</option><option value="Campus">Campus</option><option value="Seminar">Seminar</option>
             </select>
          </>
        );
        case 'Syllabus': return (<><label className="text-xs font-mono text-gray-400 mb-1 block uppercase">Subject Title</label><input name="title" value={editItem.title || ''} onChange={handleInputChange} placeholder="Title" className="w-full p-3 bg-black border border-white mb-4 text-white" required /><label className="text-xs font-mono text-gray-400 mb-1 block uppercase">Semester</label><select name="semester" value={editItem.semester || '1st Semester'} onChange={handleInputChange} className="w-full p-3 bg-black border border-white mb-4 text-white uppercase font-bold">{['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'].map(s => <option key={s} value={s}>{s}</option>)}</select><div className="flex gap-2 mb-2 mt-2"><input name="downloadUrl" value={editItem.downloadUrl || ''} onChange={handleInputChange} placeholder="File URL or Upload ->" className="w-full p-3 bg-black border border-white text-white" /><label className="cursor-pointer bg-white text-black border-2 border-white p-3 hover:bg-rez-pink hover:text-white transition-colors flex items-center justify-center"><Upload size={20} /><input type="file" hidden accept=".pdf,.doc,.docx" onChange={handleFileUpload} /></label></div></>);
        case 'Faculty': return (<><input name="name" value={editItem.name || ''} onChange={handleInputChange} placeholder="Name" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="designation" value={editItem.designation || ''} onChange={handleInputChange} placeholder="Designation" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="qualification" value={editItem.qualification || ''} onChange={handleInputChange} placeholder="Qualification" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="specialization" value={editItem.specialization || ''} onChange={handleInputChange} placeholder="Specialization" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="email" value={editItem.email || ''} onChange={handleInputChange} placeholder="Email" className="w-full p-3 bg-black border border-white mb-2 text-white" /><div className="flex gap-2 mb-2"><input name="image" value={editItem.image || ''} onChange={handleInputChange} placeholder="Photo URL" className="w-full p-3 bg-black border border-white text-white" /><label className="cursor-pointer bg-white text-black border-2 border-white p-3 hover:bg-rez-pink hover:text-white transition-colors flex items-center justify-center"><Upload size={20} /><input type="file" hidden accept="image/*" onChange={handleFileUpload} /></label></div>{editItem.image && <img src={editItem.image} alt="Preview" className="h-20 w-20 object-cover border-2 border-white mb-2 rounded-full" />}</>);
        case 'Placements': return (<><input name="studentName" value={editItem.studentName || ''} onChange={handleInputChange} placeholder="Student Name" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="company" value={editItem.company || ''} onChange={handleInputChange} placeholder="Company" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="role" value={editItem.role || ''} onChange={handleInputChange} placeholder="Role" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="packageLPA" type="number" step="0.1" value={editItem.packageLPA || ''} onChange={handleInputChange} placeholder="Package LPA" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="year" type="number" value={editItem.year || ''} onChange={handleInputChange} placeholder="Year" className="w-full p-3 bg-black border border-white mb-2 text-white" required /></>);
        case 'Notices': return (<><input name="title" value={editItem.title || ''} onChange={handleInputChange} placeholder="Title" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><input name="date" type="date" value={editItem.date || ''} onChange={handleInputChange} className="w-full p-3 bg-black border border-white mb-2 text-white" required /><div className="flex gap-2 mb-2"><input name="link" value={editItem.link || ''} onChange={handleInputChange} placeholder="PDF Link or Upload ->" className="w-full p-3 bg-black border border-white text-white" /><label className="cursor-pointer bg-white text-black border-2 border-white p-3 hover:bg-rez-pink hover:text-white transition-colors flex items-center justify-center"><Upload size={20} /><input type="file" hidden accept="application/pdf" onChange={handleFileUpload} /></label></div><select name="category" value={editItem.category || 'General'} onChange={handleInputChange} className="w-full p-3 bg-black border border-white mb-2 text-white uppercase font-bold"><option value="General">General</option><option value="Exam">Exam</option><option value="Placement">Placement</option></select></>);
        case 'Resources': return (<><input name="title" value={editItem.title || ''} onChange={handleInputChange} placeholder="Title" className="w-full p-3 bg-black border border-white mb-2 text-white" required /><select name="type" value={editItem.type || 'Notes'} onChange={handleInputChange} className="w-full p-3 bg-black border border-white mb-2 text-white uppercase font-bold"><option value="Notes">Notes</option><option value="PYQ">PYQ</option><option value="Syllabus">Syllabus</option></select><div className="flex gap-2 mb-2 mt-2"><input name="downloadUrl" value={editItem.downloadUrl || ''} onChange={handleInputChange} placeholder="File URL or Upload ->" className="w-full p-3 bg-black border border-white text-white" /><label className="cursor-pointer bg-white text-black border-2 border-white p-3 hover:bg-rez-pink hover:text-white transition-colors flex items-center justify-center"><Upload size={20} /><input type="file" hidden accept=".pdf,.doc,.docx" onChange={handleFileUpload} /></label></div></>);
        default: return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-[1600px] mx-auto min-h-screen bg-black text-white font-sans p-4 relative">
      
      {/* SUCCESS ANIMATION OVERLAY */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
           <div className="bg-green-500 border-4 border-white p-8 shadow-[8px_8px_0px_white] flex flex-col items-center rotate-2 animate-bounce-short">
              <div className="bg-white rounded-full p-2 mb-2">
                 <CheckCircle size={48} className="text-green-500" />
              </div>
              <h2 className="text-4xl font-black text-white uppercase italic">Success!</h2>
              <p className="font-bold text-black bg-white px-2 mt-2">Changes Saved</p>
           </div>
        </div>
      )}

      <aside className="w-full md:w-64 flex flex-col gap-4">
         <div className="neo-card p-6 bg-rez-purple text-white border-white sticker-2 shadow-[4px_4px_0px_white]">
            <h1 className="font-black text-2xl uppercase italic">Admin<br/>Mode</h1>
         </div>
         <nav className="flex flex-col gap-2 mt-4">
            {['Dashboard', 'Messages', 'Hero', 'Header', 'Faculty', 'Placements', 'Gallery', 'Notices', 'Resources', 'Syllabus'].map(tab => (
               <button key={tab} onClick={() => { setActiveTab(tab); setTempHeroUI(heroUI); setTempHomeStats(homeStats); setTempSiteConfig(siteConfig); }} className={`text-left px-4 py-3 font-bold uppercase border-2 transition-all flex items-center gap-2 ${activeTab === tab ? 'bg-white text-black border-white shadow-[4px_4px_0px_#d946ef] translate-x-1' : 'bg-black text-gray-400 border-gray-800 hover:border-white hover:text-white'}`}>
                  {tab === 'Dashboard' && <Layout size={16}/>}
                  {tab === 'Messages' && <Mail size={16}/>}
                  {tab === 'Hero' && <MonitorPlay size={16}/>}
                  {tab === 'Header' && <Type size={16}/>}
                  {tab === 'Gallery' && <Image size={16}/>}
                  {tab === 'Placements' && <Briefcase size={16}/>}
                  {tab === 'Notices' && <FileText size={16}/>}
                  {tab === 'Resources' && <BookOpen size={16}/>}
                  {tab === 'Syllabus' && <Book size={16}/>}
                  {tab === 'Faculty' && <Users size={16}/>}
                  {tab}
               </button>
            ))}
         </nav>
         <div className="mt-auto flex flex-col gap-2">
            <Link to="/" className="w-full text-center px-4 py-3 font-bold uppercase border-2 border-white text-white hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2"><Home size={16}/> Exit to Site</Link>
            <button onClick={() => setIsLoggedIn(false)} className="w-full px-4 py-3 font-bold uppercase border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all">Logout</button>
         </div>
      </aside>

      <main className="flex-1 bg-gray-900/50 p-6 border-2 border-gray-800 relative">
         <header className="flex justify-between items-center mb-8 border-b-4 border-white pb-4">
            <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter">{activeTab}</h2>
            {activeTab !== 'Dashboard' && activeTab !== 'Hero' && activeTab !== 'Messages' && activeTab !== 'Header' && (
               <button onClick={() => { setEditItem(activeTab === 'Gallery' ? { images: [] } : {}); setIsModalOpen(true); setGalleryInputUrl(''); }} className="bg-rez-pink text-white px-6 py-3 border-2 border-white font-bold uppercase hover:bg-white hover:text-black transition-colors flex items-center gap-2 shadow-[4px_4px_0px_white] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                  <Plus size={20} strokeWidth={3} /> Add New
               </button>
            )}
         </header>

         {/* --- DASHBOARD VIEW --- */}
         {activeTab === 'Dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               {[{ label: "Syllabus", val: syllabusData.length, bg: 'bg-rez-pink text-black' }, { label: "Messages", val: messages.length, bg: 'bg-white text-black' }, { label: "Faculty", val: facultyData.length, bg: 'bg-rez-purple' }, { label: "Gallery", val: galleryData.length, bg: 'bg-black text-white border-white' }].map((stat, i) => (
                  <div key={i} className={`p-6 border-2 border-white shadow-neo ${stat.bg} relative overflow-hidden group`}>
                     <p className="font-mono text-xs uppercase font-bold border-b-2 border-current pb-1 mb-2">Total {stat.label}</p>
                     <h3 className="text-6xl font-black">{stat.val}</h3>
                  </div>
               ))}
            </div>
         )}

         {/* --- HERO EDIT VIEW (Preserved) --- */}
         {activeTab === 'Hero' && (
            <div className="max-w-3xl">
               <form onSubmit={handleHeroUISave} className="space-y-8">
                  {/* ... Same Hero Forms ... */}
                  <div className="bg-black border-2 border-white p-8 shadow-neo-pink"><h3 className="text-2xl font-black text-white uppercase mb-6 border-b-2 border-rez-purple pb-2">Header Visuals</h3><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label className="text-rez-purple font-bold uppercase text-sm mb-1 block">Top Left Sticker</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHeroUI.sticker1} onChange={e => setTempHeroUI({...tempHeroUI, sticker1: e.target.value})} /></div><div><label className="text-rez-purple font-bold uppercase text-sm mb-1 block">Bottom Right Sticker</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHeroUI.sticker2} onChange={e => setTempHeroUI({...tempHeroUI, sticker2: e.target.value})} /></div><div><label className="text-rez-purple font-bold uppercase text-sm mb-1 block">Big Title 1</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHeroUI.title1} onChange={e => setTempHeroUI({...tempHeroUI, title1: e.target.value})} /></div><div><label className="text-rez-purple font-bold uppercase text-sm mb-1 block">Big Title 2</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHeroUI.title2} onChange={e => setTempHeroUI({...tempHeroUI, title2: e.target.value})} /></div><div className="md:col-span-2"><label className="text-rez-purple font-bold uppercase text-sm mb-1 block">Code Tag</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHeroUI.codeTag} onChange={e => setTempHeroUI({...tempHeroUI, codeTag: e.target.value})} /></div><div className="md:col-span-2"><label className="text-rez-purple font-bold uppercase text-sm mb-1 block">Subtitle</label><textarea rows={2} className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHeroUI.subtitle} onChange={e => setTempHeroUI({...tempHeroUI, subtitle: e.target.value})} /></div></div></div>
                  <div className="bg-black border-2 border-white p-8 shadow-neo-white"><h3 className="text-2xl font-black text-white uppercase mb-6 border-b-2 border-white pb-2">Key Statistics</h3><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label className="text-rez-pink font-bold uppercase text-sm mb-1 block">Placement Rate</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-bold" value={tempHomeStats.placementRate} onChange={e => setTempHomeStats({...tempHomeStats, placementRate: e.target.value})} /></div><div><label className="text-rez-pink font-bold uppercase text-sm mb-1 block">Faculty Count</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-bold" value={tempHomeStats.facultyCount} onChange={e => setTempHomeStats({...tempHomeStats, facultyCount: e.target.value})} /></div><div><label className="text-rez-pink font-bold uppercase text-sm mb-1 block">Lab Section Title</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHomeStats.labTitle} onChange={e => setTempHomeStats({...tempHomeStats, labTitle: e.target.value})} /></div><div><label className="text-rez-pink font-bold uppercase text-sm mb-1 block">Resource Section Title</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHomeStats.resourceTitle} onChange={e => setTempHomeStats({...tempHomeStats, resourceTitle: e.target.value})} /></div><div className="md:col-span-2"><label className="text-rez-pink font-bold uppercase text-sm mb-1 block">Lab Description</label><textarea rows={2} className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHomeStats.labDesc} onChange={e => setTempHomeStats({...tempHomeStats, labDesc: e.target.value})} /></div><div className="md:col-span-2"><label className="text-rez-pink font-bold uppercase text-sm mb-1 block">Resource Description</label><textarea rows={2} className="w-full p-3 bg-gray-900 border border-gray-600 text-white" value={tempHomeStats.resourceDesc} onChange={e => setTempHomeStats({...tempHomeStats, resourceDesc: e.target.value})} /></div></div></div>
                  <button type="submit" className="neo-btn w-full py-4 text-xl flex items-center justify-center gap-2 uppercase tracking-widest sticky bottom-4 z-50 shadow-lg border-white"><Save size={24}/> Save All Changes</button>
               </form>
            </div>
         )}

         {/* --- HEADER EDIT VIEW (Preserved) --- */}
         {activeTab === 'Header' && (
            <div className="max-w-2xl">
               <form onSubmit={handleHeaderSave} className="space-y-8">
                  {/* ... Same Header Forms ... */}
                  <div className="bg-black border-2 border-white p-8 shadow-neo-white"><h3 className="text-2xl font-black text-white uppercase mb-6 border-b-2 border-rez-pink pb-2">Navbar Configuration</h3><div className="space-y-6"><div><label className="text-rez-purple font-bold uppercase text-sm mb-2 block">Logo Text</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-bold text-xl" value={tempSiteConfig.logoText} onChange={e => setTempSiteConfig({...tempSiteConfig, logoText: e.target.value})} /><p className="text-xs text-gray-500 mt-1">Use a dot (.) to create the purple accent split.</p></div><div><label className="text-rez-purple font-bold uppercase text-sm mb-2 block">Logo Image (Optional)</label><div className="flex gap-4 items-center">{tempSiteConfig.logoImage ? (<img src={tempSiteConfig.logoImage} className="h-16 w-16 object-contain border border-white bg-white" alt="Logo Preview" />) : (<div className="h-16 w-16 border border-white border-dashed flex items-center justify-center text-gray-500 text-xs">No Image</div>)}<label className="cursor-pointer bg-white text-black border-2 border-white px-4 py-2 hover:bg-rez-pink hover:text-white transition-colors flex items-center gap-2 font-bold uppercase"><Upload size={18} /> Upload Logo<input type="file" hidden accept="image/*" onChange={handleFileUpload} /></label>{tempSiteConfig.logoImage && (<button type="button" onClick={() => setTempSiteConfig({...tempSiteConfig, logoImage: ""})} className="text-red-500 hover:text-white hover:underline text-xs font-bold uppercase">Remove</button>)}</div></div><div className="pt-6 border-t border-gray-800"><h4 className="font-bold text-lg text-white mb-4">Contact Information</h4><div className="space-y-4"><div><label className="text-gray-400 font-mono text-xs uppercase mb-1 block">Phone Number</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-mono text-sm" value={tempSiteConfig.contactPhone || ''} onChange={e => setTempSiteConfig({...tempSiteConfig, contactPhone: e.target.value})} placeholder="+91 3222 275 847" /></div><div><label className="text-gray-400 font-mono text-xs uppercase mb-1 block">Email Address</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-mono text-sm" value={tempSiteConfig.contactEmail || ''} onChange={e => setTempSiteConfig({...tempSiteConfig, contactEmail: e.target.value})} placeholder="bca@medinipur.ac.in" /></div></div></div><div className="pt-6 border-t border-gray-800"><h4 className="font-bold text-lg text-white mb-4">Social Media Links</h4><div className="space-y-4"><div><label className="text-gray-400 font-mono text-xs uppercase mb-1 block">X / Twitter URL</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-mono text-sm" value={tempSiteConfig.twitterUrl} onChange={e => setTempSiteConfig({...tempSiteConfig, twitterUrl: e.target.value})} /></div><div><label className="text-gray-400 font-mono text-xs uppercase mb-1 block">LinkedIn URL</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-mono text-sm" value={tempSiteConfig.linkedinUrl} onChange={e => setTempSiteConfig({...tempSiteConfig, linkedinUrl: e.target.value})} /></div><div><label className="text-gray-400 font-mono text-xs uppercase mb-1 block">Facebook URL</label><input className="w-full p-3 bg-gray-900 border border-gray-600 text-white font-mono text-sm" value={tempSiteConfig.facebookUrl} onChange={e => setTempSiteConfig({...tempSiteConfig, facebookUrl: e.target.value})} /></div></div></div></div></div>
                  <button type="submit" className="neo-btn w-full py-4 text-xl flex items-center justify-center gap-2 uppercase tracking-widest shadow-lg border-white"><Save size={24}/> Update Header</button>
               </form>
            </div>
         )}

         {/* --- MESSAGES VIEW --- */}
         {activeTab === 'Messages' && (
            <div className="grid grid-cols-1 gap-4">
               {getData().length === 0 ? <div className="text-center p-12 border-2 border-dashed border-gray-700 text-gray-500 font-mono">NO MESSAGES RECEIVED.</div> : getData().map((item: any) => (
                  <div key={item._id || item.id} className="bg-black border border-white p-6 hover:bg-gray-900 flex flex-col gap-2">
                     <div className="flex justify-between items-start">
                        <div>
                           <h3 className="font-bold text-xl text-rez-pink">{item.subject}</h3>
                           <p className="text-sm text-gray-400 font-mono">From: {item.name} ({item.email})</p>
                           <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                        </div>
                        <div className="flex gap-2 items-start">
                           <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${item.email}&su=Re: ${item.subject}`} target="_blank" rel="noreferrer" className="h-10 px-3 border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white transition-colors flex items-center gap-2 font-bold uppercase text-xs" title="Reply via Gmail"><Reply size={16} /> Reply</a>
                           <button onClick={(e) => confirmDelete(item._id || item.id, e)} className="w-10 h-10 flex items-center justify-center border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors"><Trash2 size={18}/></button>
                        </div>
                     </div>
                     <div className="mt-2 p-4 bg-gray-900 border border-gray-700 text-white text-sm whitespace-pre-wrap">{item.message}</div>
                  </div>
               ))}
            </div>
         )}

         {/* --- GENERIC LIST VIEW --- */}
         {activeTab !== 'Dashboard' && activeTab !== 'Hero' && activeTab !== 'Messages' && activeTab !== 'Header' && (
            <div className="grid grid-cols-1 gap-4">
               {getData().length === 0 ? <div className="text-center p-12 border-2 border-dashed border-gray-700 text-gray-500 font-mono">NO DATA FOUND.</div> : getData().map((item: any) => (
                  <div key={item._id || item.id} className="bg-black border border-white p-4 flex justify-between items-center hover:bg-gray-900">
                     <div className="flex items-center gap-4">
                        {(item.imageUrl || item.image || (item.images && item.images[0])) && (
                           <img src={item.imageUrl || item.image || item.images[0]} alt="thumb" className="w-16 h-16 object-cover border border-white" />
                        )}
                        <div>
                           <p className="font-bold text-lg">{item.title || item.name || item.studentName || item.caption}</p>
                           <p className="text-xs font-mono text-gray-400">{item.designation || item.company || item.category || item.date || item.type || item.semester}</p>
                        </div>
                     </div>
                     <div className="flex gap-2">
                        <button onClick={() => { setEditItem(item); setIsModalOpen(true); setGalleryInputUrl(''); }} className="w-10 h-10 flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-black transition-colors"><Edit size={18}/></button>
                        <button onClick={(e) => confirmDelete(item._id || item.id, e)} className="w-10 h-10 flex items-center justify-center border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors"><Trash2 size={18}/></button>
                     </div>
                  </div>
               ))}
            </div>
         )}
      </main>

      {/* Edit/Delete Modals (Same as before) */}
      {isModalOpen && (<div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"><div className="bg-black border-2 border-white p-8 w-full max-w-lg shadow-neo-pink relative max-h-[90vh] overflow-y-auto"><button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-white hover:text-rez-pink"><X size={24}/></button><h3 className="text-2xl font-black uppercase mb-6 border-b-2 border-rez-purple pb-2">{(editItem._id || editItem.id) ? `Edit ${activeTab}` : `Add ${activeTab}`}</h3><form onSubmit={handleSave} className="flex flex-col gap-2 font-mono">{renderFormFields()}<button className="neo-btn py-3 mt-4 text-lg">SAVE_CHANGES</button></form></div></div>)}
      {isDeleteModalOpen && (<div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"><div className="bg-black border-4 border-red-600 p-8 w-full max-w-md shadow-[8px_8px_0px_#dc2626] relative"><div className="flex flex-col items-center text-center"><AlertTriangle size={64} className="text-red-600 mb-4" /><h3 className="text-3xl font-black text-white uppercase mb-2">Confirm Delete</h3><p className="text-gray-400 font-mono mb-8">Are you sure? <span className="text-red-500 font-bold">Cannot be undone.</span></p><div className="flex w-full gap-4"><button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-3 border-2 border-white font-bold uppercase text-white hover:bg-white hover:text-black">Cancel</button><button onClick={executeDelete} className="flex-1 py-3 bg-red-600 text-white font-bold uppercase border-2 border-red-600 hover:bg-red-700 shadow-[4px_4px_0px_white]">Yes, Delete</button></div></div></div></div>)}
    </div>
  );
};

export default Admin;