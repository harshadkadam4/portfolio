import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projectsData = [
  {
    github: "https://github.com/harshadkadam4/Draw_Android_App",
    title: "QuickDraw",
    description: "An Android drawing app with pen, eraser, adjustable colors and stroke sizes, image and editable text support, and controls to move, delete, clear, and save drawings.",
    technologies: ["Android", "Java", "XML"]
  },
  {
    github: "https://github.com/harshadkadam4/Shiv_Krupa_Android",
    title: "Shiv Krupa Android",
    description: "An Android application project. Visit the repository for implementation details.",
    technologies: ["Android"]
  },
  {
    github: "https://github.com/harshadkadam4/Swami_Mess_Android_App",
    title: "Mess Attendance App",
    description: "An app for managing mess attendance by adding and removing names, with records stored in Firebase Realtime Database.",
    technologies: ["Android", "Java", "Firebase Realtime Database"]
  },
  {
    github: "https://github.com/harshadkadam4/OJT_WORK",
    title: "JSON Data Extractor Tool",
    description: "A Python utility that processes cricket match JSON files and imports extracted data into SQLite, automating file handling and database insertion.",
    technologies: ["Python", "SQLite", "JSON"]
  }
];

const Projects = () => {
  return (
    <div
      id="projects"
      className="flex w-full flex-col items-center justify-center gap-16 px-4 py-20 md:px-10 lg:px-20"
    >
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center text-4xl font-light text-white md:text-6xl"
      >
        Personal Projects
      </motion.h1>

      <div className="grid w-full max-w-5xl gap-8 md:grid-cols-2">
        {projectsData.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-2xl border border-gray-700 bg-[#111827] p-6 shadow-md transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
          >
            <div className="flex flex-col gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-2xl font-semibold text-white hover:text-blue-400"
              >
                <FaGithub className="text-xl text-gray-400 hover:text-white" />
                {project.title}
              </a>
              <p className="text-sm text-gray-400 md:text-base">{project.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-full bg-gray-800 px-4 py-1 text-sm text-white">
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Projects;
