import { useState } from "react";
import "./App.css";
// import MultiInput from "./MultiInput";
import CheckBox from "./CheckBox";
import Radio from "./Radio";
import MapFunc from "./MapFunc";
import UseEffect from "./UseEffect";
import UseRefHook from "./UseRefHook";

function App() {
  const [changeFruit, setChangeFruit] = useState("Banana");
  const [hide, setHide] = useState(true);

  const fruit = "apple";

  const handleFruit = () => {
    setChangeFruit(fruit);
  };

  const handleToggle = () => {
    if(hide == true){

    }
  }

  return (
    <>
    <hr/>

    {/* <MultiInput/> */}
    
      {/* <h1>Apple</h1>
      <h2>Hello React</h2>

      {hide ? <h1>Dekho ji show ho gya</h1> : null}
      <button onClick={() => setHide(!hide)}>Toggle</button>

      <h1>{changeFruit}</h1>
      <button onClick={handleFruit}>{changeFruit}</button> */}

      {/* <CheckBox /> */}
      {/* <Radio /> */}

      {/* <MapFunc /> */}

      {/* <UseEffect/> */}

      <UseRefHook />


    </>
  );
}

export default App;
