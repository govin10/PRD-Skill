export function BusyOverlay({ mode }: { mode: 'send' | 'wait' }) {
  return (
    <div className="overlay" role="status" aria-live="assertive">
      <div>
        <div className="spin spin--big" aria-hidden="true" />
        <b>{mode === 'wait' ? 'Menunggu respons dari sistem…' : 'Memproses transfer…'}</b>
        <div className="small muted">Mohon tunggu, jangan tutup halaman ini.</div>
      </div>
    </div>
  );
}

export function Toast({ message }: { message: string }) {
  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}
