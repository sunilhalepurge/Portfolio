import ScrollyCanvas from "@/components/ScrollyCanvas";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";

export default function Home() {
  return (
    <main className="relative bg-[#121212] min-h-screen">
      {/* Sleek Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 py-5 md:px-16 flex justify-between items-center bg-gradient-to-b from-[#121212]/90 to-transparent backdrop-blur-[2px] transition-all duration-300">
        <a 
          href="#" 
          className="text-lg font-bold tracking-widest text-white hover:text-[#a78bfa] transition-colors"
        >
          SH.
        </a>
        
        {/* Navigation Links with custom colored highlights and glows */}
        <nav className="hidden md:flex items-center gap-10 text-[10px] font-mono tracking-[0.2em]">
          <a 
            href="#" 
            className="text-[#60a5fa] hover:text-white hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.6)] transition-all duration-300"
          >
            INDEX
          </a>
          <a 
            href="#expertise" 
            className="text-[#c084fc] hover:text-white hover:drop-shadow-[0_0_8px_rgba(192,132,252,0.6)] transition-all duration-300"
          >
            EXPERTISE
          </a>
          <a 
            href="#work" 
            className="text-[#a78bfa] hover:text-white hover:drop-shadow-[0_0_8px_rgba(167,139,250,0.6)] transition-all duration-300"
          >
            PROJECTS
          </a>
        </nav>

        {/* CTA Button */}
        <a 
          href="/resume.pdf" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs md:text-[13px] font-mono tracking-[0.2em] px-6 py-2.5 rounded-full border border-[#60a5fa]/40 bg-[#60a5fa]/10 text-white font-bold shadow-[0_0_12px_rgba(96,165,250,0.2)] hover:bg-[#60a5fa]/20 hover:border-[#a78bfa]/80 hover:shadow-[0_0_20px_rgba(167,139,250,0.5)] transition-all duration-300 uppercase"
        >
          RESUME
        </a>
      </header>

      {/* Canvas Scrollytelling Component */}
      <ScrollyCanvas />

      {/* Core Technical Expertise */}
      <div id="expertise">
        <Skills />
      </div>

      {/* Projects Showcase Container */}
      <div id="work">
        <Projects />
      </div>

      {/* Professional Experience */}
      <div>
        <Experience />
      </div>

      {/* Career Journey */}
      <div>
        <Education />
      </div>

      {/* Certifications & Achievements, ending quote and global footer */}
      <div>
        <Certifications />
      </div>
    </main>
  );
}
