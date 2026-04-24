import { use, useState } from "react";

const Radio = () =>{
    const [gender, setGender ] = useState("female")
    const [city, selectCity] = useState();
    return(
        <>
            <input type="radio" onChange={(e)=>setGender(e.target.value)}  value={"male"}  name="gender" checked={gender=="male"} id="male" />
            <label htmlFor="male">Male</label>
            <input type="radio"  onChange={(e)=>setGender(e.target.value)} value={"female"} name="gender" checked={gender=="female"} id="female" />
            <label htmlFor="female">Female</label>

            <h2>Selected Gender: {gender}</h2>

            <select name="" id="" onChange={(e)=>selectCity(e.target.value)}>
                <option value="delhi">Delhi</option>
                <option value="ggn">Gurgaon</option>
                <option value="noida">Noida</option>
                <option value="pune">Pune</option>
                <option value="mumbai">Mumbai</option>
                <option value="banglore">Banglore</option>
            </select>
            <h1>Select City : {city}</h1>
        </>
    )
}

export default Radio;