const ReuseComLoop = ({data}) => {
    return(
        <div>
            <h3>{data.name}</h3>
            <h3>{data.id}</h3>
            <h3>{data.age}</h3>
            <h3>{data.email}</h3>
        </div>
    )
}

export default ReuseComLoop;