import { useEffect, useMemo, useState } from "react";
import Alert from "../components/Alert";
import CandidateCard from "../components/CandidateCard";
import Loader from "../components/Loader";
import { candidateApi, getApiMessage } from "../services/api";
import { useAuth } from "../services/AuthContext";

function Voting() {
  const { user, login } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [votingId, setVotingId] = useState(null);

  const totalVotes = useMemo(
    () => candidates.reduce((sum, candidate) => sum + Number(candidate.voteCount || 0), 0),
    [candidates]
  );

  const loadCandidates = async () => {
    setLoading(true);
    try {
      const response = await candidateApi.list();
      setCandidates(response.data || []);
    } catch (error) {
      setAlert({ type: "error", message: getApiMessage(error) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  const handleVote = async (candidateId) => {
    if (!user?.id) {
      setAlert({
        type: "error",
        message: "This login is missing a backend user ID. Register through this UI once, then vote.",
      });
      return;
    }

    setVotingId(candidateId);
    setAlert(null);

    try {
      const response = await candidateApi.vote({ userId: user.id, candidateId });
      const message = typeof response.data === "string" ? response.data : "Vote casted successfully!";
      setAlert({
        type: message.toLowerCase().includes("success") ? "success" : "info",
        message,
      });
      login({ ...user, voted: true });
      await loadCandidates();
    } catch (error) {
      setAlert({ type: "error", message: getApiMessage(error) });
    } finally {
      setVotingId(null);
    }
  };

  return (
    <section className="page">
      <div className="section-heading">
        <span className="eyebrow">Secure ballot</span>
        <h1>Choose your candidate</h1>
        <p>Every vote is submitted to the Spring Boot API with duplicate vote prevention.</p>
      </div>

      <Alert type={alert?.type} message={alert?.message} />

      {loading ? (
        <Loader label="Fetching candidates" />
      ) : (
        <div className="card-grid">
          {candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              totalVotes={totalVotes}
              onVote={handleVote}
              voting={votingId === candidate.id}
              disabled={user?.voted}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Voting;
