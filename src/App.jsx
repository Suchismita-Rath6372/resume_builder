import React, { useState } from "react";
import DownloadSection from "./components/DownloadSection";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import AnalyticsPanel from "./components/AnalyticsPanel";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    summary: "",
    skills: [],
    experience: []
  });

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Resume Builder</h1>

      <div className="row">
        
        <div className="col-md-5">
          <div className="card p-3 shadow">
            <h4 className="mb-3">Fill Details</h4>
            <ResumeForm formData={formData} setFormData={setFormData} />
          </div>
        </div>

        <div className="col-md-7">
          <div className="card p-3 shadow mb-3">
            <ResumePreview data={formData} />
          </div>

          <div className="card p-3 shadow">
            <AnalyticsPanel data={formData} />
          </div>
        </div>

          <div className="col-md-12">
            <DownloadSection formData={formData} />
          </div>
      </div>
    </div>
  );
}

export default App;