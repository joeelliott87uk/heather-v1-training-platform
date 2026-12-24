import { useEffect, useState } from "react";

type Health = { status: string; model: string };

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/health", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(setHealth)
      .catch(err => { if (!controller.signal.aborted) setError(String(err)); });
    return () => controller.abort();
  }, []);

  return (
    <main>
      <small>Starter workspace</small>
      <h1>Heather v1 Training System</h1>
      {health ? (
        <dl>
          <dt>API</dt><dd>{health.status}</dd>
          <dt>Model</dt><dd>{health.model}</dd>
        </dl>
      ) : <p>{error ? `Backend offline (${error})` : 'Checking /api/health...'}</p>}
    </main>
  );
}
