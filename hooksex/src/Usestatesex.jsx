import React, { useState } from 'react'

function Usestatesex() 
{
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>count is {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    )
}
export default Usestatesex