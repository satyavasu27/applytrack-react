import { useEffect, useState } from "react";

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
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-center text-3xl font-bold text-gray-900">ApplyTrack</h1>
        <p className="mt-1 text-center text-gray-500">Track your internship applications</p>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="rounded-xl bg-white p-4 text-center shadow">
            <p className="text-2xl font-bold">{applications.length}</p>
            <p className="text-sm text-gray-500">Total</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow">
            <p className="text-2xl font-bold text-blue-600">{interviews}</p>
            <p className="text-sm text-gray-500">Interviews</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-center shadow">
            <p className="text-2xl font-bold text-green-600">{offers}</p>
            <p className="text-sm text-gray-500">Offers</p>
          </div>
        </div>

        <form onSubmit={addApplication} className="mt-6 flex gap-2">
          <input
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="Company"
            required
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
          />
          <input
            value={role}
            onChange={(event) => setRole(event.target.value)}
            placeholder="Role"
            required
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
          />
          <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
            Add
          </button>
        </form>

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search company or role"
          className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2"
        />

        <div className="mt-4 space-y-3">
          {filtered.map((app) => (
            <div key={app.id} className="flex items-center justify-between rounded-xl bg-white p-4 shadow">
              <div>
                <p className="font-semibold text-gray-900">{app.company}</p>
                <p className="text-sm text-gray-500">{app.role}</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={app.status}
                  onChange={(event) => updateStatus(app.id, event.target.value)}
                  className="rounded-lg border border-gray-300 px-2 py-1 text-sm"
                >
                  <option>Applied</option>
                  <option>Assessment</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
                <button
                  onClick={() => deleteApplication(app.id)}
                  className="rounded-lg bg-red-50 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-100"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;