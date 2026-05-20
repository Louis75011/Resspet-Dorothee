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
  Bookmark,
  Calendar,
  Sparkles,
  FileText,
  Mail
} from 'lucide-react';

import { mockStructures, mockBlogPosts } from './data';
import { Structure, BlogPost } from './types';

export default function App() {
  // Navigation principale par onglet : 'accueil' | 'annuaire' | 'blog'
  const [currentTab, setCurrentTab] = useState<'accueil' | 'annuaire' | 'blog'>('accueil');
  
  // Structure actuellement sélectionnée pour la fiche détaillée (modal)
  const [selectedStructure, setSelectedStructure] = useState<Structure | null>(null);
  
  // Article de blog actuellement sélectionné pour lecture dans le modal dédié
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Filtres de l'annuaire dynamique
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'Tous' | 'BAPU' | 'SSE' | 'Association' | 'RESSPET'>('Tous');
  const [deptFilter, setDeptFilter] = useState<'Tous' | '75' | '77' | '78' | '91' | '92' | '93' | '94' | '95'>('Tous');
  const [pricingFilter, setPricingFilter] = useState<'Tous' | 'Gratuit' | 'Sécu/mutuelle' | 'Payant'>('Tous');
  const [teleconsultFilter, setTeleconsultFilter] = useState<'Tous' | 'Oui' | 'Non'>('Tous');

  // État pour les questions dépliées dans la FAQ de la fiche active
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);

  // État de sauvegarde locale simulant des favoris (stockage temporaire) - utilise des id numériques
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>([]);

  // Modals légaux additionnels de conformité réglementaire
  const [modalLegal, setModalLegal] = useState<'mentions' | 'politique' | 'rgaa' | null>(null);

  // Gestion de l'ajout/suppression des favoris
  const toggleBookmark = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter(item => item !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  // Réinitialiser tous les filtres actifs
  const handleResetFilters = () => {
    setSearchQuery('');
    setTypeFilter('Tous');
    setDeptFilter('Tous');
    setPricingFilter('Tous');
    setTeleconsultFilter('Tous');
  };

  // Filtrage optimisé des structures de soin et d'accompagnement
  const filteredStructures = useMemo(() => {
    return mockStructures.filter((item) => {
      // Recherche textuelle multi-critères (nom, ville, description)
      const matchesSearch = 
        item.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ville.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Filtre relatif au type de structure
      const matchesType = typeFilter === 'Tous' || item.type === typeFilter;

      // Filtre de département d'Île-de-France
      const matchesDept = deptFilter === 'Tous' || item.departement === deptFilter;

      // Filtre de tarification
      const matchesPricing = pricingFilter === 'Tous' || item.prise_en_charge === pricingFilter;

      // Filtre de téléconsultation
      const matchesTeleconsult = 
        teleconsultFilter === 'Tous' || 
        (teleconsultFilter === 'Oui' ? item.teleconsultation : !item.teleconsultation);

      return matchesSearch && matchesType && matchesDept && matchesPricing && matchesTeleconsult;
    });
  }, [searchQuery, typeFilter, deptFilter, pricingFilter, teleconsultFilter]);

  // Obtenir le libellé long d'un département à partir de son code postal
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
      
      {/* ACCESSIBILITÉ : Liens d'évitement clavier conformes aux bonnes pratiques RGAA */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-[#3B6FBE] focus:font-semibold focus:border-b-2 focus:border-[#3B6FBE] rounded-b-md shadow-md"
      >
        Aller directement au contenu principal
      </a>

      {/* FIL D'ALERTE ET D'URGENCE DE PREMÈRE INTENTION */}
      <div className="bg-red-50 border-b border-red-100 py-2.5 px-4 text-xs md:text-sm text-red-900" role="alert">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 animate-pulse" aria-hidden="true" />
            <p className="font-medium">
              Une urgence ou une détresse immédiate ?
              <span className="font-normal text-red-800 ml-1.5">
                Une ligne nationale d'écoute et d'aide gratuite est disponible 24h/24 :
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a 
              href="tel:3114" 
              className="inline-flex items-center gap-1.5 font-extrabold text-red-700 hover:text-red-900 transition-colors bg-white px-3 py-1 rounded-lg shadow-sm border border-red-100 focus:outline focus:outline-2 focus:outline-red-600"
            >
              <Phone className="w-3.5 h-3.5" /> 3114
            </a>
            <span className="text-red-200 hidden sm:inline" aria-hidden="true">|</span>
            <p className="text-[11px] text-red-700 font-medium hidden sm:block">Appel gratuit et anonyme (24h/24, 7j/7)</p>
          </div>
        </div>
      </div>

      {/* VECTEUR EN-TÊTE / NAVBAR */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 shadow-xs h-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          
          {/* Logo cliquable ramenant au haut de l'accueil */}
          <button
            onClick={() => { setCurrentTab('accueil'); setSelectedStructure(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 text-left focus:outline focus:outline-2 focus:outline-[#3B6FBE] focus:outline-offset-4 rounded-lg h-full"
            aria-label="Retour au haut de l'accueil du site RESSPET"
          >
            <div className="w-10 h-10 bg-[#3B6FBE] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-xs" aria-hidden="true">
              R
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-950">
                  RESSPET
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 bg-blue-50 text-[#3B6FBE] rounded-md border border-blue-100/50">
                  IDF
                </span>
              </div>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Réseau Santé Mentale Étudiante</p>
            </div>
          </button>

          {/* Menu principal sémantique */}
          <div className="flex items-center h-full gap-4 md:gap-8">
            <nav className="flex items-center gap-1 sm:gap-6 h-full" aria-label="Menu principal">
              <button
                onClick={() => { setCurrentTab('accueil'); setSelectedStructure(null); }}
                className={`px-3 h-full flex items-center font-semibold text-sm transition-all border-b-3 ${
                  currentTab === 'accueil'
                    ? 'border-[#3B6FBE] text-[#3B6FBE]'
                    : 'border-transparent text-slate-500 hover:text-[#3B6FBE]'
                } focus:outline focus:outline-2 focus:outline-[#3B6FBE] focus:outline-offset-2 rounded-t-lg`}
              >
                Accueil
              </button>
              <button
                onClick={() => { setCurrentTab('annuaire'); setSelectedStructure(null); }}
                className={`px-3 h-full flex items-center font-semibold text-sm transition-all border-b-3 ${
                  currentTab === 'annuaire'
                    ? 'border-[#3B6FBE] text-[#3B6FBE]'
                    : 'border-transparent text-slate-500 hover:text-[#3B6FBE]'
                } focus:outline focus:outline-2 focus:outline-[#3B6FBE] focus:outline-offset-2 rounded-t-lg`}
              >
                Annuaire
              </button>
              <button
                onClick={() => { setCurrentTab('blog'); setSelectedStructure(null); }}
                className={`px-3 h-full flex items-center font-semibold text-sm transition-all border-b-3 ${
                  currentTab === 'blog'
                    ? 'border-[#3B6FBE] text-[#3B6FBE]'
                    : 'border-transparent text-slate-500 hover:text-[#3B6FBE]'
                } focus:outline focus:outline-2 focus:outline-[#3B6FBE] focus:outline-offset-2 rounded-t-lg`}
              >
                Ressources
              </button>
            </nav>

            {/* Bouton d'urgence principal d'appel téléphonique direct au 3114 */}
            <a
              href="tel:3114"
              className="hidden sm:inline-flex bg-[#3B6FBE] text-white hover:bg-blue-700 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-xs gap-1.5 items-center justify-center focus:ring-2 focus:ring-[#3B6FBE] focus:ring-offset-2"
            >
              <Phone className="w-3.5 h-3.5" /> Urgences SOS 3114
            </a>
          </div>

        </div>
      </header>

      {/* CORE CONTENT */}
      <main id="main-content" className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* ======================================= */}
          {/* VUE 1 - ACCUEIL */}
          {/* ======================================= */}
          {currentTab === 'accueil' && (
            <motion.div
              key="accueil"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="pb-16 px-4 sm:px-6 lg:px-8"
            >
              
              {/* HERO DE L'ACCUEIL */}
              <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/80 to-indigo-50/55 rounded-3xl p-8 md:p-12 lg:p-16 flex items-center justify-between border border-blue-100 shadow-xs max-w-7xl mx-auto mt-8">
                {/* Émetteurs lumineux en arrière-plan */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#3B6FBE] opacity-[0.06] blur-3xl pointer-events-none -mr-96 -mt-48" aria-hidden="true"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-emerald-400 opacity-[0.04] blur-3xl pointer-events-none -ml-64 -mb-32" aria-hidden="true"></div>

                <div className="w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Textes du Hero */}
                  <div className="lg:col-span-8 flex flex-col items-start gap-6 text-left">
                    <span className="bg-blue-100 text-[#3B6FBE] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-block">
                      Fédération de santé Île-de-France
                    </span>
                    
                    {/* H1 obligatoirement unique représentant le slogan de la pièce jointe */}
                    <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-slate-900">
                      Parler, c&apos;est déjà <span className="text-[#3B6FBE]">avancer</span>.
                    </h1>

                    <h2 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight -mt-2">
                      Trouvez un soutien psychologique en Île-de-France
                    </h2>
                    
                    {/* Description plus succincte demandée */}
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
                      Le réseau <strong className="font-semibold text-slate-900">RESSPET</strong> recense de façon exhaustive les structures agréées gratuites ou conventionnées dédiées à l&apos;écoute et à la thérapie étudiante.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
                      <button
                        onClick={() => setCurrentTab('annuaire')}
                        className="inline-flex items-center justify-center gap-2.5 bg-[#3B6FBE] hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-md shadow-blue-200 transition-all transform active:scale-98 focus:ring-2 focus:ring-offset-2 focus:ring-[#3B6FBE]"
                      >
                        Rechercher une structure →
                      </button>
                      
                      <a
                        href="#qui-sommes-nous"
                        className="inline-flex items-center justify-center gap-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-8 py-4 rounded-2xl font-semibold text-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-slate-400"
                      >
                        Qui sommes-nous
                      </a>
                    </div>
                  </div>

                  {/* Illustration SVG en ligne simple (silhouette + cercle, tons bleu/vert) (exigée) */}
                  <div className="lg:col-span-4 hidden lg:block">
                    <div className="relative flex items-center justify-center p-6 bg-white/40 rounded-full border border-white/60 max-w-xs mx-auto backdrop-blur-md shadow-inner">
                      
                      {/* Dessin SVG soigné */}
                      <svg width="240" height="240" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-[220px]">
                        {/* Grand cercle de fond doux et serein */}
                        <circle cx="100" cy="100" r="85" fill="#EEF2F6" stroke="#E2E8F0" strokeWidth="1.5" />
                        
                        {/* Cercles de respiration expansifs (ton vert de soin alterné) */}
                        <circle cx="100" cy="100" r="75" stroke="#2A9D8F" strokeWidth="1" strokeDasharray="4 4" className="opacity-40" />
                        <circle cx="100" cy="100" r="62" stroke="#3B6FBE" strokeWidth="1" strokeDasharray="5 3" className="opacity-30" />
                        
                        {/* Dégradés pour l'aspect professionnel doux */}
                        <defs>
                          <linearGradient id="avatarGrad" x1="100" y1="50" x2="100" y2="160" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#3B6FBE" stopOpacity="0.85" />
                            <stop offset="100%" stopColor="#2A9D8F" stopOpacity="0.75" />
                          </linearGradient>
                        </defs>
                        
                        {/* Silhouette humaine de profil épurée méditative */}
                        <g transform="translate(45, 45)">
                          {/* Tête */}
                          <path d="M55 45C55 33.9543 46.0457 25 35 25C23.9543 25 15 33.9543 15 45" stroke="url(#avatarGrad)" strokeWidth="4" strokeLinecap="round" />
                          {/* Cou et épaules */}
                          <path d="M15 45C15 50.5 18.5 54.5 22 58.5C18.5 63.5 11 68 5 72C25 72 45 72 65 72C59 68 51.5 63.5 48 58.5C51.5 54.5 55 50.5 55 45" stroke="url(#avatarGrad)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
                          {/* Cerveau / Lueur d'apaisement d'idées florissantes */}
                          <circle cx="35" cy="40" r="8" fill="#2A9D8F" className="opacity-90 animate-pulse" />
                          <circle cx="28" cy="44" r="5" fill="#3B6FBE" className="opacity-70" />
                          <circle cx="42" cy="45" r="4.5" fill="#3B6FBE" className="opacity-75" />
                        </g>
                        
                        {/* Coeur de coordination centrale symbolique */}
                        <path d="M100 78C100 78 96 73 91 73C86 73 83 77 83 82C83 88.5 100 100 100 100C100 100 117 88.5 117 82C117 77 114 73 109 73C104 73 100 78 100 78Z" fill="#3B6FBE" className="opacity-80" />
                      </svg>
                      
                    </div>
                  </div>

                </div>
              </section>

              {/* BLOC CHIFFRES (3 stats mockées exigées) */}
              <section className="max-w-7xl mx-auto mt-16 px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <div className="bg-white rounded-2xl p-6 border border-slate-100/80 shadow-xs text-center flex flex-col gap-1 hover:border-blue-100 transition-all">
                    <span className="text-3xl font-extrabold text-[#3B6FBE]">47</span>
                    <span className="text-sm font-semibold text-slate-800">structures référencées</span>
                    <span className="text-xs text-slate-400 font-mono">Suivis publics agréés</span>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-slate-100/80 shadow-xs text-center flex flex-col gap-1 hover:border-blue-100 transition-all">
                    <span className="text-3xl font-extrabold text-[#2A9D8F]">8</span>
                    <span className="text-sm font-semibold text-slate-800">départements IDF</span>
                    <span className="text-xs text-slate-400 font-mono">Couverture territoriale complète</span>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-slate-100/80 shadow-xs text-center flex flex-col gap-1 hover:border-blue-100 transition-all">
                    <span className="text-3xl font-extrabold text-indigo-500">Mise à jour 2024</span>
                    <span className="text-sm font-semibold text-slate-800">Données contrôlées</span>
                    <span className="text-xs text-slate-400 font-mono">Vérifié par notre secrétariat médical</span>
                  </div>

                </div>
              </section>

              {/* SECTION QUI SOMMES-NOUS */}
              <section id="qui-sommes-nous" className="max-w-7xl mx-auto px-4 mt-16 sm:mt-24 scroll-mt-24">
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-blue-50 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
                  
                  <div className="lg:col-span-4 flex items-center justify-center lg:justify-start">
                    <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center border border-blue-100/60 shadow-xs">
                      <HeartHandshake className="w-10 h-10 text-[#3B6FBE]" />
                    </div>
                  </div>

                  <div className="lg:col-span-8 flex flex-col gap-4">
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                      Qui sommes-nous ? La mission de notre réseau
                    </h2>
                    
                    <p className="text-slate-600 text-base leading-relaxed font-normal">
                      RESSPET (Réseau d&apos;Établissements de Soins et de Soutien Psychologique pour Étudiants en Île-de-France) est une fédération associative bénévole à but non lucratif rattachée à la FSEF (Fondation Santé des Étudiants de France). Nous militons au quotidien aux côtés de professionnels du soin pour répertorier de façon exhaustive et aider les étudiants, apprentis ou lycéens d&apos;Île-de-France à franchir les portes du soutien psychologique, sans délai ni barrière financière.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#2A9D8F]" /> Totalement confidentiel
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#2A9D8F]" /> Sans avance de fonds
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#2A9D8F]" /> Structures certifiées
                      </span>
                    </div>
                  </div>

                </div>
              </section>

              {/* BLOC TYPES DE STRUCTURES (3 cartes avec icône SVG) */}
              <section className="max-w-7xl mx-auto mt-20 sm:mt-28 text-left">
                <div className="mb-10 text-center sm:text-left">
                  <span className="text-xs font-bold text-[#3B6FBE] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md">
                    Orientation Médico-Sociale
                  </span>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2">
                    Comprendre les types d&apos;accompagnement
                  </h2>
                  <p className="text-slate-500 text-sm sm:text-base mt-2">
                    Chaque structure répond à un besoin spécifique, selon la teneur ou l&apos;ancienneté de votre détresse psychologique.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* CARTE BAPU */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:border-[#3B6FBE]/30 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#3B6FBE] flex items-center justify-center mb-5 border border-blue-100/50">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 mb-2">BAPU</h3>
                      <p className="text-xs text-slate-400 font-mono mb-4">Bureau d&apos;Aide Psychologique Universitaire</p>
                      
                      {/* Descriptif exigé */}
                      <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                        Bureau d&apos;Aide Psychologique Universitaire - suivi individuel par des psychologues cliniciens, rattaché à l&apos;université. Garantit des thérapies de long cours sans reste à charge.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleResetFilters();
                        setTypeFilter('BAPU');
                        setCurrentTab('annuaire');
                      }}
                      className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#3B6FBE] font-bold text-xs transition-all flex items-center justify-center gap-1"
                    >
                      Consulter les fiches BAPU <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* CARTE SSE / SIUMPPS */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:border-[#3B6FBE]/30 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#2A9D8F] flex items-center justify-center mb-5 border border-emerald-100/50">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296" />
                        </svg>
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 mb-2">SSE / SIUMPPS</h3>
                      <p className="text-xs text-slate-400 font-mono mb-4">Service de Santé Étudiante</p>
                      
                      {/* Descriptif exigé */}
                      <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                        Service Interuniversitaire de Médecine Préventive - bilan de santé, orientation, écoute psychologique. Présent au coeur des campus et universités pour des consultations de premier recours confidentielles.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleResetFilters();
                        setTypeFilter('SSE');
                        setCurrentTab('annuaire');
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#2A9D8F] font-bold text-xs transition-all flex items-center justify-center gap-1"
                    >
                      Consulter les fiches SSE <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* CARTE ASSOCIATIONS & PAIRS-AIDANTS */}
                  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs hover:border-[#3B6FBE]/30 hover:shadow-md transition-all flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5 border border-indigo-100/50">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 mb-2">Associations & Pairs</h3>
                      <p className="text-xs text-slate-400 font-mono mb-4">Permanences, Groupes & Écoute active</p>
                      
                      {/* Descriptif exigé */}
                      <p className="text-slate-600 text-sm leading-relaxed mb-6 font-normal">
                        Structures associatives, lignes d&apos;écoute, groupes de parole, soutien entre pairs. Permet de briser rapidement la solitude sans avance de fonds ni parcours administratif médical.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        handleResetFilters();
                        setTypeFilter('Association');
                        setCurrentTab('annuaire');
                      }}
                      className="w-full py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs transition-all flex items-center justify-center gap-1"
                    >
                      Consulter les Associations <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </section>

              {/* RETOUR DU DERNIER DESKTOP BLOG APERÇU SUR L'ACCUEIL */}
              <section className="max-w-7xl mx-auto mt-20 sm:mt-28 text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
                  <div>
                    <span className="text-xs font-bold text-[#3B6FBE] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-md">
                      Veille & Articles cliniques
                    </span>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2">
                      Ressources médicales utiles
                    </h2>
                    <p className="text-slate-500 text-sm mt-2">
                      Des rédactions simples et validées scientifiquement par nos comités d&apos;orientation.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentTab('blog')}
                    className="text-xs font-bold text-[#3B6FBE] hover:text-blue-700 flex items-center gap-1 px-4 py-2 border border-blue-100 rounded-xl hover:bg-blue-50/50 transition-colors"
                  >
                    Voir toutes les ressources <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {mockBlogPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-white rounded-2xl p-6 border border-slate-100/80 shadow-xs hover:border-blue-100/50 hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="text-[10px] font-bold px-2.5 py-0.5 bg-blue-50 text-[#3B6FBE] rounded-full uppercase tracking-wider">
                            {post.category}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                            <Clock className="w-3.5 h-3.5 text-slate-300" /> {post.readTime}
                          </span>
                        </div>
                        
                        <h3 className="font-display font-bold text-base text-slate-900 line-clamp-2 md:h-12 mb-3">
                          {post.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 line-clamp-3 leading-relaxed mb-6">
                          {post.summary}
                        </p>
                      </div>

                      <button
                        onClick={() => setSelectedPost(post)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-all"
                      >
                        Lire la suite <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </article>
                  ))}
                </div>
              </section>

              {/* RASSURANTE BANNIÈRE FINALE DE L'ACCUEIL */}
              <section className="max-w-7xl mx-auto mt-20 sm:mt-28">
                <div className="bg-gradient-to-r from-blue-50/60 to-indigo-50/40 rounded-3xl p-8 sm:p-12 text-center border border-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-24 h-24 bg-[#3B6FBE]/5 rounded-full -ml-8 -mt-8" aria-hidden="true"></div>
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#3B6FBE]/5 rounded-full -mr-8 -mb-8" aria-hidden="true"></div>
                  
                  <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-4">
                    <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xs border border-blue-100/50">
                      <Sparkles className="w-6 h-6 text-[#3B6FBE]" />
                    </span>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                      Un parcours de soin direct, sans intermédiaire
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                      Aucune ordonnance préalable de généraliste n&apos;est exigée pour la grande majorité de nos structures indexées. Cliquez simplement sur les fiches de soins de l&apos;annuaire de l&apos;Île-de-France pour obtenir des numéros directs. Parlez-en à des spécialistes formés.
                    </p>
                    <button
                      onClick={() => setCurrentTab('annuaire')}
                      className="inline-flex items-center gap-2 bg-[#3B6FBE] hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-bold text-xs tracking-wide shadow-sm hover:shadow-md transition-all mt-2"
                    >
                      Consulter l&apos;annuaire dynamique
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* ======================================= */}
          {/* VUE 2 - ANNUAIRE DYNAMIQUE */}
          {/* ======================================= */}
          {currentTab === 'annuaire' && (
            <motion.div
              key="annuaire"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
            >
              
              <div className="text-left mb-8">
                <span className="text-xs font-bold text-[#3B6FBE] uppercase tracking-widest bg-blue-100/55 px-3 py-1 rounded inline-block mb-3">
                  Soutien de proximité en Île-de-France
                </span>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight leading-none">
                  Trouve un espace de parole en Île-de-France
                </h1>
                <p className="text-slate-500 mt-2.5 text-xs sm:text-sm max-w-4xl leading-relaxed">
                  L&apos;annuaire cartographique de RESSPET vous répertorie les BAPU cliniques, les SSE de campus et les plateformes associatives d&apos;écoute d&apos;urgence. Vous pouvez affiner vos critères de prise en charge ou vos facilités de logement ci-dessous.
                </p>
              </div>

              {/* BARRE DE FILTRES HORIZONTALE ET EFFETS DE RECHERCHE */}
              <section className="bg-white rounded-3xl p-6 border border-slate-200/75 shadow-xs mb-10 text-left" aria-label="Zone de filtres">
                
                {/* Barre de recherche libre et compteur */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-6 mb-6 border-b border-slate-100">
                  <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-450" />
                    <input
                      type="text"
                      placeholder="Rechercher par médecin, ville, établissement..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-[#3B6FBE]/20 focus:border-[#3B6FBE] outline-hidden transition-all text-slate-900"
                      aria-label="Saisir votre terme de recherche"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        title="Effacer la recherche"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                    <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      {filteredStructures.length} résultat{filteredStructures.length > 1 ? 's' : ''} trouvé{filteredStructures.length > 1 ? 's' : ''}
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="text-xs font-bold text-[#3B6FBE] hover:text-blue-800 bg-blue-50 hover:bg-blue-105 flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                </div>

                {/* Sélecteurs de filtres */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Filtre 1 : Type de structure */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Filter className="w-3 h-3 text-[#3B6FBE]" /> Type de structure
                    </label>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:bg-white focus:ring-1 focus:ring-[#3B6FBE] outline-hidden"
                    >
                      <option value="Tous">Tous les types d&apos;accompagnement</option>
                      <option value="BAPU">BAPU (Soutien & Thérapie)</option>
                      <option value="SSE">SSE (Pôles santé de campus)</option>
                      <option value="Association">Associations & Pairs-aidants</option>
                      <option value="RESSPET">RESSPET (Réseaux intégrés)</option>
                    </select>
                  </div>

                  {/* Filtre 2 : Département d'IDF */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#3B6FBE]" /> Département d&apos;IDF
                    </label>
                    <select
                      value={deptFilter}
                      onChange={(e) => setDeptFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:bg-white focus:ring-1 focus:ring-[#3B6FBE] outline-hidden"
                    >
                      <option value="Tous">Toute l&apos;Île-de-France (8 depts)</option>
                      <option value="75">75 - Paris (Centre-ville)</option>
                      <option value="77">77 - Seine-et-Marne (Est)</option>
                      <option value="78">78 - Yvelines (Ouest)</option>
                      <option value="91">91 - Essonne (Sud)</option>
                      <option value="92">92 - Hauts-de-Seine (Proche)</option>
                      <option value="93">93 - Seine-Saint-Denis (Nord-Est)</option>
                      <option value="94">94 - Val-de-Marne (Est)</option>
                      <option value="95">95 - Val-d&apos;Oise (Nord)</option>
                    </select>
                  </div>

                  {/* Filtre 3 : Prise en charge financière */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#3B6FBE]" /> Prise en charge
                    </label>
                    <select
                      value={pricingFilter}
                      onChange={(e) => setPricingFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:bg-white focus:ring-1 focus:ring-[#3B6FBE] outline-hidden"
                    >
                      <option value="Tous font">Tous les budgets</option>
                      <option value="Gratuit">100% Gratuit / Tiers-Payant</option>
                      <option value="Sécu/mutuelle">Pris en charge Sécu + Mutuelle</option>
                      <option value="Payant">Tarifs solidaires réduits</option>
                    </select>
                  </div>

                  {/* Filtre 4 : Option téléconsultation */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                      <Globe className="w-3 h-3 text-[#3B6FBE]" /> Téléconsultation
                    </label>
                    <select
                      value={teleconsultFilter}
                      onChange={(e) => setTeleconsultFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 focus:bg-white focus:ring-1 focus:ring-[#3B6FBE] outline-hidden"
                    >
                      <option value="Tous">Toutes les modalités</option>
                      <option value="Oui">Disponible à distance (visio)</option>
                      <option value="Non">Uniquement sur site (présentiel)</option>
                    </select>
                  </div>

                </div>

              </section>

              {/* RÉSULTATS DE L'ANNUAIRE */}
              <div className="text-left mb-6 flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-slate-900 border-l-4 border-[#3B6FBE] pl-3">
                  Résultats administratifs et fiches d&apos;orientation ({filteredStructures.length})
                </h2>
                {bookmarkedIds.length > 0 && (
                  <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                    {bookmarkedIds.length} structure(s) mise(s) de côté
                  </span>
                )}
              </div>

              {filteredStructures.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto flex flex-col items-center gap-4 shadow-xs mt-8">
                  <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-[#3B6FBE]">
                    <Search className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900">
                    Aucune fiche ne correspond à ces critères
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    Nous vous suggérons de réinitialiser le filtre départemental ou le type de structure afin d&apos;élargir de nouveau la recherche sur la région francilienne.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="mt-2 bg-[#3B6FBE] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
                  >
                    Réinitialiser tous les critères
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredStructures.map((structure) => {
                    const isBookmarked = bookmarkedIds.includes(structure.id);
                    return (
                      <article
                        key={structure.id}
                        className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-xs hover:shadow-md hover:border-[#3B6FBE]/30 transition-all text-left flex flex-col justify-between"
                      >
                        
                        <div className="p-6">
                          <div className="flex items-center justify-between gap-4 mb-3">
                            <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 bg-blue-50 text-[#3B6FBE] rounded-md border border-blue-100/50 uppercase">
                              {structure.type}
                            </span>
                            
                            {/* Favoris purement client de sauvegarde pour étude future */}
                            <button
                              onClick={(e) => toggleBookmark(structure.id, e)}
                              className={`p-1.5 rounded-full transition-colors ${
                                isBookmarked ? 'bg-amber-50 text-amber-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                              }`}
                              title={isBookmarked ? "Retirer de mon profil" : "Épingler la structure"}
                            >
                              <svg viewBox="0 0 24 24" className="w-4 h-4" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                              </svg>
                            </button>
                          </div>

                          <h3 className="font-display font-bold text-base text-slate-900 leading-snug line-clamp-2 min-h-[2.8rem] mb-2 hover:text-[#3B6FBE] transition-colors">
                            {structure.nom}
                          </h3>

                          {/* Département & Département label court */}
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-3">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            <span>{structure.ville}</span>
                            <span className="text-slate-200" aria-hidden="true">•</span>
                            <span className="text-[#3B6FBE] bg-blue-50/50 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                              {structure.departement} ({getDeptLabel(structure.departement)})
                            </span>
                          </div>

                          <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-5 font-normal">
                            {structure.description}
                          </p>

                          {/* Badges d'état (conforme aux spécifications) */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${
                              structure.prise_en_charge === 'Gratuit'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                : structure.prise_en_charge === 'Sécu/mutuelle'
                                ? 'bg-blue-50 text-blue-700 border-blue-100'
                                : 'bg-slate-50 text-slate-600 border-slate-100'
                            }`}>
                              {structure.prise_en_charge}
                            </span>

                            {structure.teleconsultation ? (
                              <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#3B6FBE]" aria-hidden="true"></span>
                                Téléconsultation
                              </span>
                            ) : (
                              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-slate-50 text-slate-500 border border-slate-100 italic">
                                Présentiel uniquement
                              </span>
                            )}

                            {structure.urgence && (
                              <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-red-50 text-red-600 border border-red-100">
                                Réactif d&apos;urgence
                              </span>
                            )}
                          </div>

                          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                            <span>Délai RDV :</span>
                            <span className="text-slate-600 font-bold">{structure.delaiRDV}</span>
                          </div>

                        </div>

                        {/* Lien de redirection vers la fiche modale */}
                        <div className="px-6 pb-6 pt-0">
                          <button
                            onClick={() => {
                              setSelectedStructure(structure);
                              setOpenFaqKey(null);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-50 border border-blue-100 hover:bg-blue-100 text-[#3B6FBE] font-bold text-xs transition-all shadow-xs"
                          >
                            Consulter la fiche détaillée <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </article>
                    );
                  })}
                </div>
              )}

            </motion.div>
          )}

          {/* ======================================= */}
          {/* VUE 3 - EXPLORATIONS & BLOG (VUE COMPLÈTE) */}
          {/* ======================================= */}
          {currentTab === 'blog' && (
            <motion.div
              key="blog"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
            >
              
              <div className="text-left mb-8">
                <span className="text-xs font-bold text-[#3B6FBE] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded inline-block mb-3">
                  Espace de veille et d&apos;information
                </span>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                  Conseils, fiches et articles de prévention
                </h1>
                <p className="text-slate-500 mt-2 text-xs sm:text-sm max-w-4xl leading-relaxed">
                  Le comité scientifique de RESSPET et nos psychologues partenaires rédigent régulièrement ces conseils pratiques pour mieux décoder le mal-être, vaincre le trac des examens et s&apos;orienter en Île-de-France.
                </p>
              </div>

              {/* Grille complète de blog */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
                {mockBlogPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-100 hover:shadow-md transition-all flex flex-col justify-between text-left"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#3B6FBE] text-[10px] font-bold uppercase tracking-wider">
                          {post.category}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                          <Clock className="w-3.5 h-3.5" /> {post.readTime}
                        </span>
                      </div>
                      
                      <h3 className="font-display font-bold text-lg text-slate-900 mb-3 leading-snug">
                        {post.title}
                      </h3>
                      
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-4 font-normal">
                        {post.summary}
                      </p>
                    </div>

                    <div className="px-6 pb-6 pt-0">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-4 pt-4 border-t border-slate-50 font-medium">
                        <span>Publié le {post.date}</span>
                        <span>Par RESSPET</span>
                      </div>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-blue-50/50 text-slate-700 hover:text-[#3B6FBE] font-bold text-xs transition-all border border-slate-100"
                      >
                        Lire la suite
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Section d&apos;orientation rapide après lecture */}
              <div className="mt-16 bg-blue-50/40 border border-blue-100 rounded-3xl p-8 text-left max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg">
                    Vous souhaitez en parler avec un professionnel ?
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                    Les structures indexées dans notre annuaire dynamique sont gratuites, confidentielles et à portée d&apos;appel.
                  </p>
                </div>
                <button
                  onClick={() => setCurrentTab('annuaire')}
                  className="bg-[#3B6FBE] hover:bg-blue-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-xs shrink-0 transition-all uppercase tracking-wider"
                >
                  Accéder à l&apos;annuaire
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* ======================================= */}
      {/* VECTEUR FOOTER COMPLET & ÉLÉMENTS RGPD */}
      {/* ======================================= */}
      <footer className="bg-[#1E2E4A] text-slate-200 pt-14 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-12">
            
            {/* Colonne 1 : Branding */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#3B6FBE] text-white flex items-center justify-center font-bold text-xl">
                  R
                </div>
                <span className="font-display font-extrabold text-lg text-white">
                  RESSPET
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Coordination d&apos;Île-de-France pour l&apos;accès simplifié aux soins de santé mentale et la lutte contre la précarité chez les jeunes.
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                Mis à jour en 2026. Association Loi 1901.
              </p>
            </div>

            {/* Colonne 2 : Navigation simplifiée */}
            <div>
              <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-4 font-mono select-none">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
                <li>
                  <button onClick={() => { setCurrentTab('accueil'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#3B6FBE] transition-colors text-left focus:underline">
                    Accueil du site
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentTab('annuaire'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#3B6FBE] transition-colors text-left focus:underline">
                    Annuaire des structures
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentTab('blog'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-[#3B6FBE] transition-colors text-left focus:underline">
                    Ressources informatives
                  </button>
                </li>
              </ul>
            </div>

            {/* Colonne 3 : Lignes d'écoute obligatoires et rassurantes */}
            <div>
              <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-4 font-mono select-none">
                Lignes d&apos;écoute 24/7
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li className="flex flex-col gap-0.5">
                  <span className="font-bold text-red-400">3114 (Anonyme/Gratuit)</span>
                  <span className="text-[10px] text-slate-500 font-medium">Numéro national de prévention du suicide</span>
                </li>
                <li className="flex flex-col gap-0.5">
                  <span className="font-bold text-slate-100">0 800 235 236</span>
                  <span className="text-[10px] text-slate-500 font-medium font-normal">Fil Santé Jeunes (gratuit depuis un mobile)</span>
                </li>
                <li className="flex flex-col gap-0.5">
                  <span className="font-bold text-emerald-400">15 / 112 (Urgences médicales)</span>
                </li>
              </ul>
            </div>

            {/* Colonne 4 : Concepteur & Devoir de conseil */}
            <div>
              <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-4 font-mono select-none">
                Développeur & Partenaire
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Plateforme vitrine conçue pour Louis Rouanet (Arx Systema) afin de soutenir l&apos;accès au soin.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-slate-350 text-[10px] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6FBE]" /> Conforme RGPD & RGAA
              </div>
            </div>

          </div>

          {/* Mentions légales, Politique de confidentialité, page d'aide d'accessibilité simplifiée (RGAA) */}
          <div className="pt-8 border-t border-slate-800 text-[11px] text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
            <p>© 2026 RESSPET Île-de-France - Tous droits réservés. Présentation d&apos;Arx Systema.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button 
                onClick={() => setModalLegal('mentions')} 
                className="hover:text-white transition-colors hover:underline focus:outline focus:ring-1 focus:ring-white rounded px-1"
              >
                Mentions Légales
              </button>
              <span className="text-slate-750" aria-hidden="true">•</span>
              <button 
                onClick={() => setModalLegal('politique')} 
                className="hover:text-white transition-colors hover:underline focus:outline focus:ring-1 focus:ring-white rounded px-1"
              >
                Politique Globale de Confidentialité
              </button>
              <span className="text-slate-750" aria-hidden="true">•</span>
              <button 
                onClick={() => setModalLegal('rgaa')} 
                className="hover:text-white transition-colors hover:underline focus:outline focus:ring-1 focus:ring-white rounded px-1"
              >
                Déclaration d&apos;Accessibilité (RGAA)
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* ======================================= */}
      {/* MODAL FICHE DETALLÉE DE STRUCTURE (VUE 3 EXIGÉE) */}
      {/* ======================================= */}
      <AnimatePresence>
        {selectedStructure && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto" 
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="modal-structure-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl shadow-xl border border-slate-100 max-w-2xl w-full max-h-[90vh]"
            >
              
              {/* En-tête de la fiche détaillée */}
              <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between z-15 rounded-t-3xl">
                <div className="flex items-center gap-2 text-left">
                  <span className="px-2.5 py-0.5 rounded bg-blue-50 text-[#3B6FBE] text-[10px] font-bold uppercase font-mono border border-blue-100/50">
                    {selectedStructure.type}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold font-mono">
                    Département {selectedStructure.departement}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedStructure(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-all focus:outline focus:outline-2 focus:outline-[#3B6FBE]"
                  aria-label="Fermer la fiche détaillée"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contenu de la fiche detailed */}
              <div className="p-6 md:p-8 overflow-y-auto max-h-[calc(90vh-4.5rem)] text-left">
                
                <h2 id="modal-structure-title" className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-snug mb-3">
                  {selectedStructure.nom}
                </h2>

                <p className="text-slate-600 text-sm leading-relaxed bg-[#F8FAFC] p-4 rounded-2xl mb-6 font-normal border border-slate-100">
                  {selectedStructure.description}
                </p>

                {/* Coordonnées complètes demandées */}
                <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 mb-6">
                  <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-[#3B6FBE]" /> Coordonnées & Prise de contact
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-1">
                    
                    {/* Adresse civile */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#3B6FBE] flex items-center justify-center flex-shrink-0 border border-blue-100/40">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Adresse civile</p>
                        <p className="text-slate-500 mt-0.5">{selectedStructure.adresse}</p>
                        <p className="text-[#3B6FBE] font-bold mt-0.5 leading-none">{selectedStructure.ville}</p>
                      </div>
                    </div>

                    {/* Ligne téléphonique */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#3B6FBE] flex items-center justify-center flex-shrink-0 border border-blue-100/40">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Téléphone direct</p>
                        <a 
                          href={`tel:${selectedStructure.telephone.replace(/\s+/g, '')}`} 
                          className="text-[#3B6FBE] hover:underline hover:text-blue-700 font-extrabold text-sm block mt-0.5"
                        >
                          {selectedStructure.telephone}
                        </a>
                        <p className="text-slate-400 text-[10px] mt-0.5">Appel non surtaxé</p>
                      </div>
                    </div>

                    {/* E-mail de contact */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#3B6FBE] flex items-center justify-center flex-shrink-0 border border-blue-100/40">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Adresse e-mail</p>
                        <a 
                          href={`mailto:${selectedStructure.email}`} 
                          className="text-[#3B6FBE] hover:underline font-bold text-xs sm:text-sm block mt-0.5"
                        >
                          {selectedStructure.email}
                        </a>
                      </div>
                    </div>

                    {/* Portail Web */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#3B6FBE] flex items-center justify-center flex-shrink-0 border border-blue-100/40">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Portail Web</p>
                        <a 
                          href={selectedStructure.site} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-[#3B6FBE] hover:underline font-bold inline-flex items-center gap-1 mt-0.5"
                        >
                          Consulter le site <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Horaires d&apos;accueil */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#3B6FBE] flex items-center justify-center flex-shrink-0 border border-blue-100/40">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Horaires d&apos;ouverture</p>
                        <p className="text-slate-500 mt-0.5">{selectedStructure.horaires}</p>
                      </div>
                    </div>

                    {/* Prise en charge financière */}
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 border border-emerald-100/40">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-700">Conditions tarifaires</p>
                        <p className="text-emerald-700 font-bold mt-0.5">{selectedStructure.prise_en_charge}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">Aucun dépassement d&apos;honoraires de soins.</p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* SECTION FAQ COMPLÈTE AVEC LES 4 QUESTIONS EXIGÉES PAR STRUCTURE */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <HelpCircle className="w-4.5 h-4.5 text-[#3B6FBE]" />
                    <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest">
                      Questions fréquentes sur cet établissement
                    </h3>
                  </div>

                  <div className="space-y-3">
                    
                    {/* FAQ 1 : "Acceptez-vous sans mutuelle ?" */}
                    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-xs">
                      <button
                        onClick={() => setOpenFaqKey(openFaqKey === 'mutuelle' ? null : 'mutuelle')}
                        className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/55 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 transition-colors"
                      >
                        <span>Acceptez-vous sans mutuelle ?</span>
                        {openFaqKey === 'mutuelle' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {openFaqKey === 'mutuelle' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-500 p-4 leading-relaxed font-normal"
                          >
                            {selectedStructure.faq.sans_mutuelle}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* FAQ 2 : "Quel est le délai pour un premier rendez-vous ?" */}
                    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-xs">
                      <button
                        onClick={() => setOpenFaqKey(openFaqKey === 'delai' ? null : 'delai')}
                        className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/55 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 transition-colors"
                      >
                        <span>Quel est le délai pour un premier rendez-vous ?</span>
                        {openFaqKey === 'delai' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {openFaqKey === 'delai' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-500 p-4 leading-relaxed font-normal"
                          >
                            {selectedStructure.faq.delai}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* FAQ 3 : "Prenez-vous en charge les urgences ?" */}
                    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-xs">
                      <button
                        onClick={() => setOpenFaqKey(openFaqKey === 'urgence' ? null : 'urgence')}
                        className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/55 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 transition-colors"
                      >
                        <span>Prenez-vous en charge les urgences ?</span>
                        {openFaqKey === 'urgence' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {openFaqKey === 'urgence' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-500 p-4 leading-relaxed font-normal"
                          >
                            {selectedStructure.faq.urgence}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* FAQ 4 : "La téléconsultation est-elle disponible ?" */}
                    <div className="border border-slate-100 rounded-xl overflow-hidden shadow-xs">
                      <button
                        onClick={() => setOpenFaqKey(openFaqKey === 'teleconsult' ? null : 'teleconsult')}
                        className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-100/55 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 transition-colors"
                      >
                        <span>La téléconsultation est-elle disponible ?</span>
                        {openFaqKey === 'teleconsult' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      
                      <AnimatePresence initial={false}>
                        {openFaqKey === 'teleconsult' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="bg-white border-t border-slate-100 text-xs sm:text-sm text-slate-500 p-4 leading-relaxed font-normal"
                          >
                            {selectedStructure.faq.teleconsult}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>
                </div>

                {/* Pied de modal avec boutons clairs (fermeture exigée) */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 font-normal">
                    <Info className="w-4.5 h-4.5 text-slate-300" />
                    <span>Rappeler de venir au titre d&apos;étudiant universitaire en IDF</span>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setSelectedStructure(null)}
                      className="px-6 py-3 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-bold font-mono text-center w-full sm:w-auto"
                    >
                      Fermer la fiche
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* MODAL LECTURE INTÉGRALE DE BLOG */}
      {/* ======================================= */}
      <AnimatePresence>
        {selectedPost && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto" 
            role="dialog" 
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto text-left shadow-2xl border border-slate-100"
            >
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <span className="px-3 py-1 bg-blue-50 text-[#3B6FBE] text-[10px] font-bold uppercase rounded border border-blue-100/50">
                  {selectedPost.category}
                </span>
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="p-1.5 hover:bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 transition-all font-mono"
                  aria-label="Fermer la lecture"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-mono mb-3">
                <span>Rédigé le {selectedPost.date}</span>
                <span>•</span>
                <span>Temps : {selectedPost.readTime}</span>
              </div>

              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-snug mb-4">
                {selectedPost.title}
              </h2>

              <p className="text-[#3B6FBE] font-bold text-sm bg-blue-50/50 p-4 border-l-4 border-[#3B6FBE] rounded-r-xl leading-relaxed mb-6 font-normal">
                Synthèse clinique : {selectedPost.summary}
              </p>

              {/* Corps de l'article simulé avec soin médical (conseil à but social et universitaire) */}
              <div className="prose prose-sm text-slate-650 space-y-4 text-xs sm:text-sm font-normal leading-relaxed">
                <p>
                  L’enseignement de l&apos;université comporte une profonde mise à l&apos;épreuve de nos schémas psychologiques habituels. Le cumul de l&apos;isolement loin de la cellule familiale, les pressions d&apos;examens et la baisse d&apos;heures de repos concourent régulièrement à ce que nous appelons techniquement des surcharges cognitives ou syndromes d&apos;angoisse aigüe.
                </p>
                <p>
                  Dans ce contexte, le recours à un espace de parole confidentiel, balisé et libre d&apos;accès s&apos;avère décisif. Les structures comme les BAPU offrent un accès à des psychothérapies structurées de longue durée à Paris et en Île-de-France, entièrement financées par la Sécurité Sociale sans examen préalable.
                </p>
                <p className="font-semibold text-slate-800">
                  Conseils pratiques simples d&apos;orientation de secours :
                </p>
                <ul className="list-disc pl-5 space-y-1 text-slate-500">
                  <li>N&apos;attendez pas l&apos;alerte aigüe pour contacter une permanence. Un appel précoce prévient les décrochages.</li>
                  <li>Les lignes d&apos;écoute comme Nightline sont assurées par des étudiants bénévoles formés aux premiers secours mentaux.</li>
                  <li>Le 3114 de détresse psychologique nationale reste ouvert gratuitement de jour comme de nuit.</li>
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-8 flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all"
                >
                  Fermer la lecture
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* MODALS LÉGAUX ET RGPD / RGAA DE CONTEXTE D&apos;ARX SYSTEMA */}
      {/* ======================================= */}
      <AnimatePresence>
        {modalLegal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto" 
            role="dialog" 
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full text-left shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#3B6FBE]" />
                  {modalLegal === 'mentions' && "Mentions Légales - RESSPET"}
                  {modalLegal === 'politique' && "Politique de Confidentialité"}
                  {modalLegal === 'rgaa' && "Déclaration d'Accessibilité (RGAA)"}
                </h3>
                <button onClick={() => setModalLegal(null)} className="p-1.5 hover:bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 transition-all font-mono">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[55vh] overflow-y-auto text-xs sm:text-sm text-slate-600 space-y-3.5 leading-relaxed font-normal">
                
                {modalLegal === 'mentions' && (
                  <>
                    <p>
                      <strong>Éditeur de la plateforme :</strong> Réseau d&apos;Établissements de Soins et de Soutien Psychologique pour Étudiants en Île-de-France (Association RESSPET).
                    </p>
                    <p>
                      <strong>Directeur de la publication et Coordinateur technique :</strong> Louis Rouanet pour Arx Systema, au titre d&apos;expert d&apos;accompagnement d&apos;orientation médico-sociale numérique.
                    </p>
                    <p>
                      <strong>Technologie & Hébergement :</strong> Container d&apos;ingénierie Cloud Run, France.
                    </p>
                    <p className="text-slate-400 text-xs italic">
                      Les présentes données cartographiques de structures de soin n&apos;ont d&apos;autre but que de matérialiser une interface pour Arx Systema dans le cadre d&apos;une maquette interactive à but non lucratif.
                    </p>
                  </>
                )}

                {modalLegal === 'politique' && (
                  <>
                    <p>
                      <strong>Principes de confidentialité fondamentaux :</strong> Le réseau RESSPET milite activement pour l&apos;anonymat total de vos orientations scolaires ou de santé mentale.
                    </p>
                    <p>
                      <strong>Données conservées :</strong> Aucune donnée relative à vos départements de recherche, villes ou structures sélectionnées n&apos;est transmise ou collectée à des fins mercantiles ou de suivi rectoral.
                    </p>
                    <p>
                      <strong>Stockage local :</strong> Vos éventuels favoris (structures de l&apos;Île-de-France mises de côté) sont stockés uniquement au niveau de votre navigateur (cookie technique purement local, sans aucune télémétrie externe).
                    </p>
                  </>
                )}

                {modalLegal === 'rgaa' && (
                  <>
                    <p>
                      <strong>Conformité d&apos;accessibilité numérique (RGAA) :</strong> Cette interface s&apos;engage pour le droit égal à l&apos;accès aux fiches médico-sociales en Île-de-France.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-500">
                      <li>Structure sémantique HTML5 claire par landmarks (header, navigation, main, footer).</li>
                      <li>Alternatives de textes claires sur l&apos;ensemble des icônes SVG.</li>
                      <li>Contraste renforcé des boutons et labels sur les teintes primaires bleu et vert.</li>
                      <li>Indicateurs visuels de focus clavier préservés.</li>
                    </ul>
                    <p className="text-slate-400 text-xs italic">
                      Pour toute suggestion d&apos;accessibilité ou blocage constaté sur la navigation clavier, contactez la coordination à l&apos;adresse rgaa@resspet-idf.org.
                    </p>
                  </>
                )}

              </div>

              <div className="pt-4 border-t border-slate-100 mt-6 flex justify-end">
                <button
                  onClick={() => setModalLegal(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold font-mono"
                >
                  Fermer
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
