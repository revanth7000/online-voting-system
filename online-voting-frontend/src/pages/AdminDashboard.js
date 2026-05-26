import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert";
import CandidateCard from "../components/CandidateCard";
import Loader from "../components/Loader";
import StatCard from "../components/StatCard";
import WinnerHighlight from "../components/WinnerHighlight";
import { candidateApi, getApiMessage } from "../services/api";
import { getRegisteredUsers } from "../services/storage";

function AdminDashboard() {
  const [form, setForm] = useState({ name: "", party: "" });
  const [candidates, setCandidates] = useState([]);
  const [winner, setWinner] = useState(null);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const users = getRegisteredUsers();

  const totalVotes = useMemo(
    () => candidates.reduce((sum, candidate) => sum + Number(candidate.voteCount || 0), 0),
    [candidates]
  );

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const candidateResponse = await candidateApi.list();
      const nextCandidates = candidateResponse.data || [];
      setCandidates(nextCandidates);

      if (nextCandidates.length) {
        const winnerResponse = await candidateApi.winner();
        setWinner(winnerResponse.data || null);
      } else {
        setWinner(null);
      }
    } catch (error) {
      setAlert({ type: "error", message: getApiMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setAlert(null);

    try {
      await candidateApi.add({ ...form, voteCount: 0 });
      setForm({ name: "", party: "" });
      setAlert({ type: "success", message: "Candidate added successfully." });
      await loadAdminData();
    } catch (error) {
      setAlert({ type: "error", message: getApiMessage(error) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page dashboard-page">
      <div className="section-heading">
        <span className="eyebrow">Admin console</span>
        <h1>Election command center</h1>
        <p>Add candidates, monitor turnout, view users, and manage the election lifecycle.</p>
      </div>

      <Alert type={alert?.type} message={alert?.message} />

      {loading ? (
        <Loader label="Loading election console" />
      ) : (
        <>
          <div className="stats-grid">
            <StatCard label="Candidates" value={candidates.length} detail="Registered nominees" />
            <StatCard label="Votes" value={totalVotes} detail="Submitted ballots" />
            <StatCard label="Users" value={users.length} detail="Local registered view" />
          </div>

          <div className="admin-grid">
            <article className="glass-panel">
              <h2>Add candidate</h2>
              <form className="form" onSubmit={handleSubmit}>
                <label>
                  Candidate name
                  <input name="name" value={form.name} onChange={handleChange} required />
                </label>
                <label>
                  Party
                  <input name="party" value={form.party} onChange={handleChange} required />
                </label>
                <button className="primary-button full" disabled={saving}>
                  {saving ? "Adding..." : "Add candidate"}
                </button>
              </form>
            </article>

            <WinnerHighlight winner={winner} />

            <article className="glass-panel">
              <h2>Manage election</h2>
              <div className="status-list">
                <span>Registration window <strong>Open</strong></span>
                <span>Voting status <strong>Active</strong></span>
                <span>Result publishing <strong>Live</strong></span>
              </div>
            </article>

            <article className="glass-panel">
              <h2>Users</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((item) => (
                      <tr key={item.email}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.role}</td>
                      </tr>
                    ))}
                    {!users.length && (
                      <tr>
                        <td colSpan="3">No locally registered users yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          </div>

          <div className="card-grid">
            {candidates.map((candidate) => (
              <CandidateCard key={candidate.id} candidate={candidate} totalVotes={totalVotes} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default AdminDashboard;
