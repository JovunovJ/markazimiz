
import React from 'react';
import { Instructor, Course } from '../types';

interface InstructorProfileProps {
  instructor: Instructor;
  courses: Course[];
  onClose: () => void;
}

const InstructorProfile: React.FC<InstructorProfileProps> = ({ instructor, courses, onClose }) => {
  return (
    <div className="fixed inset-0 z-[115] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <div className="bg-slate-900 border border-white/10 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white text-xl z-20">
          <i className="fas fa-times"></i>
        </button>

        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
            <img src={instructor.photo} className="w-40 h-40 rounded-3xl object-cover border-4 border-indigo-500/20" alt={instructor.name} />
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">{instructor.name}</h2>
              <p className="text-xl text-indigo-400 font-medium mb-4">{instructor.specialty}</p>
              <div className="flex gap-4">
                <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                  <p className="text-[10px] text-slate-500 uppercase">Tajriba</p>
                  <p className="text-sm font-bold">{instructor.experience}</p>
                </div>
                <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                  <p className="text-[10px] text-slate-500 uppercase">Kurslar</p>
                  <p className="text-sm font-bold">{instructor.courses.length} ta</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <h4 className="text-lg font-bold text-white mb-3">Bio / Ma'lumot:</h4>
            <p className="text-slate-400 leading-relaxed">{instructor.bio}</p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Dars beradigan kurslari:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {courses.map(course => (
                <div key={course.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center text-indigo-400">
                    <i className={`fas ${course.icon}`}></i>
                  </div>
                  <div>
                    <h6 className="font-bold text-sm">{course.title}</h6>
                    <p className="text-[10px] text-slate-500">{course.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorProfile;
