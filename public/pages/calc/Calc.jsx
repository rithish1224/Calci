import React, { useState } from 'react'
import Navbar from '../../components/navbar/Navbar'
import './Calc.css'

const Calc = () => {
  const [input,setInput] = useState("")

  const handleClick = (value)=>{
    setInput((prev) => prev+value)
  }
  
    const handleClear = () => {
    setInput("");
  };

  const handleEquals = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };


  return (
    <div>
      <Navbar />
      <div className="calc">
          <div className="calc-container">
            <div className="input">
              <input readOnly type='text' value={input}/>
            </div>
            <div className="buttons">
              <button onClick={()=>handleClick("7")}>7</button>
              <button onClick={()=>handleClick("8")}>8</button>
              <button onClick={()=>handleClick("9")}>9</button>
              <button onClick={()=>handleClick("+")}>+</button>
              <button onClick={()=>handleClick("4")}>4</button>
              <button onClick={()=>handleClick("5")}>5</button>
              <button onClick={()=>handleClick("6")}>6</button>
              <button onClick={()=>handleClick("-")}>-</button>
              <button onClick={()=>handleClick("1")}>1</button>
              <button onClick={()=>handleClick("2")}>2</button>
              <button onClick={()=>handleClick("3")}>3</button>
              <button onClick={()=>handleClick("/")}>/</button>
              <button onClick={()=>handleClick("0")}>0</button>
              <button onClick={()=>handleClick("*")}>*</button>
              <button onClick={handleClear}>C</button>
              <button onClick={handleEquals}>=</button>
            </div>
          </div>
      </div>
    </div>
  )
}

export default Calc