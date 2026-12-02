import { useState } from 'react';
import { useEffect } from 'react';
export default function Stopwatch() {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning]);
    return (
        <div>
            <h2>Stopwatch</h2>
            <p>Time: {new Date(time * 1000).toUTCString().substring(20,25)}</p>
            <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? 'Pause' : 'Start'}
            </button>
            <button onClick={() => setTime(0)}>Reset</button>
        </div>
    );
}