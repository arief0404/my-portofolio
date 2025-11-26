import React from "react";

const Education = () => {
  const schools = [
    {
      level: "Bachelor's Degree",
      name: "Universitas Ahmad Dahlan",
      major: "Informatics",
      year: "2021 – 2025",
      gpa: "GPA 3.61 / 4.00",
    },
    {
      level: "Senior High School",
      name: "SMA Muhammadiyah 1 Pekanbaru",
      major: "Science",
      year: "2018 – 2021",
      gpa: "Score 90.31 / 100",
    }
  ];

  return (
    <section>
      <div className="card-dark">
        <h2 className="text-center mb-4">Education</h2>

        <div className="d-flex flex-column gap-4">
          {schools.map((item, index) => (
            <div
              key={index}
              className="p-3 rounded"
              style={{
                backgroundColor: "#2a2f37",
                borderLeft: "4px solid #4cc9f0",
              }}
            >
              <h5 className="m-0">{item.level}</h5>
              <p className="m-0 opacity-75">{item.name}</p>
              <p className="m-0">{item.major !== "-" ? item.major : ""}</p>
              <small className="opacity-75">{item.year}</small>
              <p className="m-0 accent fw-bold">{item.gpa}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
