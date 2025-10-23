import classes from "./Projects.module.css";
import FoodifyImg from "../assets/Foodify.png";
import TodoImg from "../assets/Todo.png";
import PassMgrImg from "../assets/PassMgr.png";

const projects = [
  {
    title: "Foodify",
    description:
      "Foodify is a full-stack food ordering web application built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to browse meals, add them to their cart, and place orders securely. Admins can manage orders, update statuses, and monitor user activity through a dedicated dashboard.",
    img: FoodifyImg,
    tech: ["React", "Node.js", "Express", "MongoDB", "CSS", "JavaScript"],
    link: "https://foodify-frontend-ebon.vercel.app",
  },
  {
    title: "Password Manager",
    description:
      "A secure password manager built with React and a Node.js backend. Create an account, log in, and safely store, edit, and delete your credentials in an encrypted vault. Features form validation, user authentication, client-server integration for persistent storage, and a clean responsive UI — deployed to Vercel for the frontend and a Node/Express backend for APIs.",
    img: PassMgrImg,
    tech: ["React", "Node.js", "Express", "MongoDB", "CSS", "JavaScript"],
    link: "https://passmgr-frontend.vercel.app",
  },
];

const Projects = () => {
  return (
    <section id="projects" className={classes.projects}>
      <h2>My Projects</h2>
      <div className={classes.projectGrid}>
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={classes.projectCard}
          >
            <div className={classes.projectImg}>
              <img src={project.img} alt={project.title} />
            </div>
            <div className={classes.projectInfo}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={classes.techStack}>
                {project.tech.map((tech) => (
                  <span key={tech} className={classes.tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
