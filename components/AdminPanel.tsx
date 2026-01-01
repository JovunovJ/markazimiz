
import React, { useState, useRef } from 'react';
import { Course, Instructor, Registration } from '../types';

interface AdminPanelProps {
  courses: Course[];
  setCourses: (courses: Course[]) => void;
  instructors: Instructor[];
  setInstructors: (instructors: Instructor[]) => void;
  registrations: Registration[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ courses, setCourses, instructors, setInstructors, registrations }) => {
  const [activeTab, setActiveTab] = useState<'courses' | 'instructors' | 'registrations'>('courses');
  const [editingItem, setEditingItem] = useState<{ type: 'course' | 'instructor', data: any } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Rasmni Base64 ga o'girish funksiyasi
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingItem) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (editingItem.type === 'course') {
          setEditingItem({
            ...editingItem,
            data: { ...editingItem.data, image: base64String }
          });
        } else {
          setEditingItem({
            ...editingItem,
            data: { ...editingItem.data, photo: base64String }
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteCourse = (id: string) => {
    if (confirm("Ushbu kursni o'chirishni xohlaysizmi?")) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const deleteInstructor = (id: string) => {
    if (confirm("Ushbu o'qituvchini o'chirishni xohlaysizmi?")) {
      setInstructors(instructors.filter(i => i.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    if (editingItem.type === 'course') {
      const data = editingItem.data as Course;
      if (courses.find(c => c.id === data.id)) {
        setCourses(courses.map(c => c.id === data.id ? data : c));
      } else {
        setCourses([...courses, data]);
      }
    } else {
      const data = editingItem.data as Instructor;
      if (instructors.find(i => i.id === data.id)) {
        setInstructors(instructors.map(i => i.id === data.id ? data : i));
      } else {
        setInstructors([...instructors, data]);
      }
    }
    setEditingItem(null);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 text-slate-200">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-4 mb-8 border-b border-white/10 pb-4">
        <button 
          onClick={() => setActiveTab('courses')} 
          className={`px-6 py-2 rounded-xl transition-all flex items-center gap-2 ${activeTab === 'courses' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white/5 hover:bg-white/10'}`}
        >
          <i className="fas fa-book"></i> Kurslar
        </button>
        <button 
          onClick={() => setActiveTab('instructors')} 
          className={`px-6 py-2 rounded-xl transition-all flex items-center gap-2 ${activeTab === 'instructors' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white/5 hover:bg-white/10'}`}
        >
          <i className="fas fa-user-graduate"></i> O'qituvchilar
        </button>
        <button 
          onClick={() => setActiveTab('registrations')} 
          className={`px-6 py-2 rounded-xl transition-all flex items-center gap-2 ${activeTab === 'registrations' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white/5 hover:bg-white/10'}`}
        >
          <i className="fas fa-envelope"></i> Arizalar 
          <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">{registrations.length}</span>
        </button>
      </div>

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <div className="animate-fadeIn">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Kurslar Ro'yxati</h2>
              <p className="text-slate-500 text-sm">Akademiyadagi barcha faol o'quv dasturlari</p>
            </div>
            <button 
              onClick={() => setEditingItem({ 
                type: 'course', 
                data: { id: `course-${Date.now()}`, title: '', description: '', price: '', duration: '', category: 'AI & Data Science', level: 'Boshlang\'ich', icon: 'fa-brain', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800', curriculum: [], outcomes: [], instructorId: instructors[0]?.id || '' } 
              })}
              className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all"
            >
              <i className="fas fa-plus"></i> Yangi Kurs
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map(course => (
              <div key={course.id} className="bg-slate-900 border border-white/10 p-5 rounded-3xl group relative hover:border-indigo-500/50 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400">
                    <i className={`fas ${course.icon} text-xl`}></i>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => setEditingItem({ type: 'course', data: course })}
                      className="w-8 h-8 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all"
                    >
                      <i className="fas fa-edit text-xs"></i>
                    </button>
                    <button 
                      onClick={() => deleteCourse(course.id)}
                      className="w-8 h-8 bg-red-500/20 text-red-400 rounded-lg flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                    >
                      <i className="fas fa-trash text-xs"></i>
                    </button>
                  </div>
                </div>
                <img src={course.image} className="w-full h-32 object-cover rounded-xl mb-4 border border-white/5" alt={course.title} />
                <h4 className="text-lg font-bold text-white mb-1">{course.title}</h4>
                <p className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-3">{course.price}</p>
                <p className="text-slate-500 text-sm line-clamp-2 mb-4">{course.description}</p>
                <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                  <img src={instructors.find(i => i.id === course.instructorId)?.photo} className="w-6 h-6 rounded-full object-cover" />
                  <span className="text-xs text-slate-400">{instructors.find(i => i.id === course.instructorId)?.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Instructors Tab */}
      {activeTab === 'instructors' && (
        <div className="animate-fadeIn">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white">Mentorlar Boshqaruvi</h2>
              <p className="text-slate-500 text-sm">Professional o'qituvchilar jamoasi</p>
            </div>
            <button 
              onClick={() => setEditingItem({ 
                type: 'instructor', 
                data: { id: `inst-${Date.now()}`, name: '', specialty: '', experience: '', bio: '', photo: 'https://i.pravatar.cc/150', courses: [] } 
              })}
              className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all"
            >
              <i className="fas fa-plus"></i> Mentor Qo'shish
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {instructors.map(inst => (
              <div key={inst.id} className="bg-slate-900 border border-white/10 p-6 rounded-3xl text-center group relative hover:border-indigo-500/50 transition-all">
                <button 
                  onClick={() => deleteInstructor(inst.id)}
                  className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-400"
                >
                  <i className="fas fa-trash-alt"></i>
                </button>
                <img src={inst.photo} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-2 border-indigo-500/20" />
                <h4 className="font-bold text-white">{inst.name}</h4>
                <p className="text-indigo-400 text-xs mb-4">{inst.specialty}</p>
                <button 
                  onClick={() => setEditingItem({ type: 'instructor', data: inst })}
                  className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold transition-all"
                >
                  Tahrirlash
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Registrations Tab */}
      {activeTab === 'registrations' && (
        <div className="animate-fadeIn">
          <h2 className="text-3xl font-bold text-white mb-2">Talaba Arizalari</h2>
          <p className="text-slate-500 text-sm mb-8">Kurslarga ro'yxatdan o'tgan yangi foydalanuvchilar</p>
          
          <div className="space-y-4">
            {registrations.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-dashed border-white/10">
                <i className="fas fa-inbox text-4xl text-slate-700 mb-4"></i>
                <p className="text-slate-500 italic">Hozircha arizalar mavjud emas</p>
              </div>
            ) : (
              registrations.map(reg => (
                <div key={reg.id} className="bg-slate-900 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-800/50 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                      {reg.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">{reg.name} {reg.surname}</h4>
                      <p className="text-indigo-400 text-sm">{reg.phone} • {reg.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end">
                    <span className="text-xs text-slate-500 mb-1 uppercase tracking-widest">Kurs nomi</span>
                    <span className="text-white font-bold">{courses.find(c => c.id === reg.courseId)?.title || 'Noma\'lum kurs'}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-green-500/10 text-green-400 border border-green-500/20 px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-500 hover:text-white transition-all">
                      Bog'lanildi
                    </button>
                    <button className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-2 rounded-xl text-sm font-bold hover:bg-red-500 hover:text-white transition-all">
                      O'chirish
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Edit Modal with File Upload */}
      {editingItem && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm">
          <div className="bg-slate-900 border border-white/10 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-scaleIn">
            <div className="p-6 bg-indigo-600 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">
                {editingItem.type === 'course' ? 'Kursni Tahrirlash' : 'Mentorni Tahrirlash'}
              </h3>
              <button onClick={() => setEditingItem(null)} className="text-white/60 hover:text-white"><i className="fas fa-times"></i></button>
            </div>
            
            <form onSubmit={handleSave} className="p-8 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
              {/* Image Upload Section */}
              <div className="mb-6">
                <label className="text-xs text-slate-500 uppercase font-bold mb-3 block">Rasm yuklash</label>
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-full md:w-48 h-32 bg-white/5 border border-dashed border-white/20 rounded-2xl flex items-center justify-center overflow-hidden relative group">
                    {(editingItem.type === 'course' ? editingItem.data.image : editingItem.data.photo) ? (
                      <img 
                        src={editingItem.type === 'course' ? editingItem.data.image : editingItem.data.photo} 
                        className="w-full h-full object-cover" 
                        alt="Preview" 
                      />
                    ) : (
                      <i className="fas fa-image text-3xl text-slate-700"></i>
                    )}
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                    >
                      <span className="text-white text-xs font-bold">O'zgartirish</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden" 
                    />
                    <button 
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all"
                    >
                      <i className="fas fa-upload mr-2"></i> Kompyuterdan tanlash
                    </button>
                    <p className="text-[10px] text-slate-500 italic">Tavsiya etilgan o'lcham: 800x500px (Kurs), 400x400px (Mentor)</p>
                  </div>
                </div>
              </div>

              {editingItem.type === 'course' ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Kurs Nomi</label>
                      <input 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" 
                        value={editingItem.data.title} 
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, title: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Narxi</label>
                      <input 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" 
                        value={editingItem.data.price} 
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, price: e.target.value } })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Tavsif</label>
                    <textarea 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none h-24" 
                      value={editingItem.data.description} 
                      onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, description: e.target.value } })}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Muddati</label>
                      <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" 
                        value={editingItem.data.duration} 
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, duration: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Kategoriya</label>
                      <select 
                        className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none text-white"
                        value={editingItem.data.category}
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, category: e.target.value } })}
                      >
                        <option>AI & Data Science</option>
                        <option>Programming</option>
                        <option>UI/UX Design</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Mentor</label>
                      <select 
                        className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none text-white"
                        value={editingItem.data.instructorId}
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, instructorId: e.target.value } })}
                      >
                        {instructors.map(inst => (
                          <option key={inst.id} value={inst.id}>{inst.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">F.I.SH</label>
                      <input 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" 
                        value={editingItem.data.name} 
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, name: e.target.value } })}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Soha</label>
                      <input 
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none" 
                        value={editingItem.data.specialty} 
                        onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, specialty: e.target.value } })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 uppercase font-bold mb-1 block">Tajriba va Bio</label>
                    <textarea 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none h-32" 
                      value={editingItem.data.bio} 
                      onChange={e => setEditingItem({ ...editingItem, data: { ...editingItem.data, bio: e.target.value } })}
                    />
                  </div>
                </>
              )}
              
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setEditingItem(null)} className="flex-1 py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold transition-all border border-white/10">Bekor qilish</button>
                <button type="submit" className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/20">Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #4f46e5; border-radius: 10px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-scaleIn { animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

export default AdminPanel;
