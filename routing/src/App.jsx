import { BrowserRouter, Link } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Service from './Service'
import Contact from './Contact'
import { Routes, Route } from 'react-router-dom'
function App() {
  return (
    <div>
      <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>|
        <Link to="/one">About</Link>|
        <Link to="/two">Service</Link>|
        <Link to="/three">Contact</Link>|
      </nav>

      <Routes>
        <Route path="/" element={<Home />} > </Route>
        <Route path="/one" element={<About />} >  </Route> 
        <Route path="/two" element={<Service />} >  </Route>
        <Route path="/three" element={<Contact />} >  </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App 