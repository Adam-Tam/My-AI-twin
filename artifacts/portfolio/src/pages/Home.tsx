import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Code, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Home() {
  return (
    <div className="flex-1 flex flex-col justify-center px-4 py-12 md:py-24 max-w-4xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Adam Tamchacht
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-light mb-8 max-w-2xl leading-relaxed">
          Bilingual engineering student bridging Paris and Seoul. Specialising in Data, BI, and AI.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-1.5 rounded-full border">
            <MapPin size={14} /> Paris / Incheon / New York
          </div>
          <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-1.5 rounded-full border">
            <Cpu size={14} /> Intelligent Systems
          </div>
          <div className="flex items-center gap-2 text-sm bg-secondary/50 px-3 py-1.5 rounded-full border">
            <Code size={14} /> Data & AI
          </div>
        </div>

        <p className="text-base md:text-lg mb-10 max-w-2xl leading-relaxed">
          Seeking a 36-month alternance (apprenticeship) as a Data & BI/AI Engineer starting September 2026. 
          Bringing 9 years of New York experience, rigorous engineering fundamentals from ISEP Paris, and a global perspective from INHA University in South Korea.
        </p>

        <div className="flex items-center gap-4">
          <Link href="/chat">
            <Button size="lg" className="group rounded-full px-8">
              Talk to Me
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/projects">
            <Button variant="outline" size="lg" className="rounded-full px-8">
              View Work
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
