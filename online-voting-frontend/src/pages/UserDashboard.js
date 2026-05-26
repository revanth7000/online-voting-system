import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";
import { useAuth } from "../services/AuthContext";

function UserDashboard() {
  const { user } = useAuth();

  return (
    <section className="page dashboard-page">
      <div className="section-heading">
        <span className="eyebrow">Voter dashboard</span>
        <h1>Hello, {user?.name || "Voter"}</h1>
        <p>Everything you need to participate in the current election is ready here.</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Voter ID" value={user?.id || "Synced"} detail={user?.email} />
        <StatCard
          label="Vote status"
          value={user?.voted ? "Completed" : "Pending"}
          detail="One vote allowed"
        />
        <StatCard label="Role" value={user?.role || "USER"} detail="Protected access" />
      </div>

      <div className="dashboard-grid">
        <article className="glass-panel">
          <h2>Cast your ballot</h2>
          <p>Review candidates and submit your final vote. Duplicate voting is blocked by backend logic.</p>
          <Link className="primary-button" to="/vote">
            Go to voting
          </Link>
        </article>
        <article className="glass-panel">
          <h2>Track results</h2>
          <p>See vote progress bars, leading candidate, and the winner endpoint response.</p>
          <Link className="ghost-button" to="/results">
            View results
          </Link>
        </article>
      </div>
    </section>
  );
}

export default UserDashboard;
