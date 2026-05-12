function Skills() {
  const skills = [
    "Python",
    "JavaScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "REST APIs",
    "Machine Learning",
    "AI Development",
    "Cloud / AWS",
    "Docker",
    "Git and GitHub",
  ]

  return (
    <section id="skills" className="px-8 py-12 bg-[#F4F9EE]">
      <h2 className="text-xl font-medium text-[#3B6D11] mb-6 flex items-center gap-3">
        Skills
        <span className="flex-1 h-px bg-[#C0DD97]"></span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {skills.map((skill) => (
          <div key={skill} className="bg-[#EAF3DE] border border-[#97C459] rounded-lg px-4 py-3 text-sm text-[#27500A] font-medium">
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills