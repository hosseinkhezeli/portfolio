import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Artistic Section Divider */}
      <div className="h-24 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 flex items-center justify-center">
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 rounded-full"></div>
      </div>
      
      <Projects />
      
      {/* Artistic Section Divider */}
      <div className="h-24 bg-gradient-to-r from-purple-500/10 via-emerald-500/10 to-blue-500/10 flex items-center justify-center transform rotate-180">
        <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-emerald-500 to-blue-500 rounded-full"></div>
      </div>
      
      <Experience />
      
      {/* Artistic Section Divider */}
      <div className="h-24 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 flex items-center justify-center">
        <div className="w-32 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-full"></div>
      </div>
      
      <Skills />
      
      {/* Artistic Section Divider */}
      <div className="h-24 bg-gradient-to-r from-blue-500/10 via-emerald-500/10 to-purple-500/10 flex items-center justify-center transform rotate-180">
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500 rounded-full"></div>
      </div>
      
      <Education />
      
      {/* Artistic Section Divider */}
      <div className="h-24 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-emerald-500/10 flex items-center justify-center">
        <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500 rounded-full"></div>
      </div>
      
      <Contact />
      <Footer />
    </main>
  );
}