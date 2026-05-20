export interface Structure {
  id: string;
  name: string;
  type: 'BAPU' | 'SSE' | 'Asso' | 'RESSPET';
  department: '75' | '77' | '78' | '91' | '92' | '93' | '94' | '95';
  pricing: 'Gratuit' | 'Remboursé SS' | 'Payant';
  teleconsultation: boolean;
  city: string;
  address: string;
  phone: string;
  website: string;
  description: string;
  faqList?: { question: string; answer: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  imageAlt: string;
}
