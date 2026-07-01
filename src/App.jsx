import { useEffect, useState } from 'react';
import Marquee from './components/Marquee';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const skills = [
  {
    title: 'Web Development',
    items: ['HTML5 / CSS3', 'JavaScript (ES6+)', 'React.js', 'Bootstrap / Tailwind', 'Next.js', 'Responsive Design'],
  },
  {
    title: 'AI & Automation',
    items: ['AI Chatbots', 'AI Agents', 'Generative AI Tools', 'AI Workflow Automation', 'AI Voice Agents (Learning)'],
  },
  {
    title: 'Tools & Workflow',
    items: ['Git & GitHub', 'Vercel', 'VS Code', 'API Integration', 'Client Communication', 'Freelance Delivery'],
  },
];

const projects = [
  {
    title: 'Executive Chauffeur Service',
    tag: 'Chauffeur Service · USA',
    description:
      'A premium chauffeur and executive transportation website designed for luxury travel. Built with a modern, elegant interface to provide a seamless booking experience while reflecting professionalism, reliability, and comfort.',
    image: '/img/project-1.png',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/RafayDev123/Executive-Chauffeur-Service-',
  },
  {
    title: 'Lumora Website',
    tag: 'Corporate Website · AUS',
    description:
      'A modern, responsive business website designed with a clean interface and smooth user experience. Built to showcase services, strengthen brand identity, and drive customer engagement.',
    image: '/img/project-3.png',
    stack: ['React', 'Tailwind CSS'],
    link: 'https://github.com/RafayDev123/Lumora',
  },
  {
    title: 'Saylani Dashboard',
    tag: 'Student Management · Pakistan',
    description:
      'A feature rich admin dashboard built with Firebase, offering secure authentication, real-time data management, and a responsive UI for efficient workflow management.',
    image: '/img/project-2.png',
    stack: ['HTML', 'Bootstrap'],
    link: 'https://github.com/RafayDev123/Saylani-DashBoard',
  },
];

const services = [
  {
    num: '01',
    title: 'Website Design & Development',
    description:
      'Clean, responsive websites built with HTML, CSS, JavaScript, and React—designed around your brand and deployed quickly on GitHub and Github.',
  },
  {
    num: '02',
    title: 'AI Tools & Chatbot Integration',
    description:
      'Chatbots and AI-powered automation that handle customer queries, capture leads, and save your team valuable time.',
  },
  {
    num: '03',
    title: 'Rapid Delivery via Vibe Coding',
    description:
      'Using modern AI assisted development to build and ship high-quality products quickly without compromising on quality.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const dot = document.getElementById('cursorDot');
    const isDesktop = window.matchMedia('(min-width: 981px)').matches;

    if (!dot || !isDesktop) return;

    const handleMove = (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };

    const handleEnter = () => {
      dot.style.width = '22px';
      dot.style.height = '22px';
    };

    const handleLeave = () => {
      dot.style.width = '9px';
      dot.style.height = '9px';
    };

    window.addEventListener('mousemove', handleMove);
    document.querySelectorAll('a, button, .project-shot').forEach((el) => {
      el.addEventListener('mouseenter', handleEnter);
      el.addEventListener('mouseleave', handleLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.querySelectorAll('a, button, .project-shot').forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter);
        el.removeEventListener('mouseleave', handleLeave);
      });
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-white text-ink font-sans">
      <div id="cursorDot" className="fixed left-0 top-0 z-[999] hidden h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink mix-blend-difference pointer-events-none lg:block" />

      <Marquee />
      <Navigation
        navLinks={navLinks}
        menuOpen={menuOpen}
        onToggle={() => setMenuOpen((prev) => !prev)}
        onLinkClick={() => setMenuOpen(false)}
      />
      <HeroSection />
      <AboutSection />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} />
      <ServicesSection services={services} />
      <ContactSection />
    </div>
  );
}

export default App;
