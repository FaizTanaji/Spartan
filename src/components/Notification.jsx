import { useStreaming } from '../context/StreamingContext';

export default function Notification() {
  const { notification } = useStreaming();

  if (!notification) return null;

  const colorMap = {
    success: 'bg-green-500/20 border-green-500/40 text-green-300',
    error: 'bg-red-500/20 border-red-500/40 text-red-300',
    info: 'bg-blue-500/20 border-blue-500/40 text-blue-300',
  };

  return (
    <div
      key={notification.id}
      className={`fixed top-20 right-4 z-50 max-w-sm px-5 py-4 rounded-2xl border backdrop-blur-xl shadow-2xl
        ${colorMap[notification.type] || colorMap.info}
        animate-in slide-in-from-right duration-300`}
      style={{
        animation: 'slideInRight 0.3s ease',
      }}
    >
      <p className="text-sm font-semibold">{notification.message}</p>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
