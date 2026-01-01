
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onDetails: () => void;
  onRegister: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onDetails, onRegister }) => {
  return (
    <div className="group bg-slate-900/50 border border-white/10 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.image} 
          alt={course.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          {course.category}
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-indigo-400 mb-3">
          <i className={`fas ${course.icon} text-xs`}></i>
          <span className="text-[10px] font-bold uppercase tracking-widest">{course.level}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2 leading-tight">{course.title}</h3>
        <p className="text-slate-400 text-sm mb-6 line-clamp-2">
          {course.description}
        </p>
        <div className="mt-auto">
          <div className="flex items-center justify-between pt-4 border-t border-white/5 mb-6">
            <div className="text-xs">
              <p className="text-slate-500">Muddati</p>
              <p className="text-white font-semibold">{course.duration}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500 text-xs">Narxi</p>
              <p className="text-indigo-400 font-bold">{course.price}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={onDetails}
              className="py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors text-sm font-bold border border-white/10"
            >
              Batafsil
            </button>
            <button 
              onClick={onRegister}
              className="py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors text-sm font-bold shadow-lg shadow-indigo-600/20"
            >
              A'zo bo'lish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
