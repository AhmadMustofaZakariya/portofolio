/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PROJECTS, SKILL_CATEGORIES } from './data';
// @ts-ignore
import avatarImg from './assets/images/avatar.png';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  ExternalLink,
  ClipboardCopy,
  Check
} from 'lucide-react';

export default function App() {
  // Track expansion state of each project card individually
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({
    'ecommerce-customer-behavior': true, // Keep first expanded by default for editorial showmanship
  });

  // Track simple contact form submissions
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Copy status for clipboard email
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Toggle expanded state of a project card
  const toggleProject = (projectId: string) => {
    setExpandedProjects(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  // Copy email to clipboard helper
  const handleCopyEmail = () => {
    navigator.clipboard.writeText('a.mustofazakariya@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setContactForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 6000);
    }, 1200);
  };

  return (
    <div className="min-h-screen text-[#E5E5E5] bg-[#111111]">
      
      {/* 1. PERSISTENT NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-[#111111]/90 backdrop-blur-md border-b border-[#222222]">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo brand (AMZ styled box) */}
          <a href="#hero" className="flex items-center gap-3 group transition-all">
            <div className="h-10 w-10 bg-white font-serif text-black hover:bg-neutral-200 transition-colors flex items-center justify-center font-bold text-sm tracking-widest rounded-sm shadow-xs animate-pulse">
              AMZ
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-base font-semibold block leading-tight text-white">
                A. Mustofa Zakariya
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-[#888888] block">
                Data Analyst / Semarang, ID
              </span>
            </div>
          </a>

          {/* Nav links */}
          <div className="flex items-center gap-6 sm:gap-8 font-mono text-[11px] sm:text-[12px] tracking-tight">
            <a href="#projects" className="text-[#888888] hover:text-white transition-colors">
              // PROJECTS
            </a>
            <a href="#skills" className="text-[#888888] hover:text-white transition-colors">
              // SKILLS
            </a>
            <a href="#contact" className="text-[#888888] hover:text-white transition-colors">
              // GET IN TOUCH
            </a>
          </div>

        </div>
      </nav>

      {/* 2. HERO FRAME */}
      <section id="hero" className="bg-[#111111] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1A1A1A] border border-[#222222] rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-mono text-[10px] text-[#888888] uppercase tracking-widest leading-none">
                  Available for Remote & Local Opportunities
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.05] tracking-tight">
                  Ahmad Mustofa Zakariya
                </h1>
                <p className="font-mono text-base sm:text-lg text-emerald-400 font-medium tracking-tight">
                  Data Analyst / Data Specialist
                </p>
              </div>

              <p className="font-sans text-[#E5E5E5] text-sm sm:text-base leading-relaxed max-w-2xl">
                Results-driven Data Analyst with hands-on experience in SQL, Python, Tableau, and ETL pipeline development. Skilled in exploratory data analysis, dashboard development, business analytics, and translating raw data into actionable insights that drive business decisions.
              </p>

              {/* Action Buttons & Contact Quicklinks */}
              <div className="pt-4 flex flex-wrap gap-4 items-center">
                <a 
                  href="#projects" 
                  className="bg-[#FFFFFF] hover:bg-[#E5E5E5] text-[#000000] px-6 py-3 text-xs font-mono font-medium tracking-wide uppercase transition-all flex items-center gap-2 rounded-sm"
                >
                  Explore Projects
                  <ArrowUpRight size={14} />
                </a>
                
                <a 
                  href="mailto:a.mustofazakariya@gmail.com" 
                  className="border border-[#444444] hover:border-[#FFFFFF] bg-transparent hover:bg-[#1A1A1A] text-[#E5E5E5] px-6 py-3 text-xs font-mono font-medium tracking-wide uppercase transition-all flex items-center gap-2 rounded-sm"
                >
                  <Mail size={14} />
                  Email Me
                </a>

                <div className="flex items-center gap-3 border-l border-[#222222] pl-4 py-1">
                  <a 
                    href="https://github.com/AhmadMustofaZakariya" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 text-[#888888] hover:text-white hover:bg-[#1A1A1A] transition-all rounded"
                    title="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/ahmad-mustofa-zakariya-051b1120b/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 text-[#888888] hover:text-white hover:bg-[#1A1A1A] transition-all rounded"
                    title="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>

              {/* Fast Facts */}
              <div className="pt-8 grid grid-cols-2 gap-6 text-left border-t border-[#222222] max-w-xl">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] block">Location</span>
                  <span className="font-sans text-xs sm:text-sm font-medium text-[#E5E5E5] flex items-center gap-1 mt-0.5">
                    <MapPin size={12} className="text-[#888888]" />
                    Semarang, Indonesia
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888] block">Primary Stack</span>
                  <span className="font-sans text-xs sm:text-sm font-medium text-[#E5E5E5] block mt-0.5">
                    SQL / Python & Pandas
                  </span>
                </div>
              </div>

            </div>

            {/* Right Initials Icon Block (4 columns) */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative">
                {/* Visual architectural box acting as stylized avatar replaced with the image */}
                <img
                  src={avatarImg}
                  alt="Ahmad Mustofa Zakariya"
                  referrerPolicy="no-referrer"
                  className="w-[160px] h-[160px] rounded-xl object-cover object-top shadow-md border-4 border-[#1A1A1A] ring-1 ring-[#222222]"
                />

                {/* Subtle graphic drop path behind */}
                <div className="absolute -bottom-2 -right-2 w-[160px] h-[160px] border-2 border-[#222222] rounded-xl -z-10" />
              </div>
            </div>

          </div>

          {/* Stats Bar */}
          <div className="mt-16 bg-[#1A1A1A] border border-[#222222] p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 md:gap-x-0 text-left rounded-sm">
            <div className="space-y-1 pr-4">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-white block">2 YRS</span>
              <span className="font-mono text-[10px] text-[#888888] uppercase tracking-widest block font-medium leading-tight">FRONTLINE EXPERIENCE</span>
            </div>
            <div className="border-l border-[#222222] pl-6 md:pl-8 space-y-1 pr-4">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-white block">4</span>
              <span className="font-mono text-[10px] text-[#888888] uppercase tracking-widest block font-medium leading-tight">PROJECTS BUILT</span>
            </div>
            <div className="md:border-l md:border-[#222222] md:pl-8 space-y-1 pr-4">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-white block">A (94%)</span>
              <span className="font-mono text-[10px] text-[#888888] uppercase tracking-widest block font-medium leading-tight">BOOTCAMP GRADE</span>
            </div>
            <div className="border-l md:border-[#222222] border-[#222222] pl-6 md:pl-8 space-y-1 pr-4">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-white block">OPEN</span>
              <span className="font-mono text-[10px] text-[#888888] uppercase tracking-widest block font-medium leading-tight">TO FULL-TIME ROLES</span>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-16 sm:py-24 bg-[#111111] border-t border-[#222222]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-3xl space-y-6">
            <span className="font-mono text-[11px] text-[#888888] uppercase tracking-widest block font-medium">
              // A BIT ABOUT ME
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              I didn't start in data. But data was always around me.
            </h2>
            <div className="font-sans text-[#E5E5E5] text-sm sm:text-base leading-relaxed space-y-5">
              <p>
                My interest started with curiosity about AI — how neural networks work, how machines learn. With bills to pay, I took a detour into customer service instead, spending two years handling 100+ daily interactions. KPIs, performance charts, complaint trends — I saw these things every day, and somewhere along the way I realized I wanted to be the one actually making sense of them, not just looking at them.
              </p>
              <p>
                That realization pushed me to go all in. I resigned, joined an intensive 16-week bootcamp at Hacktiv8, and finished with a final grade of A — building four end-to-end projects covering ETL pipelines, machine learning, and business analytics along the way.
              </p>
              <p>
                I'm now looking for a full-time role as a Data Analyst or Data Scientist, remote or on-site. I bring real business context from two years on the frontline, genuine curiosity about what the numbers mean, and the technical skills to find out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CURATED PERSONAL PROJECTS */}
      <section id="projects" className="py-20 sm:py-24 bg-[#111111]">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          
          {/* Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#222222] pb-6">
            <div className="space-y-1">
              <span className="font-mono text-[11px] text-[#888888] uppercase tracking-widest block font-medium">// FOCUS PORTFOLIO</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Featured Personal Projects
              </h2>
            </div>
            <p className="font-mono text-xs text-[#888888] font-normal">
              Click any project card to expand highlights and full metric breakdowns.
            </p>
          </div>

          {/* Interactive Responsive Project Feed */}
          <div className="space-y-6">
            {PROJECTS.map((project, index) => {
              const isExpanded = !!expandedProjects[project.id];
              return (
                <div 
                  key={project.id}
                  className={`bg-[#1A1A1A] border transition-all duration-300 rounded-sm ${
                    isExpanded 
                      ? 'border-white/40 shadow-md ring-1 ring-white/5' 
                      : 'border-[#222222]/80 hover:border-[#444444] shadow-xs'
                  }`}
                >
                  
                  {/* Card Header (Always Visible & Interactive) */}
                  <div 
                    onClick={() => toggleProject(project.id)}
                    className="p-6 sm:p-8 flex items-start justify-between gap-4 cursor-pointer select-none"
                    id={`project-hdr-${project.id}`}
                  >
                    <div className="space-y-3 flex-1">
                      
                      {/* Meta context line */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#888888] block font-medium">
                          PROJECT 0{index + 1}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#333333]"></span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#888888] font-semibold block">
                          {project.category}
                        </span>
                        {project.status && (
                          <>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#333333]"></span>
                            <span className="font-mono text-[10px] uppercase tracking-wider bg-amber-950/30 text-amber-400 border border-amber-900/40 px-2 py-0.5 rounded font-medium">
                              {project.status}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Display title */}
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight transition-colors group-hover:text-emerald-400">
                        {project.title}
                      </h3>

                      {/* Short Description */}
                      <p className="font-sans text-[#E5E5E5] text-sm max-w-3xl leading-relaxed">
                        {project.description}
                      </p>

                      {/* Static quick tags preview (shown always) */}
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {project.tags.slice(0, 5).map(tag => (
                          <span key={tag} className="font-mono text-[10px] bg-transparent text-[#888888] px-2 py-0.5 rounded-sm border border-[#333333]">
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 5 && (
                          <span className="font-mono text-[10px] text-[#888888] px-1 py-0.5 bg-transparent font-medium">
                            +{project.tags.length - 5} more
                          </span>
                        )}
                      </div>

                    </div>

                    {/* Toggle State Indicator */}
                    <div className="p-1.5 border border-[#222222] hover:border-[#444444] hover:bg-[#222222]/50 rounded-sm text-neutral-400 transition-colors shrink-0">
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>

                  </div>

                  {/* Expansion Area containing Highlights, Metrics, and Codes */}
                  {isExpanded && (
                    <div className="border-t border-[#222222] bg-[#1A1A1A] p-6 sm:p-8 space-y-6">
                      
                      {/* Metric Slab (3-column layout) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {project.metrics.map((metric, mIndex) => (
                          <div 
                            key={mIndex} 
                            className="bg-[#111111] border border-[#222222] p-4 rounded-sm flex flex-col justify-between"
                          >
                            <span className="font-mono text-[9px] uppercase tracking-wider text-[#888888] block mb-1">
                              {metric.label}
                            </span>
                            <span className="font-serif text-2xl font-bold text-white block">
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Project Highlights (Core technical achievements) */}
                      <div className="space-y-3 pt-2">
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#E5E5E5] font-semibold flex items-center gap-2">
                          <Code2 size={13} className="text-emerald-400" />
                          Key Accomplishments & Implementations
                        </h4>
                        
                        <ul className="space-y-2.5">
                          {project.highlights.map((highlight, hIndex) => (
                            <li key={hIndex} className="flex gap-3 text-sm text-[#E5E5E5] leading-relaxed items-start">
                              <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                              <span className="select-text">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Complete tags catalog */}
                      <div className="space-y-2 pt-2">
                        <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#888888] font-semibold">
                          Complete Technologies Deployed
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map(tag => (
                            <span key={tag} className="font-mono text-[10px] bg-transparent border border-[#333333] text-[#888888] px-2.5 py-0.5 rounded-sm">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Code Trigger Button */}
                      {project.github && (
                        <div className="pt-4 border-t border-[#222222] flex justify-end">
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#E5E5E5] text-[#000000] font-mono text-[11px] px-4.5 py-2 rounded-sm transition-all uppercase tracking-wider"
                          >
                            <span>Browse Source Code</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      )}

                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. PROFESSIONAL SKILLS MATRIX */}
      <section id="skills" className="py-20 sm:py-24 bg-[#111111] border-b border-[#222222]">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          
          {/* Header lockup */}
          <div className="space-y-1 block border-b border-[#222222] pb-5">
            <span className="font-mono text-[11px] text-[#888888] uppercase tracking-widest block font-medium">// TECHNICAL MATRIX</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Skills & Technologies
            </h2>
            <p className="font-sans text-[#E5E5E5] text-xs sm:text-sm max-w-2xl">
              Professional competencies organized by data pipeline stages and analytical domains.
            </p>
          </div>

          {/* 2-Column Responsive Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SKILL_CATEGORIES.map((category) => (
              <div 
                key={category.name}
                className="bg-[#1A1A1A] border border-[#222222] p-6 rounded-sm hover:border-[#333333] transition-all space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#222222] pb-3">
                  <h3 className="font-serif text-lg font-bold text-white">
                    {category.name}
                  </h3>
                  <span className="font-mono text-[9px] uppercase tracking-wider bg-[#222222] text-[#888888] px-2.5 py-0.5 rounded-full font-medium">
                    {category.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="font-mono text-xs bg-transparent border border-[#333333] text-[#888888] px-3 py-1 rounded-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. CONTACT FORM SECTION */}
      <section id="contact" className="py-20 sm:py-24 bg-[#111111]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Handshake sidebar details (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[11px] text-[#888888] uppercase tracking-widest block font-medium">// GET IN TOUCH</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                Initiate a Conversation
              </h2>
            </div>
            
            <p className="font-sans text-[#E5E5E5] text-sm leading-relaxed select-text">
              Reach out to discuss analytics projects, job opportunities, database optimizations, dashboard deployments, or general analytical discussions.
            </p>

            {/* Structured interactive contact rows */}
            <div className="space-y-3.5 pt-6 border-t border-[#222222] font-mono text-[11px] text-[#E5E5E5]">
              
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-[#888888] shrink-0" />
                <span className="select-text">Semarang, Central Java, Indonesia</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={15} className="text-[#888888] shrink-0" />
                <a href="tel:+6288215792350" className="hover:text-emerald-400 transition-colors select-text">+62 882-1579-2350</a>
              </div>

              <div className="flex items-center gap-3 group relative">
                <Mail size={15} className="text-[#888888] shrink-0" />
                <a href="mailto:a.mustofazakariya@gmail.com" className="hover:text-emerald-400 transition-colors select-text">
                  a.mustofazakariya@gmail.com
                </a>
                <button 
                  onClick={handleCopyEmail}
                  className="ml-2 p-1 border border-[#222222] rounded-sm hover:border-[#444444] bg-[#1A1A1A] transition-all text-[#888888]"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check size={10} className="text-emerald-400" /> : <ClipboardCopy size={10} />}
                </button>
                {copiedEmail && (
                  <span className="absolute -top-7 left-24 bg-white text-black font-mono text-[8px] px-2 py-0.5 rounded uppercase tracking-wider">
                    copied!
                  </span>
                )}
              </div>

            </div>

            {/* Live Portfolio context badge */}
            <div className="bg-[#1A1A1A] p-4 rounded border border-[#222222] font-mono text-[10px] text-[#888888] space-y-1">
              <span className="block text-emerald-400 font-semibold uppercase tracking-wider">● LIVE PORTFOLIO REFERENCE:</span>
              <span className="block text-[#E5E5E5] font-medium select-text break-all">
                https://ahmad-mustofa-zakariya-portfolio.vercel.app
              </span>
              <span className="block opacity-65 pt-1 uppercase text-[8px]">
                (Link active post-Vercel setup)
              </span>
            </div>

          </div>

          {/* Clean minimal Form (7 columns) */}
          <div className="lg:col-span-7">
            <form onSubmit={handleContactSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full name input */}
                <div className="space-y-1 text-left">
                  <label htmlFor="form-username" className="text-[10px] font-mono text-[#888888] uppercase tracking-wider block">Your Name *</label>
                  <input 
                    type="text"
                    id="form-username"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Ex: Alexander"
                    className="w-full bg-[#1A1A1A] text-sm text-[#E5E5E5] p-3 border border-[#222222] focus:border-white focus:outline-none transition-colors placeholder-neutral-600 font-sans"
                  />
                </div>

                {/* Email address input */}
                <div className="space-y-1 text-left">
                  <label htmlFor="form-emailaddress" className="text-[10px] font-mono text-[#888888] uppercase tracking-wider block">Email Address *</label>
                  <input 
                    type="type"
                    id="form-emailaddress"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Ex: alex@domain.com"
                    className="w-full bg-[#1A1A1A] text-sm text-[#E5E5E5] p-3 border border-[#222222] focus:border-white focus:outline-none transition-colors placeholder-neutral-600 font-sans"
                  />
                </div>

              </div>

              {/* Message field */}
              <div className="space-y-1 text-left">
                <label htmlFor="form-usermessage" className="text-[10px] font-mono text-[#888888] uppercase tracking-wider block">Message / Inquiry Details *</label>
                <textarea 
                  id="form-usermessage"
                  required
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell us what analysis goals, pipelines or insights you desire to build..."
                  className="w-full bg-[#1A1A1A] text-sm text-[#E5E5E5] p-3 border border-[#222222] focus:border-white focus:outline-none transition-colors placeholder-neutral-600 font-sans resize-none"
                />
              </div>

              {/* Submit trigger button */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[9px] font-mono text-[#888888] uppercase tracking-wide">
                  * Form delivers response asynchronously
                </span>
                
                <button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className="bg-[#FFFFFF] hover:bg-[#E5E5E5] disabled:opacity-50 text-[#000000] font-mono text-[11px] uppercase tracking-wide px-7 py-3 rounded-sm transition-all flex items-center justify-center gap-2 select-none cursor-pointer w-full sm:w-auto"
                  id="btn-contact-submit"
                >
                  {isSubmitting ? 'Transmitting Data...' : submitSuccess ? 'Inquiry Submitted' : 'Transmit Inquiry'}
                  <ArrowUpRight size={13} />
                </button>
              </div>

              {/* Form submit success confirmation banner */}
              {submitSuccess && (
                <div className="p-4 border border-emerald-900/50 bg-emerald-950/20 rounded-sm flex items-start gap-3" id="form-success-alert">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs font-mono text-[#E5E5E5]">
                    <strong className="text-emerald-400 block mb-0.5">Thank you, Ahmad Mustofa Zakariya has received your transmission!</strong>
                    Your message was compiled successfully. He will target a response within 24-48 business hours.
                  </div>
                </div>
              )}

            </form>
          </div>

        </div>
      </section>

      {/* 6. MINIMAL INK FOOTER */}
      <footer className="bg-[#0A0A0A] text-[#E5E5E5] py-12 border-t border-[#222222]">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-[#222222]/60 pb-8">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-white font-serif text-black font-bold text-xs tracking-wider flex items-center justify-center rounded-sm">
                AMZ
              </div>
              <span className="font-serif text-md font-semibold text-white tracking-tight">
                Ahmad Mustofa Zakariya &bull; Data Analyst
              </span>
            </div>

            {/* Bottom quicklinks */}
            <div className="flex items-center gap-4 text-[11px] font-mono tracking-tight">
              <a 
                href="https://github.com/AhmadMustofaZakariya" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#888888] hover:text-white transition-colors"
              >
                GITHUB
              </a>
              <span className="text-[#222222]">/</span>
              <a 
                href="https://www.linkedin.com/in/ahmad-mustofa-zakariya-051b1120b/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[#888888] hover:text-white transition-colors"
              >
                LINKEDIN
              </a>
              <span className="text-[#222222]">/</span>
              <a 
                href="mailto:a.mustofazakariya@gmail.com" 
                className="text-[#888888] hover:text-white transition-colors"
              >
                EMAIL
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#888888]">
            <div>
              &copy; 2026 Ahmad Mustofa Zakariya. All rights reserved. Semarang, Indonesia.
            </div>
            <div className="flex gap-2">
              <span className="bg-[#1A1A1A] border border-[#222222] text-[#888888] px-2 py-0.5 rounded-sm">
                PROD PORTFOLIO
              </span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
