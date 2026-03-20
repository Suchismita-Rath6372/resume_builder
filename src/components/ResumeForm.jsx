import React from "react";
import SkillsInput from "./SkillsInput";

const ResumeForm = ({ formData, setFormData }) => {

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [...formData.experience, { company: "", role: "" }]
    });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...formData.experience];
    updated[index][field] = value;
    setFormData({ ...formData, experience: updated });
  };

  return (
    <div>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="title" placeholder="Title" onChange={handleChange} />

      <textarea name="summary" placeholder="Summary" onChange={handleChange} />

      <SkillsInput formData={formData} setFormData={setFormData} />

      <button onClick={addExperience}>Add Experience</button>

      {formData.experience.map((exp, i) => (
        <div key={i}>
          <input
            placeholder="Company"
            onChange={(e) => updateExperience(i, "company", e.target.value)}
          />
          <input
            placeholder="Role"
            onChange={(e) => updateExperience(i, "role", e.target.value)}
          />
        </div>
      ))}
    </div>
  );
};

export default ResumeForm;