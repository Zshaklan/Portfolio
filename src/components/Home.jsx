import classes from "./Home.module.css";
import profileImg from "../assets/profile.jpg";

const Home = () => {
  return (
    <div id="home" className={classes.home}>
      <div className={classes.profileText}>
        <h1>
          Hi, I’m <br />
          <span className={classes.highlight}>Zeevesh Shaklan</span>
        </h1>
        A passionate Frontend Developer <br />
        <span className={classes.highlight}>
          React | JavaScript | CSS | HTML
        </span>
      </div>
      <div className={classes.profileImg}>
        <img src={profileImg} alt="profile image" />
      </div>
    </div>
  );
};

export default Home;
