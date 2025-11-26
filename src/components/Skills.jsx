import React from "react";
import { FaCode, FaDatabase, FaCogs, FaReact, FaServer } from "react-icons/fa";

const Skills = () => {
    const skillGroups = [
        {
            icon: <FaReact size={28} className="accent" />,
            title: "Frontend Development",
            items: ["HTML", "CSS", "React.js", "Vue.js", "Bootstrap"],
        },
        {
            icon: <FaCogs size={28} className="accent" />,
            title: "Development Skills",
            items: [
                "API Integration",
                "Data Processing",
                "Code Optimization",
                "Performance Evaluation",
                "Analytical Reasoning",
            ],
        },
        {
            icon: <FaServer size={28} className="accent" />,
            title: "Backend Development",
            items: ["Node.js", "Express.js", "REST API"],
        },
        {
            icon: <FaDatabase size={28} className="accent" />,
            title: "Database & Cloud",
            items: ["PostgreSQL", "MySQL", "Supabase"],
        },
        {
            icon: <FaCode size={28} className="accent" />,
            title: "Programming Languages",
            items: ["Python", "Java", "C++", "JavaScript"],
        },
    ];

    return (
        <section>
            <div className="card-dark">
                <h2 className="text-center mb-4">Skills</h2>

                <div className="row g-4">
                    {skillGroups.map((group, index) => (
                        <div className="col-12 col-md-6" key={index}>
                            <div
                                className="skill-anim"
                                style={{
                                    backgroundColor: "#2a2f37",
                                    padding: "1.2rem",
                                    borderRadius: "10px",
                                    borderLeft: "4px solid #4cc9f0",
                                }}
                            >
                                <div className="d-flex align-items-center gap-3 mb-2">
                                    {group.icon}
                                    <h5 className="m-0 text-light">{group.title}</h5>
                                </div>

                                <ul className="m-0 ps-3" style={{ color: "#d0d0d0" }}>
                                    {group.items.map((item, i) => (
                                        <li key={i} style={{ marginBottom: "0.3rem" }}>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
