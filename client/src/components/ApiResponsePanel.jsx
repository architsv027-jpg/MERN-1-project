/**
 * Displays the raw JSON payload returned by the Express API or a clear error alert.
 */
function ApiResponsePanel({
  endpoint,
  httpStatus,
  latencyMs,
  lastChecked,
  isLoading,
  error,
  data,
}) {
  return (
    <section className="card response-panel" aria-label="API Response Display">
      <div className="card-header">
        <h2 className="card-title">API Response Display</h2>
        {httpStatus !== null && (
          <span
            className={`status-badge ${
              httpStatus >= 200 && httpStatus < 300
                ? 'status-badge--success'
                : 'status-badge--danger'
            }`}
          >
            HTTP {httpStatus}
          </span>
        )}
      </div>

      <div className="response-meta">
        <span>
          Endpoint: <code>GET {endpoint}</code>
        </span>
        <span>
          Latency: <strong>{latencyMs !== null ? `${latencyMs} ms` : '—'}</strong>
        </span>
        <span>
          Last Checked: <strong>{lastChecked || 'Not checked yet'}</strong>
        </span>
      </div>

      {error && (
        <div className="alert-error" role="alert">
          <strong>Backend Unavailable</strong>
          <span>{error}</span>
        </div>
      )}

      <pre className="code-block">
        {isLoading
          ? 'Requesting backend endpoint...'
          : data
            ? JSON.stringify(data, null, 2)
            : '// Click "Check Backend Connection" to inspect the API response.'}
      </pre>
    </section>
  );
}

export default ApiResponsePanel;
