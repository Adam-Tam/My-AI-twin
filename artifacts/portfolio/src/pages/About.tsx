import { motion } from "framer-motion";

export function About() {
  return (
    <div className="flex-1 container mx-auto px-4 py-12 md:py-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight mb-8">About</h1>
        
        <div className="grid gap-12 md:grid-cols-2">
          <section>
            <h2 className="text-xl font-semibold mb-6 border-b pb-2">Education Timeline</h2>
            <div className="space-y-6">
              <div className="relative pl-6 border-l">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-1.5"></div>
                <h3 className="font-medium">Cycle Ingénieur</h3>
                <p className="text-sm text-muted-foreground mb-1">ISEP Paris | 2026–2029</p>
                <p className="text-sm">Machine Learning, Data Science, Software Dev, Intelligent Systems</p>
              </div>
              <div className="relative pl-6 border-l border-muted">
                <div className="absolute w-3 h-3 bg-muted rounded-full -left-[6.5px] top-1.5"></div>
                <h3 className="font-medium">International Semester</h3>
                <p className="text-sm text-muted-foreground mb-1">INHA University, South Korea | Mar–Jun 2026</p>
                <p className="text-sm">Sensor Engineering, System Programming</p>
              </div>
              <div className="relative pl-6 border-l border-muted">
                <div className="absolute w-3 h-3 bg-muted rounded-full -left-[6.5px] top-1.5"></div>
                <h3 className="font-medium">Integrated Prep (English)</h3>
                <p className="text-sm text-muted-foreground mb-1">ISEP Paris | 2024–2026</p>
                <p className="text-sm">Maths, Electronics, Robotics, Quantum Mechanics, Cryptography</p>
              </div>
              <div className="relative pl-6 border-l border-muted">
                <div className="absolute w-3 h-3 bg-muted rounded-full -left-[6.5px] top-1.5"></div>
                <h3 className="font-medium">Baccalauréat Général</h3>
                <p className="text-sm text-muted-foreground mb-1">Lycée Montaigne Paris | 2021–2024</p>
                <p className="text-sm">Maths, Physics-Chemistry</p>
              </div>
              <div className="relative pl-6 border-l border-transparent">
                <div className="absolute w-3 h-3 bg-muted rounded-full -left-[6.5px] top-1.5"></div>
                <h3 className="font-medium">Primary–Middle School</h3>
                <p className="text-sm text-muted-foreground mb-1">Lyceum Kennedy, New York | 2012–2021</p>
              </div>
            </div>
          </section>

          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-semibold mb-6 border-b pb-2">Skills</h2>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-1">AI & Data</h4>
                  <p className="text-sm text-muted-foreground">Machine Learning, Modelling, Algorithmics, Data Science</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1">Cybersecurity & Systems</h4>
                  <p className="text-sm text-muted-foreground">Cryptography, Intelligent Systems, System Programming, Networks</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1">Languages & Tools</h4>
                  <p className="text-sm text-muted-foreground">Python (NumPy, SymPy, Pandas), C/C++, MATLAB, JSON, SQL</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1">AI Tools</h4>
                  <p className="text-sm text-muted-foreground">Claude, OpenAI, Gemini, Copilot — mastery of generative AI & MCP protocol</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-6 border-b pb-2">Languages</h2>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between border-b border-border/50 pb-2">
                  <span className="font-medium">English</span>
                  <span className="text-muted-foreground text-right">Bilingual (TOEIC 935/990, 9 years NYC)</span>
                </li>
                <li className="flex justify-between border-b border-border/50 pb-2">
                  <span className="font-medium">French</span>
                  <span className="text-muted-foreground">Native</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span className="font-medium">Spanish</span>
                  <span className="text-muted-foreground">B1</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-6 border-b pb-2">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {["Reading (James Dashner, Rick Riordan)", "Basketball", "Table tennis", "Theatre", "Cinema", "Drawing & Animation", "Travel"].map((interest) => (
                  <span key={interest} className="text-xs bg-secondary px-3 py-1 rounded-full border">
                    {interest}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
