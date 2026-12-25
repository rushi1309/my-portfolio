import { useState, useCallback } from "react";
import "./styles/Work.css";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "OWBRO Solutions",
    category: "Salesforce • Real Estate CRM",
    tools: "Apex, LWC, Custom Objects, Flows, Approval Workflows, Sharing Rules",
    metric: "500+",
    metricLabel: "Property records managed",
    tag: "Salesforce CRM",
    highlights: [
      "Built a Salesforce CRM managing 500+ property records, buyers, sellers, and transaction data using custom objects",
      "Implemented automated lead routing and approval workflows, reducing processing time by 35%",
      "Developed 20+ Lightning Web Components (LWC) for property search, customer management, and transaction tracking",
      "Configured role hierarchy, profiles, and sharing rules to secure access for 20+ users",
    ],
  },
  {
    title: "FOS Lighting",
    category: "Salesforce • LWC Development",
    tools: "LWC, JavaScript, Apex, Reusable Components, Salesforce UI",
    metric: "LWC",
    metricLabel: "Reusable custom components",
    tag: "Salesforce LWC",
    highlights: [
      "Developed and customized Lightning Web Components (LWC) to implement business-specific functionality and enhance UX",
      "Built reusable and responsive LWC components for streamlined data interaction and business workflows",
      "Worked with Salesforce records and component logic to deliver tailored solutions based on project requirements",
    ],
  },
  {
    title: "PCS – Pentor Charity Service",
    category: "Salesforce • Admin & UI Customization",
    tools: "Lightning App Pages, Record Pages, Page Layouts, Email Templates",
    metric: "UI",
    metricLabel: "Custom Lightning experience",
    tag: "Salesforce Admin",
    highlights: [
      "Configured Lightning App Pages and Record Pages to create customized user interfaces based on business requirements",
      "Customized Page Layouts to organize record information and improve data accessibility for users",
      "Created and configured Salesforce Email Templates to support standardized communication and automated workflows",
    ],
  },
  {
    title: "Distributed Vulnerability Scanner",
    category: "Security • Parallel Processing",
    tools: "Distributed Systems, Parallel Processing, Vulnerability Scanning",
    metric: "+35%",
    metricLabel: "Detection accuracy improved",
    tag: "Cybersecurity",
    highlights: [
      "Developed a distributed scanning framework capable of analyzing multiple targets simultaneously through parallel processing",
      "Increased vulnerability detection accuracy by 35%",
    ],
  },
  {
    title: "HR Management System",
    category: "Web Development • Database",
    tools: "SQL, MySQL, Modular Architecture, Web Development",
    metric: "200+",
    metricLabel: "Employee records managed",
    tag: "Full-Stack Web",
    highlights: [
      "Designed a database-driven system managing 200+ employee records using optimized SQL and modular architecture",
    ],
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="featured-package">
          <div className="featured-package-body">
            <span className="featured-package-badge">
              ★ Featured Salesforce Package
            </span>
            <h3>Document Generation Package for Salesforce</h3>
            <p>
              Created a custom Salesforce package for automated document
              generation — enabling teams to generate clean, reusable business
              documents directly from Salesforce records and workflows.
            </p>
            <div className="featured-package-tags">
              <span>Salesforce Package</span>
              <span>Document Generation</span>
              <span>Apex</span>
              <span>LWC</span>
              <span>Automation</span>
            </div>
          </div>
          <div className="featured-package-action">
            <a
              href="mailto:rushidesai7355@gmail.com?subject=Salesforce%20Document%20Generation%20Package%20Inquiry"
              className="featured-package-btn"
              data-cursor="disable"
            >
              Request Demo ↗
            </a>
          </div>
        </div>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <ul className="carousel-highlights">
                          {project.highlights.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools &amp; Stack</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <div className="project-showcase-card">
                        <div className="project-showcase-top">
                          <span className="project-showcase-tag">
                            {project.tag}
                          </span>
                          <span className="project-showcase-index">
                            0{index + 1} / 0{projects.length}
                          </span>
                        </div>
                        <div className="project-showcase-metric">
                          <strong>{project.metric}</strong>
                          <span>{project.metricLabel}</span>
                        </div>
                        <div className="project-showcase-pills">
                          {project.tools
                            .split(",")
                            .slice(0, 4)
                            .map((tool) => (
                              <span key={tool.trim()}>{tool.trim()}</span>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
