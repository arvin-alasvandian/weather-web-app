import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white/80 backdrop-blur-md px-6 py-2 rounded-full shadow text-blue-600 font-mono font-semibold text-lg">
      🕒 {time}
    </div>
  );
}

export default Clock;
