import { useRef, useState } from "react";

const Timer = () => {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const timerRef = useRef<number | null>(null);

    const startTimer = () => {
        if (timerRef.current) return;
        timerRef.current = setInterval(() => {
            setTime(prev => prev + 1);
        }, 1000);
        setIsRunning(true);
    };

    const stopTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setIsRunning(false);
    };

    const resetTimer = () => {
        stopTimer();
        setTime(0);
    };

    const toggleTimer = () => {
        if (isRunning) stopTimer();
        else startTimer();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white font-mono p-6">
            <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)] p-8 flex flex-col items-center space-y-8">

                <h1 className="text-4xl font-bold tracking-wide text-gray-200">
                    Timer
                </h1>

                <div className="relative flex items-center justify-center w-40 h-40 sm:w-48 sm:h-48 rounded-full border-4 border-blue-500/30 bg-blue-500/10 shadow-inner">
                    <span className="text-5xl sm:text-6xl font-extrabold text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]">
                        {time.toString().padStart(2, "0")}s
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
                    <button
                        onClick={toggleTimer}
                        className={`flex-1 sm:flex-none px-8 py-3 rounded-2xl font-semibold text-lg tracking-wider transition-all duration-300 active:scale-95 text-center shadow-md ${
                            isRunning
                                ? "bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 border border-yellow-400/30"
                                : "bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-400/30"
                        }`}
                    >
                        {isRunning ? "Pause" : "Start"}
                    </button>

                    <button
                        onClick={resetTimer}
                        className="flex-1 sm:flex-none px-8 py-3 rounded-2xl font-semibold text-lg tracking-wider border border-red-400/30 bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-all duration-300 active:scale-95 text-center shadow-md"
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Timer;
