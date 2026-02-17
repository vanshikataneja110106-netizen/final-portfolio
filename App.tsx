
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Moon, 
  Sun, 
  ArrowRight, 
  Mail, 
  Instagram, 
  Music, 
  Heart, 
  ExternalLink,
  Navigation,
  Sparkles,
  Camera,
  Coffee,
  Gem
} from 'lucide-react';
import { Theme, Project, Skill } from './types';
import { COLORS, PROJECTS, SKILLS, MUSIC_SUGGESTIONS } from './constants';

// --- Helper Functions ---

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  const element = document.getElementById(id);
  if (element) {
    const offset = 80; // offset for the sticky navbar
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const target = e.target as HTMLImageElement;
  target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop';
  target.className = target.className + ' opacity-50 grayscale';
};

// --- Sub-components ---

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8E9]"
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="mb-8"
      >
        <Sparkles size={64} className="text-[#FFB4DA]" />
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-playfair text-3xl font-bold italic text-gray-800"
      >
        Vanshika Taneja
      </motion.h1>
      <div className="mt-4 w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.5 }}
          className="h-full bg-[#FFB4DA]"
        />
      </div>
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-gray-500">Loading your visual experience</p>
    </motion.div>
  );
};

interface SectionTitleProps {
  children: React.ReactNode;
  theme: Theme;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children, theme }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`text-5xl md:text-7xl font-playfair font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
    >
      {children}
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 100 }}
      viewport={{ once: true }}
      className="h-2 bg-[#FFB4DA] mt-4"
    />
  </div>
);

const Navbar = ({ theme, toggleTheme }: { theme: Theme, toggleTheme: () => void }) => {
  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center glass transition-all duration-300`}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[#FFB4DA] flex items-center justify-center font-bold text-white">V</div>
        <span className={`font-bold tracking-tighter text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>TANEJA</span>
      </div>
      <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest">
        {['Work', 'About', 'Log', 'Contact'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            onClick={(e) => scrollToSection(e, item.toLowerCase())}
            className={`hover:text-[#FFB4DA] transition-colors ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}
          >
            {item}
          </a>
        ))}
      </div>
      <button 
        onClick={toggleTheme}
        className={`p-2 rounded-full glass hover:scale-110 transition-transform ${theme === 'dark' ? 'text-yellow-400' : 'text-gray-800'}`}
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </nav>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  theme: Theme;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, theme }) => {
  return (
    <motion.div
      style={{ top: `calc(100px + ${index * 40}px)` }}
      className="sticky top-0 mb-32 group"
    >
      <div 
        className="rounded-[3rem] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row gap-8 min-h-[500px]"
        style={{ backgroundColor: theme === 'dark' ? '#1E1E1E' : project.color }}
      >
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <span className={`inline-block px-4 py-1 rounded-full text-xs font-mono uppercase tracking-widest mb-4 ${theme === 'dark' ? 'bg-white/10 text-white' : 'bg-black/10 text-black'}`}>
              {project.category} / {project.year}
            </span>
            <h3 className={`text-4xl md:text-6xl font-playfair font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {project.title}
            </h3>
            <p className={`text-lg max-w-md leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {project.description}
            </p>
          </div>
          <button className={`mt-8 flex items-center gap-2 font-bold uppercase tracking-widest text-sm group-hover:gap-4 transition-all ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            View Case Study <ArrowRight size={18} />
          </button>
        </div>
        <div className="flex-1 rounded-[2rem] overflow-hidden relative shadow-lg bg-black/5">
          <img 
            src={project.image} 
            alt={project.title} 
            onError={handleImageError}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
      </div>
    </motion.div>
  );
};

const SkillProgressBar: React.FC<{ skill: Skill; theme: Theme }> = ({ skill, theme }) => {
  const isOdd = skill.name.length % 2 === 0;
  const indicator = isOdd ? '🌸' : '✨';
  
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{skill.icon}</span>
          <span className={`font-bold text-xs uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-gray-700'}`}>
            {skill.name}
          </span>
        </div>
        <span className={`font-mono text-[10px] ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          {skill.percentage}%
        </span>
      </div>
      <div className={`h-3 w-full rounded-full relative overflow-hidden ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full rounded-full flex items-center justify-end relative pr-1"
          style={{ backgroundColor: isOdd ? COLORS.pink : COLORS.blue }}
        >
          <motion.span 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="text-[10px] filter drop-shadow-sm pointer-events-none"
          >
            {indicator}
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<Theme>('light');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  useEffect(() => {
    document.body.className = theme === 'dark' ? 'bg-[#121212]' : 'bg-[#FFF8E9]';
  }, [theme]);

  return (
    <div className={`relative min-h-screen ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#FFB4DA] z-[60] origin-left" 
        style={{ scaleX }} 
      />

      {!loading && (
        <>
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          <main className="px-6 md:px-12 pt-32 pb-20">
            {/* Hero Section */}
            <section id="hero" className="min-h-[80vh] flex flex-col justify-center items-center text-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="absolute -z-10 blur-3xl opacity-30 animate-pulse"
                style={{ backgroundColor: COLORS.pink, width: '40vw', height: '40vw', borderRadius: '50%' }}
              />
              
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-4 font-mono uppercase tracking-[0.5em] text-sm text-[#FFB4DA] font-bold"
              >
                Visual Communication Designer
              </motion.div>
              
              <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-7xl md:text-[10rem] font-playfair font-bold leading-none mb-8 italic"
              >
                Vanshika<br/>Taneja
              </motion.h1>

              <motion.p
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="max-w-xl text-lg md:text-2xl font-light leading-relaxed text-gray-500 dark:text-gray-400"
              >
                Based in Delhi, currently exploring the intersection of art, technology, and human experience at UID Ahmedabad.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-16 flex flex-wrap justify-center gap-4"
              >
                {['Typography', 'Packaging', 'Branding', 'Illustration'].map((skill) => (
                  <a 
                    key={skill} 
                    href="#work"
                    onClick={(e) => scrollToSection(e, 'work')}
                    className={`px-6 py-2 rounded-full border border-current text-sm font-mono hover:bg-[#FFB4DA] hover:text-white hover:border-[#FFB4DA] transition-all cursor-pointer`}
                  >
                    {skill}
                  </a>
                ))}
              </motion.div>
            </section>

            {/* Work Section */}
            <section id="work" className="py-32" ref={containerRef}>
              <SectionTitle theme={theme}>Selected Works</SectionTitle>
              <div className="relative">
                {PROJECTS.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx} theme={theme} />
                ))}
              </div>
            </section>

            {/* About Section - Redesigned for better balance */}
            <section id="about" className="py-32">
              <SectionTitle theme={theme}>My Story</SectionTitle>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
                <div className={`space-y-6 text-lg lg:text-xl leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  <p>
                    From a young age in Delhi, my world was colored by crayons, soft pastels, and charcoal. What started as a childhood curiosity slowly evolved into a profound passion for visual storytelling.
                  </p>
                  <p>
                    Currently, I'm a 4th-semester student at Unitedworld Institute of Design (UID), Ahmedabad, where I've been honing my skills in digital craftsmanship and design research.
                  </p>
                  <p>
                    Whether it's the rhythm of typography or the structural challenge of packaging, I believe every design should be an experience that resonates.
                  </p>
                </div>

                <div className="flex justify-center md:justify-end">
                  <div className="relative w-full max-w-sm aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl group border-4 border-white dark:border-[#1E1E1E] bg-[#f0f0f0]">
                    <img 
                      src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop" 
                      alt="Vanshika Illustration" 
                      onError={handleImageError}
                      className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                      <p className="text-white font-playfair italic text-lg">"Design is intelligence made visible."</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Design Toolkit - Now below the main story row for cleaner UI */}
              <div className="mt-24">
                <div className="glass p-8 md:p-12 rounded-[3rem] shadow-sm">
                  <h4 className="text-xl font-bold mb-10 uppercase tracking-[0.2em] opacity-60 text-center">Design Toolkit & Proficiency</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-2">
                    {SKILLS.map((skill) => (
                      <SkillProgressBar key={skill.name} skill={skill} theme={theme} />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Log / Interests / Music Section */}
            <section id="log" className="py-32">
              <SectionTitle theme={theme}>Daily Log</SectionTitle>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Music Card */}
                <motion.div 
                  whileHover={{ y: -10 }}
                  className={`p-8 rounded-[2rem] flex flex-col justify-between h-[400px] shadow-lg`}
                  style={{ backgroundColor: COLORS.lilac }}
                >
                  <div className="flex justify-between items-start">
                    <Music className="text-purple-600" size={32} />
                    <span className="font-mono text-xs uppercase tracking-widest text-purple-600 font-bold">Now Playing</span>
                  </div>
                  <div className="space-y-4">
                    {MUSIC_SUGGESTIONS.map((track, i) => (
                      <div key={i} className="flex items-center justify-between group cursor-pointer border-b border-purple-200 pb-2">
                        <div>
                          <p className="font-bold text-purple-900">{track.title}</p>
                          <p className="text-sm text-purple-700">{track.artist}</p>
                        </div>
                        <ExternalLink size={16} className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Random Interests Card */}
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="p-8 rounded-[2rem] flex flex-col justify-between h-[400px] shadow-lg"
                   style={{ backgroundColor: COLORS.yellow }}
                >
                   <div className="flex justify-between items-start">
                    <Heart className="text-yellow-600" size={32} />
                    <span className="font-mono text-xs uppercase tracking-widest text-yellow-600 font-bold">Current Obsessions</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: <Coffee />, label: 'Baking' },
                      { icon: <Navigation />, label: 'Travel' },
                      { icon: <Camera />, label: 'Winter' },
                      { icon: <Gem />, label: 'Beads' }
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col items-center justify-center p-4 bg-white/50 rounded-2xl hover:bg-white transition-colors">
                        <span className="text-yellow-600 mb-2">{item.icon}</span>
                        <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Beaded Jewelry Business */}
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="p-8 rounded-[2rem] flex flex-col justify-between h-[400px] shadow-lg"
                   style={{ backgroundColor: COLORS.blue }}
                >
                  <div className="flex justify-between items-start">
                    <Sparkles className="text-blue-600" size={32} />
                    <span className="font-mono text-xs uppercase tracking-widest text-blue-600 font-bold">Small Business</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-playfair font-bold text-blue-900 mb-4 italic">Beaded Bliss</h4>
                    <p className="text-sm text-blue-700 leading-relaxed mb-6">
                      My side hustle where I transform vibrant beads into wearable art. A perfect blend of my Delhi craft roots and UID design principles.
                    </p>
                    <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-blue-700 transition-colors">
                      Shop Collection
                    </button>
                  </div>
                </motion.div>

              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-32 text-center">
              <SectionTitle theme={theme}>Let's Connect</SectionTitle>
              <div className="max-w-4xl mx-auto glass p-12 md:p-20 rounded-[4rem]">
                <h3 className="text-4xl md:text-6xl font-playfair font-bold mb-8">
                  Have a project in mind?<br/>
                  <span className="text-[#FFB4DA]">Let's talk!</span>
                </h3>
                <div className="flex flex-wrap justify-center gap-6 mt-12">
                  <a 
                    href="mailto:vanshika@uid.com" 
                    className="flex items-center gap-3 px-8 py-4 bg-[#FFB4DA] text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
                  >
                    <Mail size={20} /> Say Hello
                  </a>
                  <a 
                    href="#" 
                    className="flex items-center gap-3 px-8 py-4 glass rounded-full font-bold hover:scale-105 transition-transform shadow-lg border-2 border-[#FFB4DA]/20"
                  >
                    <Instagram size={20} /> Follow Me
                  </a>
                </div>
                <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 font-mono">
                  <p>© 2024 Vanshika Taneja — Ahmedabad / Delhi</p>
                  <div className="flex gap-8">
                    <a href="#" className="hover:text-[#FFB4DA]">Resume</a>
                    <a href="#" className="hover:text-[#FFB4DA]">LinkedIn</a>
                    <a href="#" className="hover:text-[#FFB4DA]">Behance</a>
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* Floating Action Button for Scroll Top */}
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 rounded-full glass flex items-center justify-center shadow-xl z-50 hover:bg-[#FFB4DA] hover:text-white transition-all"
          >
            ↑
          </motion.button>
        </>
      )}
    </div>
  );
}
