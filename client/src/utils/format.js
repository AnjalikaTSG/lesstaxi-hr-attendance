export const formatTime = (value) =>
  value ? new Date(value).toLocaleTimeString('en-GB', { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit' }) : '—';

export const formatDuration = (start, end) => {
  if (!end) return 'In progress';
  const minutes = Math.floor((new Date(end) - new Date(start)) / 60000);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

export const formatMinutes = (minutes) => `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
