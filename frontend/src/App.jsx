import { BrowserRouter, Route, Routes } from 'react-router-dom'
import FranchisesPage from './pages/FranchisesPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FranchisesPage />} />
      </Routes>
    </BrowserRouter>
  )
}