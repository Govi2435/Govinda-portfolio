"use client"

export function ProjectsSection() {
  const projects = [
    {
      title: "Managemento",
      subtitle: "User Management System",
      description:
        "Full-stack secure user management system with JWT authentication, role-based access control, and admin dashboard.",
      tech: ["React.js", "Node.js", "Express", "MySQL", "JWT"],
      highlights: [
        "Secure JWT-based authentication",
        "Role-based access control (RBAC)",
        "Admin dashboard for user management",
        "HTTPS-enabled communication",
      ],
      color: "from-orange-500 to-red-500",
    },
    {
      title: "RentWheels",
      subtitle: "Car Rental Platform",
      description:
        "Scalable car rental web application with real-time booking, payment integration, and dual-portal system.",
      tech: ["React.js", "Spring Boot", "MongoDB", "Razorpay", "TailwindCSS"],
      highlights: [
        "Real-time vehicle booking engine",
        "Razorpay payment integration",
        "Dual-tier access system",
        "High-concurrency handling",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "KeyStrokes",
      subtitle: "Typing Practice Web App",
      description:
        "Interactive typing practice application with real-time performance metrics and multiple difficulty modes.",
      tech: ["React.js", "JavaScript", "TailwindCSS", "HTML5", "CSS3"],
      highlights: ["Typewriter simulation", "Real-time WPM tracking", "Error highlighting", "Customizable tests"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Plant Disease Detection",
      subtitle: "ML Image Recognition",
      description:
        "Deep learning application for identifying plant leaf diseases using CNN with 75,000+ training images.",
      tech: ["CNN", "Deep Learning", "React.js", "Python", "Kaggle"],
      highlights: [
        "CNN model trained on 75K+ images",
        "Real-time disease prediction",
        "Confidence-based classification",
        "Decision support system",
      ],
      color: "from-green-500 to-emerald-500",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl">
            A showcase of full-stack applications built with modern technologies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-xl p-8 border-t-2 border-t-primary hover:border-t-accent transition-all duration-300 hover:shadow-xl hover:shadow-primary/20"
            >
              <div
                className={`inline-block px-4 py-1 rounded-full text-sm font-medium mb-4 bg-gradient-to-r ${project.color} text-white`}
              >
                Project {idx + 1}
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
              <p className="text-sm text-primary mb-4">{project.subtitle}</p>

              <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}