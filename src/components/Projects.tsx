import { useEffect, useRef, useCallback } from "react";
import AcademiaConnect from "./AcademiaConnect.png";
import FloodGuard from "./FloodGuard.png";
import AirQuality from "./AirQuality.png";
import mlstudybuddy from "./mlstudybuddy.jpeg";

interface Project {
  id: number;
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  image: string;
  hoverColor: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "ML Study Buddy",
    description:
      "ML Study Buddy is a Retrieval-Augmented Generation (RAG) system designed to help students master machine learning concepts.",
    highlights: ["Retrieval-augmented generation", "Machine learning study support", "LLM-powered learning"],
    tech: ["RAG", "Python", "LLM", "PyTorch", "HuggingFace"],
    githubUrl: "https://github.com/aroyy007/ML_Study_Buddy",
    image: mlstudybuddy,
    hoverColor: "group-hover:text-neo-orange",
    featured: true,
  },
  {
    id: 2,
    title: "Air Quality Monitor",
    description:
      "Full-stack IoT + AI solution for real-time AQI tracking and prediction using Arduino sensors, Node.js, and HuggingFace ML models.",
    highlights: ["Sensor-based AQI tracking", "Real-time readings", "Air-quality prediction"],
    tech: ["Arduino", "Node.js", "React", "MongoDB", "HuggingFace"],
    githubUrl: "https://github.com/aroyy007/Air_Quality_Monitoring",
    image: AirQuality,
    hoverColor: "group-hover:text-neo-red",
  },
  {
    id: 3,
    title: "AcademiaConnect",
    description:
      "A comprehensive academic collaboration platform for students and faculty to share resources, manage courses, and communicate.",
    highlights: ["Resource sharing", "Course management", "Student and faculty communication"],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/aroyy007/AcademiaConnect",
    image: AcademiaConnect,
    hoverColor: "group-hover:text-neo-blue",
  },
  {
    id: 4,
    title: "FloodGuard Aid",
    description:
      "Emergency response platform for flood-affected areas with real-time mapping, resource coordination, and volunteer management.",
    highlights: ["Real-time flood mapping", "Resource coordination", "Volunteer management"],
    tech: ["React", "Firebase", "Google Maps API", "Tailwind"],
    githubUrl: "https://github.com/aroyy007/FloodGuard_Aid_Network",
    image: FloodGuard,
    hoverColor: "group-hover:text-neo-pink",
  },
];


interface RecentBuild {
  title: string;
  note: string;
  tech: string[];
  repo: string;
  live?: string;
}

// Newer GitHub repos (checked against github.com/aroyy007 on 2026-12-11).
const recentBuilds: RecentBuild[] = [
  {
    title: "FieldShift BD",
    note: "NASA farm data in a farmer's own language. A Bangla and English helper that suggests what to grow next, and when.",
    tech: ["Python", "NASA data"],
    repo: "https://github.com/aroyy007/FieldShiftBD",
    live: "https://field-shift-bd.vercel.app",
  },
  {
    title: "SafeHer",
    note: "Bengali voice-activated women's safety web app for Bangladesh. Alerts trusted contacts and shares live location, no install.",
    tech: ["React 19", "FastAPI", "Mapbox"],
    repo: "https://github.com/aroyy007/SafeHer",
  },
  {
    title: "ai-writing-signs",
    note: "Claude skill plus a Python scanner that finds and fixes signs of unedited AI writing in drafts.",
    tech: ["Python", "Claude skill"],
    repo: "https://github.com/aroyy007/ai-writing-signs",
  },
];

