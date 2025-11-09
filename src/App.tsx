import {useState} from 'react'
import './App.css'
import {useLocalStorage} from "./helpers/useLocalStorage.ts";

const generateRandomNumber = (multiplier = 10): number => {
    const max = multiplier;
    const min = multiplier / 10;

    let result= Math.round(Math.random() * multiplier);

    while (result < min || result >= max) {
        result = Math.round(Math.random() * multiplier);
    }

    return result;
};

function App() {
    const [count, setCount] = useLocalStorage('randomValue', generateRandomNumber(), {tabSync: true});

    const onSubmitHandler = (e: SubmitEvent) => {
        e.preventDefault();

        let multiplier = 10;
        const data = new FormData(e.target);

        for (const [, value] of data) {
            multiplier = parseInt(value);
        }

        setCount(generateRandomNumber(multiplier));
    }

    return (
        <>
            <h1>Simple use storage hook</h1>
            <form onSubmit={onSubmitHandler}>
                <div className="card">
                    <div>
                        <label>One digit</label>
                        <input name='digits' value={10} id='one' type='radio'/>
                    </div>

                    <div>
                        <label>Two digit</label>
                        <input name='digits' value={100} id='two' type='radio'/>
                    </div>

                    <div>
                        <label>Three digits</label>
                        <input name='digits' value={1000} id='three' type='radio'/>
                    </div>

                    <button type='submit'>
                        Generate number
                    </button>
                    <p>{count}</p>
                </div>
            </form>
        </>
    )
}

export default App
