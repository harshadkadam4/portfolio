const Contact = () => {
  return (
    <div id="contact" className="flex min-h-[60vh] w-full items-center justify-center py-20">
      <div className="flex flex-col items-center justify-center gap-6 px-5 text-white">
        <h2 className="text-center text-4xl font-light md:text-6xl">Get in touch</h2>
        <p className="text-center text-gray-300">Open to connecting about software engineering opportunities and projects.</p>
        <a href="mailto:kadamharshad00@gmail.com" className="rounded-lg border border-blue-400 px-5 py-3 text-lg font-semibold transition-colors hover:bg-blue-400 hover:text-black">
          kadamharshad00@gmail.com
        </a>
        <a href="tel:+919545823532" className="text-gray-300 transition-colors hover:text-white">+91 95458 23532</a>
        <p className="text-gray-400">Pune, Maharashtra</p>
        <div className="flex gap-6 pt-2">
          <a href="https://www.linkedin.com/in/harshad-kadam-462349241/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">LinkedIn</a>
          <a href="https://github.com/harshadkadam4" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">GitHub</a>
        </div>
      </div>
    </div>
  )
}

export default Contact