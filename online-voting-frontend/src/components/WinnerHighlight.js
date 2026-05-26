function WinnerHighlight({ winner }) {
  if (!winner) {
    return (
      <section className="winner-panel">
        <span className="eyebrow">Winner</span>
        <h2>No winner available yet</h2>
        <p>Results will appear once candidates and votes are available.</p>
      </section>
    );
  }

  return (
    <section className="winner-panel">
      <span className="eyebrow">Leading winner</span>
      <div className="winner-grid">
        <div>
          <h2>{winner.name}</h2>
          <p>{winner.party}</p>
        </div>
        <strong>{winner.voteCount || 0} votes</strong>
      </div>
    </section>
  );
}

export default WinnerHighlight;
