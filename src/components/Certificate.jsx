import classes from "./Certificate.module.css";
import jsCert from "../assets/Js-cert.jpg";
import reactCert from "../assets/React-cert.png";

const certificates = [
  {
    title: "JavaScript - Udemy",
    img: jsCert,
    link: "https://www.udemy.com/certificate/UC-f67e038b-313c-48b4-a7bf-b31377356254/",
    summary:
      "Completed a comprehensive JavaScript course covering ES6+, DOM manipulation, and modern JS practices.",
  },
  {
    title: "React - Udemy",
    img: reactCert,
    link: "https://www.udemy.com/certificate/UC-c75ad683-a903-4e2f-a488-704c6458f21a/",
    summary:
      "Completed an in-depth React course including Hooks, Context API, React Router, and building real projects.",
  },
];

const Certificate = () => {
  return (
    <section id="certificate" className={classes.certificate}>
      <h2>Certificates</h2>
      <div className={classes.certContainer}>
        {certificates.map((cert) => (
          <div key={cert.title} className={classes.certItem}>
            <div className={classes.certImage}>
              <a href={cert.link} target="_blank" rel="noopener noreferrer">
                <img src={cert.img} alt={cert.title} />
              </a>
            </div>
            <div className={classes.certInfo}>
              <h3>{cert.title}</h3>
              <p>{cert.summary}</p>
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className={classes.viewBtn}
              >
                View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificate;
