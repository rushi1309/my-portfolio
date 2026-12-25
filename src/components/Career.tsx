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
                <h4>Freelance Salesforce Developer</h4>
                <h5>Independent · Remote</h5>
              </div>
              <h3>Open</h3>
            </div>
            <p>
              Partnering with startups and businesses on freelance Salesforce
              projects — custom Apex/LWC development, Flows automation, REST API
              integrations, Agentforce &amp; Prompt Builder setup, Data Cloud
              foundations, and CRM performance optimization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Salesforce Developer</h4>
                <h5>Appstride Technologies</h5>
              </div>
              <h3>Jan 2026 - Present</h3>
            </div>
            <p>
              Engineered 5+ Salesforce apps using Apex, Triggers, and LWC (+30%
              operational efficiency). Streamlined workflows with Flows and
              Validation Rules (−40% manual processing). Architected 15+ custom
              objects with security controls, integrated 3 external platforms
              via REST APIs, and tuned SOQL queries (−25% retrieval time) across
              Agile sprints.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer Intern</h4>
                <h5>Amici Infotech</h5>
              </div>
              <h3>Jul - Aug 2025</h3>
            </div>
            <p>
              Built a full-stack web application using HTML, CSS, PHP, and MySQL
              from design through deployment. Created a document management
              platform handling 100+ PDF records with secure CRUD operations,
              refined SQL queries (−20% page load time), and crafted a
              responsive UI across desktop, tablet, and mobile.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E. Computer Engineering</h4>
                <h5>Government Engineering College, Dahod</h5>
              </div>
              <h3>2023 - 2026</h3>
            </div>
            <p>
              CGPA: 8.11. Built a strong foundation in Data Structures &amp;
              Algorithms, OOP, DBMS, SDLC, and full-stack software engineering.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma in Computer Engineering</h4>
                <h5>Government Polytechnic College, Dahod</h5>
              </div>
              <h3>2020 - 2023</h3>
            </div>
            <p>
              CGPA: 9.08. Strong grounding in programming fundamentals,
              databases, and computer science concepts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
