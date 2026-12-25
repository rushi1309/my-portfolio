import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <div className="freelance-badge">
              <span className="freelance-dot"></span>
              Available for Freelance
            </div>
            <h2>Hello! I'm</h2>
            <h1>
              RUSHI
              <br />
              <span>DESAI</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Salesforce</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Developer</div>
              <div className="landing-h2-2">Freelancer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Freelancer</div>
              <div className="landing-h2-info-1">Developer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
