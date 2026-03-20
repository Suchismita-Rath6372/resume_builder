import html2pdf from "html2pdf.js";
import { generatePassword } from "./generatePassword";

export const downloadPDF = (formData) => {
  const element = document.querySelector(".resume");

  const password = generatePassword(formData.name, formData.dob);

  const opt = {
    margin: 0.5,
    filename: "resume.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };

  html2pdf()
    .from(element)
    .set(opt)
    .save();

  alert("PDF Password: " + password);
};