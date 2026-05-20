import { Structure, BlogPost } from './types';

export const mockStructures: Structure[] = [
  {
    id: 1,
    nom: "BAPU de Paris - Université Paris Cité",
    type: "BAPU",
    adresse: "45 rue des Saints-Pères",
    ville: "Paris 6e",
    departement: "75",
    telephone: "01 42 86 21 54",
    email: "bapu@u-paris.fr",
    site: "https://bapu.u-paris.fr",
    horaires: "Lun-Ven 9h-18h",
    delaiRDV: "2 à 4 semaines",
    prise_en_charge: "Gratuit",
    teleconsultation: true,
    urgence: false,
    sans_mutuelle: true,
    description: "Suivi psychologique individuel pour les étudiants de l'université Paris Cité. Psychologues cliniciens diplômés dispensant un accompagnement rigoureux et adapté.",
    faq: {
      sans_mutuelle: "Oui, les consultations sont gratuites pour tout étudiant inscrit à Paris Cité.",
      delai: "2 à 4 semaines en période ordinaire, délai réduit en cas de détresse signalée.",
      urgence: "Pas de consultation d'urgence directe. Orienter vers le 15, le 3114 ou le CUMP en cas de crise.",
      teleconsult: "Oui, disponible sur demande après un premier entretien présentiel."
    }
  },
  {
    id: 2,
    nom: "SIUMPPS - Sorbonne Université",
    type: "SSE",
    adresse: "4 rue de la Sorbonne",
    ville: "Paris 5e",
    departement: "75",
    telephone: "01 40 46 33 12",
    email: "siumpps@sorbonne-universite.fr",
    site: "https://www.sorbonne-universite.fr/vie-de-campus/sante",
    horaires: "Lun-Ven 8h30-17h30",
    delaiRDV: "1 à 3 semaines",
    prise_en_charge: "Gratuit",
    teleconsultation: false,
    urgence: true,
    sans_mutuelle: true,
    description: "Service de médecine préventive de Sorbonne Université proposant bilans de santé, consultations infirmières, écoute et suivi psychologique individuel.",
    faq: {
      sans_mutuelle: "Oui, service gratuit pour tous les étudiants inscrits à Sorbonne Université.",
      delai: "1 à 3 semaines selon la période de l'année universitaire.",
      urgence: "Un entretien d'urgence peut être proposé le jour même sur signalement.",
      teleconsult: "Non disponible actuellement."
    }
  },
  {
    id: 3,
    nom: "Nightline France - antenne IDF",
    type: "Association",
    adresse: "En ligne",
    ville: "Île-de-France",
    departement: "75",
    telephone: "01 88 32 12 32",
    email: "contact@nightline.fr",
    site: "https://www.nightline.fr",
    horaires: "Mar-Dim 21h-2h30",
    delaiRDV: "Sans RDV",
    prise_en_charge: "Gratuit",
    teleconsultation: true,
    urgence: true,
    sans_mutuelle: true,
    description: "Ligne d'écoute nocturne tenue par des étudiants formés, pour les étudiants. Un espace d'écoute anonyme, confidentiel et sans jugement.",
    faq: {
      sans_mutuelle: "Oui, entièrement gratuit et anonyme.",
      delai: "Pas de rendez-vous, écoute immédiate pendant les heures d'ouverture.",
      urgence: "Service disponible en soirée, en cas de crise aiguë orienter vers le 15 ou le 3114.",
      teleconsult: "Ligne téléphonique et chat disponibles."
    }
  },
  {
    id: 4,
    nom: "BAPU de Versailles - UVSQ",
    type: "BAPU",
    adresse: "55 avenue de Paris",
    ville: "Versailles",
    departement: "78",
    telephone: "01 39 25 41 10",
    email: "bapu@uvsq.fr",
    site: "https://www.uvsq.fr/sante-etudiante",
    horaires: "Lun-Jeu 9h-17h",
    delaiRDV: "3 à 6 semaines",
    prise_en_charge: "Gratuit",
    teleconsultation: true,
    urgence: false,
    sans_mutuelle: true,
    description: "Bureau d'aide psychologique pour les étudiants de l'université de Versailles Saint-Quentin-en-Yvelines (UVSQ) et Paris-Saclay.",
    faq: {
      sans_mutuelle: "Oui, gratuit pour les étudiants UVSQ.",
      delai: "3 à 6 semaines, délai réduit sur signalement du médecin du service de santé.",
      urgence: "Pas de prise en charge d'urgence directe.",
      teleconsult: "Disponible depuis 2022 sur demande."
    }
  },
  {
    id: 5,
    nom: "SeSoigner.fr - antenne Île-de-France",
    type: "Association",
    adresse: "12 rue du Faubourg Saint-Antoine",
    ville: "Paris 11e",
    departement: "75",
    telephone: "01 43 72 88 01",
    email: "idf@sesoigner.fr",
    site: "https://www.sesoigner.fr",
    horaires: "Lun-Ven 10h-18h",
    delaiRDV: "1 semaine",
    prise_en_charge: "Sécu/mutuelle",
    teleconsultation: true,
    urgence: false,
    sans_mutuelle: false,
    description: "Accompagnement psychologique à tarif conventionné. Orientation vers des praticiens partenaires spécialisés en Île-de-France.",
    faq: {
      sans_mutuelle: "Une mutuelle ou prise en charge Sécu est requise pour la plupart des consultations.",
      delai: "Rendez-vous généralement disponible sous une semaine.",
      urgence: "Pas de prise en charge d'urgence.",
      teleconsult: "Consultations à distance disponibles."
    }
  },
  {
    id: 6,
    nom: "SIUMPPS - Université Gustave Eiffel",
    type: "SSE",
    adresse: "5 boulevard Descartes",
    ville: "Champs-sur-Marne",
    departement: "77",
    telephone: "01 60 95 75 00",
    email: "sante-etudiante@univ-eiffel.fr",
    site: "https://www.univ-gustave-eiffel.fr/vie-etudiante/sante",
    horaires: "Lun-Ven 8h-16h30",
    delaiRDV: "2 semaines",
    prise_en_charge: "Gratuit",
    teleconsultation: false,
    urgence: false,
    sans_mutuelle: true,
    description: "Service de santé universitaire proposant des consultations médicales, d'éducation à la santé et un accompagnement psychologique de soutien.",
    faq: {
      sans_mutuelle: "Oui, gratuit pour tout étudiant de l'université.",
      delai: "Environ 2 semaines pour un premier rendez-vous.",
      urgence: "Pas de service d'urgence.",
      teleconsult: "Non disponible."
    }
  },
  {
    id: 7,
    nom: "Centre Minkowska",
    type: "RESSPET",
    adresse: "3 rue Jacquemont",
    ville: "Paris 17e",
    departement: "75",
    telephone: "01 53 06 84 84",
    email: "accueil@minkowska.com",
    site: "https://www.minkowska.com",
    horaires: "Lun-Ven 9h-17h",
    delaiRDV: "4 à 8 semaines",
    prise_en_charge: "Sécu/mutuelle",
    teleconsultation: false,
    urgence: false,
    sans_mutuelle: false,
    description: "Centre médico-psychologique d'orientation interculturelle. Accompagnement spécialisé pour les étudiants internationaux.",
    faq: {
      sans_mutuelle: "Une prise en charge est nécessaire. Des aides peuvent être orientées via l'assistante sociale.",
      delai: "4 à 8 semaines pour un premier bilan.",
      urgence: "Pas de prise en charge d'urgence.",
      teleconsult: "Non disponible."
    }
  },
  {
    id: 8,
    nom: "Phare - Écoute étudiante",
    type: "Association",
    adresse: "En ligne",
    ville: "Île-de-France",
    departement: "92",
    telephone: "0800 80 20 50",
    email: "contact@phare-ecoute.fr",
    site: "https://www.phare.org",
    horaires: "7j/7 - 9h-23h",
    delaiRDV: "Sans RDV",
    prise_en_charge: "Gratuit",
    teleconsultation: true,
    urgence: true,
    sans_mutuelle: true,
    description: "Ligne d'écoute nationale et régionale de prévention du mal-être et d'orientation directe, gratuite et totalement anonyme.",
    faq: {
      sans_mutuelle: "Entièrement gratuit, numéro vert.",
      delai: "Écoute immédiate sans rendez-vous.",
      urgence: "Oui, disponible en cas de crise. En danger immédiat : appeler le 15 ou le 3114.",
      teleconsult: "Téléphone et chat disponibles."
    }
  },
  {
    id: 9,
    nom: "Service de Santé - CY Cergy Paris Université",
    type: "SSE",
    adresse: "33 boulevard du Port",
    ville: "Cergy",
    departement: "95",
    telephone: "01 34 25 63 20",
    email: "service-sante@cyu.fr",
    site: "https://www.cyu.fr/vie-campus/sante",
    horaires: "Lun-Ven 9h-17h",
    delaiRDV: "2 à 3 semaines",
    prise_en_charge: "Gratuit",
    teleconsultation: true,
    urgence: false,
    sans_mutuelle: true,
    description: "Service universitaire de santé proposant un suivi médical, préventif et psychologique pour tous les étudiants inscrits à CY Cergy.",
    faq: {
      sans_mutuelle: "Gratuit pour tous les étudiants inscrits.",
      delai: "2 à 3 semaines habituellement.",
      urgence: "Pas de prise en charge d'urgence directe.",
      teleconsult: "Disponible sur demande."
    }
  },
  {
    id: 10,
    nom: "BAPU - Université Paris-Est Créteil",
    type: "BAPU",
    adresse: "61 avenue du Général de Gaulle",
    ville: "Créteil",
    departement: "94",
    telephone: "01 41 78 47 21",
    email: "bapu@u-pec.fr",
    site: "https://www.u-pec.fr/sante",
    horaires: "Mar-Ven 9h-17h",
    delaiRDV: "3 à 5 semaines",
    prise_en_charge: "Gratuit",
    teleconsultation: false,
    urgence: false,
    sans_mutuelle: true,
    description: "Soutien et psychothérapie individuelle ou de groupe pour les étudiants inscrits à l'UPEC. Accès direct et anonyme.",
    faq: {
      sans_mutuelle: "Oui, gratuit pour les étudiants inscrits à l'UPEC.",
      delai: "3 à 5 semaines selon la période.",
      urgence: "Pas de prise en charge d'urgence.",
      teleconsult: "Non disponible actuellement."
    }
  }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: "Anxiété en période d'examens : 5 ressources accessibles en IDF",
    category: "Conseils pratiques",
    readTime: "4 min de lecture",
    date: "12 mai 2026",
    summary: "Le stress des examens et partiels universitaires peut impacter lourdement votre bien-être. Découvrez les structures d'écoute de proximité et techniques d'accompagnement prêtes à vous accueillir rapidement en région francilienne.",
    imageAlt: "Ressources contre l'anxiété étudiante"
  },
  {
    id: 'post-2',
    title: "Qu'est-ce qu'un BAPU ? Mode d'emploi pour les étudiants",
    category: "Prévention",
    readTime: "5 min de lecture",
    date: "28 avril 2026",
    summary: "Les Bureaux d'Aide Psychologique Universitaires offrent un cadre thérapeutique rassurant aux étudiants de 18 à 30 ans. Comprenez le fonctionnement de la prise en charge et comment en bénéficier gratuitement.",
    imageAlt: "Fonctionnement d'un BAPU étudiant"
  },
  {
    id: 'post-3',
    title: "Pair-aidance : comment ça marche ?",
    category: "Entraide & Communauté",
    readTime: "4 min de lecture",
    date: "15 mars 2026",
    summary: "Le soutien entre pairs étudiants constitue un premier relais de parole efficace et bienveillant. Découvrez comment fonctionnent les réseaux d'entraide et comment rejoindre ou solliciter ces groupes de soutien.",
    imageAlt: "Soutien entre pairs de l'enseignement supérieur"
  }
];
