function Contact() {
  return (
    <section id="contact" className="px-8 py-12 bg-[#F4F9EE]">
      <h2 className="text-xl font-medium text-[#3B6D11] mb-6 flex items-center gap-3">
        Contact
        <span className="flex-1 h-px bg-[#C0DD97]"></span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-500 leading-relaxed">
            Feel free to reach out — whether it is a project, a job opportunity, or just a hello!
          </p>
          <p className="text-sm text-gray-600">Email: jnamakula324@gmail.com</p>
          <p className="text-sm text-gray-600">Phone: +256 789 366 598</p>
          <p className="text-sm text-gray-600">Location: Kampala, Uganda</p>
        </div>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Your name"
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#3B6D11] no-pdf"
          />
          <input
            type="email"
            placeholder="Your email"
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#3B6D11] no-pdf"
          />
          <textarea
            placeholder="Your message..."
            rows={4}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#3B6D11] resize-none no-pdf"
          />
          <button className="bg-[#3B6D11] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-[#27500A] transition self-start no-pdf">
            Send Message
          </button>
        </div>

      </div>
    </section>
  )
}

export default Contact