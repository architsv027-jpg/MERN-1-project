import { useCallback, useEffect, useState } from 'react';
import ApiResponsePanel from './components/ApiResponsePanel.jsx';
import StatusCard from './components/StatusCard.jsx';
import './App.css';

// Read the API base path from Vite environment variables (proxied in vite.config.js)
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

function App() {
  const [connectionState, setConnectionState] = useState('loading'); // 'loading' | 'connected' | 'error'
  const [activeEndpoint, setActiveEndpoint] = useState(`${API_BASE_URL}/health`);
  const [responseData, setResponseData] = useState(null);
  const [httpStatus, setHttpStatus] = useState(null);
  const [latencyMs, setLatencyMs] = useState(null);
  const [lastChecked, setLastChecked] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const requestEndpoint = useCallback(async (pathSuffix) => {
    const endpoint = `${API_BASE_URL}${pathSuffix}`;
    const startedAt = performance.now();

    setActiveEndpoint(endpoint);
    setConnectionState('loading');
    setErrorMessage('');

    try {
      const response = await fetch(endpoint, {
        headers: {
          Accept: 'application/json',
        },
      });

      const elapsedMs = Math.round(performance.now() - startedAt);
      const contentType = response.headers.get('content-type') || '';

      setHttpStatus(response.status);
      setLatencyMs(elapsedMs);
      setLastChecked(new Date().toLocaleTimeString());

      if (!contentType.includes('application/json')) {
        throw new Error(
          `Expected JSON from ${endpoint}, but received an unexpected response (HTTP ${response.status}). Ensure the Express server is running on port 8000.`
        );
      }

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || `Request failed with status ${response.status}`);
      }

      setResponseData(payload);
      setConnectionState('connected');
    } catch (err) {
      const elapsedMs = Math.round(performance.now() - startedAt);
      const isNetworkFailure =
        err instanceof TypeError || err.message.includes('Failed to fetch');

      if (isNetworkFailure) {
        setHttpStatus(null);
      }
      setLatencyMs(elapsedMs);
      setLastChecked(new Date().toLocaleTimeString());
      setResponseData(null);
      setConnectionState('error');
      setErrorMessage(
        isNetworkFailure
          ? 'Unable to reach the backend server. Make sure the Express server is running on http://localhost:8000 and the Vite proxy is active.'
          : err.message
      );
    }
  }, []);

  // Automatically check backend health when the dashboard mounts
  useEffect(() => {
    requestEndpoint('/health');
  }, [requestEndpoint]);

  const isLoading = connectionState === 'loading';

  const backendBadge =
    connectionState === 'connected'
      ? { label: 'Connected', variant: 'success' }
      : connectionState === 'loading'
        ? { label: 'Checking...', variant: 'warning' }
        : { label: 'Disconnected', variant: 'danger' };

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <span className="header-badge">Developer Dashboard</span>
          <h1 className="dashboard-title">Level 1 MERN Stack</h1>
          <p className="dashboard-subtitle">
            React + Vite client communicating with Express API through the local development proxy.
          </p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => requestEndpoint('/health')}
            disabled={isLoading}
          >
            {isLoading && <span className="spinner" aria-hidden="true" />}
            {isLoading ? 'Checking Connection...' : 'Check Backend Connection'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => requestEndpoint('')}
            disabled={isLoading}
          >
            Test /api Welcome
          </button>
        </div>
      </header>

      <div className="status-grid">
        <StatusCard
          title="Frontend Status"
          description="React + Vite single-page application running in your browser."
          badgeLabel="Online"
          variant="success"
          details={[
            { label: 'Framework', value: 'React 19 + Vite' },
            { label: 'API Base URL', value: API_BASE_URL },
            { label: 'Mode', value: import.meta.env.MODE },
          ]}
        />

        <StatusCard
          title="Backend Connection Status"
          description="Live connectivity check between Vite dev proxy and Express server."
          badgeLabel={backendBadge.label}
          variant={backendBadge.variant}
          details={[
            { label: 'Target Endpoint', value: activeEndpoint },
            {
              label: 'Response Time',
              value: latencyMs !== null ? `${latencyMs} ms` : 'Pending',
            },
            { label: 'Last Checked', value: lastChecked || 'Pending' },
          ]}
        />
      </div>

      <ApiResponsePanel
        endpoint={activeEndpoint}
        httpStatus={httpStatus}
        latencyMs={latencyMs}
        lastChecked={lastChecked}
        isLoading={isLoading}
        error={errorMessage}
        data={responseData}
      />
    </main>
  );
}

export default App;
