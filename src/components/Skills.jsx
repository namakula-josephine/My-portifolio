function Skills() {
  const skillGroups = [
    {
      title: 'Languages',
      items: ['Python', 'JavaScript', 'React', 'PHP (Laravel)', 'Dart', 'SQL'],
    },
    {
      title: 'Frameworks',
      items: ['Django', 'Flask', 'FastAPI', 'Laravel', 'Flutter', 'WordPress'],
    },
    {
      title: 'Frontend',
      items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      title: 'Databases',
      items: ['MySQL', 'PostgreSQL'],
    },
    {
      title: 'DevOps & Deployment',
      items: ['Docker', 'GitHub Actions', 'Crane Cloud', 'Render', 'PythonAnywhere', 'cPanel'],
    },
    {
      title: 'AI & Machine Learning',
      items: ['Scikit-learn', 'TensorFlow', 'Sentence Transformers', 'OpenAI APIs', 'RAG', 'Grafana', 'MLOps'],
    },
  ]

  return (
    <section id="skills" className="px-8 py-12 bg-[#F4F9EE]">
      <h2 className="text-2xl font-semibold text-[#3B6D11] mb-6 flex items-center gap-3">
        Core Technical Skills
        <span className="flex-1 h-px bg-[#C0DD97]"></span>
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-3xl border border-[#D3E4C3] bg-white p-5 shadow-sm shadow-[#C7D8B4]/30">
            <h3 className="text-base font-semibold text-[#27500A] mb-3">{group.title}</h3>
            <p className="text-sm text-[#4E6B3F] leading-relaxed">{group.items.join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills