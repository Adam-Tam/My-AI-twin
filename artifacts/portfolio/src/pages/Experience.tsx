import { motion } from "framer-motion";

export function Experience() {
  const experiences = [
    {
      role: "Intern – Administrative Assistant",
      company: "Heubel & Associates",
      location: "Coconut Grove, Miami",
      date: "June – Aug 2025",
      bullets: [
        "Direct operational support to the CEO in an international bilingual environment.",
        "Management of confidential files and complex administrative workflows.",
        "Communications coordination and documentation processing."
      ]
    },
    {
      role: "Polyvalent Employee",
      company: "Hôtel Adagio",
      location: "Paris",
      date: "Sept 2025 – Jan 2026",
      bullets: [
        "Client relationship management and logistics support.",
        "Real-time problem solving and optimized customer reception."
      ]
    },
    {
      role: "English Tutor",
      company: "Online & In-person",
      location: "Independent",
      date: "Since 2023",
      bullets: [
        "Personalised teaching with adapted pedagogy for different levels.",
        "Autonomous session organisation and regular schedule management."
      ]
    }
  ];

  return (
    <div className="flex-1 container mx-auto px-4 py-12 md:py-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight mb-8">Experience</h1>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-background bg-muted text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col mb-4">
                  <h3 className="font-bold text-lg">{exp.role}</h3>
                  <div className="text-sm font-medium text-primary mt-1">{exp.company}</div>
                  <div className="flex justify-between items-center text-xs text-muted-foreground mt-2">
                    <span>{exp.location}</span>
                    <span>{exp.date}</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside ml-2">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
