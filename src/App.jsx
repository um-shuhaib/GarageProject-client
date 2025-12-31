
import './App.css'
import './bootstrap.min.css'
import {Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import Header from './components/Header'
import Customer from './components/Customer'
import Service from './components/Service'
import Footer from './components/Footer'
import {ToastContainer} from 'react-toastify'
function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='customer' element={<Customer/>}/>
      <Route path='service' element={<Service/>}/>
    </Routes>
    <Footer/>
    <ToastContainer/>
      
    </>
  )
}

export default App
