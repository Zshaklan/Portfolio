import classes from "./About.module.css";

import HTMLLogo from "../assets/HTML.svg";
import CSSLogo from "../assets/CSS.svg";
import JSLogo from "../assets/JS.svg";
import ReactLogo from "../assets/React.svg";
import profileImg from "../assets/profile.jpg";
import NodeImg from "../assets/Node.svg";
import ExpressImg from "../assets/express.png";
import MongodbImg from "../assets/Mongodb.svg";
import { useRef } from "react";

const skills = [
  { name: "HTML", icon: HTMLLogo },
  { name: "CSS", icon: CSSLogo },
  { name: "JavaScript", icon: JSLogo },
  { name: "React", icon: ReactLogo },
  { name: "Node", icon: NodeImg },
  { name: "Express", icon: ExpressImg },
  { name: "MongoDB", icon: MongodbImg },
];

export default function About() {
  const imageRef = useRef();
  const textRef = useRef();
  const skillsRef = useRef([]);

  skillsRef.current = [];

  const addToRefs = (el) => {
    if (el && !skillsRef.current.includes(el)) {
      skillsRef.current.push(el);
    }
  };

  return (
    <section id="about" className={classes.about}>
      <div className={classes.aboutImage} ref={imageRef}>
        <img src={profileImg} alt="Profile" />
      </div>
      <div className={classes.aboutContent} ref={textRef}>
        <h2>About Me</h2>
        <p>
          Hi, I’m <span className={classes.highlight}>Zeevesh Shaklan</span>, a
          passionate Frontend Developer. I create modern, responsive, and
          interactive web experiences using React, JavaScript, and modern web
          technologies.
        </p>
        <h3>Skills</h3>
        <div className={classes.skills}>
          {skills.map((skill) => (
            <div key={skill.name} className={classes.skill} ref={addToRefs}>
              <img src={skill.icon} alt={skill.name} />
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
