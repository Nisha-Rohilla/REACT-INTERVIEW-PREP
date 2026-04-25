import { useState } from "react";
import "./App.css";
// import MultiInput from "./MultiInput";
import CheckBox from "./CheckBox";
import Radio from "./Radio";
import MapFunc from "./MapFunc";
import UseEffect from "./UseEffect";
import UseRefHook from "./UseRefHook";
import { BrowserRouter, Link, Route, Routes } from "react-router";
import Home from "./Home";
import Login from "./Login";
import ContactUs from "./ContactUs";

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

      {/* <UseRefHook /> */}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/*" element={<h1>Page Not Found {404} </h1>} />
        </Routes>

        <Link to="/login" >Login</Link>
        <Link to="/contact">Contact Us</Link>
        
      </BrowserRouter>


    </>
  );
}

export default App;
