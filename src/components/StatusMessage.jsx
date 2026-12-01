export default function StatusMessage({ loading, error, onRetry }) {
  if (loading) {
    return <p role="status">Buscando livros...</p>;
  }

  if (error) {
    return (
      <div className="error" role="alert">
        <p>{error}</p>
        <button onClick={onRetry}>Tentar novamente</button>
      </div>
    );
  }

  return null;
}
