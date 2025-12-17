// src/App.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Download, Mail, MapPin, Phone, Linkedin, ExternalLink, Github, X, Languages, Gamepad2, Heart, UtensilsCrossed, Plane, BookOpen } from 'lucide-react';
import { data, skillsIcons, personalInfo } from './data';
import profilePhoto from './assets/profile.jpg';
import cvPdf from './assets/cv.pdf';

// --- Componentes Reutilizables ---

const Section = ({ children, id, className = "" }) => (
  <section id={id} className={`py-12 md:py-20 px-4 sm:px-6 md:px-20 ${className}`}>
    {children}
  </section>
);

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

// Modal Component
const SkillModal = ({ skill, isOpen, onClose, lang }) => {
  if (!skill || !isOpen) return null;
  
  const skillData = skill[lang] || skill.en;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-slate-700 mx-2"
          >
              {/* Header */}
              <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 p-4 sm:p-6 flex items-center justify-between rounded-t-2xl gap-3">
                <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                  <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-teal-400 rounded-xl flex-shrink-0">
                    <skill.icon className="text-white" size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white truncate">{skillData.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{skillData.description}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition flex-shrink-0"
                  aria-label="Close"
                >
                  <X size={20} className="text-gray-500 dark:text-gray-400 sm:w-6 sm:h-6" />
                </button>
              </div>
              
              {/* Content */}
              <div className="p-4 sm:p-6">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {lang === 'en' ? 'Key Highlights' : 'Aspectos Destacados'}
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {skillData.highlights.map((highlight, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-gray-700 dark:text-gray-300"
                    >
                      <span className="mt-1.5 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></span>
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- App Principal ---

function App() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const content = data[lang];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedSkill(null), 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-slate-900 dark:text-gray-100 transition-colors duration-300 font-sans relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"></div>
        <motion.div
          className="absolute top-0 -left-4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-0 -right-4 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-8 left-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Navbar Flotante */}
      <nav className="fixed top-0 w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl z-50 border-b border-gray-200/50 dark:border-slate-800/50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex justify-between items-center">
          <h1 className="font-bold text-lg sm:text-xl tracking-tighter">ACC.</h1>
          
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Toggle Idioma */}
            <button 
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition px-2 py-1"
            >
              {lang === 'en' ? 'ES' : 'EN'}
            </button>

            {/* Toggle Tema */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition"
            >
              {darkMode ? <Sun size={18} className="sm:w-5 sm:h-5" /> : <Moon size={18} className="sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto pt-16 sm:pt-20">
        
        {/* HERO SECTION */}
        <Section className="flex flex-col md:flex-row items-center gap-6 sm:gap-10 mt-4 sm:mt-10">
          <div className="flex-1 space-y-4 sm:space-y-6 w-full">
            <FadeIn>
              <span className="text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase text-xs sm:text-sm">
                {content.hero.role}
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-400">
                {personalInfo.name}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                {content.about.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                <motion.a 
                  href={`mailto:${personalInfo.email}`} 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg font-medium hover:from-blue-700 hover:to-teal-600 transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Mail size={18} /> {content.hero.contact}
                </motion.a>
                <motion.a 
                  href={cvPdf}
                  download="Alejandro_Castrillon_Ciro_CV.pdf"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 border-2 border-gray-300 dark:border-slate-700 rounded-lg font-medium hover:border-blue-500 dark:hover:border-blue-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group text-sm sm:text-base"
                >
                  <Download size={18} className="group-hover:animate-bounce" /> {content.hero.download}
                </motion.a>
              </div>

              {/* Redes Sociales Pequeñas */}
              <div className="flex flex-wrap gap-3 sm:gap-4 pt-4 sm:pt-6 text-gray-500 items-center">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition" aria-label="LinkedIn">
                  <Linkedin size={20} className="sm:w-6 sm:h-6" />
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition" aria-label="GitHub">
                  <Github size={20} className="sm:w-6 sm:h-6" />
                </a>
                <div className="flex items-center gap-2 text-xs sm:text-sm"><MapPin size={14} className="sm:w-4 sm:h-4" /> {personalInfo.location}</div>
              </div>
            </FadeIn>
          </div>
          
          {/* Avatar / Foto con efectos mejorados */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-blue-500 via-teal-400 to-purple-500 p-1 relative group mx-auto md:mx-0"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 to-teal-400 opacity-75 blur-xl group-hover:opacity-100 transition-opacity"></div>
            
            <div className="w-full h-full bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden flex items-center justify-center relative z-10">
               <motion.img 
                 src={profilePhoto} 
                 alt={personalInfo.name} 
                 className="w-full h-full object-cover"
                 whileHover={{ scale: 1.05 }}
                 transition={{ duration: 0.3 }}
               />
            </div>
            
            {/* Decoración flotante mejorada */}
            <motion.div 
              className="absolute bottom-0 right-0 sm:-bottom-4 sm:-right-4 translate-x-1/2 translate-y-1/2 sm:translate-x-0 sm:translate-y-0 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-2 sm:p-4 rounded-lg sm:rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 z-20"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="font-bold text-lg sm:text-2xl bg-gradient-to-r from-blue-600 to-teal-400 bg-clip-text text-transparent">3+</span>
              <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 block">{lang === 'en' ? 'Years Exp.' : 'Años Exp.'}</span>
            </motion.div>
            
            {/* Floating particles effect */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-blue-400 rounded-full"
                style={{
                  top: `${20 + i * 30}%`,
                  left: `${10 + i * 20}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2 + i,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              />
            ))}
          </motion.div>
        </Section>

        {/* SKILLS SECTION */}
        <Section>
          <FadeIn>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 flex items-center gap-2">
              <span className="w-6 sm:w-8 h-1 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full"></span>
              {content.skills.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {skillsIcons.map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSkillClick(skill)}
                  className="group relative p-3 sm:p-5 bg-white dark:bg-slate-800 rounded-lg sm:rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Animated border gradient */}
                  <div className="absolute inset-0 rounded-lg sm:rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 p-[2px]">
                      <div className="h-full w-full rounded-lg sm:rounded-xl bg-white dark:bg-slate-800"></div>
                    </div>
                  </div>
                  
                  <div className="relative flex flex-col items-center gap-2 sm:gap-3">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className="p-2 sm:p-3 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg sm:rounded-xl group-hover:scale-110 transition-transform duration-300"
                    >
                      <skill.icon className="text-white" size={20} />
                    </motion.div>
                    <span className="font-semibold text-xs sm:text-sm text-gray-900 dark:text-white text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                      {lang === 'en' ? 'Click for details' : 'Click para detalles'}
                    </span>
                  </div>
                  
                  {/* Pulse animation indicator */}
                  <motion.div
                    className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </Section>
        
        {/* Skill Modal */}
        <SkillModal 
          skill={selectedSkill} 
          isOpen={isModalOpen} 
          onClose={closeModal}
          lang={lang}
        />

        {/* LANGUAGES SECTION */}
        <Section>
          <FadeIn>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 flex items-center gap-2">
              <span className="w-6 sm:w-8 h-1 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full"></span>
              {content.languages.title}
            </h2>
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
              {content.languages.items.map((language, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="p-1.5 sm:p-2 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg">
                        <Languages className="text-white" size={18} />
                      </div>
                      <div>
                        <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">{language.name}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{language.level}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${language.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.2 + 0.3, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-blue-500 to-teal-400 rounded-full relative"
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/30"
                        animate={{
                          x: ['-100%', '100%'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                    </motion.div>
                  </div>
                  
                  <div className="mt-2 flex justify-end">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">{language.proficiency}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </Section>

        {/* EXPERIENCE SECTION */}
        <Section className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-xl rounded-2xl sm:rounded-3xl my-6 sm:my-10 border border-gray-200/50 dark:border-slate-700/50 shadow-xl">
          <FadeIn>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 text-center">{content.experience.title}</h2>
            <div className="space-y-8 sm:space-y-12 relative border-l-2 border-gray-200 dark:border-slate-700 ml-4 sm:ml-6 md:ml-10 pl-6 sm:pl-8 md:pl-12">
              {content.experience.jobs.map((job, idx) => (
                <div key={idx} className="relative">
                  {/* Punto en la línea de tiempo */}
                  <span className="absolute -left-[33px] sm:-left-[41px] md:-left-[57px] top-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-500 ring-2 sm:ring-4 ring-white dark:ring-slate-900"></span>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{job.role}</h3>
                    <span className="text-xs sm:text-sm font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 sm:px-3 py-1 rounded-full w-fit">
                      {job.period}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-medium text-gray-700 dark:text-gray-300 mb-3 sm:mb-4">{job.company}</h4>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 leading-relaxed">
                    {job.description}
                  </p>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {job.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeIn>
        </Section>

        {/* EDUCATION & REFERENCES GRID */}
        <Section>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-10">
            {/* Education */}
            <FadeIn>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">{content.education.title}</h2>
              {content.education.items.map((edu, idx) => (
                <div key={idx} className="p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm">
                  <h3 className="font-bold text-base sm:text-lg">{edu.degree}</h3>
                  <p className="text-blue-500 text-sm sm:text-base">{edu.institution}</p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2">{edu.period}</p>
                </div>
              ))}
            </FadeIn>

            {/* References */}
            <FadeIn delay={0.2}>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">{content.references.title}</h2>
              <div className="space-y-3 sm:space-y-4">
                {content.references.items.map((ref, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    whileHover={{ y: -2 }}
                    className="p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white mb-1">{ref.name}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-3 sm:mb-4 text-sm sm:text-base">{ref.role}</p>
                    <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Phone size={14} className="sm:w-4 sm:h-4" />
                        <a href={`tel:${ref.phone}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition break-all">
                          {ref.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Mail size={14} className="sm:w-4 sm:h-4" />
                        <a href={`mailto:${ref.email}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition break-all">
                          {ref.email}
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </Section>

        {/* HOBBIES SECTION */}
        <Section>
          <FadeIn>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 flex items-center gap-2">
              <span className="w-6 sm:w-8 h-1 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full"></span>
              {content.hobbies.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {content.hobbies.items.map((hobby, idx) => {
                // Map icon names to icon components
                const iconMap = {
                  Gamepad2: Gamepad2,
                  Heart: Heart,
                  UtensilsCrossed: UtensilsCrossed,
                  Plane: Plane,
                  BookOpen: BookOpen
                };
                const IconComponent = iconMap[hobby.icon] || Heart;
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    whileHover={{ 
                      y: -8, 
                      scale: 1.1,
                      rotate: [0, -5, 5, -5, 0],
                      transition: { duration: 0.3 }
                    }}
                    className="group relative p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                  >
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Animated border gradient */}
                    <div className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500 to-teal-400 p-[2px]">
                        <div className="h-full w-full rounded-xl sm:rounded-2xl bg-white dark:bg-slate-800"></div>
                      </div>
                    </div>
                    
                    <div className="relative flex flex-col items-center gap-2 sm:gap-3 z-10">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="p-3 sm:p-4 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg sm:rounded-xl group-hover:scale-110 transition-transform duration-300"
                      >
                        <IconComponent className="text-white" size={20} />
                      </motion.div>
                      <span className="font-semibold text-gray-900 dark:text-white text-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-xs sm:text-sm">
                        {hobby.name}
                      </span>
                    </div>
                    
                    {/* Decorative dots */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-2 left-2 w-2 h-2 bg-teal-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </motion.div>
                );
              })}
            </div>
          </FadeIn>
        </Section>

        {/* FOOTER */}
        <footer className="py-6 sm:py-10 text-center text-gray-500 text-xs sm:text-sm border-t border-gray-200 dark:border-slate-800 mt-6 sm:mt-10 px-4">
          <p>© {new Date().getFullYear()} Alejandro Castrillon Ciro. Built with React & Tailwind.</p>
        </footer>

      </main>
    </div>
  );
}

export default App;