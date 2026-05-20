export interface Structure {
  id: number;
  nom: string;
  type: 'BAPU' | 'SSE' | 'Association' | 'RESSPET';
  adresse: string;
  ville: string;
  departement: '75' | '77' | '78' | '91' | '92' | '93' | '94' | '95';
  telephone: string;
  email: string;
  site: string;
  horaires: string;
  delaiRDV: string;
  prise_en_charge: 'Gratuit' | 'Sécu/mutuelle' | 'Payant';
  teleconsultation: boolean;
  urgence: boolean;
  sans_mutuelle: boolean;
  description: string;
  faq: {
    sans_mutuelle: string;
    delai: string;
    urgence: string;
    teleconsult: string;
  };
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
