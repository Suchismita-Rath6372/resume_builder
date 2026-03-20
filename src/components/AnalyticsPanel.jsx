import React from "react";
import { analyzeText } from "../utils/analytics";

const AnalyticsPanel = ({ data }) => {

  const text = `${data.summary} ${data.skills.join(" ")}`;
  const stats = analyzeText(text);

  return (
    <div>
      <h3>Resume Analytics</h3>

      <p>Words: {stats.words}</p>
      <p>Characters: {stats.characters}</p>
      <p>Paragraphs: {stats.paragraphs}</p>
      <p>Reading Time: {stats.readingTime} min</p>

      {stats.words > 700 && (
        <p style={{ color: "red" }}>
          The recommended resume length is under 700 words.
        </p>
      )}
    </div>
  );
};

export default AnalyticsPanel;