import { motion } from "framer-motion";

const Tech = () => {
  const skills = [
    { category: "Programming Languages", items: "JavaScript, TypeScript, Python, C++" },
    { category: "Backend Development", items: "Node.js, NestJS, RESTful APIs, API Integration, Nginx" },
    { category: "Databases & ORM", items: "PostgreSQL, MySQL, Firebase, Drizzle ORM" },
    { category: "Cloud & DevOps", items: "AWS (EC2, Lambda, SQS, S3, ECR, CloudWatch), Docker, Docker Compose" },
    { category: "Build Systems & WebAssembly", items: "CMake, Make, Emscripten, WebAssembly" },
    { category: "Version Control", items: "Git, GitHub" },
    { category: "Core Concepts", items: "Data Structures & Algorithms, DBMS, Operating Systems" },
  ];

  return (
    <div id="tech" className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-16 md:gap-15">
      
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-4xl font-light text-white md:text-6xl"
      >
        Technical Skills
      </motion.h1>

      <div className="grid w-full max-w-5xl gap-x-12 gap-y-8 px-4 md:grid-cols-2">
        {skills.map(({ category, items }, index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            viewport={{ once: true }}
            className="border-l-2 border-blue-400/70 pl-5"
          >
            <h2 className="text-lg font-semibold text-white">{category}</h2>
            <p className="mt-2 leading-relaxed text-gray-400">{items}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Tech;
