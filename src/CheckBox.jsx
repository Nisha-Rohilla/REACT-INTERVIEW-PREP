import { useState } from "react";

const CheckBox = ()=>{
    const [check, setCheck] = useState([]);

    const handleCheck = (e) =>{
        console.log(e.target.value, e.target.checked);

        if(e.target.checked === true){
            setCheck([...check, e.target.value])
        }
        else{
            setCheck(check.filter((item)=> item !== e.target.value))
        }
        
    }

    return(
        <div>
            <input type="checkbox" onChange={handleCheck} value="php" name="" id="php" />
            <label htmlFor="php">PHP</label>
            <input type="checkbox" onChange={handleCheck} value="java" name="" id="java" />
            <label htmlFor="java">Java</label>
            <input type="checkbox" onChange={handleCheck} value="react" name="" id="react" />
            <label htmlFor="react">React</label>
            <input type="checkbox" onChange={handleCheck} value="python" name="" id="python" />
            <label htmlFor="python">Python</label>
            <input type="checkbox" onChange={handleCheck} value="db" name="" id="db" />
            <label htmlFor="db">DB</label>

            <h2>{check.join(" , ")}</h2>
        </div>
    )
}

export default CheckBox;