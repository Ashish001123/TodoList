import { useState } from 'react'
import './App.css'
import Register from './components/register';

var UserisRegistered = false;

function App() {
  return (
    <>
      <div className='container'>
        <Register isRegistered={UserisRegistered} />
      </div>

    </>
  )
}

export default App;

