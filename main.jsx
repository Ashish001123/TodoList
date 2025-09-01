import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Card from './components/Card.jsx'
import Contact from './Contacts.js'
import State from './components/state.jsx'
import Hook from './components/Hook.jsx'
import EventHandling from './components/EventHandling.jsx'
import ToDoList from './components/todo-List.jsx'
import Register from './components/register.jsx'
import Login from './components/login.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <ToDoList /> */}
    {/* { <div className='container'>
      {Contact.map(Contact =>(
        <Card 
        key={Contact.id}
        name={Contact.name}
        email={Contact.email}
        phone={Contact.phone}
        imgURL={Contact.imgURL}
        />
      ))}
    </div> } */}
    {/* <State /> */}
    <Hook />
    {/* <EventHandling /> */}
    {/* <Register /> */}
    
  </StrictMode>,
)
