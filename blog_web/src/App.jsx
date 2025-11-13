import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import Registration from './components/Registration'
import Login from './components/Login'
import {BrowserRouter as Router , Routes, Route} from "react-router-dom"
import Home from './components/Home/Home'
import BlogWrite from './components/BlogWrite'
import User from './components/User/User'
import Admin from './components/Admin/Admin'
 
function App() {
  return (
 <>

 <Router>
  <Routes>
    <Route path='/' element={ <Login/>}/>
    <Route path='/register' element={ <Registration/>} /> 
    <Route path='/Home' element={<Home/>} /> 
    <Route path='/blog' element={<BlogWrite/>} /> 
    <Route path='/User' element={<User/>} /> 
    <Route path='/admin' element={<Admin/>} /> 
  </Routes>
 </Router>
 </>
  )
}

export default App
