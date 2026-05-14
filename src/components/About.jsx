function About() {
  return (
    <section id="about" className="px-8 py-12">
      <h2 className="text-xl font-medium text-[#3B6D11] mb-6 flex items-center gap-3">
        About Me
        <span className="flex-1 h-px bg-[#C0DD97]"></span>
      </h2>

      <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">
        Results-driven Software Engineer with a strong foundation in Artificial Intelligence,
        Machine Learning, and Full-Stack Development, backed by practical experience in Python
        and cloud-based deployments. Skilled in developing intelligent systems, secure APIs,
        and scalable enterprise solutions. Proven success as a developer for production systems
        in finance, agriculture, and healthcare, and in contributing to AI integration in
        enterprise applications. Passionate about advancing technology through clean code,
        automation, and innovative AI-driven solutions that improve everyday life.
      </p>

      <div className="flex flex-wrap gap-2 mt-6">
        <span className="bg-[#EAF3DE] text-[#27500A] text-xs px-3 py-1 rounded-full border border-[#97C459] pdf-pill">AI and Machine Learning</span>
        <span className="bg-[#EAF3DE] text-[#27500A] text-xs px-3 py-1 rounded-full border border-[#97C459] pdf-pill">Full-Stack Development</span>
        <span className="bg-[#EAF3DE] text-[#27500A] text-xs px-3 py-1 rounded-full border border-[#97C459] pdf-pill">Python</span>
        <span className="bg-[#EAF3DE] text-[#27500A] text-xs px-3 py-1 rounded-full border border-[#97C459] pdf-pill">Cloud Deployments</span>
        <span className="bg-[#EAF3DE] text-[#27500A] text-xs px-3 py-1 rounded-full border border-[#97C459] pdf-pill">Finance | Agriculture | Healthcare</span>
      </div>
    </section>
  )
}

export default About