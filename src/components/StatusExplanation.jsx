function StatusExplanation({ status }) {
  if (!status) return null;

  if (status >= 100 && status < 200)
    return <p>ℹ️ Informational Response</p>;

  if (status >= 200 && status < 300)
    return <p>✅ Request Successful</p>;

  if (status >= 300 && status < 400)
    return <p>🔄 Redirection</p>;

  if (status >= 400 && status < 500)
    return <p>❌ Client Error</p>;

  return <p>🚨 Server Error</p>;
}

export default StatusExplanation;