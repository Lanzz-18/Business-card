import emailIcon from "../images/email.png";
import linkedinIcon from "../images/linkedin.png";
import facebookIcon from "../images/facebook.jpg";
import twitterIcon from "../images/twitter.jpg";
import githubIcon from "../images/github.png";
import linkedinIcon2 from "../images/linkedin.jpg";
import instagramIcon from "../images/instagram.jpg";

export default function Card() {
  console.log("Card component rendering...");
  return (
    <div id="card">
      <div id="img-bg"></div>
      <div id="main-content">
        <h5 id="name">Senal Perera</h5>
        <p id="status">CS Undergraduate</p>
        <p id="website">senalperera.website</p>

        <div id="social-links">
          <div className="social-link-item email-link">
            <img src={emailIcon} alt="Email" />
            <p>Email</p>
          </div>

          <div className="social-link-item linkedin-link">
            <img src={linkedinIcon} alt="LinkedIn" />
            <p>LinkedIn</p>
          </div>
        </div>

        <h5 className="descript-title">About</h5>
        <p className="descript-info">
          I am a Computer Science Undergraduate studying at IIT (Informatics
          Institute of Technology). As of now I am current progressing through
          Second Year learning new languages and tech stacks that I have not
          done before and so far it has been very educational.
        </p>

        <h5 className="descript-title">Interests</h5>
        <p className="descript-info">
          I am interested in areas revolving around frontend, backend, and API's
          and I work towards sharpenning my skills with them. At the same time I
          find joy in engaging in drawing, reading as well as playing games.
        </p>
      </div>
      <div id="card-footer">
        <img src={twitterIcon} alt="Twitter" />
        <img src={facebookIcon} alt="Facebook" />
        <img src={linkedinIcon2} alt="LinkedIn" />
        <img src={instagramIcon} alt="Instagram" />
        <img src={githubIcon} alt="GitHub" />
      </div>
    </div>
  );
}