// 3D Tilt Card Component
const TiltCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(600px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-transform duration-200 ease-out ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
};

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 bg-neo-yellow border-t-4 border-black px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2
          className="text-5xl md:text-7xl lg:text-9xl font-black mb-16 uppercase tracking-tighter text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)]"
          style={{ WebkitTextStroke: "3px black" }}
        >
          Selected Works
        </h2>

        {/* Featured Project — full width */}
        {featuredProject && (
          <div className="reveal mb-12">
            <TiltCard className="group">
              <article className="comic-card bg-white border-4 border-black shadow-hard overflow-hidden">
                <span className="comic-burst" aria-hidden="true">OPEN FILE!</span>
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Image */}
                  <div className="relative aspect-video md:aspect-auto overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-black">
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <span className="absolute top-3 left-3 bg-neo-green text-black px-3 py-1 font-mono text-xs font-bold border-2 border-black shadow-hard-sm">
                      FEATURED
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <h3
                      className={`text-3xl md:text-4xl font-black uppercase mb-4 transition-colors glitch-hover ${featuredProject.hoverColor}`}
                    >
                      {featuredProject.title}
                    </h3>
                    <p className="font-mono text-sm mb-6 leading-relaxed">
                      {featuredProject.description}
                    </p>
                    <div className="mb-6 border-l-4 border-neo-yellow pl-4">
                      <h4 className="font-mono text-[10px] font-black tracking-widest mb-2">
                        KEY FEATURES
                      </h4>
                      <ul className="space-y-1.5">
                        {featuredProject.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2 font-mono text-xs leading-relaxed">
                            <span className="bg-neo-yellow border border-black px-1 font-black leading-4" aria-hidden="true">+</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex gap-2 font-mono text-xs font-bold flex-wrap mb-8">
                      {featuredProject.tech.map((t) => (
                        <span key={t} className="neo-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-magnetic
                      className="inline-flex items-center gap-2 w-fit bg-neo-green border-2 border-black px-4 py-2 font-bold shadow-hard-sm neo-hover"
                    >
                      View Project <i className="ri-arrow-right-up-line"></i>
                    </a>
                  </div>
                </div>
              </article>
            </TiltCard>
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherProjects.map((project, index) => (
            <div
              key={project.id}
              className="reveal ag-float"
              style={
                { "--float-delay": `${index * 0.5}s` } as React.CSSProperties
              }
            >
              <TiltCard className="group h-full">
                <article className="comic-card bg-white border-4 border-black shadow-hard overflow-hidden h-full flex flex-col relative">
                  <span className="comic-burst" aria-hidden="true">OPEN FILE!</span>
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden border-b-4 border-black">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                  </div>

                  {/* Project details stay visible on touch and desktop */}
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="font-mono text-[10px] font-bold tracking-widest text-gray-500 mb-2">
                      PROJECT / {String(project.id).padStart(2, "0")}
                    </p>
                    <h3
                      className={`text-xl md:text-2xl font-black uppercase mb-2 transition-colors glitch-hover ${project.hoverColor}`}
                    >
                      {project.title}
                    </h3>

                    <p className="font-mono text-xs leading-relaxed text-gray-700">
                      {project.description}
                    </p>

                    <div className="mt-4 border-t-2 border-black/10 pt-3">
                      <h4 className="font-mono text-[10px] font-black tracking-widest mb-2">
                        KEY FEATURES
                      </h4>
                      <ul className="space-y-1.5">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2 font-mono text-xs leading-relaxed">
                            <span className="bg-neo-yellow border border-black px-1 font-black leading-4" aria-hidden="true">+</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-2 font-mono text-xs font-bold flex-wrap mt-auto pt-4">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="neo-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-magnetic
                      className="mt-5 min-h-11 inline-flex items-center justify-center gap-2 bg-neo-green border-2 border-black px-4 py-2 font-bold shadow-hard-sm neo-hover"
                    >
                      View repository <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>


        {/* Recent builds */}
        <div className="mt-20 reveal">
          <h3 className="font-black uppercase text-3xl md:text-4xl tracking-tighter mb-8">
            Recent builds
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentBuilds.map((b) => (
              <li key={b.title} className="group">
                <article className="comic-card h-full flex flex-col bg-white border-4 border-black shadow-hard-sm p-5">
                  <h4 className="font-black uppercase text-xl mb-2">{b.title}</h4>
                  <p className="font-mono text-xs leading-relaxed text-gray-700 mb-4">{b.note}</p>
                  <div className="flex gap-2 flex-wrap mb-5 mt-auto">
                    {b.tech.map((t) => (
                      <span key={t} className="neo-tag">{t}</span>
                    ))}
                  </div>
                  <div className="flex gap-3 flex-wrap font-mono text-xs font-bold">
                    <a
                      href={b.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 inline-flex items-center gap-1 bg-neo-green border-2 border-black px-3 shadow-hard-sm neo-hover"
                    >
                      Repository <span aria-hidden="true">↗</span>
                    </a>
                    {b.live && (
                      <a
                        href={b.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-11 inline-flex items-center gap-1 bg-white border-2 border-black px-3 shadow-hard-sm neo-hover"
                      >
                        Live demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>

        {/* View All Button */}
        <div className="text-center mt-24">
          <a
            href="https://github.com/aroyy007?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
            className="inline-block bg-neo-black text-white px-8 md:px-12 py-4 md:py-5 font-bold font-mono text-lg md:text-xl hover:bg-neo-white hover:text-black border-4 border-black transition-all shadow-hard hover:shadow-none"
          >
            VIEW ALL REPOS ON GITHUB
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
