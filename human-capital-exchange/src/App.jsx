import { employees } from "./employees";
import SkillMatcher from "./SkillMatcher";
function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Human Capital Exchange</h1>

      <p>
        Discover hidden talent before hiring externally.
      </p>

      <h2>Employees</h2>

      {employees.map((emp) => (
        <div
          key={emp.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <h3>{emp.name}</h3>
          <p>Role: {emp.title}</p>
          <p>Department: {emp.department}</p>
          <p>Availability: {emp.availability}%</p>
          <p>Skills: {emp.skills.join(", ")}</p>
        </div>
      ))}
      <SkillMatcher />
    </div>
  );
}

export default App;