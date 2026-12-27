import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import FranchisesPage from './pages/FranchisesPage'
import BranchesPage from './pages/BranchesPage'
import ProductsPage from './pages/ProductsPage'
import ReportPage from './pages/ReportPage'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<FranchisesPage />} />
        <Route path="/franchises/:franchiseId/branches" element={<BranchesPage />} />
        <Route path="/franchises/:franchiseId/branches/:branchId/products" element={<ProductsPage />} />
        <Route path="/franchises/:franchiseId/report" element={<ReportPage />} />
      </Routes>
    </BrowserRouter>
  )
}
