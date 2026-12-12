import { useState } from "react";
import { employees } from "./employees";

function SkillMatcher() {
    const [skills, setSkills] = useState("");
    const [results, setResults] = useState([]);

    const findMatches = () => {
        const requiredSkills = skills
            .split(",")
            .map((skill) => skill.trim())
            .filter((skill) => skill.length > 0);

        const matches = employees.map((emp) => {
            const matched = requiredSkills.filter((skill) =>
                emp.skills.some(
                    (empSkill) =>
                        empSkill.toLowerCase() === skill.toLowerCase()
                )
            );

            const score = Math.round(
                (matched.length / requiredSkills.length) * 100
            );
            const missingSkills = requiredSkills.filter(
                (skill) =>
                    !matched.some(
                        (matchedSkill) =>
                            matchedSkill.toLowerCase() === skill.toLowerCase()
                    )

            );

            return {
                ...emp,
                score,
                matchedSkills: matched,
                missingSkills,
            };
        });

        const filteredMatches = matches
            .filter((emp) => emp.score > 0)
            .sort((a, b) => b.score - a.score);

        setResults(filteredMatches);
        const missingSkills = requiredSkills.filter(
            (skill) =>
                !matched.some(
                    (matchedSkill) =>
                        matchedSkill.toLowerCase() === skill.toLowerCase()
                )
        );
    };

    return (
        <div className="matcher-container">
            <h2>Opportunity Matcher</h2>

            <p>
                Enter required skills separated by commas
            </p>

            <input className="matcher-input"
                type="text"
                placeholder="Example: SQL, Excel, Power BI"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
            />

            <button
                className="matcher-button"
                onClick={findMatches}
            >
                Find Candidates
            </button>

            {results.length > 0 ? (
                results.map((emp) => (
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
                        <p>Role: {emp.title}</p>
                        <p>Department: {emp.department}</p>
                        <p>Availability: {emp.availability}%</p>
                        <p>
                            Matching Skills: {emp.matchedSkills.join(", ")}
                        </p>
                        <p>
                            Missing Skills: {emp.missingSkills.join(", ")}
                        </p>
                    </div>
                ))
            ) : null}
        </div>
    );
}

export default SkillMatcher;