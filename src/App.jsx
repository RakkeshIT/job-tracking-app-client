import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Create from "./pages/Create"
import Layout from "./components/Layouts/Layout"
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Nested */}
        <Route element={<Layout />}>
          <Route path="/create" element={<Create />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App