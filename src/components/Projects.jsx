function Projects() {
  const projects = [
    {
      title: "AgroTrack",
      description: "A full-stack farm and market management system for tracking crops, harvests, market prices and sales with dashboard charts and full CRUD operations.",
      tags: ["React", "Node.js", "Express", "PostgreSQL", "JWT", "Recharts"],
      github: "https://github.com/namakula-josephine",
      live: "https://agrotrack-ten.vercel.app/",
    },
    {
      title: "Todoist Integrator",
      description: "An application that integrates with Todoist for enhanced task management and productivity.",
      tags: ["JavaScript", "API Integration"],
      github: "https://github.com/namakula-josephine",
      live: "https://todoist-integrator--JosephineNamaku.replit.app",
    },
    {
      title: "Joby Auction",
      description: "A platform for job auctions and bidding, connecting car buyers with  car sellers. ",
      tags: ["Web App", "Auction System"],
      github: "https://github.com/namakula-josephine",
      live: "https://joby-auction.replit.app",
    },
    {
      title: "Smart Todo App",
      description: "An intelligent todo application with smart features for better task organization.",
      tags: ["React", "Productivity"],
      github: "https://github.com/namakula-josephine",
      live: "https://my-smart-todo-app-4.onrender.com",
    },
    {
      title: "Potato Disease Clinic",
      description: "A diagnostic tool for identifying and treating potato plant diseases using AI/ML.",
      tags: ["AI/ML", "Agriculture", "Diagnosis"],
      github: "https://github.com/namakula-josephine",
      live: "https://potato-disease-clinic.onrender.com",
    },
  ]

  return (
    <section id="projects" className="px-8 py-12">
      <h2 className="text-xl font-medium text-[#3B6D11] mb-6 flex items-center gap-3">
        Projects
        <span className="flex-1 h-px bg-[#C0DD97]"></span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div key={project.title} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition">
            <h3 className="text-base font-medium text-gray-800">{project.title}</h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag) => (
                <span key={tag} className="bg-[#EAF3DE] text-[#3B6D11] text-xs px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
            <div className="flex gap-4 mt-4">
              <a href={project.github} className="text-sm text-[#3B6D11] hover:underline">GitHub</a>
              <a href={project.live} className="text-sm text-[#3B6D11] hover:underline">Live</a>
            </div>
          </div>
        ))}

        <div className="border border-dashed border-gray-300 rounded-xl p-5 flex flex-col items-center justify-center min-h-40 text-gray-400 text-sm">
          More projects coming soon...
        </div>
      </div>
    </section>
  )
}

export default Projects