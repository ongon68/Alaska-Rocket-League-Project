import { BrowserRouter, Routes, Route } from 'react-router'

import './App.css'
import Home from "./pages/Home"
import Events from "./pages/Events"
import Contact from "./pages/Contact"
import Staff from "./pages/Staff"
import Rules from './pages/Rules'
import TournamentRegister from './pages/TournamentRegister'
import { Bracket } from './pages/Bracket'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { RouteLayout } from './components/RouteLayout'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RouteLayout />}>
          <Route index element={<Home />} />
          <Route path="/schedule" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/bracket" element={<Bracket />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/TournamentRegister" element={<TournamentRegister />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
