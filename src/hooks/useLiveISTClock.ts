import { useEffect, useState } from 'react';

function formatIST12Hour(date: Date): string {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return `${formatted.toUpperCase()} IST`;
}

export function useLiveISTClock(): string {
  const [istTime, setIstTime] = useState<string>(() => formatIST12Hour(new Date()));

  useEffect(() => {
    const sync = () => setIstTime(formatIST12Hour(new Date()));
    sync();
    const id = window.setInterval(sync, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return istTime;
}
