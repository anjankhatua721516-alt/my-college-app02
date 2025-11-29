import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Send, Globe, CheckCircle, Navigation } from 'lucide-react';

// Declare Leaflet attached to window from CDN
declare const L: any;

interface ContactProps {
  onSubmit: (msg: { name: string; email: string; subject: string; message: string; location?: any }) => void;
  siteConfig?: any;
}

const Contact: React.FC<ContactProps> = ({ onSubmit, siteConfig }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Admission Inquiry', message: '' });
  const [locationData, setLocationData] = useState<any>(null);
  const [isSent, setIsSent] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Map
    if (mapRef.current && !leafletMap.current && typeof L !== 'undefined') {
      // Default to Medinipur College coordinates approx
      const defaultLat = 22.4278;
      const defaultLng = 87.3087;

      leafletMap.current = L.map(mapRef.current).setView([defaultLat, defaultLng], 15);

      // Use CartoDB Dark Matter tiles for Neo-Brutalist theme
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(leafletMap.current);

      // Add College Marker (Static)
      const collegeIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });
      L.marker([defaultLat, defaultLng], { icon: collegeIcon }).addTo(leafletMap.current)
        .bindPopup("<b>Medinipur College</b><br>Dept. of CA").openPopup();

      // Handle Map Click for User Location
      leafletMap.current.on('click', async (e: any) => {
        const { lat, lng } = e.latlng;
        
        // Move or Create Marker
        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
        } else {
          const redIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
          });
          markerRef.current = L.marker([lat, lng], { icon: redIcon }).addTo(leafletMap.current);
        }

        // Fetch Address Details (Reverse Geocoding)
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
          const data = await response.json();
          
          const locInfo = {
            lat: lat.toFixed(6),
            lng: lng.toFixed(6),
            area: data.address.suburb || data.address.residential || data.address.village || data.address.road || "Unknown Area",
            pincode: data.address.postcode || "N/A",
            fullAddress: data.display_name
          };
          
          setLocationData(locInfo);
          markerRef.current.bindPopup(`<b>Selected Location</b><br>${locInfo.area} (${locInfo.pincode})`).openPopup();
        } catch (err) {
          console.error("Geocoding failed", err);
          setLocationData({ lat: lat.toFixed(6), lng: lng.toFixed(6), area: "Custom Pin", pincode: "N/A" });
        }
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }
    onSubmit({ ...formData, location: locationData });
    setIsSent(true);
    setFormData({ name: '', email: '', subject: 'Admission Inquiry', message: '' });
    setLocationData(null);
    if(markerRef.current) {
        leafletMap.current.removeLayer(markerRef.current);
        markerRef.current = null;
    }
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <div className="max-w-[1200px] mx-auto py-12">
      
      <div className="text-center mb-16">
        <h2 className="text-6xl md:text-8xl font-black text-white mb-2 uppercase italic tracking-tighter">
           Get In <span className="text-rez-purple underline decoration-4 decoration-white underline-offset-8">Touch</span>
        </h2>
        <p className="text-xl font-bold text-gray-400 font-mono mt-4">{'//'} WE ARE LISTENING</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Information */}
        <div className="space-y-8">
          <div className="bg-rez-purple text-white p-8 border-2 border-white shadow-neo-white sticker-2">
            <div className="flex items-start gap-4">
               <MapPin size={40} className="shrink-0 text-black fill-white" />
               <div>
                  <h3 className="text-2xl font-black uppercase mb-2">Location</h3>
                  <p className="font-bold leading-relaxed text-lg">
                    Medinipur College (Autonomous)<br/>
                    Dept of Computer Applications<br/>
                    Kolkata Road, Midnapore - 721101
                  </p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-black p-6 border-2 border-white hover:bg-white hover:text-black transition-colors group">
              <Phone size={32} className="mb-4 text-rez-pink group-hover:text-black" />
              <h4 className="text-xl font-black uppercase">Phone</h4>
              <p className="font-mono text-sm font-bold">{siteConfig?.contactPhone || "+91 3222 275 847"}</p>
            </div>

            <div className="bg-black p-6 border-2 border-white hover:bg-white hover:text-black transition-colors group">
              <Mail size={32} className="mb-4 text-rez-pink group-hover:text-black" />
              <h4 className="text-xl font-black uppercase">Email</h4>
              <p className="font-mono text-sm font-bold">{siteConfig?.contactEmail || "bca@medinipur.ac.in"}</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 border-4 border-rez-purple shadow-[8px_8px_0px_#a855f7] relative">
          <div className="absolute -top-4 -left-4 bg-black text-white px-4 py-2 font-black uppercase border-2 border-white">
             Write To Us
          </div>
          
          <form className="space-y-6 mt-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-black uppercase">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-100 border-2 border-black p-3 text-black focus:bg-rez-pink focus:text-white focus:placeholder-white font-bold outline-none transition-colors" 
                  placeholder="YOUR NAME"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-black uppercase">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-gray-100 border-2 border-black p-3 text-black focus:bg-rez-pink focus:text-white focus:placeholder-white font-bold outline-none transition-colors" 
                  placeholder="EMAIL ADDRESS" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-black text-black uppercase">Subject</label>
              <select 
                className="w-full bg-gray-100 border-2 border-black p-3 text-black font-bold outline-none uppercase"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              >
                <option>Admission Inquiry</option>
                <option>Student Support</option>
                <option>Other</option>
              </select>
            </div>

            {/* Location Feedback */}
            {locationData && (
               <div className="bg-rez-purple/10 p-3 border-2 border-rez-purple flex items-center gap-3">
                  <Navigation size={20} className="text-rez-purple" />
                  <div className="text-black text-xs font-bold">
                     PINNED: {locationData.area} ({locationData.pincode})
                  </div>
               </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-black text-black uppercase">Message</label>
              <textarea 
                rows={4} 
                className="w-full bg-gray-100 border-2 border-black p-3 text-black font-bold outline-none resize-none" 
                placeholder="TYPE YOUR MESSAGE HERE..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button className={`w-full font-black py-4 border-2 border-black transition-all flex items-center justify-center gap-2 text-xl uppercase ${isSent ? 'bg-green-500 text-white border-green-500' : 'bg-black text-white hover:bg-rez-purple hover:border-rez-purple hover:shadow-[4px_4px_0px_black]'}`}>
              {isSent ? <><CheckCircle /> Message Sent</> : <><Send size={20} strokeWidth={3} /> Send Message</>}
            </button>
          </form>
        </div>

      </div>

      {/* Interactive Map Container */}
      <div className="mt-16 relative shadow-neo-white">
          <div ref={mapRef} className="w-full h-96 border-4 border-white z-0" style={{ background: '#1a1a1a' }}></div>
           
           {/* Interactive Overlay Label */}
           <div className="absolute bottom-4 left-4 z-[400] bg-white border-2 border-black px-6 py-3 font-black uppercase text-black flex items-center gap-2 shadow-[6px_6px_0px_#a855f7]">
              <Globe size={24} /> Mark Your Location
           </div>
           <div className="absolute top-4 right-4 z-[400] bg-black/80 text-white px-3 py-1 text-xs font-mono border border-white">
              CLICK ON MAP TO PIN
           </div>
      </div>
    </div>
  );
};

export default Contact;