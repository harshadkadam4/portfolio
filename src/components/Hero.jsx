import { motion } from "framer-motion";

const Hero = () => {

  return (
    <div id="home" className="px-16 flex min-h-screen w-full items-center justify-center py-28 md:px-32">
      <div className="flex flex-col items-center justify-center gap-10 text-white">

        <motion.div
        initial={{y: -50,opacity: 0}}
        animate={{y: 0, opacity:1}}
        transition={{duration:0.8, delay:0.2}}
        >
          
        </motion.div>

        <motion.div 
        initial={{y: 50,opacity: 0}}
        animate={{y: 0, opacity:1}}
        transition={{duration:0.8, delay:0.2}}

        className="flex max-w-[600px] flex-col items-center justify-center gap-3 ">
        <h1 className="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent text-5xl font-light md:text-7xl">Harshad Kadam</h1>
        <h3 className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent text-2xl md:text-3xl text-center ">Software Engineer</h3>

        <p className="text-pretty text-center text-sm text-gray-300 md:text-base">
          Software Engineer with 1.5+ years of experience building backend services, desktop applications, and cross-platform software. Hands-on with Python, TypeScript, Node.js, NestJS, AWS, Docker, and WebAssembly, with experience in feature development, API integration, build automation, and complex workflow troubleshooting.
        </p>
        <p className="text-center text-sm text-gray-400">Pune, Maharashtra</p>

        </motion.div>
      </div>
    </div>
  )
}

export default Hero