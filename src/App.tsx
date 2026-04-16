/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  Building2, 
  Cpu, 
  Layers, 
  Box, 
  PencilRuler, 
  Workflow, 
  ChevronRight, 
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Zap,
  Bot,
  Globe,
  Compass
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-arch-dark/80 backdrop-blur-xl border-b border-arch-line py-4" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm transition-transform group-hover:rotate-90 duration-500">
            <Building2 size={16} className="text-black" />
          </div>
          <span className="font-display font-medium text-xl tracking-tighter uppercase">Structura<span className="text-arch-muted">AI</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {["Vision", "Technology", "Case Studies", "Future"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(" ", "-")}`} 
              className="text-xs uppercase tracking-[0.2em] font-medium text-arch-muted hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="px-5 py-2.5 bg-white text-black text-xs uppercase font-bold tracking-widest rounded-full hover:bg-arch-muted hover:text-white transition-all duration-300">
          Connect
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="vision" className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden architectural-grid">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-arch-dark/0 via-arch-dark/40 to-arch-dark z-10" />
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ y: y1 }}
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Architectural Masterpiece"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-arch-muted">Redefining Space Through Intelligence</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.9] tracking-tight mb-8"
        >
          THE ART OF<br />
          <span className="text-arch-muted outline-text transition-all duration-700 hover:text-white">SYNTHETIC</span><br />
          ARCHITECTURE
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="max-w-2xl mx-auto text-arch-muted text-sm md:text-base leading-relaxed mb-12"
        >
          Exploring the symbiotic relationship between human creativity and algorithmic precision. 
          The future of our built environment is being written in code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <a href="#technology" className="group relative inline-flex items-center gap-4 px-8 py-4 border border-white/20 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative z-10 text-xs uppercase font-bold tracking-[0.2em] group-hover:text-black transition-colors duration-500">Explore Technology</span>
            <ChevronRight size={16} className="relative z-10 group-hover:text-black transition-colors duration-500 group-hover:translate-x-1 duration-300" />
          </a>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.5em] text-arch-muted font-bold">Scroll</span>
      </motion.div>
    </section>
  );
};

const SectionHeading = ({ number, title, subtitle }: { number: string, title: string, subtitle?: string }) => (
  <div className="mb-20">
    <div className="flex items-center gap-4 mb-4">
      <span className="font-mono text-xs text-arch-muted font-bold tracking-widest">{number}</span>
      <div className="h-[1px] flex-1 bg-arch-line" />
    </div>
    <h2 className="text-4xl md:text-6xl font-display font-medium mb-4">{title}</h2>
    {subtitle && <p className="text-arch-muted max-w-xl text-lg">{subtitle}</p>}
  </div>
);

const ParadigmShift = () => {
  return (
    <section id="technology" className="py-32 bg-arch-dark">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          number="01" 
          title="Digital Metamorphosis" 
          subtitle="AI is no longer a peripheral tool. It is becoming the core logic of architectural genesis."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            {[
              {
                icon: <Cpu size={24} />,
                title: "Generative Design",
                text: "Algorithms test thousands of iterations based on constraints like light, airflow, and structural integrity to find the mathematically perfect form."
              },
              {
                icon: <Workflow size={24} />,
                title: "Parametric Workflows",
                text: "Moving beyond static models to dynamic systems where every element is interconnected and responsive to environmental data."
              },
              {
                icon: <Layers size={24} />,
                title: "Robotic Fabrication",
                text: "Bridging the gap between bits and atoms through 3D printing and robotic assembly of complex, high-precision structures."
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="flex gap-6 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-arch-line flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:scale-110">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:translate-x-2 transition-transform duration-500">{item.title}</h3>
                  <p className="text-arch-muted leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square"
          >
            <div className="absolute inset-0 border border-arch-line rounded-2xl rotate-3" />
            <img 
              src="https://images.unsplash.com/photo-1545641203-7d072a14e3b2?q=80&w=2000&auto=format&fit=crop" 
              alt="Parametric Architecture" 
              className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 glass-panel p-6 rounded-xl max-w-xs transition-transform hover:-translate-y-2 duration-500">
              <span className="font-mono text-[10px] text-arch-muted block mb-2 font-bold tracking-widest uppercase">System Log 0.42</span>
              <p className="text-xs text-white/80 leading-relaxed font-mono">Form optimization triggered based on solar orientation. Structural efficiency increased by 34%.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ToolsSection = () => {
  const tools = [
    { name: "Rhino.Compute", desc: "Cloud-based geometric logic", icon: <Box /> },
    { name: "TestFit", desc: "Site feasibility automation", icon: <PencilRuler /> },
    { name: "Veras", desc: "AI-integrated visualization", icon: <Layers /> },
    { name: "Digital Twins", desc: "Real-time building simulation", icon: <Zap /> }
  ];

  return (
    <section className="py-32 border-y border-arch-line bg-arch-dark/50 overflow-hidden relative">
      <div className="absolute inset-0 architectural-grid opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <div className="max-w-md">
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-arch-muted mb-4 block underline underline-offset-8">Ecosystem</span>
            <h2 className="text-4xl font-display font-medium">The Intelligent Toolkit</h2>
          </div>
          <p className="text-arch-muted md:max-w-sm text-sm">A new generation of software designed to handle the complexity of the future.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 border border-arch-line rounded-2xl bg-arch-dark/40 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-sm border border-arch-line flex items-center justify-center mb-6 group-hover:border-white transition-colors">
                {tool.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{tool.name}</h3>
              <p className="text-xs text-arch-muted leading-relaxed">{tool.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                Learn more <ArrowRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CaseStudies = () => {
  const cases = [
    {
      title: "Vortex Tower",
      location: "Singapore",
      image: "https://images.unsplash.com/photo-1541888941259-792739460272?q=80&w=2070&auto=format&fit=crop",
      focus: "Wind Resistance Optimization",
      desc: "An AI-generated form that reduces mechanical load by channeling high-altitude wind paths through its porous core."
    },
    {
      title: "Mycelium Pavilion",
      location: "Oslo",
      image: "https://images.unsplash.com/photo-1518005020251-0eb5c1842971?q=80&w=2000&auto=format&fit=crop",
      focus: "Bio-Generative Construction",
      desc: "Grown using symbiotic AI models that predicted cellular growth patterns to create a self-healing structure."
    }
  ];

  return (
    <section id="case-studies" className="py-32 bg-arch-dark">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          number="02" 
          title="Living Specimens" 
          subtitle="Real-world applications of algorithmic architecture at scale."
        />

        <div className="space-y-32">
          {cases.map((cs, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className="w-full lg:w-3/5 relative overflow-hidden rounded-3xl group">
                <img 
                  src={cs.image} 
                  alt={cs.title} 
                  className="w-full aspect-[16/10] object-cover transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-arch-dark/80 to-transparent flex flex-col justify-end p-12">
                  <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/50 mb-2">{cs.location}</span>
                  <h3 className="text-3xl font-display text-white">{cs.title}</h3>
                </div>
              </div>
              <div className="w-full lg:w-2/5 p-4 lg:p-0">
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6 font-mono text-[10px] uppercase tracking-widest font-bold">
                  {cs.focus}
                </div>
                <p className="text-xl leading-relaxed text-arch-accent/90 mb-8 italic">{cs.desc}</p>
                <div className="flex gap-10">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-arch-muted block mb-1">Efficiency</span>
                    <span className="text-2xl font-display">+42%</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-arch-muted block mb-1">Waste Reduction</span>
                    <span className="text-2xl font-display">60%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ComparisonSection = () => {
  return (
    <section className="py-32 bg-white text-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading 
          number="03" 
          title="The Hard Truth" 
          subtitle="While AI offers unprecedented power, it brings a new set of ethical and practical challenges."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-neutral-200">
          <div className="bg-white p-12 lg:p-20">
            <h3 className="text-2xl font-display font-bold mb-10 text-arch-muted uppercase tracking-widest">The Benefits</h3>
            <ul className="space-y-8">
              {[
                "Radical performance and energy optimization",
                "Automated compliance and safety checking",
                "Mass customization without extra cost",
                "Reduction in human error and material waste"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap size={12} className="text-white" />
                  </div>
                  <span className="text-lg leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-12 lg:p-20">
            <h3 className="text-2xl font-display font-bold mb-10 text-arch-muted uppercase tracking-widest">The Challenges</h3>
            <ul className="space-y-8">
              {[
                "Loss of traditional human craftsmanship",
                "High computing and licensing barriers",
                "Legal ambiguity of algorithmic ownership",
                "The 'Black Box' problem in design logic"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full border border-black flex items-center justify-center flex-shrink-0 mt-1">
                    <ShieldCheck size={12} className="text-black" />
                  </div>
                  <span className="text-lg leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const FutureSection = () => {
  return (
    <section id="future" className="py-32 relative bg-arch-dark">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <SectionHeading 
          number="04" 
          title="Beyond the Blueprints" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left mt-20">
          {[
            {
              title: "Smart Cities",
              icon: <Globe size={24} />,
              text: "Building environments that think, learn, and dynamically reconfigure themselves based on inhabitant behavior."
            },
            {
              title: "Space Colonies",
              icon: <Compass size={24} />,
              text: "Deploying autonomous AI swarms to print habitations on lunar and martian soil before human arrival."
            },
            {
              title: "Symbiotic Design",
              icon: <Bot size={24} />,
              text: "A future where the architect becomes an orchestrator of systems rather than a drawer of lines."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-8 border border-arch-line rounded-3xl hover:border-white transition-colors duration-500 group">
              <div className="mb-6 text-arch-muted group-hover:text-white transition-colors">{item.icon}</div>
              <h3 className="text-2xl font-display font-medium mb-4">{item.title}</h3>
              <p className="text-arch-muted text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-arch-line bg-arch-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
                <Building2 size={16} className="text-black" />
              </div>
              <span className="font-display font-medium text-xl tracking-tighter uppercase">Structura<span className="text-arch-muted">AI</span></span>
            </div>
            <p className="text-arch-muted text-sm leading-relaxed">
              We are a research-led studio exploring the intersection of architecture, computation, and intelligence. 
              Join the evolution of the built environment.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-white underline underline-offset-4 mb-6">Manifesto</h4>
              <ul className="space-y-4 text-xs text-arch-muted">
                <li className="hover:text-white cursor-pointer transition-colors">Vision</li>
                <li className="hover:text-white cursor-pointer transition-colors">Manifesto</li>
                <li className="hover:text-white cursor-pointer transition-colors">Research</li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-white underline underline-offset-4 mb-6">Connect</h4>
              <ul className="space-y-4 text-xs text-arch-muted">
                <li className="hover:text-white cursor-pointer transition-colors">Newsletter</li>
                <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
                <li className="hover:text-white cursor-pointer transition-colors">LinkedIn</li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-white underline underline-offset-4 mb-6">Stay Informed</h4>
              <div className="flex bg-arch-line p-1 rounded-full">
                <input type="email" placeholder="Email address" className="bg-transparent border-none focus:outline-none px-4 text-xs flex-1 text-white" />
                <button className="bg-white text-black p-2 rounded-full hover:bg-arch-muted hover:text-white transition-all">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center py-10 border-t border-arch-line gap-6">
          <span className="text-[10px] uppercase text-arch-muted tracking-widest font-mono">© 2026 Structura AI Research Studio. All rights reserved.</span>
          <div className="flex gap-8">
            <span className="text-[10px] uppercase text-arch-muted hover:text-white cursor-pointer tracking-widest transition-colors font-mono">Terms</span>
            <span className="text-[10px] uppercase text-arch-muted hover:text-white cursor-pointer tracking-widest transition-colors font-mono">Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const CTA = () => {
  return (
    <section className="py-40 bg-arch-dark relative overflow-hidden">
      <div className="absolute inset-0 architectural-grid opacity-10" />
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-6 text-center relative z-10"
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium mb-12 leading-[0.9]">BUILD THE<br />IMPOSSIBLE.</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="w-full md:w-auto px-10 py-5 bg-white text-black text-xs uppercase font-bold tracking-[0.3em] rounded-full hover:bg-arch-muted hover:text-white transition-all duration-300 shadow-2xl shadow-white/5">
            Get the Blueprint
          </button>
          <button className="w-full md:w-auto px-10 py-5 border border-white/20 text-white text-xs uppercase font-bold tracking-[0.3em] rounded-full hover:bg-white hover:text-black transition-all duration-300">
            Learn with us
          </button>
        </div>
      </motion.div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative min-h-screen">
      <AnimatePresence>
        <Navbar />
        <main>
          <Hero />
          <ParadigmShift />
          <ToolsSection />
          <CaseStudies />
          <ComparisonSection />
          <FutureSection />
          <CTA />
        </main>
        <Footer />
      </AnimatePresence>
    </div>
  );
}
