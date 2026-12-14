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
                <h4>Web Development Intern</h4>
                <h5>EWB Edutech Pvt Ltd</h5>
              </div>
              <h3>2026</h3>
            </div>
            <div className="career-desc-wrapper">
              <p>
                Completed a 1-month internship in Web Development (JavaScript) at EWB Edutech Pvt Ltd (EWB Courses), building and delivering an assigned real-world web project. Certificate ID: EWB/INT/2026/0320 (Issued 16 October 2026).
              </p>
              <a
                href="/certificates/ewb-edutech-internship.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="career-appointment-link"
              >
                View Certificate <MdArrowOutward />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
