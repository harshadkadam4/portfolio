import { motion } from "framer-motion";

const responsibilities = [
  "Develop and maintain modular backend services and REST APIs with Node.js, TypeScript, and NestJS, including integrations, database operations, and application workflows.",
  "Build AWS serverless manufacturing workflows with Lambda, SQS, and S3, running containerized native C++ applications and generating 3D-print files.",
  "Manage PostgreSQL schemas, migrations, and backend integrations with Drizzle ORM; containerize services with Docker and Docker Compose and configure Nginx routing.",
  "Lead a PyQt6 desktop application with S3 synchronization, backup management, dynamic JSON-driven forms, and automated manufacturing workflows.",
  "Maintain CMake build systems for native and WebAssembly targets using Emscripten, prebuilt dependencies, and platform-specific configurations.",
  "Integrate APIs with Python Requests and maintain JSON schema versioning and migrations for application compatibility.",
];

const Experience = () => (
  <section id="experience" className="flex w-full flex-col items-center gap-12 px-4 py-20 md:px-12">
    <motion.h2
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center text-4xl font-light text-white md:text-6xl"
    >
      Work Experience
    </motion.h2>

    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl border-l-2 border-blue-400/70 pl-5 text-white md:pl-8"
    >
      <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">Software Engineer</h3>
          <p className="mt-1 text-lg text-gray-300">TechArtisan 3D Solutions LLP</p>
        </div>
        <p className="text-sm text-gray-400">June 2025 – Present</p>
      </div>
      <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-gray-300 marker:text-blue-400">
        {responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
      </ul>
    </motion.article>
  </section>
);

export default Experience;