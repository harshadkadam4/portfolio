import { motion } from "framer-motion";

const projectsData = [
  {
    title: "QuickDraw",
    description: "A Java Android drawing app with freehand drawing, a color picker, adjustable stroke width, and an eraser. Add images and movable, editable text boxes, clear the canvas, and export the finished composition as a PNG to Downloads.",
    technologies: ["Android", "Java", "XML"]
  },
  {
    title: "Finance Management Application",
    description: "Developed an Android-based finance management application to efficiently maintain financial records. Integrated SQLite for persistent local storage and retrieval, designed user-friendly XML interfaces connected to Java application logic, and implemented CRUD operations to manage organized transaction data.",
    technologies: ["Android", "Java", "XML", "SQLite"],
  },
  {
    title: "Mess Attendance App",
    description: "A Firebase-backed mess attendance app with account registration and login. Add names to separate lists for people coming or not coming today, view live attendance updates, and remove entries.",
    technologies: ["Android", "Java", "Firebase Realtime Database"]
  },
  {
    title: "JSON Data Extractor Tool",
    description: "A Python utility that imports IPL match JSON data into a relational SQLite database, storing match details, teams, venues, officials, players, ball-by-ball innings, extras, and wickets.",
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
              <h2 className="text-2xl font-semibold text-white">
                {project.title}
              </h2>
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
