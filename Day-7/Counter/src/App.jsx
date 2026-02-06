import React from 'react'
import{useState} from 'react'
import Top from"./Components/Top"
import Middle from'./Components/Middle'
import Login from'./Components/Login'

const App = () => {
  const[state,setState]=useState(false);
  return (
    <div>
     <Top status={state}statusfunction={useState}/>
      {(state)?<Login/>:<Middle/>}
     
     
</div>
  )
}

export default App