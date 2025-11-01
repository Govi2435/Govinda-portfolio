"use client"

export function SkillsSection() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React.js", "JavaScript", "TypeScript", "TailwindCSS", "HTML5", "CSS3"],
      icon: "⚛️",
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "Java", "Spring Boot", "REST APIs", "JWT Auth"],
      icon: "⚙️",
    },
    {
      category: "Database",
      skills: ["MySQL", "MongoDB", "SQL", "DBMS", "Schema Design"],
      icon: "🗄️",
    },
    {
      category: "Tools & Others",
      skills: ["Git & GitHub", "AWS", "ML/DL", "Deployment", "C++", "C"],
      icon: "🛠️",
    },
  ]

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground max-w-2xl">
            Proficient in full-stack development with expertise across modern technologies and frameworks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-xl border-l-4 border-l-primary hover:border-l-accent transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{category.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li key={i} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    • {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="text-2xl font-bold mb-8">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              "AWS Academy Graduate - Cloud Foundation",
              "AWS Academy Graduate - Machine Learning",
              "Java Programming: Beginner to Master",
              "DSA Mastery Using C and C++",
            ].map((cert, idx) => (
              <div key={idx} className="glass p-4 rounded-lg flex items-center gap-3">
                <span className="text-primary text-xl">✓</span>
                <span className="text-sm text-muted-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}