import employeesData from "./employees.json";

export const employees = employeesData.map((emp) => ({
  id: emp.id,
  name: emp.name,
  department: emp.department,
  title: emp.title,
  availability: emp.availability_percent,
  skills: emp.self_reported_skills,
}));