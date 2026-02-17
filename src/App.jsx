"use client";
import "./App.css";
import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const initialMinutes = 10;
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60); // in seconds

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-300 to-purple-300">
      <div
        className="bg-black shadow-2xl rounded-3xl p-12 text-center 
                  w-[600px] aspect-[4/3] max-w-[90vw] max-h-[85vh]
                  flex flex-col items-center justify-center gap-6"
      >
        <div className="text-8xl sm:text-9xl font-mono font-bold text-white tracking-[0.15em]">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>

        {timeLeft === 0 && (
          <p className="text-red-500 font-semibold text-4xl animate-pulse">
            Time's UP!
          </p>
        )}
      </div>
    </div>
  );
}
