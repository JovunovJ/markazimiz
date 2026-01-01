
import React from 'react';
import { Course, Instructor } from '../types';

interface CourseDetailsProps {
  course: Course;
  instructor?: Instructor;
  onClose: () => void;
  onRegister: () => void;
}

const CourseDetails: React.FC<CourseDetailsProps> = ({ course, instructor, onClose, onRegister }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white text-2xl z-20">
          <i className="fas fa-times"></i>
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="h-64 lg:h-auto overflow-hidden">
            <img src={course.image} className="w-full h-full object-cover" alt={course.title} />
          </div>
          <div className="p-8 lg:p-12">
            <span className="bg-indigo-600 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-4 inline-block">
              {course.category}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">{course.title}</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">{course.description}</p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white/5 p-4 rounded-2xl">
                <p className="text-slate-500 text-xs uppercase mb-1">Davomiyligi</p>
                <p className="font-bold text-white">{course.duration}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl">
                <p className="text-slate-500 text-xs uppercase mb-1">Darajasi</p>
                <p className="font-bold text-white">{course.level}</p>
              </div>
            </div>

            <div className="mb-10">
              <h4 className="text-lg font-bold text-white mb-4">O'quv dasturi:</h4>
              <ul className="space-y-3">
                {course.curriculum.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <i className="fas fa-check-circle text-indigo-500"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {instructor && (
              <div className="flex items-center gap-4 p-4 bg-indigo-600/10 rounded-2xl border border-indigo-500/20 mb-8">
                <img src={instructor.photo} className="w-12 h-12 rounded-full object-cover" alt={instructor.name} />
                <div>
                  <p className="text-xs text-indigo-300">Mentor:</p>
                  <p className="font-bold text-white">{instructor.name}</p>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onRegister}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-indigo-600/20"
              >
                Hoziroq Ro'yxatdan O'ting
              </button>
              <div className="text-center sm:text-right px-4">
                <p className="text-slate-500 text-xs">Narxi:</p>
                <p className="text-2xl font-bold text-white">{course.price}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
