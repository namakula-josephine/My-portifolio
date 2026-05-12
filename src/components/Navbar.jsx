function Navbar() {
  return (
    <nav className="bg-[#27500A] px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <span className="text-[#C0DD97] text-lg font-medium">SheDev</span>
      <div className="flex gap-6">
        <a href="#about" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">About</a>
        <a href="#skills" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">Skills</a>
        <a href="#projects" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">Projects</a>
        <a href="#contact" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar