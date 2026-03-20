import React from "react";
import { generatePassword } from "../utils/generatePassword";
import { downloadPDF } from "../utils/downloadPdf";

const DownloadSection = ({ formData }) => {

  const handleDownload = () => {
    const password = generatePassword(formData.name, formData.dob);

    downloadPDF(formData); // ✅ pass full data

    alert("Your PDF Password: " + password); // show password
  };

  return (
    <div className="mt-3">
      <button className="btn btn-primary" onClick={handleDownload}>
        Download Resume
      </button>
    </div>
  );
};

export default DownloadSection;