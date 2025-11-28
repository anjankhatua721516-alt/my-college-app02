import React, { useState } from 'react';
import { BookOpen, Download, FileText } from 'lucide-react';
import { SyllabusItem } from '../types';

interface SyllabusProps {
  syllabusData: SyllabusItem[];
}

const Syllabus: React.FC<SyllabusProps> = ({ syllabusData }) => {
  const semesters = [
    '1st Semester', '2nd Semester', '3rd Semester', '4th Semester',
    '5th Semester', '6th Semester', '7th Semester', '8th Semester'
  ];

  const [activeSem, setActiveSem] = useState('1st Semester');

  const currentItems = syllabusData.filter(item => item.semester === activeSem);

  return (
    <div className="max-w-[1200px] mx-auto py-12">
      <div className="mb-12 text-center">
        <h2 className="text-6xl font-black text-white uppercase italic mb-4 tracking-tighter">
           Course <span className="text-rez-pink">Syllabus</span>
        </h2>
        <p className="text-gray-400 font-mono text-lg">{'//'} ACADEMIC CURRICULUM</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Semester Sidebar */}
        <div className="md:w-64 shrink-0">
          <div className="bg-black border-2 border-white p-4 shadow-neo-white sticky top-32">
            <h3 className="font-black text-xl mb-4 uppercase text-rez-purple">Select Sem</h3>
            <div className="flex flex-col gap-2">
              {semesters.map(sem => (
                <button
                  key={sem}
                  onClick={() => setActiveSem(sem)}
                  className={`text-left px-4 py-3 font-bold uppercase border-2 transition-all ${
                    activeSem === sem
                      ? 'bg-rez-purple text-white border-white shadow-[4px_4px_0px_white] -translate-y-1'
                      : 'bg-black text-gray-400 border-gray-800 hover:border-white hover:text-white'
                  }`}
                >
                  {sem}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-white text-black p-6 border-2 border-rez-pink shadow-[8px_8px_0px_#d946ef] mb-8 sticker-1">
             <h3 className="text-3xl font-black uppercase italic">{activeSem}</h3>
             <p className="font-mono text-sm font-bold">Total Subjects: {currentItems.length}</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {currentItems.length === 0 ? (
              <div className="p-12 border-2 border-dashed border-gray-700 text-center text-gray-500 font-mono">
                NO SYLLABUS UPLOADED FOR THIS SEMESTER.
              </div>
            ) : (
              currentItems.map((item) => (
                <div key={item.id} className="bg-black border-2 border-white p-6 hover:bg-gray-900 transition-colors flex flex-col sm:flex-row gap-4 justify-between items-center group">
                  <div className="flex items-center gap-4 w-full">
                    <div className="bg-rez-purple/20 p-3 border border-rez-purple text-rez-purple">
                      <BookOpen size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white group-hover:text-rez-pink transition-colors">{item.title}</h4>
                      <span className="text-xs font-mono text-gray-500 uppercase">{item.semester}</span>
                    </div>
                  </div>
                  
                  <a 
                    href={item.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={item.downloadUrl?.startsWith('blob:') ? "syllabus.pdf" : undefined}
                    className="w-full sm:w-auto px-6 py-3 border-2 border-white text-white font-bold uppercase flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all whitespace-nowrap shadow-[4px_4px_0px_black] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                    onClick={(e) => {
                       if(!item.downloadUrl || item.downloadUrl === '#') {
                          e.preventDefault();
                          alert("File not available.");
                       }
                    }}
                  >
                    <Download size={18} strokeWidth={3} /> Download
                  </a>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Syllabus;