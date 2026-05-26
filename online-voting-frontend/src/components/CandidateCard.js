function CandidateCard({ candidate, totalVotes = 0, onVote, voting = false, disabled = false }) {
  const votes = Number(candidate.voteCount || 0);
  const percent = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;

  return (
    <article className="candidate-card">
      <div className="candidate-top">
        <div className="avatar">{candidate.name?.charAt(0) || "C"}</div>
        <div>
          <h3>{candidate.name}</h3>
          <p>{candidate.party}</p>
        </div>
      </div>

      <div className="progress-meta">
        <span>{votes} votes</span>
        <strong>{percent}%</strong>
      </div>
      <div className="progress-track">
        <span style={{ width: `${percent}%` }} />
      </div>

      {onVote && (
        <button
          className="primary-button full"
          disabled={disabled || voting}
          onClick={() => onVote(candidate.id)}
        >
          {voting ? "Casting vote..." : "Vote Candidate"}
        </button>
      )}
    </article>
  );
}

export default CandidateCard;
