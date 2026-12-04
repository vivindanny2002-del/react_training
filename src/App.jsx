import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Routing from './components/Routing'
import Usestate from './components/UseStateComp'
import CourseList from './components/BasicTask'
import Product from './components/Product'
import UseparamsHook from './components/UseparamsHook'
import Forms from './components/fORMS.jsx'
 import StorageHandling from './components/StorageHandling.jsx'
import UseEffectHook from './components/UseEffectHook.jsx'
import API from './components/API.jsx'
import USeContextHook from './components/USeContextHook.jsx'
import UseReducerHook from './components/UseReducerHook.jsx'
 
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/'  element={<Routing />}></Route>
        <Route path='/usestate' element={<Usestate />}></Route>
        <Route path='/basic' element={<CourseList />}></Route>
        <Route path='/' element={<Product/>}></Route>
        <Route path='/useparams/:id' element={<UseparamsHook />}></Route>
        <Route path='/useparams' element={<UseparamsHook />}></Route>
        <Route path='/form' element={<Forms />}></Route>
        <Route path='/storage' element={<StorageHandling />}></Route>
        <Route path='/useEffect' element={<UseEffectHook />}></Route>
        <Route path='/api' element={<API />}></Route>
        <Route path='/usecontext' element={<USeContextHook />}></Route>
        <Route path='/usereducer' element={<UseReducerHook />}></Route>
         
       
      </Routes>
    
      </BrowserRouter>
    </>
  )
}

export default App
