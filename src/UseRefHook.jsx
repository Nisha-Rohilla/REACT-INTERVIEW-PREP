import { useEffect, useRef } from "react";
import ForwardRef from "./ForwardRef";

const UseRefHook = () => {
    const inputValue = useRef(null)
    const passwordRef = useRef(null)
    // inputValue.current.focus.value="red"

    useEffect(()=>{
        inputValue.current.focus()
        inputValue.current.style.backgroundColor = "red"
        inputValue.current.value = "Nisha"
        passwordRef.current.value=123

    },[])



    const submitted = () =>{
        inputValue.current.value = "submitted"
    }
  return (
    <>
      <input type="text" ref={inputValue} placeholder="Enter your name" id="name" />
      <button onClick={()=>submitted()} >Submit</button>

      <hr/>

      <ForwardRef ref={passwordRef} />

    </>
  );
};

export default UseRefHook;
