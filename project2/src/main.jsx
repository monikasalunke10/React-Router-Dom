// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// // import './index.css'
// import Home from './React-Router-Dom/Home'
// import About from './React-Router-Dom/About'
// import Contact from './React-Router-Dom/Contact'
// // import App from './App.jsx'
// import {BrowserRouter as Router , Routes , Route}from 'react-router-dom'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     {/* <App /> */}
//     <Router>
//       <Routes>
//         <Route element={ <Home/>} path = '/home'></Route>
//          <Route element={  <About/>} path = '/About'></Route>
//           <Route element={ <Contact/> } path = '/Contact'></Route>
//       </Routes>
//     </Router>
//   </StrictMode>,
// )



import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Home from './React-Router-Dom/Home'
import About from './React-Router-Dom/About'
import Contact from './React-Router-Dom/Contact'


createRoot(document.getElementById('root')).render(
  <StrictMode>

   {/* <App /> */}
   

  <Router>
  
    <Routes>
    
        <Route  element={<Home />} path='/home'></Route>
       <Route element={<About />} path='/about'></Route>
       <Route element={<Contact />} path='/contact'></Route>
 
    </Routes>
  </Router>

  </StrictMode>,
)
