
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseCard from './components/CourseCard';
import AIChat from './components/AIChat';
import AdminPanel from './components/AdminPanel';
import CourseDetails from './components/CourseDetails';
import RegistrationModal from './components/RegistrationModal';
import InstructorProfile from './components/InstructorProfile';
import { INITIAL_COURSES, INITIAL_INSTRUCTORS, FEATURES, TESTIMONIALS } from './constants';
import { Course, Instructor, Registration } from './types';

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [instructors, setInstructors] = useState<Instructor[]>(INITIAL_INSTRUCTORS);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  
  const [view, setView] = useState<'home' | 'admin'>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const [isRegistering, setIsRegistering] = useState<Course | null>(null);

  // Sync scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleRegister = (reg: Registration) => {
    setRegistrations([...registrations, reg]);
    setIsRegistering(null);
    alert("Ro'yxatdan o'tdingiz! Tezp orada siz bilan bog'lanamiz.");
  };

  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-slate-950">
        <nav className="p-4 border-b border-white/10 flex justify-between items-center glass-morphism sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <i className="fas fa-shield-alt text-white text-sm"></i>
            </div>
            <h1 className="text-xl font-bold gradient-text">Admin Panel</h1>
          </div>
          <button 
            onClick={() => setView('home')}
            className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-colors text-sm font-bold"
          >
            <i className="fas fa-arrow-left mr-2"></i> Saytga qaytish
          </button>
        </nav>
        <AdminPanel 
          courses={courses} 
          setCourses={setCourses} 
          instructors={instructors} 
          setInstructors={setInstructors}
          registrations={registrations}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-indigo-500/30">
      <Navbar setView={setView} />
      
      <main>
        <Hero />

        {/* Courses Section */}
        <section id="courses" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Bizning <span className="gradient-text">Kurslarimiz</span></h2>
              <p className="text-slate-400 max-w-xl mx-auto">
                Sizning kelajagingiz uchun mo'ljallangan professional o'quv dasturlari.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onDetails={() => setSelectedCourse(course)}
                  onRegister={() => setIsRegistering(course)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Instructors Section */}
        <section id="instructors" className="py-24 bg-slate-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional <span className="gradient-text">Mentorlar</span></h2>
              <p className="text-slate-400 max-w-xl mx-auto">O'z sohasining eng yaxshi mutaxassislaridan ta'lim oling.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {instructors.map(inst => (
                <div 
                  key={inst.id} 
                  onClick={() => setSelectedInstructor(inst)}
                  className="group cursor-pointer bg-slate-900 border border-white/5 p-6 rounded-3xl hover:border-indigo-500/50 transition-all"
                >
                  <img src={inst.photo} className="w-24 h-24 rounded-2xl mb-4 grayscale group-hover:grayscale-0 transition-all object-cover" alt={inst.name} />
                  <h4 className="text-xl font-bold text-white mb-1">{inst.name}</h4>
                  <p className="text-indigo-400 text-sm font-medium mb-3">{inst.specialty}</p>
                  <p className="text-slate-500 text-sm line-clamp-2">{inst.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features & Testimonials */}
        <section id="features" className="py-24 bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Nega aynan <span className="gradient-text">AI Academy?</span></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {FEATURES.map((feature, i) => (
                    <div key={i} className="p-6 bg-slate-800/50 border border-white/5 rounded-2xl">
                      <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-400 mb-4">
                        <i className={`fas ${feature.icon} text-xl`}></i>
                      </div>
                      <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                      <p className="text-sm text-slate-400">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl border border-white/10" alt="Tech" />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl font-bold mb-16">Bitiruvchilar <span className="gradient-text">Natijalari</span></h2>
             <div className="flex flex-wrap justify-center gap-8">
               {TESTIMONIALS.map(t => (
                 <div key={t.id} className="max-w-md p-8 bg-slate-900 rounded-3xl text-left border border-white/5">
                   <p className="text-slate-300 mb-6 italic">"{t.content}"</p>
                   <div className="flex items-center gap-4">
                     <img src={t.avatar} className="w-12 h-12 rounded-full border-2 border-indigo-500" alt={t.name} />
                     <div><h5 className="font-bold">{t.name}</h5><p className="text-sm text-slate-500">{t.role}</p></div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* Footer Contact */}
        <footer id="contact" className="py-12 bg-black/40 border-t border-white/5">
           <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-slate-500 mb-4">Siz uchun maxsus AI yordamchi hamisha ochiq!</p>
              <div className="flex justify-center gap-6 mb-8 text-2xl text-slate-400">
                <a href="#" className="hover:text-white"><i className="fab fa-telegram"></i></a>
                <a href="#" className="hover:text-white"><i className="fab fa-instagram"></i></a>
                <a href="#" className="hover:text-white"><i className="fab fa-linkedin"></i></a>
              </div>
              <p className="text-xs text-slate-600">© 2024 AI Academy Professional Training Center.</p>
              <button 
                onClick={() => setView('admin')}
                className="mt-6 px-4 py-2 text-[10px] text-slate-500 hover:text-indigo-400 border border-white/5 hover:border-indigo-500/30 rounded-lg uppercase tracking-widest transition-all"
              >
                <i className="fas fa-lock mr-2"></i> Admin Panelga Kirish
              </button>
           </div>
        </footer>
      </main>

      {/* Modals & Overlays */}
      {selectedCourse && (
        <CourseDetails 
          course={selectedCourse} 
          instructor={instructors.find(i => i.id === selectedCourse.instructorId)}
          onClose={() => setSelectedCourse(null)} 
          onRegister={() => {
            setIsRegistering(selectedCourse);
            setSelectedCourse(null);
          }}
        />
      )}
      
      {selectedInstructor && (
        <InstructorProfile 
          instructor={selectedInstructor} 
          courses={courses.filter(c => selectedInstructor.courses.includes(c.id))}
          onClose={() => setSelectedInstructor(null)} 
        />
      )}

      {isRegistering && (
        <RegistrationModal 
          course={isRegistering} 
          onClose={() => setIsRegistering(null)} 
          onSubmit={handleRegister}
        />
      )}

      <AIChat />
    </div>
  );
};

export default App;
