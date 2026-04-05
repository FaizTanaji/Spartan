export default function LiveBadge({ status, className = '' }) {
  if (status === 'live') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/20 border border-red-500/40 text-red-400 ${className}`}
      >
        <span className="w-2 h-2 rounded-full bg-red-500 live-pulse" />
        LIVE
      </span>
    );
  }
  if (status === 'upcoming') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/20 border border-blue-500/40 text-blue-400 ${className}`}
      >
        <span className="text-xs">🕐</span>
        UPCOMING
      </span>
    );
  }
  if (status === 'completed') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-500/20 border border-slate-500/40 text-slate-400 ${className}`}
      >
        <span className="text-xs">✓</span>
        COMPLETED
      </span>
    );
  }
  return null;
}
