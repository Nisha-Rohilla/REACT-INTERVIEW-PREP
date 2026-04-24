import { useEffect, useState } from "react"


const UseEffect = () =>{
    const [count, setCount] = useState(0)

    useEffect(()=>{
        // increseCount()
        console.log("useEffect wala",{count});
        
    },[])

    const increseCount = () => {
        console.log("Button click wala", {count});
        
        setCount(prev=> prev+1)
    }


    return(
        <div>
            <h1>Example of UseEffect</h1>
            <button onClick={increseCount}>increse</button>
            <h2>{count}</h2>
        </div>
    )
}

export default UseEffect;