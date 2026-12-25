import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Freelance Salesforce Developer with hands-on experience building and
          enhancing enterprise CRM solutions using Apex, Lightning Web Components
          (LWC), SOQL, Flows, Triggers, and REST API integrations. Skilled in
          emerging technologies including Agentforce, AI, Prompt Builder, and
          Data Cloud — helping businesses automate workflows, design scalable
          data models, and ship secure, intelligent CRM solutions.
        </p>
        <div className="trailhead-stats">
          <a
            href="https://www.salesforce.com/trailblazer/desairushi"
            target="_blank"
            rel="noreferrer"
            className="trailhead-stat trailhead-rank"
            data-cursor="disable"
          >
            <span className="stat-value">Double Star Ranger</span>
            <span className="stat-label">Salesforce Trailhead ↗</span>
          </a>
          <div className="trailhead-stat">
            <span className="stat-value">214+</span>
            <span className="stat-label">Badges</span>
          </div>
          <div className="trailhead-stat">
            <span className="stat-value">108K+</span>
            <span className="stat-label">Points</span>
          </div>
          <div className="trailhead-stat">
            <span className="stat-value">21</span>
            <span className="stat-label">Trails Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
