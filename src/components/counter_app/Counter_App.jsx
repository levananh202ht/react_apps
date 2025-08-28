import { useState } from "react";


function Counter_App() {
    const [counter, setCounter] = useState(0)
    console.log(counter);
    

    const handleIncrease = () => {
        setCounter(counter + 1)
    }
    const handleDecrease = () => {
        setCounter(counter - 1)
    }
    const handleReset = () => {
        setCounter(0)
    }
    return (
        <div className="flex flex-col justify-center items-center ">
            <h1 className='text-7xl font-medium mb-4'>Counter :</h1>
            <span className={`text-7xl font-medium mb-4 ${counter > 0 ? 'text-green-600' : counter < 0 ? 'text-red-500' : 'text-slate-500 ' } `}>
                {counter}
            </span>
            <div className="text-4xl  text-white font-medium">
                <button className="p-4 bg-green-600 m-3 rounded-lg" onClick={handleIncrease}>
                    Increase
                </button>
                <button className="p-4 bg-red-500 m-3 rounded-lg" onClick={handleDecrease} >
                    Decrease
                </button>
                <button className="p-4 bg-slate-500 m-3 rounded-lg" onClick={handleReset}>
                    Reset
                </button>
            </div>
        </div>
    );
}

export default Counter_App;