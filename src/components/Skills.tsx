import "./styles/Skills.css";

const skillGroups = [
  {
    category: "Salesforce & AI",
    items: [
      "Apex",
      "Triggers",
      "LWC",
      "SOQL",
      "SOSL",
      "Flows",
      "Validation Rules",
      "REST API Integration",
      "Agentforce",
      "AI & Prompt Builder",
      "Data Cloud",
    ],
  },
  {
    category: "Programming",
    items: ["Java", "C++", "JavaScript", "PHP", "SQL"],
  },
  {
    category: "Web Technologies",
    items: ["HTML", "CSS", "MySQL"],
  },
  {
    category: "Tools",
    items: ["Git", "Postman", "VS Code"],
  },
  {
    category: "Core Concepts",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "SDLC"],
  },
];

const Skills = () => {
  return (
    <div className="skills-section section-container" id="skills">
      <h2>
        Technical <span>Skills</span>
      </h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skills-card" key={group.category}>
            <h3>{group.category}</h3>
            <div className="skills-tags">
              {group.items.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
