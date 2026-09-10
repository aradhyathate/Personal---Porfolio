import { MdArrowOutward } from "react-icons/md";
import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Head</h4>
                <h5>Club ProbCoder</h5>
              </div>
              <h3 className="career-year-now">2025 &ndash; PRESENT</h3>
            </div>
            <div className="career-desc-wrapper">
              <p>
                Selected as Core Team Member and Technical Head at ProbCoder Hub (2025 – Present). Instrumental in managing technical community operations, organizing hackathons &amp; coding events, and leading student-driven technology initiatives.
              </p>
              <a
                href="/certificates/probcoder-technical-head.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="career-appointment-link"
              >
                View Appointment Letter <MdArrowOutward />
              </a>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BTech Computer Science (AI)</h4>
                <h5>GH Raisoni College Of Engg &amp; Mgmt Pune</h5>
              </div>
              <h3>2028</h3>
            </div>
            <p>
              Current CGPA: 8.40. Specializing in Artificial Intelligence, Front-End engineering, and Java development. Finalist in CodeVista 5.0 and active competitive programmer.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Developer &amp; Cloud Achiever</h4>
                <h5>Google Cloud &amp; Community</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Google Cloud Arcade Legend Tier (2×) &amp; Trooper Tier (1×). Statewide Top 10 Chatbot Finalist, 2nd Place Hackathon Winner, and Internshala Student Partner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
