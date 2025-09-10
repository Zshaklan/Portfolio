import { useRef } from "react";
import emailjs from "emailjs-com";
import classes from "./Contact.module.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import resumePdf from "../assets/resume.pdf";
import { SERVICE_ID, TEMPLATE_ID, USER_ID } from "../helper.js";

const Contact = () => {
  const form = useRef();

  console.log(SERVICE_ID);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, USER_ID).then(
      (result) => {
        console.log("Message sent: ", result.text);
        alert("Message sent successfully!");
        form.current.reset();
      },
      (error) => {
        console.log("Error: ", error.text);
        alert("Failed to send message.");
      }
    );
  };

  return (
    <section id="contact" className={classes.contact}>
      <div className={classes.contactContainer}>
        {/* Left Side (Form) */}
        <div className={classes.contactLeft}>
          <h2>Get In Touch</h2>
          <form ref={form} onSubmit={sendEmail} className={classes.contactForm}>
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Your Subject"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows="6"
            />
            <button type="submit" className={classes.submitBtn}>
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side (Details) */}
        <div className={classes.contactRight}>
          <h2>Contact Us</h2>
          <p>
            I’m always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions. Feel free to reach out!
          </p>

          <div className={classes.contactDetails}>
            <p>
              <FaMapMarkerAlt className={classes.icon} /> Gurugram, Haryana,
              India
            </p>
            <p>
              <FaPhone className={classes.icon} /> +91 8130528593
            </p>
            <p>
              <FaEnvelope className={classes.icon} />
              happyshaklan10499@gmail.com
            </p>
          </div>

          <div className={classes.socials}>
            <a
              href="https://github.com/Zshaklan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/zeevesh-shaklan-369489349/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>

          <a href={resumePdf} download className={classes.resumeBtn}>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
