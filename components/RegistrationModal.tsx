
import React, { useState } from 'react';
import { Course, Registration } from '../types';

interface RegistrationModalProps {
  course: Course;
  onClose: () => void;
  onSubmit: (reg: Registration) => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ course, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const registration: Registration = {
      id: `reg-${Date.now()}`,
      ...formData,
      courseId: course.id,
      status: 'new'
    };
    onSubmit(registration);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
      <div className="bg-slate-900 border border-white/10 w-full max-w-md p-8 rounded-3xl shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white">
          <i className="fas fa-times"></i>
        </button>
        
        <h2 className="text-2xl font-bold mb-2">Ro'yxatdan O'tish</h2>
        <p className="text-slate-400 text-sm mb-8">Tanlangan kurs: <span className="text-indigo-400 font-bold">{course.title}</span></p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-slate-500 uppercase font-bold mb-1 ml-1">Ism</label>
            <input 
              required
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
              placeholder="Ali"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 uppercase font-bold mb-1 ml-1">Familiya</label>
            <input 
              required
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
              placeholder="Valiyev"
              value={formData.surname}
              onChange={e => setFormData({...formData, surname: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 uppercase font-bold mb-1 ml-1">Telefon</label>
            <input 
              required
              type="tel" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
              placeholder="+998 90 123 45 67"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 uppercase font-bold mb-1 ml-1">Email</label>
            <input 
              required
              type="email" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
              placeholder="example@mail.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg mt-4"
          >
            Arizani Yuborish
          </button>
          <p className="text-[10px] text-slate-500 text-center mt-4">
            Tugmani bosish orqali siz shaxsiy ma'lumotlarni qayta ishlashga rozilik bildirasiz.
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegistrationModal;
