import React, { useState, useRef, useEffect } from "react";

function Stopwatch() {

    const [isRunning, setIsRunning] = useState(false);
    const [elapsedtime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null)
    const starttimeref = useRef(0)

    useEffect(() => {

        if (isRunning) {
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - starttimeref.current)
            }, 10);
        }

        return () => {
            clearInterval(intervalIdRef.current)
        }

    }, [isRunning]);

    function start() {
        setIsRunning(true);
        starttimeref.current = Date.now() - elapsedtime

    }
    function stop() {
        setIsRunning(false)
    }
    function reset() {
        setElapsedTime(0);
        setIsRunning(false)
    }
    function formatTime() {
        let hours = Math.floor(elapsedtime / (1000 * 60 * 60));
        let minutes = Math.floor(elapsedtime / (1000 * 60) % 60);
        let seconds = Math.floor(elapsedtime / (1000) % 60);
        let miliseconds = Math.floor((elapsedtime % 1000) / 10);
        return `${hours} :${minutes}:${seconds} `;
    }
    return (
        <div className="stopwatch" >
            <div className="display" >{formatTime()} </div>
            <div className="controls"  >
                <button onClick={start} className="start-btn" >Start</button>
                <button onClick={stop} className="stop-btn" >Stop</button>
                <button onClick={reset} className="Reset-btn" >Reset</button>
            </div>

        </div>
    )
}

export default Stopwatch;
