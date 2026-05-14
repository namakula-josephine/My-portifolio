import heroImage from '../assets/phionah.jpeg'
import { downloadPortfolioPDF } from '../utils/pdfDownload'

function Hero() {
  return (
    <section className="bg-[#3B6D11] px-8 py-16 flex items-center gap-8 flex-wrap">

      <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#639922] border-4 border-[#C0DD97] overflow-hidden shrink-0 shadow-xl ring-2 ring-[#EAF3DE]">
        <img src={heroImage} alt="Josephine Namaku" className="w-full h-full object-cover" />
      </div>

      <div>
        <h1 className="text-3xl font-semibold text-[#EAF3DE]">Namakula Josephine</h1>
        <p className="text-[#C0DD97] text-base mt-1">Software Engineer | AI and Full-Stack Development</p>
        <p className="text-[#EAF3DE] text-sm mt-3 max-w-lg leading-relaxed">
          Based in Kampala, Uganda. Open to local and remote opportunities.
        </p>
        <div className="hidden pdf-only mt-5 rounded-xl border border-[#C0DD97]/40 bg-[#12230d] p-4 text-[#EAF3DE] shadow-inner shadow-black/20">
          <p className="text-sm font-semibold text-[#C0DD97] mb-2">Contact</p>
          <p className="text-sm leading-relaxed">Email: jnamakula324@gmail.com</p>
          <p className="text-sm leading-relaxed">Phone: +256 789 366 598</p>
          <p className="text-sm leading-relaxed">Location: Kampala, Uganda</p>
        </div>
        <div className="flex gap-3 mt-5 flex-wrap">
          <button
            type="button"
            onClick={downloadPortfolioPDF}
            className="bg-[#C0DD97] text-[#27500A] px-5 py-2 rounded-lg text-sm font-medium hover:bg-[#aecf7e] transition no-pdf"
          >
            Download CV
          </button>
          <a href="#contact" className="border border-[#C0DD97] text-[#EAF3DE] px-5 py-2 rounded-lg text-sm hover:bg-[#4a8015] transition no-pdf">
            Contact Me
          </a>
        </div>
      </div>

    </section>
  )
}

export default Hero
