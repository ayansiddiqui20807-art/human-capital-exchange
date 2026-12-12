import { employees } from "./employees";
import SkillMatcher from "./SkillMatcher";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="page-title">
        Human Capital Exchange
      </h1>

      <p className="page-subtitle">
        Discover hidden talent before hiring externally.
      </p>

      <div className="stats-grid">
  <div className="stat-card">
    <h2>{employees.length}</h2>
    <p>Total Employees</p>
  </div>

  <div className="stat-card">
    <h2>
      {[...new Set(employees.map(emp => emp.department))].length}
    </h2>
    <p>Departments</p>
  </div>

  <div className="stat-card">
    <h2>
      {Math.round(
        employees.reduce(
          (sum, emp) => sum + emp.availability,
          0
        ) / employees.length
      )}%
    </h2>
    <p>Average Availability</p>
  </div>
</div>
      <SkillMatcher />
      <h2 className="section-title">
         Internal Talent Directory
      </h2>

      <div className="employee-grid">
        {employees.map((emp) => (
          <div
            key={emp.id}
            className="employee-card"
          >
            <h3>{emp.name}</h3>
            <p>Role: {emp.title}</p>
            <p>Department: {emp.department}</p>
            <p>Availability: {emp.availability}%</p>
            <p>Skills: {emp.skills.join(", ")}</p>
          </div>
        ))}
      </div>

      
    </div>
  );
}

export default App;