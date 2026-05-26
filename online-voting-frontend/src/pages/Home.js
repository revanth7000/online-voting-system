import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";

function Home() {
  return (
    <section className="page hero-page">
      <div className="hero-content">
        <span className="eyebrow">Verified, transparent, instant</span>
        <h1>Run secure elections with a production-grade voting experience.</h1>
        <p>
          VoteSphere brings voter registration, protected dashboards, candidate
          management, one-vote enforcement, live counts, and winner visibility
          into one polished full-stack platform.
        </p>

        <div className="hero-actions">
          <Link className="primary-button" to="/register">
            Create voter account
          </Link>
          <Link className="ghost-button" to="/login">
            Login to vote
          </Link>
        </div>

        <div className="stats-grid">
          <StatCard label="Security" value="BCrypt" detail="Encrypted accounts" />
          <StatCard label="Integrity" value="1 vote" detail="Duplicate prevention" />
          <StatCard label="Stack" value="REST" detail="Spring Boot APIs" />
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbital-card main">
          <span>Election Control</span>
          <strong>Live</strong>
          <div className="signal-bars">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="orbital-card floating one">
          <span>Voter turnout</span>
          <strong>78%</strong>
        </div>
        <div className="orbital-card floating two">
          <span>Ballot status</span>
          <strong>Verified</strong>
        </div>
      </div>
    </section>
  );
}

export default Home;
