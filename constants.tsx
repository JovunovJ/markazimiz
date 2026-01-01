
import { Course, Testimonial, Feature, Instructor } from './types';

export const INITIAL_INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-1',
    name: 'Dr. Alisher Sultonov',
    photo: 'https://i.pravatar.cc/150?u=alisher',
    specialty: 'Deep Learning & Neural Networks',
    experience: '10+ yil Google va Amazon da',
    bio: 'Alisher Sultonov xalqaro darajadagi AI mutaxassisi bo\'lib, ko\'plab ilmiy maqolalar muallifi hisoblanadi.',
    courses: ['ai-101', 'deep-learning']
  },
  {
    id: 'inst-2',
    name: 'Sardorbek Olimov',
    photo: 'https://i.pravatar.cc/150?u=sardor',
    specialty: 'Data Engineering & Python',
    experience: '6 yil EPAM Systems da',
    bio: 'Sardorbek amaliyotchi muhandis sifatida murakkab ma\'lumotlar arxitekturasini qurish bo\'yicha mutaxassis.',
    courses: ['python-dev']
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'ai-101',
    title: 'Sun\'iy Intellekt Asoslari',
    description: 'AI dunyosiga ilk qadam. Mashinali o\'rganish va neyron tarmoqlar haqida boshlang\'ich bilimlar.',
    duration: '3 oy',
    level: 'Boshlang\'ich',
    price: '1,500,000 so\'m/oy',
    category: 'AI & Data Science',
    icon: 'fa-brain',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    curriculum: ['AI ga kirish', 'Matematik asoslar', 'Supervised Learning', 'NLP boshlang\'ich'],
    outcomes: ['AI tushunchalari', 'Oddiy modellarni qurish', 'Python AI kutubxonalari'],
    instructorId: 'inst-1'
  },
  {
    id: 'python-dev',
    title: 'Python bilan Data Science',
    description: 'Ma\'lumotlar tahlili, vizualizatsiya va Pandas, NumPy kutubxonalarini o\'rganing.',
    duration: '4 oy',
    level: 'O\'rta',
    price: '1,800,000 so\'m/oy',
    category: 'Programming',
    icon: 'fa-code',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800',
    curriculum: ['Python Advanced', 'Pandas & NumPy', 'Data Visualization', 'SQL for Data Science'],
    outcomes: ['Ma\'lumotlarni tozalash', 'Vizual hisobotlar yaratish', 'Bashoratlash modellari'],
    instructorId: 'inst-2'
  }
];

export const FEATURES: Feature[] = [
  {
    title: 'Amaliy Mashg\'ulotlar',
    description: 'Har bir dars real loyihalar ustida ishlash bilan olib boriladi.',
    icon: 'fa-laptop-code'
  },
  {
    title: 'Mentorlik Tizimi',
    description: 'Tajribali mutaxassislar sizga individual yondashuv bilan yordam beradi.',
    icon: 'fa-user-tie'
  },
  {
    title: 'Xalqaro Sertifikat',
    description: 'Kurs yakunida xalqaro darajadagi sertifikatga ega bo\'lasiz.',
    icon: 'fa-certificate'
  },
  {
    title: 'Ishga Joylashish',
    description: 'Eng iqtidorli talabalarga hamkor kompaniyalarda ish topishga ko\'maklashamiz.',
    icon: 'fa-briefcase'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Azizbek Karimov',
    role: 'AI Engineer @ TBC Bank',
    content: 'AI Academy menga faqat kod yozishni emas, balki muammolarni AI orqali hal qilishni o\'rgatdi.',
    avatar: 'https://i.pravatar.cc/150?u=aziz'
  },
  {
    id: 2,
    name: 'Madina Rustamova',
    role: 'Data Scientist',
    content: 'Kurslar sifati va mentorlar yondashuvi meni hayratda qoldirdi. Hozirda o\'z loyihalarimni boshlayapman.',
    avatar: 'https://i.pravatar.cc/150?u=madina'
  }
];
