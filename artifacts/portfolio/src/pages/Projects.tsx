import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  const projects = [
    {
      title: "Dynamic Model Optimization",
      date: "Sept 2025 – Jan 2026",
      tags: ["MATLAB", "Python", "Robotics", "SymEngine"],
      description: "Reduced computation time of the Inverse Dynamic Model by 93% (1739s → 114s) for a 4-DOF robot. Migrated from symbolic computation to Code Generation + Python wrapper (SymEngine) via JSON. Developed a GUI for monitoring and real-time visualization.",
    },
    {
      title: "Escape Game – 'The Bank Heist'",
      date: "2025",
      tags: ["Python", "GUI", "Algorithmics"],
      description: "Interactive GUI with real-time feedback. Includes 3 mini-games: Vault Code (Mastermind-style), Bank Riddles, Tic-Tac-Toe vs AI. Managed complex state with custom data structures.",
    },
    {
      title: "Robotic Delivery System – RoboMaster",
      date: "2024 – 2025",
      tags: ["AI Vision", "Control Systems", "DJI RoboMaster"],
      description: "AI vision utilizing line following and OCR-based marker recognition. Implemented omnidirectional chassis piloting (Mecanum wheels) and robotic arm servoing. Robot autonomously delivered parcels using clap detection and visual markers.",
    },
    {
      title: "Sound Level Meter on DE10-Lite FPGA",
      date: "2024",
      tags: ["FPGA", "Quartus Prime", "Hardware"],
      description: "Designed 4 logic circuits: LED display, 7-segment display, H/L level classification, and mod-8 counter. Employed algebraic simplification using Karnaugh maps for optimized hardware logic.",
    },
    {
      title: "ThermoShell – Business Plan",
      date: "2025",
      tags: ["Business", "Strategy", "Innovation"],
      description: "Developed a full business plan for an innovative thermoelectric charging case for smartphones and laptops. Included market analysis, competitive study, and financial projections targeting eco-conscious professionals.",
    }
  ];

  return (
    <div className="flex-1 container mx-auto px-4 py-12 md:py-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight mb-8">Projects</h1>
        
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <Card className="border-muted bg-card hover:border-primary/30 transition-colors shadow-sm">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start flex-col sm:flex-row gap-2">
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md whitespace-nowrap">
                      {project.date}
                    </span>
                  </div>
                  <CardDescription className="flex flex-wrap gap-2 mt-2">
                    {project.tags.map(tag => (
                      <Badge variant="secondary" key={tag} className="font-normal text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-card-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
