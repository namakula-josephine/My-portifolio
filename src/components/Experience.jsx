function Experience() {
  const experiences = [
    {
      title: 'AI Research Intern',
      company: 'Makerere University, COCIS',
      year: '2023',
      description: [
        'Conducted AI research as part of the Fixpert Financial System Project, specializing in machine learning model development for financial analytics',
        'Designed and deployed an intelligent Financial Advisory Chatbot leveraging natural language processing to provide accurate responses to user financial queries',
        'Collaborated with team members on training and optimizing predictive models, and performed data analysis to enhance financial decision-making systems',
      ],
    },
  ]

  return (
    <section id="experience" className="px-8 py-12 bg-[#F4F9EE]">
      <h2 className="text-xl font-medium text-[#3B6D11] mb-6 flex items-center gap-3">
        Experience
        <span className="flex-1 h-px bg-[#C0DD97]"></span>
      </h2>

      <div className="space-y-6">
        {experiences.map((exp) => (
          <div key={exp.title} className="border border-[#D3E4C3] rounded-lg p-6 bg-white shadow-sm shadow-[#C7D8B4]/30">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-lg font-semibold text-[#27500A]">{exp.title}</h3>
                <p className="text-sm text-[#3B6D11] font-medium">{exp.company}</p>
              </div>
              <span className="text-sm text-[#4E6B3F] bg-[#EAF3DE] px-3 py-1 rounded-full">{exp.year}</span>
            </div>
            <ul className="space-y-2">
              {exp.description.map((point, idx) => (
                <li key={idx} className="text-sm text-[#4E6B3F] leading-relaxed flex gap-3">
                  <span className="text-[#3B6D11] font-bold">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
