import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard.tsx";
import MosaicLevelSelect from "./pages/MosaicLevelSelect.tsx"
import Mosaic from "./pages/Mosaic.tsx";
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/levels/:difficulty" element={<MosaicLevelSelect />}/>
      <Route path="/mosaic/:difficulty/:level" element={<Mosaic />} />
    </Routes>
  )
}

export default App
