export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  transit?: string;
  mapUrl?: string;
  features: string[];
}

export interface Course {
  id: string;
  title: string;
  gradeBadge: string;
  badgeBg: string;
  description: string;
  details: string[];
  imageUrl?: string;
  isFeatured?: boolean;
  colSpan?: string;
  tags?: string[];
  features?: string[];
}

export interface HonorStudent {
  id: string;
  name: string;
  originSchool: string;
  admittedSchool: string;
  category: '國中會考' | '高中學測' | '分科測驗';
  year: string;
  highlight?: boolean;
}

export interface ConsultationForm {
  studentName: string;
  parentName: string;
  phone: string;
  grade: string;
  targetBranch: string;
  subjects: string[];
  notes?: string;
}

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  title: string;
  education: string;
  experience: string;
  avatar: string;
  intro: string;
}
