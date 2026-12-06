import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'

// Maps each URL path to the page component that should show for it.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  )
}
