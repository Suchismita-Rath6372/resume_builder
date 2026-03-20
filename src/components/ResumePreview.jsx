import React from "react";

const ResumePreview = ({ data }) => {
  return (
    <div className="resume bg-white p-4 border">

      {/* HEADER */}
      <div className="text-center mb-3">
        <h2 className="fw-bold text-primary">
          {data.name || "Your Name"}
        </h2>
        <p className="mb-1">{data.title || "Your Job Title"}</p>
      </div>

      <hr />

      {/* SUMMARY */}
      <div className="mb-3">
        <h5 className="border-bottom pb-1">Summary</h5>
        <p>{data.summary || "Write a short professional summary..."}</p>
      </div>

      {/* SKILLS */}
      <div className="mb-3">
        <h5 className="border-bottom pb-1">Skills</h5>
        <div className="d-flex flex-wrap">
          {data.skills.length > 0 ? (
            data.skills.map((skill, i) => (
              <span key={i} className="badge bg-primary m-1">
                {skill}
              </span>
            ))
          ) : (
            <p>No skills added</p>
          )}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="mb-3">
        <h5 className="border-bottom pb-1">Experience</h5>

        {data.experience.length > 0 ? (
          data.experience.map((exp, i) => (
            <div key={i} className="mb-2">
              <strong>{exp.role || "Role"}</strong>
              <p className="mb-0 text-muted">
                {exp.company || "Company"}
              </p>
            </div>
          ))
        ) : (
          <p>No experience added</p>
        )}
      </div>

    </div>
  );
};

export default ResumePreview;