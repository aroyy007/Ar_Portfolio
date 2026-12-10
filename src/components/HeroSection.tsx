import { useEffect, useRef, useState, useMemo } from "react";
import { useIsMobile } from "../hooks/use-mobile";
import cv from "./Arijit_Roy.pdf";
import portrait from "../assets/arijit-hero.webp";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [assembled, setAssembled] = useState(false);
  const [loadPhase, setLoadPhase] = useState(0);
  const isMobile = useIsMobile();

  const headlineText1 = "FULL STACK";
  const headlineText2 = "DEVELOPER";

  // Generate random offsets for each character
  const charOffsets = useMemo(() => {
    const all = (headlineText1 + headlineText2).split("");
    return all.map(() => ({
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200,
    }));
  }, []);

  // Wait for the boot screen (index.html) so loader -> headline is one sequence.
  const [ready, setReady] = useState(
    () => document.documentElement.getAttribute("data-boot") !== "run"
  );
  useEffect(() => {
    if (ready) return;
    const onDone = () => setReady(true);
    window.addEventListener("boot:done", onDone);
    return () => window.removeEventListener("boot:done", onDone);
  }, [ready]);

  // Page load sequence
  useEffect(() => {
    if (!ready) return;
    const timers = [
      setTimeout(() => setLoadPhase(1), 0),
      setTimeout(() => setLoadPhase(2), 300),
      setTimeout(() => setAssembled(true), 600),
      setTimeout(() => setLoadPhase(3), 1500),
      setTimeout(() => setLoadPhase(4), 2400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [ready]);

  const renderChars = (text: string, startIndex: number) => {
    return text.split("").map((char, i) => {
      const globalIndex = startIndex + i;
      const offset = charOffsets[globalIndex];
      return (
        <span
          key={globalIndex}
          className="char-wrapper inline-block"
          style={
            {
              "--char-x": `${offset.x}px`,
              "--char-y": `${offset.y}px`,
              transitionDelay: `${globalIndex * 80}ms`,
            } as React.CSSProperties
          }
          ref={(el) => {
            if (el && assembled) {
              requestAnimationFrame(() => el.classList.add("assembled"));
            }
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      );
    });
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const showFrom = (phase: number) => (loadPhase >= phase ? "is-in" : "");

  return (
    <section id="hero" ref={sectionRef} className="cb-hero">
      <div className="cb-hero-dots" aria-hidden="true" />

      <div className="cb-hero-grid">
        <div className="cb-copy">
          <div className={`cb-status ${showFrom(2)}`}>
            <span className="cb-status-light" />
            <span>SYSTEM STATUS: ONLINE</span>
          </div>

          <h1 className="cb-title" aria-label="Full Stack Developer">
            <span className="block" aria-hidden="true">{renderChars(headlineText1, 0)}</span>
            <span
              className="block cb-title-outline"
              aria-hidden="true"
              style={{ WebkitTextStroke: isMobile ? "2px #111" : "3px #111" }}
            >
              {renderChars(headlineText2, headlineText1.length)}
            </span>
          </h1>

          <div className={`cb-summary ${showFrom(3)}`}>
            I build real-world, impactful tech solutions with AI. <br />
            <b>React • Node.js • Python • ML &amp; AI</b>
          </div>

          <div className={`cb-actions ${showFrom(4)}`}>
            <button onClick={scrollToProjects} data-magnetic className="cb-btn cb-btn-dark neo-hover">
              VIEW DATABASE
            </button>
            <a href={cv} download data-magnetic className="cb-btn cb-btn-light neo-hover">
              <i className="ri-download-line" aria-hidden="true"></i> DOWNLOAD CV
            </a>
          </div>
        </div>

        <figure className={`cb-panel ${showFrom(3)}`}>
          <div className="cb-frame">
            <img src={portrait} alt="Illustrated portrait of Arijit Roy, smiling, wearing glasses and a suit" className="cb-img" />
            <span className="cb-halftone" aria-hidden="true" />
            <span className="cb-scan" aria-hidden="true" />
            <span className="cb-corner cb-tl" aria-hidden="true" />
            <span className="cb-corner cb-tr" aria-hidden="true" />
            <span className="cb-corner cb-bl" aria-hidden="true" />
            <span className="cb-corner cb-br" aria-hidden="true" />
          </div>
          <span className="cb-tag cb-tag-a">ICPC REGIONALIST 2024</span>
          <span className="cb-tag cb-tag-b">AI BUILDER</span>
          <span className="cb-tag cb-tag-c">HACKATHON FINALIST</span>
          <figcaption className="cb-bubble">Hi, I&apos;m Arijit.</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default HeroSection;