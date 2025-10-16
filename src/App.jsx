import { Route, Routes } from "react-router-dom"
import Login from "./Component/Login/Login"
import Home from "./Component/Home/Home"
import Products from "./Component/Products/Products"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path='/products' element={<Products />} />
    </Routes>
  )
}

export default App
