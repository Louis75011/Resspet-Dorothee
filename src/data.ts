import { Structure, BlogPost } from './types';

export const mockStructures: Structure[] = [
  {
    id: 'bapu-claude-bernard',
    name: 'BAPU Claude Bernard',
    type: 'BAPU',
    department: '75',
    pricing: 'Gratuit',
    teleconsultation: true,
    city: 'Paris 5e',
    address: '20 Rue de la Clef, 75005 Paris',
    phone: '01 43 37 16 16',
    website: 'www.bapu-claudebernard.fr',
    description: 'Le Bureau d\'Aide Psychologique Universitaire (BAPU) Claude Bernard propose des consultations psychologiques et psychiatriques gratuites avec une prise en charge à 100% par la Sécurité Sociale (Tiers-payant intégral) pour les étudiants de 18 à 30 ans.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, aucun besoin de mutuelle complémentaire. Les consultations sont entièrement prises en charge par la sécurité sociale étudiante ou le régime général via le dispositif du tiers-payant.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Le délai d’attente moyen varie entre 2 et 4 semaines selon la période de l’année universitaire.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Nous ne disposons pas de service d’urgence psychiatrique immédiate. En cas de détresse aiguë, nous orientons vers les urgences de l’Hôpital Sainte-Anne ou le 15.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, après un premier entretien d’évaluation obligatoire réalisé en présentiel avec un thérapeute du centre.'
      }
    ]
  },
  {
    id: 'sse-uvsq',
    name: 'Service de Santé Étudiante (SSE) de l\'Université de Versailles',
    type: 'SSE',
    department: '78',
    pricing: 'Gratuit',
    teleconsultation: true,
    city: 'Versailles',
    address: '45 Avenue de Paris, 78000 Versailles',
    phone: '01 39 25 41 84',
    website: 'www.sse.uvsq.fr',
    description: 'Le Service de Santé Étudiante accompagne les étudiants de l\'UVSQ tout au long de leur cursus. Notre équipe de médecins, d\'infirmières et de psychologues propose des entretiens de soutien confidentiels, des consultations médicales de prévention et des ateliers de méditation de pleine conscience.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, les services du SSE sont entièrement gratuits pour tous les étudiants inscrits à l’université, sans aucune avance de frais ou démarche administrative requise.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Généralement de 5 à 10 jours. Les situations signalées comme prioritaires par notre équipe infirmière sont traitées en moins de 48 heures.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Une infirmière d\'accueil est présente tous les jours de 9h à 17h pour recevoir les étudiants en situation de crise et assurer une première orientation immédiate.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, des créneaux en visioconférence sécurisée avec nos psychologues sont disponibles sur demande et réservables via notre portail interne.'
      }
    ]
  },
  {
    id: 'nightline-idf',
    name: 'Association Nightline Île-de-France',
    type: 'Asso',
    department: '75',
    pricing: 'Gratuit',
    teleconsultation: false,
    city: 'Paris 11e',
    address: '18 Rue Popincourt, 75011 Paris',
    phone: '01 88 47 47 47',
    website: 'www.nightline.fr',
    description: 'Nightline est un service d\'écoute active, de soutien et d\'information confidentiel, gratuit et sans jugement, géré par des étudiants bénévoles formés pour épauler d\'autres étudiants en Île-de-France. Écoute par chat web et par téléphone, tous les soirs en période universitaire de 21h à 2h30 du matin.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, le service d’écoute anonyme est 100% gratuit et s’effectue sans aucun dossier médical ni besoin de couverture de santé.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Aucun délai ni rendez-vous ! C\’est une ligne d\'écoute immédiate : vous appelez ou vous vous connectez sur le chat en ligne, et vous êtes mis en relation directe avec un écoutant.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Nous assurons une écoute de soutien en cas de détresse psychologique nocturne, mais nous ne sommes pas un service d’intervention médicale. En cas de danger immédiat, nous vous transmettrons les numéros d\'urgence médicale.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Non, nous ne pratiquons pas de thérapie médicale ou de téléconsultation. C’est un espace d’écoute active par les pairs (étudiants) visant à rompre la solitude et évacuer les tensions.'
      }
    ]
  },
  {
    id: 'point-ecoute-saclay',
    name: 'Point Écoute RESSPET - Campus Paris-Saclay',
    type: 'RESSPET',
    department: '91',
    pricing: 'Gratuit',
    teleconsultation: true,
    city: 'Orsay',
    address: 'Bâtiment 399, Rue du Doyen André Guinier, 91400 Orsay',
    phone: '01 69 15 65 65',
    website: 'www.resspet-idf.org/saclay',
    description: 'Une antenne de conseil, d\'écoute et d\'orientation directe du réseau RESSPET. Des psychologues et assistants sociaux reçoivent les étudiants de Paris-Saclay pour faire un point sur leurs difficultés et les réorienter rapidement vers un parcours de soin adapté et serein.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Absolument. En tant que structure de premier recours du réseau RESSPET en Île-de-France, l’accès est totalement libre et gratuit pour tous les étudiants du campus.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Nous garantissons un premier rendez-vous de diagnostic sous 7 jours maximum à compter de votre demande en ligne.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Nous proposons des permanences sans rendez-vous tous les mardis et jeudis après-midi de 14h à 17h pour les situations à caractère urgent.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, une partie de nos entretiens d’orientation peuvent se faire par visio-conférence sécurisée pour pallier les problèmes de mobilité des étudiants.'
      }
    ]
  },
  {
    id: 'bapu-nanterre',
    name: 'BAPU de l\'Université Paris Nanterre',
    type: 'BAPU',
    department: '92',
    pricing: 'Gratuit',
    teleconsultation: false,
    city: 'Nanterre',
    address: '200 Avenue de la République, 92000 Nanterre',
    phone: '01 40 97 75 22',
    website: 'www.bapu-nanterre.cef.fr',
    description: 'Le Bureau d\'Aide Psychologique Universitaire de Nanterre accueille des étudiants en thérapie individuelle de moyenne ou longue durée. Animé par une équipe de psychanalystes, psychiatres et psychologues, le centre aide à surmonter les crises existentielles, familiales ou académiques.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, le tiers-payant s\'applique de plein droit. Aucun paiement ni mutuelle ne sont requis de la part de l’étudiant.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Suite à une forte demande sur la zone de Nanterre, le délai est généralement de 3 à 5 semaines.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Pas d’urgence directe sans rendez-vous. En cas de situation critique sur le campus, adressez-vous en priorité au pôle médical du Service de Santé Étudiante de l’université.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Non, l\'établissement privilégie un accompagnement thérapeutique exclusivement en face-à-face, indispensable à la qualité et au cadre de nos suivis psychothérapeutiques.'
      }
    ]
  },
  {
    id: 'apaso-creteil',
    name: 'Association APASO - Soutien Psychologique Étudiant',
    type: 'Asso',
    department: '94',
    pricing: 'Gratuit',
    teleconsultation: true,
    city: 'Créteil',
    address: '10 Rue de la Sablière, 94000 Créteil',
    phone: '01 40 47 55 55',
    website: 'www.apaso.fr',
    description: 'L\'APASO propose aux étudiants des entretiens individuels réguliers de soutien psychologique ainsi que des groupes de parole thématiques menés par des thérapeutes familiaux et des psychologues cliniciens. Objectif : rompre l\'isolement et accompagner la réussite.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, les séances pour les étudiants sont intégralement subventionnées par les aides publiques d’Île-de-France et sont gratuites, sans document mutuelle nécessaire.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Nous proposons généralement un rendez-vous sous 10 à 15 jours.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Si un état de souffrance intense nécessite une prise en charge rapide, nos écoutants téléphoniques effectuent une priorisation pour débloquer un créneau sous 24h.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, des téléconsultations adaptées aux contraintes d’emploi du temps ou de transport des étudiants franciliens sont programmables facilement.'
      }
    ]
  },
  {
    id: 'sse-cy-cergy',
    name: 'SSE - Université CY Cergy Paris',
    type: 'SSE',
    department: '95',
    pricing: 'Remboursé SS',
    teleconsultation: true,
    city: 'Cergy-Pontoise',
    address: 'Avenue du Parc, 95000 Cergy',
    phone: '01 34 25 61 74',
    website: 'www.cyu.fr/sante',
    description: 'Le Service de Santé Étudiante de CY Cergy Paris accompagne les jeunes dans leur bien-être quotidien. Notre pôle d\'aide psychologique mène des bilans, des thérapies brèves pour vaincre l\'anxiété ou le mal-être, et de nombreuses activités de bien-être physique et psychique sur les différents campus.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, nous pratiquons le tiers-payant automatique sur présentation de la carte Vitale. La part complémentaire est prise en charge pour les étudiants n’ayant pas de mutuelle grâce à nos fonds d’aide sociale universitaire.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Le délai d\'accès est en moyenne de 7 à 12 jours.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Une permanence infirmière d’écoute et d’orientation psychique reçoit les urgences légères tous les matins de 9h à 12h sans rendez-vous.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, les consultations psychologiques de suivi peuvent être dispensées en visio-conférence via la plateforme sécurisée de l\'université.'
      }
    ]
  },
  {
    id: 'resspet-93-bobigny',
    name: 'Réseau d\'Écoute RESSPET - Seine-Saint-Denis',
    type: 'RESSPET',
    department: '93',
    pricing: 'Gratuit',
    teleconsultation: true,
    city: 'Bobigny',
    address: '74 Rue de l\'Étoile, 93000 Bobigny',
    phone: '01 48 30 22 10',
    website: 'www.resspet-idf.org/93',
    description: 'Permanence locale et d’orientation du réseau d\'Île-de-France RESSPET en Seine-Saint-Denis. Nous offrons des évaluations initiales en douceur, des consultations d’orientation et des ateliers collaboratifs de gestion de l\'anxiété pour lutter contre la précarité et le décrochage scolaire.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Oui, toutes les activités psycho-sociales et les orientations menées par notre association sont gratuites pour tous les étudiants du 93.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Nous assurons des prises de contact en moins de 5 jours.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Nous planifions des orientations d\'urgence vers les structures psychiatriques hospitalières du département en cas de crise majeure.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, tous nos psychologues partenaires proposent des consultations à distance aux horaires qui s’adaptent au rythme d’études.'
      }
    ]
  },
  {
    id: 'aide-psy-77',
    name: 'Aide Psy Étudiants 77',
    type: 'Asso',
    department: '77',
    pricing: 'Payant',
    teleconsultation: true,
    city: 'Melun',
    address: '25 Rue Saint-Ambroise, 77000 Melun',
    phone: '01 64 39 88 12',
    website: 'www.aidepsy77-etudiants.org',
    description: 'Une association de praticiens libéraux de Seine-et-Marne s\'engageant à offrir des soins psychothérapeutiques à tarifs très solidaires et préférentiels pour les étudiants. Idéal pour les étudiants souhaitant un suivi direct sans passer par les listes d\'attente surchargées du CROUS.',
    faqList: [
      {
        question: 'Acceptez-vous sans mutuelle ?',
        answer: 'Il s’agit d’une structure de praticiens à tarifs réduits solidaires (20€ par séance). Certaines mutuelles étudiantes remboursent ces séances sur présentation de notre facture.'
      },
      {
        question: 'Délai moyen premier RDV ?',
        answer: 'Très rapide, sous 48 à 72 heures en moyenne.'
      },
      {
        question: 'Accueil en urgence ?',
        answer: 'Oui, nous gardons des créneaux de secours d\'extrême urgence réservables par e-mail en moins de 12 heures.'
      },
      {
        question: 'Téléconsultation disponible ?',
        answer: 'Oui, l\'essentiel des psychologues cliniciens de cette plateforme proposent la téléconsultation.'
      }
    ]
  }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Gérer le stress des examens : 5 techniques de respiration scientifiquement approuvées',
    category: 'Conseils pratiques',
    readTime: '4 min de lecture',
    date: '12 mai 2026',
    summary: 'Le stress des partiels est une réalité pour beaucoup d\'étudiants. Découvrez comment la régulation du système nerveux par de simples exercices de cohérence cardiaque peut changer votre quotidien d\'études.',
    imageAlt: 'Étudiante souriante se concentrant calmement'
  },
  {
    id: 'post-2',
    title: 'Repérer les signaux faibles : comment aider un camarade en détresse psychologique ?',
    category: 'Entraide & Communauté',
    readTime: '6 min de lecture',
    date: '28 avril 2026',
    summary: 'La solitude et la détresse s\'expriment parfois silencieusement. Apprenez à déceler des changements de comportements, des paroles d\'alerte et les clés d\'une écoute active sans jugement.',
    imageAlt: 'Deux camarades discutant chaleureusement sur un banc de campus universitaire'
  },
  {
    id: 'post-3',
    title: 'Sommeil et santé mentale : restaurer les piliers invisibles de l\'équilibre étudiant',
    category: 'Prévention',
    readTime: '5 min de lecture',
    date: '15 mars 2026',
    summary: 'Les nuits blanches et le rythme décalé nuisent lourdement à l\'humeur et à la concentration. Nos experts partagent 4 règles simples pour restaurer un sommeil réparateur malgré le stress.',
    imageAlt: 'Chambre étudiante avec lumière tamisée apaisante propice au repos'
  }
];
