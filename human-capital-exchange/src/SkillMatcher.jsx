import { useState } from "react";
import { employees } from "./employees";

function SkillMatcher() {
    const [skills, setSkills] = useState("");
    const [results, setResults] = useState([]);

    const findMatches = () => {
        const requiredSkills = skills
            .split(",")
            .map(skill => skill.trim())
            .filter(skill => skill.length > 0);

        const matches = employees.map((emp) => {
            const matched = requiredSkills.filter(skill =>
                emp.skills.some(
                    empSkill =>
                        empSkill.toLowerCase() === skill.toLowerCase()
                )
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
            <p>
                Enter required skills separated by commas
            </p>
            <input
                type="text"
                placeholder="Example: SQL, Excel, Power BI"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
            />

            <button onClick={findMatches}>
                Find Candidates
            </button>

            {results.map((emp) => (
                <div
                    key={emp.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        marginTop: "10px",
                        borderRadius: "8px"
                    }}
                >
                    <h3>{emp.name}</h3>
                    <p>Department: {emp.department}</p>
                    <p>Match Score: {emp.score}%</p>
                </div>
            ))}
        </div>
    );
}

export default SkillMatcher;