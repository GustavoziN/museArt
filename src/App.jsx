import { Route, Routes } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import Profile from './pages/Profile.jsx'
import ProdutoPage from './pages/ProdutoPage.jsx'
function App() {
 
  return (
      <>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Perfil' element={<Profile />} />
          <Route path='/ProdutoPage' element={<ProdutoPage />} />
        </Routes>
      </>
    
  )
}

export default App
