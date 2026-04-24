import { forwardRef } from "react"

const ForwardRef = forwardRef((props,ref)=>{
    return(
    <>
        <input type="password" ref={ref} {...props} />
    </>)
})

export default ForwardRef;