/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HeartHandshake,
  MapPin,
  Phone,
  Globe,
  Search,
  Filter,
  Clock,
  ArrowRight,
  X,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Info,
  ExternalLink,
  BookOpen,
  ArrowLeft,
  Share2,
  Bookmark,
  Calendar,
  Sparkles,
  FileText,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';

import { mockStructures, mockBlogPosts } from './data';
import { Structure, BlogPost } from './types';

export default function App() {
  // Navigation principale
  const [currentTab, setCurrentTab] = useState<'accueil' | 'annuaire'>('accueil');
  
  // Structure actuellement sélectionnée pour la fiche détaillée (modal)
  const [selectedStructure, setSelectedStructure] = useState<Structure | null>(null);
  
  // Article de blog actuellement sélectionné pour lecture
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Filtres de l'annuaire
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'Tous' | 'BAPU' | 'SSE' | 'Asso' | 'RESSPET'>('Tous');
  const [deptFilter, setDeptFilter] = useState<'Tous' | '75' | '77' | '78' | '91' | '92' | '93' | '94' | '95'>('Tous');
  const [pricingFilter, setPricingFilter] = useState<'Tous' | 'Gratuit' | 'Remboursé SS' | 'Payant'>('Tous');
  const [teleconsultFilter, setTeleconsultFilter] = useState<'Tous' | 'Oui' | 'Non'>('Tous');

  // État pour les questions dépliées dans la FAQ de la fiche active
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // État de sauvegarde factice pour simuler des favoris
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  // Modals légaux additionnels
  const [modalLegal, setModalLegal] = useState<'mentions' | 'politique' | 'rgaa' | null>(null);

  // Fonction de favoris
  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter(item => item !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  // Réinitialiser les filtres
  const handleResetFilters = () => {
    setSearchQuery('');
    setTypeFilter('Tous');
    setDeptFilter('Tous');
    setPricingFilter('Tous');
    setTeleconsultFilter('Tous');
  };

  // Filtrage intelligent des structures
  const filteredStructures = useMemo(() => {
    return mockStructures.filter((item) => {
      // Filtre rechere texte (nom, ville, description)
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Filtre type de structure
      const matchesType = typeFilter === 'Tous' || item.type === typeFilter;

      // Filtre département
      const matchesDept = deptFilter === 'Tous' || item.department === deptFilter;

      // Filtre prise en charge
      const matchesPricing = pricingFilter === 'Tous' || item.pricing === pricingFilter;

      // Filtre téléconsultation
      const matchesTeleconsult = 
        teleconsultFilter === 'Tous' || 
        (teleconsultFilter === 'Oui' ? item.teleconsultation : !item.teleconsultation);

      return matchesSearch && matchesType && matchesDept && matchesPricing && matchesTeleconsult;
    });
  }, [searchQuery, typeFilter, deptFilter, pricingFilter, teleconsultFilter]);

  // Obtenir le libellé long d'un département
  const getDeptLabel = (dept: string) => {
    switch (dept) {
      case '75': return 'Paris';
      case '77': return 'Seine-et-Marne';
      case '78': return 'Yvelines';
      case '91': return 'Essonne';
      case '92': return 'Hauts-de-Seine';
      case '93': return 'Seine-Saint-Denis';
      case '94': return 'Val-de-Marne';
      case '95': return 'Val-d\'Oise';
      default: return 'Île-de-France';
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAFC] text-slate-700 select-none">
      
      {/* ACCESSIBILITÉ : Évitement clavier */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-[#3B6FBE] focus:font-semibold focus:border-b-2 focus:border-[#3B6FBE] rounded-b-md shadow-md">
        Aller directement au contenu principal
      </a>

      {/* BANNIÈRE ET LIGNE DIRECTE D'URGENCE (Crucial pour la détresse psychologique étudiante) */}
      <div className="bg-red-50 border-b border-red-100 py-2.5 px-4 text-xs md:text-sm text-red-900 overflow-hidden" role="alert">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 animate-pulse" aria-hidden="true" />
            <p className="font-medium">
              Une urgence ou besoin d’aide immédiate ?
              <span className="font-normal text-red-800 ml-1.5">
                Une ligne d'écoute gratuite et nationale est disponible 24h/24 :
              </span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:3114" className="inline-flex items-center gap-1.5 font-bold text-red-700 hover:text-red-900 transition-colors bg-white px-2.5 py-1 rounded shadow-xs">
              <Phone className="w-3.5 h-3.5" /> 3114
            </a>
            <span className="text-red-300 hidden sm:inline">|</span>
            <p className="text-xs text-red-700">Appel gratuit, confidentiel & disponible 24/7</p>
          </div>
        </div>
      </div>

      {/* EN-TÊTE / NAVBAR */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs h-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          
          {/* Logo cliquable qui renvoie à l'accueil */}
          <button
            onClick={() => { setCurrentTab('accueil'); setSelectedStructure(null); }}
            className="flex items-center gap-3 text-left focus-visible:outline-brand-primary h-full"
            aria-label="Retour à l'accueil du Réseau RESSPET"
          >
            <div className="w-10 h-10 bg-[#3B6FBE] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-xs" aria-hidden="true">
              R
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-xl tracking-tight text-slate-950">
                  RESSPET
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 bg-blue-50 text-[#3B6FBE] rounded-md">
                  IDF
                </span>
              </div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Réseau Santé Mentale IDF</p>
            </div>
          </button>

          {/* Navigation principale et bouton d'action */}
          <div className="flex items-center h-full gap-6">
            <nav className="flex items-center gap-6 sm:gap-8 h-full" aria-label="Menu principal">
              <button
                onClick={() => { setCurrentTab('accueil'); setSelectedStructure(null); }}
                className={`px-2 h-full flex items-center font-medium text-sm transition-all border-b-3 ${
                  currentTab === 'accueil'
                    ? 'border-[#3B6FBE] text-[#3B6FBE] font-bold'
                    : 'border-transparent text-slate-500 hover:text-[#3B6FBE]'
                }`}
              >
                Accueil
              </button>
              <button
                onClick={() => { setCurrentTab('annuaire'); setSelectedStructure(null); }}
                className={`px-2 h-full flex items-center font-medium text-sm transition-all border-b-3 ${
                  currentTab === 'annuaire'
                    ? 'border-[#3B6FBE] text-[#3B6FBE] font-bold'
                    : 'border-transparent text-slate-500 hover:text-[#3B6FBE]'
                }`}
              >
                Annuaire
              </button>
            </nav>

            <button
              onClick={() => {
                // Défiler vers le bas ou composer l'urgence
                window.location.href = "tel:3114";
              }}
              className="hidden sm:inline-block bg-[#3B6FBE] hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-xs"
            >
              Urgences 24h/24
            </button>
          </div>

        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main id="main-content" className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* VUE ACCUEIL */}
          {currentTab === 'accueil' && (
            <motion.div
              key="accueil"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pb-16 px-4 sm:px-6 lg:px-8"
            >
              {/* HERO SECTION DE L'ACCUEIL */}
              <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50/70 rounded-3xl p-10 flex items-center justify-between border border-blue-100 shadow-xs max-w-7xl mx-auto mt-8">
                {/* Effet lumineux décoratif de fond */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#3B6FBE] opacity-10 blur-3xl pointer-events-none -mr-96 -mt-48" aria-hidden="true"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-cyan-400 opacity-5 blur-3xl pointer-events-none -ml-64 -mb-32" aria-hidden="true"></div>

                <div className="w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  <div className="lg:col-span-8 flex flex-col items-start gap-6 text-left">
                    <span className="bg-blue-100 text-[#3B6FBE] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-block">
                      Mission Étudiante
                    </span>
                    
                    <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-5xl tracking-tight leading-tight text-slate-900">
                      Parler, c&apos;est déjà <span className="text-[#3B6FBE]">avancer</span>.
                    </h2>
                    
                    <p className="text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                      Le réseau <strong className="font-semibold text-slate-900">RESSPET</strong> fédère les structures de santé mentale pour les étudiants d&apos;Île-de-France. Accès simple, gratuit et bienveillant. Nous facilitons l&apos;orientation rapide vers des professionnels proches de chez toi.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
                      <button
                        onClick={() => setCurrentTab('annuaire')}
                        className="inline-flex items-center justify-center gap-2.5 bg-[#3B6FBE] hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all transform active:scale-98"
                      >
                        Trouver une structure
                      </button>
                      <a
                        href="#qui-sommes-nous"
                        className="inline-flex items-center justify-center gap-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-8 py-3.5 rounded-2xl font-bold transition-all"
                      >
                        Qui sommes-nous ?
                      </a>
                    </div>
                  </div>

                  {/* Illustration animée zen à droite */}
                  <div className="lg:col-span-4 hidden lg:block">
                    <div className="relative flex items-center justify-center p-8 bg-white/40 rounded-full border border-white max-w-xs mx-auto backdrop-blur-xs">
                      {/* Cercle respiratoire simulé en CSS pur */}
                      <div className="w-64 h-64 rounded-full border border-blue-100 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-32 h-32 text-blue-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* SECTION QUI SOMMES NOUS */}
              <section id="qui-sommes-nous" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-blue-100 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-4 flex items-center justify-center lg:justify-start">
                    <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100">
                      <HeartHandshake className="w-10 h-10 text-[#3B6FBE]" />
                    </div>
                  </div>

                  <div className="lg:col-span-8 flex flex-col gap-4 text-left">
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                      La mission de notre réseau associatif
                    </h2>
                    
                    {/* Exigence : Qui sommes nous - 3 lignes + icône */}
                    <p className="text-slate-600 text-base leading-relaxed">
                      RESSPET est une initiative à but non lucratif qui rassemble des professionnels de santé d'Île-de-France et des militants étudiants pour coordonner une réponse rapide, anonyme et rassurante face au stress de l'apprentissage universitaire, à l'anxiété et à la précarité. Notre priorité est de restaurer le bien-être social de chaque jeune.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Anonymat respecté
                      </span>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Sans avance de frais
                      </span>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Partenaires agréés
                      </span>
                    </div>
                  </div>

                </div>
              </section>

              {/* 3 CARTES TYPES DE STRUCTURES SUR L'ACCUEIL */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 text-left">
                <div className="text-center sm:text-left mb-12">
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                    Comprendre les types d'accompagnement
                  </h2>
                  <p className="text-slate-500 mt-2">
                    En Île-de-France, différents établissements publics ou associatifs vous reçoivent sans frais.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* CARTE 1: BAPU */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:border-[#3B6FBE]/30 hover:shadow-lg transition-all flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-50 text-[#3B6FBE] text-xs font-bold rounded-lg mb-4">
                        Consultations & Suivis
                      </span>
                      <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                        BAPU
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mb-4">
                        Bureau d'Aide Psychologique Universitaire
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        Des centres de thérapie ouverts à tous les étudiants de 18 à 30 ans. Les soins sont à but psychothérapeutique de long cours, pris en charge à 100% par l'Assurance Maladie. Tout se fait dans le respect strict du secret médical et hors de tout cadre universitaire classique.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleResetFilters();
                        setTypeFilter('BAPU');
                        setCurrentTab('annuaire');
                      }}
                      className="w-full py-2.5 rounded-xl bg-blue-50 text-[#3B6FBE] hover:bg-blue-100 font-bold text-sm transition-all flex items-center justify-center gap-1.5"
                    >
                      Voir les BAPU d'IDF <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* CARTE 2: SSE */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:border-[#3B6FBE]/30 hover:shadow-lg transition-all flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-50 text-[#3B6FBE] text-xs font-bold rounded-lg mb-4">
                        Sur les Campus
                      </span>
                      <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                        SSE
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mb-4">
                        Service de Santé Étudiante
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        Anciennement SUMPPS, c'est le pôle médical directement rattaché à votre université. Vous y trouverez des psychologues, médecins ou infirmières scolaires pour du soutien de premier recours, des conseils de régulation de l'anxiété et une orientation fiable et de proximité.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleResetFilters();
                        setTypeFilter('SSE');
                        setCurrentTab('annuaire');
                      }}
                      className="w-full py-2.5 rounded-xl bg-blue-50 text-[#3B6FBE] hover:bg-blue-100 font-bold text-sm transition-all flex items-center justify-center gap-1.5"
                    >
                      Voir les SSE d'IDF <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* CARTE 3: Associations */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:border-[#3B6FBE]/30 hover:shadow-lg transition-all flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-50 text-[#3B6FBE] text-xs font-bold rounded-lg mb-4">
                        Soutien nocturne & Écoute
                      </span>
                      <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                        Associations & RESSPET
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mb-4">
                        Permanences & Écoute active
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        Des équipes militantes et des écoutants bénévoles (souvent des étudiants eux-mêmes formés) pour vous libérer l'esprit par téléphone ou chat, organiser des cercles de solidarité et offrir des espaces de décompression bienveillants loin de la pression familiale.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleResetFilters();
                        setTypeFilter('Asso');
                        setCurrentTab('annuaire');
                      }}
                      className="w-full py-2.5 rounded-xl bg-blue-50 text-[#3B6FBE] hover:bg-blue-100 font-bold text-sm transition-all flex items-center justify-center gap-1.5"
                    >
                      Voir les associations d'IDF <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </section>

              {/* BLOC DERNIERS ARTICLES BLOG */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
                  <div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                      Ressources & Prévention
                    </h2>
                    <p className="text-slate-500 mt-2 text-sm sm:text-base">
                      Articles rédigés par notre réseau médical pour t'aider à mieux vivre tes études.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[#3B6FBE] font-semibold text-sm">
                    <BookOpen className="w-4 h-4" /> 3 ressources clés
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {mockBlogPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between"
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#3B6FBE] text-xs font-bold uppercase tracking-wide">
                            {post.category}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {post.readTime}
                          </span>
                        </div>
                        
                        <h3 className="font-display font-bold text-lg text-slate-900 line-clamp-2 hover:text-[#3B6FBE] transition-colors mb-3">
                          {post.title}
                        </h3>
                        
                        <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed mb-4">
                          {post.summary}
                        </p>
                      </div>

                      <div className="px-6 pb-6 pt-0">
                        <button
                          onClick={() => setSelectedPost(post)}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-blue-100 hover:bg-blue-50 text-[#3B6FBE] font-semibold text-sm transition-all"
                        >
                          Lire l'article entier <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* CADRE ENCOURAGEMENT ET APPEL À L'ACTION */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50/50 rounded-3xl p-8 sm:p-12 text-center border border-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-24 h-24 bg-[#3B6FBE]/5 rounded-full -ml-8 -mt-8" aria-hidden="true"></div>
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#3B6FBE]/5 rounded-full -mr-8 -mb-8" aria-hidden="true"></div>
                  
                  <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-6">
                    <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xs">
                      <Sparkles className="w-6 h-6 text-[#3B6FBE]" />
                    </span>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                      Tu n'as aucun parcours complexe à initier
                    </h2>
                    <p className="text-slate-600 text-base leading-relaxed">
                      L'ensemble des services répertoriés ici sont ouverts directement sans ordonnance médicale préalable de ton généraliste (sauf exceptions minimes indiquées sur la fiche). Choisis juste un centre d'Île-de-France et prends contact en toute confiance.
                    </p>
                    <button
                      onClick={() => setCurrentTab('annuaire')}
                      className="inline-flex items-center gap-2 bg-[#3B6FBE] hover:bg-blue-700 text-white px-8 py-3.5 rounded-2xl font-bold text-base shadow-sm transition-all"
                    >
                      Consulter l'annuaire dynamique
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* VUE ANNUAIRE */}
          {currentTab === 'annuaire' && (
            <motion.div
              key="annuaire"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
            >
              
              <div className="text-left mb-8">
                <span className="text-xs font-bold text-[#3B6FBE] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded inline-block mb-3">
                  Consultation libre & confidentielle
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
                  Trouve un espace de parole en Île-de-France
                </h1>
                <p className="text-slate-500 mt-2 text-sm sm:text-base max-w-3xl">
                  Filtre les structures partenaires agréées par type d'accompagnement, département d'habitation, modalité de tiers payant ou consultation à distance.
                </p>
              </div>

              {/* BARRE DE FILTRES DENSE ET HORIZONTALE */}
              <section className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-xs mb-10 text-left" aria-label="Zone de filtres">
                
                {/* Barre de recherche globale */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-6 mb-6 border-b border-slate-100">
                  <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Rechercher par nom d'établissement, ville, mot-clé..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:bg-white focus:ring-2 focus:ring-[#3B6FBE]/20 focus:border-[#3B6FBE] outline-hidden transition-all text-slate-950"
                      aria-label="Rechercher une structure"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        title="Effacer le texte"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                    <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                      {filteredStructures.length} résultat{filteredStructures.length > 1 ? 's' : ''}
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="text-xs font-bold text-[#3B6FBE] hover:text-blue-700 bg-blue-50 hover:bg-blue-100 flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                </div>

                {/* Filtres sélecteurs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Type de structure */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Filter className="w-3.5 h-3.5 text-[#3B6FBE]" /> Type de structure
                    </label>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#3B6FBE]"
                    >
                      <option value="Tous">Tous les types d'accompagnement</option>
                      <option value="BAPU">BAPU (Soutien & Thérapie)</option>
                      <option value="SSE">SSE (Santé étudiante de campus)</option>
                      <option value="Asso">Associations (Écoute nocturne & Aide)</option>
                      <option value="RESSPET">RESSPET (Réseau local direct)</option>
                    </select>
                  </div>

                  {/* Départements Île-de-France */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#3B6FBE]" /> Département d'IDF
                    </label>
                    <select
                      value={deptFilter}
                      onChange={(e) => setDeptFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#3B6FBE]"
                    >
                      <option value="Tous">Toute l'Île-de-France (8 départements)</option>
                      <option value="75">75 - Paris (Centre-ville)</option>
                      <option value="77">77 - Seine-et-Marne</option>
                      <option value="78">78 - Yvelines</option>
                      <option value="91">91 - Essonne</option>
                      <option value="92">92 - Hauts-de-Seine</option>
                      <option value="93">93 - Seine-Saint-Denis</option>
                      <option value="94">94 - Val-de-Marne</option>
                      <option value="95">95 - Val-d'Oise</option>
                    </select>
                  </div>

                  {/* Prise en charge financière */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-[#3B6FBE]" /> Prise en charge
                    </label>
                    <select
                      value={pricingFilter}
                      onChange={(e) => setPricingFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#3B6FBE]"
                    >
                      <option value="Tous">Toutes les conditions tarifaires</option>
                      <option value="Gratuit">Gratuit / Tiers-Payant intégral</option>
                      <option value="Remboursé SS">Remboursé SS</option>
                      <option value="Payant">Tarif réduit solidaire</option>
                    </select>
                  </div>

                  {/* Option de téléconsultation */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-[#3B6FBE]" /> Téléconsultation
                    </label>
                    <select
                      value={teleconsultFilter}
                      onChange={(e) => setTeleconsultFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#3B6FBE]"
                    >
                      <option value="Tous">Peu importe la modalité</option>
                      <option value="Oui">Disponible à distance</option>
                      <option value="Non">Uniquement en présentiel</option>
                    </select>
                  </div>

                </div>

              </section>

              {/* GRILLE DE RÉSULTATS (6 fiches types et plus) */}
              <div className="text-left mb-6 flex items-center justify-between">
                <h2 className="font-display font-bold text-xl text-slate-900">
                  Résultats et fiches de soins ({filteredStructures.length})
                </h2>
                {bookmarkedIds.length > 0 && (
                  <span className="text-xs font-semibold text-slate-400">
                    {bookmarkedIds.length} structure(s) mise(s) de côté
                  </span>
                )}
              </div>

              {filteredStructures.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto flex flex-col items-center gap-4 shadow-xs">
                  <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center text-[#3B6FBE]">
                    <Search className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    Aucune structure trouvée
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Nous vous suggérons d'élargir vos filtres (sélectionnez "Toute l'Île-de-France" ou "Tous les types d'accompagnement").
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="mt-2 bg-[#3B6FBE] hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all inline-flex items-center gap-2"
                  >
                    Réinitialiser les critères
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredStructures.map((structure) => {
                    const isBookmarked = bookmarkedIds.includes(structure.id);
                    return (
                      <article
                        key={structure.id}
                        className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-xs hover:shadow-md hover:border-[#3B6FBE]/30 transition-all text-left flex flex-col justify-between"
                      >
                        
                        <div className="p-6">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <span className="text-xs font-mono font-bold px-2.5 py-1 bg-slate-50 text-slate-600 rounded-md uppercase">
                              {structure.type}
                            </span>
                            
                            {/* Bouton bookmark factice pour enrichir l'UX */}
                            <button
                              onClick={(e) => toggleBookmark(structure.id, e)}
                              className={`p-1.5 rounded-full transition-colors ${
                                isBookmarked ? 'bg-amber-50 text-amber-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                              }`}
                              title={isBookmarked ? "Enlevé de mes sélections" : "Mettre de côté pour plus tard"}
                            >
                              <Bookmark className="w-4 h-4 fill-current" />
                            </button>
                          </div>

                          <h3 className="font-display font-bold text-lg text-slate-900 leading-snug line-clamp-2 min-h-[3.5rem] mb-2 hover:text-[#3B6FBE] transition-colors">
                            {structure.name}
                          </h3>

                          {/* Localisation & Département */}
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-4">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            <span>{structure.city}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-[#3B6FBE] bg-blue-50 px-2.5 py-0.5 rounded-full font-bold">
                              {structure.department} ({getDeptLabel(structure.department)})
                            </span>
                          </div>

                          <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed mb-6">
                            {structure.description}
                          </p>

                          {/* Badges demandés : "Gratuit" / "Téléconsult" */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              structure.pricing === 'Gratuit'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                : structure.pricing === 'Remboursé SS'
                                ? 'bg-blue-50 text-blue-800 border border-blue-100'
                                : 'bg-slate-100 text-slate-700'
                            }`}>
                              {structure.pricing}
                            </span>
                            
                            {/* Badge Téléconsultation */}
                            {structure.teleconsultation ? (
                              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#3B6FBE]"></span>
                                Téléconsult. possible
                              </span>
                            ) : (
                              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-100 italic">
                                Présentiel uniquement
                              </span>
                            )}
                          </div>

                        </div>

                        {/* Pied de carte : bouton d'action principal */}
                        <div className="px-6 pb-6 pt-0">
                          <button
                            onClick={() => {
                              setSelectedStructure(structure);
                              setOpenFaqIndex(null); // fermer les FAQ éventuelles antérieures
                              // Faire défiler l'écran vers le haut sur mobile pour bien afficher le modal/section
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-50 border border-blue-100/30 hover:bg-blue-100 text-[#3B6FBE] font-bold text-sm transition-all shadow-xs"
                          >
                            Consulter la fiche détaillée
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>

                      </article>
                    );
                  })}
                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER & ACCÈS MENTIONS LÉGALES ET DEVOIR DE CONSEIL DU DEVELOPPEUR */}
      <footer className="bg-[#1E2E4A] text-slate-200 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-12">
            
            {/* Colonne 1 : Brand */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#3B6FBE] text-white flex items-center justify-center font-bold text-xl">
                  R
                </div>
                <span className="font-display font-extrabold text-lg text-white">
                  RESSPET
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Coordination d'Île-de-France pour la lutte contre la précarité sociale et de santé chez les étudiants.
              </p>
              <p className="text-xs text-slate-500 font-mono">
                Mis à jour le 20 mai 2026
              </p>
            </div>

            {/* Colonne 2 : Liens de navigation */}
            <div>
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <button onClick={() => { setCurrentTab('accueil'); setSelectedStructure(null); }} className="hover:text-[#3B6FBE] transition-colors text-left font-medium">
                    Accueil du site
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentTab('annuaire'); setSelectedStructure(null); }} className="hover:text-[#3B6FBE] transition-colors text-left font-medium">
                    Annuaire des structures
                  </button>
                </li>
                <li>
                  <a href="#qui-sommes-nous" onClick={() => { setCurrentTab('accueil'); setSelectedStructure(null); }} className="hover:text-[#3B6FBE] transition-colors text-left font-medium block">
                    À propos de notre réseau
                  </a>
                </li>
              </ul>
            </div>

            {/* Colonne 3 : Numéros utiles et écoute */}
            <div>
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
                Numéros d'écoute 24/7
              </h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-1.5">
                  <span className="font-bold text-red-400">3114</span> - SOS Suicide (Gratuit/Disponible)
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="font-bold text-[#EBF4FF]">0 800 235 236</span> - Fil Santé Jeunes
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="font-bold text-emerald-400">15</span> - Urgences Médicales SAMU
                </li>
              </ul>
            </div>

            {/* Colonne 4 : Responsabilité et commercial */}
            <div>
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4 font-mono select-none">
                Développeur & Partenaire
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-3">
                Conçu avec soin pour le Réseau RESSPET d'Île-de-France par <strong className="font-semibold text-[#3B6FBE]">Arx Systema</strong> (Louis Rouanet).
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-white/5 border border-white/10 rounded text-gray-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6FBE]" /> Déployé & Sécurisé
              </div>
            </div>

          </div>

          {/* Mentions Légales et RGPD */}
          <div className="pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <p>© 2026 RESSPET IDF - Tous droits réservés. Plateforme de démonstration fonctionnelle.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button onClick={() => setModalLegal('mentions')} className="hover:text-[#3B6FBE] transition-colors transition-all focus:underline">
                Mentions Légales
              </button>
              <span>•</span>
              <button onClick={() => setModalLegal('politique')} className="hover:text-[#3B6FBE] transition-colors transition-all focus:underline">
                Politique de Confidentialité
              </button>
              <span>•</span>
              <button onClick={() => setModalLegal('rgaa')} className="hover:text-[#3B6FBE] transition-colors transition-all focus:underline">
                Déclaration d'Accessibilité (RGAA)
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ======================================= */}
      {/* 1. MODAL DETTE DE RECHERCHE / FICHE PRATICIEN PRÉCIS */}
      {/* ======================================= */}
      <AnimatePresence>
        {selectedStructure && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-xs overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="modal-structure-title">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-150 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              
              {/* En-tête du modal */}
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-[#3B6FBE] text-xs font-bold uppercase font-mono">
                    {selectedStructure.type}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">
                    Zone IDF ({selectedStructure.department})
                  </span>
                </div>
                <button
                  onClick={() => setSelectedStructure(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus-visible:outline-brand-primary"
                  aria-label="Fermer la fiche"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contenu de la fiche détaillée */}
              <div className="p-6 text-left">
                
                <h2 id="modal-structure-title" className="font-display font-extrabold text-2xl text-gray-950 leading-tight mb-4">
                  {selectedStructure.name}
                </h2>

                <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-xl mb-6">
                  {selectedStructure.description}
                </p>

                {/* Coordonnées */}
                <div className="flex flex-col gap-4 border-b border-gray-100 pb-6 mb-6">
                  <h3 className="font-display font-bold text-sm text-gray-900 uppercase tracking-wider">
                    Informations Pratiques & Contact
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Adresse */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F2F7FC] text-[#3B6FBE] flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-semibold text-gray-700">Adresse civile</p>
                        <p className="text-gray-500 mt-0.5">{selectedStructure.address}</p>
                        <p className="text-[#3B6FBE] font-medium mt-0.5">{selectedStructure.city}</p>
                      </div>
                    </div>

                    {/* Téléphone */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F2F7FC] text-[#3B6FBE] flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-semibold text-gray-700">Ligne téléphonique</p>
                        <a href={`tel:${selectedStructure.phone.replace(/\s+/g, '')}`} className="text-[#3B6FBE] hover:underline font-bold text-sm block mt-0.5">
                          {selectedStructure.phone}
                        </a>
                        <p className="text-gray-400 text-[10px] mt-0.5">Appel non surtaxé</p>
                      </div>
                    </div>

                    {/* Site Internet */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F2F7FC] text-[#3B6FBE] flex items-center justify-center flex-shrink-0">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-semibold text-gray-700">Portail Web</p>
                        <a
                          href={`https://${selectedStructure.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#3B6FBE] hover:underline hover:text-[#2F5AA1] font-medium flex items-center gap-1 mt-0.5"
                        >
                          {selectedStructure.website} <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Prise en charge financière */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-semibold text-gray-700">Conditions de règlement</p>
                        <p className="text-emerald-700 font-semibold mt-0.5">{selectedStructure.pricing}</p>
                        <p className="text-gray-400 text-[10px]">Tiers-Payant appliqué sur justificatif étudiant universitaire</p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* EXIGENCE : SECTION FAQ AVEC 4 QUESTIONS/RÉPONSES OBLIGATOIRES */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <HelpCircle className="w-5 h-5 text-[#3B6FBE]" />
                    <h3 className="font-display font-bold text-base text-gray-900">
                      Questions fréquentes sur cet établissement
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {selectedStructure.faqList?.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
                          <button
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full px-4 py-3 bg-gray-50/50 hover:bg-gray-50 text-left flex items-center justify-between text-sm font-semibold text-gray-800 transition-colors"
                          >
                            <span>{faq.question}</span>
                            {isOpen ? <ChevronUp className="w-4 h-4 text-gray-450" /> : <ChevronDown className="w-4 h-4 text-gray-450" />}
                          </button>
                          
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.15 }}
                                className="overflow-hidden"
                              >
                                <div className="p-4 bg-white text-xs sm:text-sm text-gray-600 border-t border-gray-100 leading-relaxed font-light">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Pied de modal avec rappel d'aide */}
                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Info className="w-4 h-4 text-gray-300" />
                    <span>N'hésite pas à les appeler directement de notre part.</span>
                  </div>
                  <button
                    onClick={() => setSelectedStructure(null)}
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#3B6FBE] hover:bg-[#2F5AA1] text-white rounded-xl text-sm font-semibold transition-all shadow-xs"
                  >
                    Retour à l'annuaire
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* 2. MODAL LECTURE D'ARTICLE BLOG */}
      {/* ======================================= */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/75 backdrop-blur-xs overflow-y-auto" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                <span className="px-3 py-1 bg-blue-50 text-[#3B6FBE] text-xs font-bold rounded">
                  {selectedPost.category}
                </span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Fermer le coin lecture"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 text-left">
                
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3 font-medium">
                  <span>Mis en ligne le {selectedPost.date}</span>
                  <span>•</span>
                  <span>{selectedPost.readTime}</span>
                </div>

                <h2 className="font-display font-extrabold text-2xl text-gray-950 leading-tight mb-4">
                  {selectedPost.title}
                </h2>

                <p className="text-[#3B6FBE] font-semibold text-sm border-l-4 border-[#3B6FBE] pl-3 mb-6 bg-[#F2F7FC]/55 py-2">
                  Synthèse : {selectedPost.summary}
                </p>

                {/* Corps de l'article simulé de façon hyper réaliste et chaleureuse */}
                <div className="prose prose-sm text-gray-650 leading-relaxed space-y-4 text-sm font-light">
                  <p>
                    Prendre soin de son équilibre intérieur fait partie de l'apprentissage universitaire. Souvent, la surcharge cognitive bloque notre respiration, augmente nos sécrétions de cortisol et perturbe la mise au repos du soir.
                  </p>
                  
                  <h4 className="font-bold text-gray-950 text-base font-display mt-6 mb-2">
                    L'écoute active de ses signaux intérieurs
                  </h4>
                  <p>
                    Il est essentiel de s’accorder des micropauses systématiques : toutes les deux heures, posez vos stylos et fermez l'écran. Inspirez profondément pendant 4 secondes, retenez l'oxygène pendant 2 secondes, puis relâchez doucement par la bouche durant 6 secondes. Répétez ce geste simple 5 fois de suite.
                  </p>
                  
                  <h4 className="font-bold text-gray-950 text-base font-display mt-6 mb-2">
                    Un soutien sans concession
                  </h4>
                  <p>
                    Si ce sentiment d’épuisement persiste plusieurs jours, l'aide d'un professionnel est conseillée. C'est l'essence même de la démarche de RESSPET : rendre possible de poser ses valises d'une façon confidentielle et décomplexée auprès d'intervenants compétents d'Île-de-France.
                  </p>

                  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 text-xs text-blue-900 flex items-center gap-3">
                    <Info className="w-5 h-5 text-[#3B6FBE] flex-shrink-0" />
                    <p>
                      Des psychologues diplômés de l'Éducation Nationale et d'associations d'écoute se tiennent disponibles sur de nombreux créneaux en Île-de-France. Consultez notre onglet Annuaire pour trouver une écoute gratuite.
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 mt-8 flex justify-end">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-5 py-2 bg-gray-900 hover:bg-gray-850 text-white rounded-xl text-xs font-semibold"
                  >
                    Fermer la lecture
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* 3. MODALS LÉGAUX ET RGPD / Accessibilité (Fictifs mais hyper professionnels pour Arx Systema) */}
      {/* ======================================= */}
      <AnimatePresence>
        {modalLegal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-xs overflow-y-auto" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full text-left shadow-2xl border border-gray-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-105 mb-4">
                <h3 className="font-display font-extrabold text-lg text-gray-950 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#3B6FBE]" />
                  {modalLegal === 'mentions' && "Mentions Légales - RESSPET"}
                  {modalLegal === 'politique' && "Politique de Confidentialité"}
                  {modalLegal === 'rgaa' && "Déclaration d'Accessibilité (RGAA)"}
                </h3>
                <button onClick={() => setModalLegal(null)} className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto text-xs md:text-sm text-gray-600 space-y-3.5 leading-relaxed font-light">
                {modalLegal === 'mentions' && (
                  <>
                    <p>
                      <strong>Éditeur de la plateforme :</strong> Réseau RESSPET d’Île-de-France, association régie par la loi du 1er juillet 1901.
                    </p>
                    <p>
                      <strong>Directeur de la publication :</strong> Louis Rouanet pour Arx Systema, au titre d'expert en conception d'enveloppes applicatives web pour tiers.
                    </p>
                    <p>
                      <strong>Hébergement :</strong> Cloud Run sécurisé, France.
                    </p>
                    <p>
                      <strong>Crédits :</strong> Les données cartographiques et fiches de renseignements présentées sur ce site sont fictives à but d’expérimentation maquette pour Arx Systema.
                    </p>
                  </>
                )}

                {modalLegal === 'politique' && (
                  <>
                    <p>
                      <strong>Données personnelles :</strong> Le réseau RESSPET s'engage sur l'anonymat absolu de votre navigation. Aucune coordonnée ou historique de filtrage n'est sauvegardé ou partagé avec des tiers ou des instances universitaires.
                    </p>
                    <p>
                      <strong>Cookies :</strong> Nous utilisons uniquement des cookies de session client pure pour conserver vos paramètres de filtres et vos favoris enregistrés d'une session à l'autre. Aucun cookie publicitaire ou de tracking.
                    </p>
                    <p>
                      <strong>Sécurité :</strong> Les coordonnées de contact et numéros de détresse psychologique fournis proviennent des réseaux légaux agréés en Île-de-France.
                    </p>
                  </>
                )}

                {modalLegal === 'rgaa' && (
                  <>
                    <p>
                      {/* Exigence de Déclartion RGAA minimale */}
                      <strong>Déclaration d'accessibilité simplifiée :</strong> Le réseau RESSPET Île-de-France est engagé dans l'accessibilité de ses services numériques à destination des étudiants. Nous veillons aux critères suivants :
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Structure sémantique HTML5 claire (main, header, footer, etc.)</li>
                      <li>Indicateur visuel de focus au clavier renforcé sur chaque bouton</li>
                      <li>Alternative textuelle exhaustive sur tout graphisme ou icône</li>
                      <li>Contrastes de couleurs conformes aux recommandations W3C/WCAG AA</li>
                    </ul>
                    <p>
                      En cas de difficulté constatée lors de l'utilisation de cette maquette interactive, contactez les correspondants régionaux à l'adresse support.resspet@resspet-idf.org.
                    </p>
                  </>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 mt-6 flex justify-end">
                <button
                  onClick={() => setModalLegal(null)}
                  className="px-4 py-2 bg-gray-950 hover:bg-gray-850 text-white text-xs font-semibold rounded-lg"
                >
                  J'ai compris
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
