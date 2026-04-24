import { useState } from "react"

function MultiInput( ){
    const[val, setVal] = useState({name:"",email:"",password:""})

    const handleChange =(e) =>{
        const {name, value}= e.target
        setVal((prev)=>({
            ...prev,
            [name]:value
        }))
    }

    const handleSubmit=()=>{
        console.log(val);
        
    }


    return (
        <div>
            <input type="text" name="name" value={val.name} onChange={handleChange}/>
            <input type="email" name="email" value={val.email} onChange={handleChange}/>
            <input type="password" name="password" value={val.password} onChange={handleChange}/>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default MultiInput;