import { team } from "../../../data/team";

export default function listEmp() {
  return (
    <div>
      {team.map((emp) => (
        <h1>{emp.name}</h1>
      ))}
    </div>
  );
}
