import classes from "./Projects.module.css";
import ReactFoodImg from "../assets/ReactFood.png";
import TodoImg from "../assets/Todo.png";

const projects = [
  {
    title: "ReactFood App",
    description:
      "A simple food ordering app built with React. Browse available meals, add them to the cart, and place orders seamlessly. Includes order validation, dynamic rendering, and backend integration for storing orders.",
    img: ReactFoodImg,
    tech: ["React", "CSS", "JavaScript"],
    link: "https://react-food-omega-three.vercel.app/",
  },
  {
    title: "Todo App",
    description:
      "A task management app built with HTML, CSS, and JavaScript. Features add/remove tasks, mark as complete, and local storage support for persistence",
    img: TodoImg,
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://todo-list-plum-xi-lhhnf2mbow.vercel.app/",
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
