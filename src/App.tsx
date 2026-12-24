import { useEffect, useState } from "react";
import "./App.css";

type Application = {
  id: number;
  company: string;
  role: string;
  status: string;
};

function App() {
  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem("applications-react");
    return saved ? JSON.parse(saved) : [
      { id: 1, company: "PayPal", role: "AI/ML Engineer", status: "Applied" },
      { id: 2, company: "ClearTax", role: "Integration Intern", status: "Applied" },
      { id: 3, company: "TrueFoundry", role: "Backend Intern", status: "Applied" }
    ];
  });
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("applications-react", JSON.stringify(applications));
  }, [applications]);

  function addApplication(event: React.FormEvent) {
    event.preventDefault();
    setApplications([
      ...applications,
      { id: Date.now(), company: company, role: role, status: "Applied" }
    ]);
    setCompany("");
    setRole("");
  }

  function deleteApplication(id: number) {
    setApplications(applications.filter((app) => app.id !== id));
  }

  function updateStatus(id: number, status: string) {
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, status: status } : app
      )
    );
  }

  const filtered = applications.filter((app) =>
    app.company.toLowerCase().includes(search.toLowerCase()) ||
    app.role.toLowerCase().includes(search.toLowerCase())
  );

  const interviews = applications.filter((app) => app.status === "Interview").length;
  const offers = applications.filter((app) => app.status === "Offer").length;

  return (
    <div>
      <h1>My Applications</h1>
      <p>Total: {applications.length} | Interviews: {interviews} | Offers: {offers}</p>

      <form onSubmit={addApplication}>
        <input
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          placeholder="Company"
          required
        />
        <input
          value={role}
          onChange={(event) => setRole(event.target.value)}
          placeholder="Role"
          required
        />
        <button type="submit">Add Application</button>
      </form>

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search company or role"
      />

      {filtered.map((app) => (
        <div key={app.id}>
          {app.company} — {app.role}{" "}
          <select
            value={app.status}
            onChange={(event) => updateStatus(app.id, event.target.value)}
          >
            <option>Applied</option>
            <option>Assessment</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>{" "}
          <button onClick={() => deleteApplication(app.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;