function Loader({ label = "Loading secure data" }) {
  return (
    <div className="loader-wrap">
      <span className="loader" />
      <p>{label}</p>
    </div>
  );
}

export default Loader;
