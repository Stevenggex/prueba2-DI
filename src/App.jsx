import {BrowserRouter, Routes, Route} from "react-router"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import "./App.css"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Landing/> }></Route>
        <Route path="login" element={<Login/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
