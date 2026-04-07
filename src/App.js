import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Components/Login'
import Homepage from './Components/Homepage'
import Football from './Components/Football'
import Cricket from './Components/Cricket'
import Kabaddi from './Components/Kabaddi'
import Badminton from './Components/Badminton'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/football" element={<Football />} />
        <Route path="/cricket" element={<Cricket />} />
        <Route path="/kabaddi" element={<Kabaddi />} />
        <Route path="/badminton" element={<Badminton />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App