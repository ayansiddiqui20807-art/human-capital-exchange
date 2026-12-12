import { useState } from "react";
import { employees } from "./employees";

function SkillMatcher() {
  const [skills, setSkills] = useState("");
  const [results, setResults] = useState([]);

  const findMatches = () => {
    const requiredSkills = skills
      .split(",")
      .map(skill => skill.trim());

    const matches = employees.map(emp => {
      const matched = requiredSkills.filter(skill =>
        emp.skills.includes(skill)
      );

      const score = Math.round(
        (matched.length / requiredSkills.length) * 100
      );

      return {
        ...emp,
        score,
      };
    });

    matches.sort((a, b) => b.score - a.score);

    setResults(matches);
  };

  return (
    <div>
      <h2>Opportunity Matcher</h2>

      <input
        type="text"
        placeholder="SQL, Excel, Power BI"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <button onClick={findMatches}>
        Find Candidates
      </button>

      {results.map(emp => (
        <div key={emp.id}>
          <h3>{emp.name}</h3>
          <p>Match Score: {emp.score}%</p>
        </div>
      ))}
    </div>
  );
}

export default SkillMatcher;