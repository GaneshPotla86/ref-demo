import {useState,useRef, use} from "react";
export const StopWatch = () => {
    const [time, setTime] = useState(0);
    const intervalRef = useRef(null);
    let intervalId;
    const start=()=>{
        intervalRef.current=setInterval(()=>{
            setTime((prevTime)=>prevTime+1)
        },1000)

    }
    const stop=()=>{
        clearInterval(intervalRef.current);
    }

    return (
        <div>
            <h1>Time: {time}</h1>
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>

        </div>
    )
}