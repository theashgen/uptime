function Pulse() {
  return (
    <svg viewBox="0 0 48 48" width="36" height="36" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#105c50" />
      <path d="M7 25h9l5-13 7 24 5-11h8" stroke="#adf8ce"
        strokeWidth="3" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

export function App() {
  return (
    <>
      <header><Pulse /> Uptime</header>
      <main>
        <h1>Monitors <span>0</span></h1>
        <section aria-labelledby="empty">
          <svg width="176" height="84" viewBox="0 0 176 84" aria-hidden="true">
            <g stroke="#dbeae4" strokeDasharray="3 4">
              <path d="M0 20h176M0 42h176M0 64h176M44 0v84M88 0v84M132 0v84" />
            </g>
            <path d="M8 42h48l10-12 12 32 13-52 13 42 9-10h47"
              stroke="#16826b" strokeWidth="3" strokeLinejoin="round" fill="none" />
            <circle cx="160" cy="42" r="5" fill="#16826b" />
          </svg>
          <h2 id="empty">No monitors yet</h2>
          <p>Once you add a website, its status and response time will appear here.</p>
        </section>
      </main>
    </>
  );
}
