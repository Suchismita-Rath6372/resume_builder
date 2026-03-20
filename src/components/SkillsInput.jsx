import React, { useState } from "react";

const SkillsInput = ({ formData, setFormData }) => {
  const [input, setInput] = useState("");

  const addSkill = () => {
    if (!input) return;

    const newSkills = [...formData.skills, input];

    setFormData({ ...formData, skills: newSkills });
    setInput("");
  };

  const duplicates = formData.skills.filter(
    (skill, index, arr) =>
      arr.indexOf(skill.toLowerCase()) !== index
  );

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter skill"
      />
      <button onClick={addSkill}>Add</button>

      <ul>
        {formData.skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      {duplicates.map((d, i) => (
        <p key={i} style={{ color: "red" }}>
          Duplicate skill detected: {d}
        </p>
      ))}
    </div>
  );
};

export default SkillsInput;