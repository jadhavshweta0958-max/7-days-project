import React from 'react'
import './All.css'
import {useState} from 'react'
import Middle from './Middle';
import Login from './Login';

const Top = () => {
    const[state,setState]=useState(false);
   return (

    <div>
        <div className="menu">
            <div className="nav">
                <div className="log">
                    <h1>Food<b>io</b></h1>

                </div>
                <ul className='homename'>
                    <p>Home</p>
                    <p>Menu</p>
                    <p>Service</p>
                    <p>About Use</p>
                    <p>Gallery</p>

                </ul>
                <div>
                    <button className='signin' onClick={()=>{setState(true)}}>Sign In</button>
                     <button className='signup' onClick={()=>{setState(false)}}>Sign Up</button>
                </div>
            </div>
        </div>
        {state?<Middle/>:<Login/>}
    </div>
  )
}

export default Top