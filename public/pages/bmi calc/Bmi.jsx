import React, { useState } from 'react'
import Navbar from '../../components/navbar/Navbar'
import './Bmi.css'

const Bmi = () => {
  
  const [height,setHeight] =useState(0)
  const [weight,setWeight] =useState(0)
  const [bmi,setBmi] = useState(0)

  const heightValue = (e) =>{
    setHeight(Number(e.target.value))
  }

  const weightValue = (e) =>{
    setWeight(Number(e.target.value))
  }
  
  
  const calculateBmi = () =>{
    if(height<=0 || weight<=0){
      setBmi("Not valid Input")
    }
    else{
    setBmi(weight/(height*height))
    }
    
  }

  
  return (
    <div>
      <Navbar />
      <div className="bmi">
        <div className="bmi-container">
          <div className="i-1">
            <h3>Enter your weight in K.G</h3>
            <input type='number' placeholder='Weight' value={weight} onChange={weightValue}/>
          </div>
          <div className="i-2">
            <h3>Enter your Height in M</h3>
            <input type='number' placeholder='Height' value={height} onChange={heightValue}/>
          </div>
          <button onClick={calculateBmi} className='b'>Calculate</button>
          <h3 className='result'>Your B.M.I is {bmi} </h3>
        </div>
      </div>
    </div>
  )

}
export default Bmi