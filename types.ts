
export interface Instructor {
  id: string;
  name: string;
  photo: string;
  specialty: string;
  experience: string;
  bio: string;
  courses: string[]; // Kurs ID lari
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Boshlang\'ich' | 'O\'rta' | 'Yuqori';
  price: string;
  category: string;
  icon: string;
  image: string;
  curriculum: string[];
  outcomes: string[];
  instructorId: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Registration {
  id: string;
  name: string;
  surname: string;
  phone: string;
  email: string;
  courseId: string;
  status: 'new' | 'contacted';
}
