import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert";
import CandidateCard from "../components/CandidateCard";
import Loader from "../components/Loader";
import StatCard from "../components/StatCard";
import WinnerHighlight from "../components/WinnerHighlight";
import { candidateApi, getApiMessage } from "../services/api";

function Results() {
  const [candidates, setCandidates] = useState([]);
  const [winner, setWinner] = useState(null);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);

  const totalVotes = useMemo(
    () => candidates.reduce((sum, candidate) => sum + Number(candidate.voteCount || 0), 0),
    [candidates]
  );

  useEffect(() => {
    const loadResults = async () => {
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

    loadResults();
  }, []);

  return (
    <section className="page">
      <div className="section-heading">
        <span className="eyebrow">Election results</span>
        <h1>Live voting intelligence</h1>
        <p>Transparent progress bars and winner details from your backend result API.</p>
      </div>

      <Alert type={alert?.type} message={alert?.message} />

      {loading ? (
        <Loader label="Calculating results" />
      ) : (
        <>
          <WinnerHighlight winner={winner} />
          <div className="stats-grid">
            <StatCard label="Candidates" value={candidates.length} detail="In this election" />
            <StatCard label="Total votes" value={totalVotes} detail="Counted ballots" />
            <StatCard label="Leader" value={winner?.name || "Pending"} detail={winner?.party} />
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

export default Results;
