import { downloadPortfolioPDF } from '../utils/pdfDownload';

function Navbar() {
  return (
    <nav className="bg-[#27500A] px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50">
      <span className="text-[#C0DD97] text-lg font-medium">SheDev</span>
      <div className="flex flex-wrap items-center gap-4">
        <a href="#about" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">About</a>
        <a href="#skills" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">Skills</a>
        <a href="#projects" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">Projects</a>
        <a href="#contact" className="text-[#EAF3DE] text-sm hover:text-[#C0DD97] transition">Contact</a>
      </div>
      <button 
        onClick={downloadPortfolioPDF}
        className="w-full sm:w-auto px-3 sm:px-4 py-2 bg-[#C0DD97] text-[#27500A] text-xs sm:text-sm font-medium rounded hover:bg-[#EAF3DE] transition"
      >
        Download CV
      </button>
    </nav>
  )
}

export default Navbar