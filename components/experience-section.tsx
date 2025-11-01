"use client"

export function ExperienceSection() {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "Tech Elecon",
      location: "Anand, Gujarat",
      duration: "1 Month Internship",
      date: "Recent",
      achievements: [
        "Built responsive React.js frontend with Bootstrap/CSS",
        "Added chatbot module for disease information and treatment solutions",
        "Implemented decision support system for farmers",
        "Improved agricultural productivity visualization",
      ],
    },
  ]

  const education = [
    {
      degree: "Bachelor in Information Technology",
      institution: "Dharamsinh Desai University",
      location: "Anand, Gujarat",
      status: "In Progress",
    },
  ]

  return (
    <section
      id="experience"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card/20 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-4">Experience & Education</h2>
          <p className="text-muted-foreground max-w-2xl">Professional journey and academic background</p>
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8">Professional Experience</h3>
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <div key={idx} className="glass rounded-xl p-8 border-l-4 border-l-primary">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-foreground">{exp.title}</h4>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{exp.duration}</p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="pt-16 border-t border-border">
          <h3 className="text-2xl font-bold mb-8">Education</h3>
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="glass rounded-xl p-8 border-l-4 border-l-accent">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-foreground">{edu.degree}</h4>
                    <p className="text-accent font-medium">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mt-1">{edu.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium inline-block">
                      {edu.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="text-2xl font-bold mb-6">Languages</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["English", "Hindi", "Gujarati"].map((lang, idx) => (
              <div key={idx} className="glass p-4 rounded-lg text-center">
                <p className="font-medium text-foreground">{lang}</p>
                <p className="text-sm text-muted-foreground">Professional</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}