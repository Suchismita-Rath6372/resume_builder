export const generatePassword = (name, dob) => {
  if (!name || !dob) return "Your_name_DOB";

  return `${name.replace(/\s+/g, "")}-${dob}`;
};