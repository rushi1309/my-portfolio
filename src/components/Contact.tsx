import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="freelance-cta">
          <div className="freelance-cta-text">
            <span className="freelance-cta-label">Available for Freelance</span>
            <h2>Need a Salesforce Developer for your next project?</h2>
            <p>
              I take on freelance engagements for custom Apex &amp; LWC builds,
              Salesforce Flows automation, REST API integrations, Agentforce &amp;
              Prompt Builder setup, and CRM optimization.
            </p>
          </div>
          <div className="freelance-cta-actions">
            <a
              href="mailto:rushidesai7355@gmail.com?subject=Freelance%20Salesforce%20Project%20Inquiry"
              className="cta-primary"
              data-cursor="disable"
            >
              Hire Me <MdArrowOutward />
            </a>
            <a
              href="tel:+919499755847"
              className="cta-secondary"
              data-cursor="disable"
            >
              +91-9499755847
            </a>
          </div>
        </div>
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:rushidesai7355@gmail.com" data-cursor="disable">
                rushidesai7355@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919499755847" data-cursor="disable">
                +91-9499755847
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.E. Computer Engineering (2023–2026) · CGPA 8.11
              <br />
              Diploma in Computer Engineering (2020–2023) · CGPA 9.08
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/rushi1309"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/developer-rushi-desai/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://www.salesforce.com/trailblazer/desairushi"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Trailhead <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/rushi_desai_7355/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Rushi Desai</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
