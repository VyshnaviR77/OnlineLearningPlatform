import { useState } from 'react'

import './App.css'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'

import Home from './Home'
import ViewCousre from './ViewCousre'
import Addcousre from './Addcousre'
import EditCourse from './EditCourse'
import Footer from './Footer'
function App() {
  const [editCousre,setCourse] = useState({})
  console.log(editCousre);
  

  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Cousre' element={<ViewCousre setCourse={setCourse} />} />
          <Route path='/Add' element={<Addcousre />} />
          <Route path='/Edit' element={<EditCourse editCourse={editCousre} />} />


        </Routes>
        <Footer/>
      </div>


    </>
  )
}

export default App
