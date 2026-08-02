
import React, { useState } from 'react';
const Random = () => {
    const [randomNumber, setRandomNumber] = useState(null);

    const handleclick = () => {
        setRandomNumber(Math.floor(Math.random() * 100) + 1);
    };

    return (
        <div className="random-container">
            <h1>Random Number Generator</h1>
            {randomNumber === null ? (<p>No number generated yet</p>):(<h2>{randomNumber}</h2>)}
            <button onClick={handleclick}>Generate New Random Number</button>
        </div>
    );
};


export default Random;