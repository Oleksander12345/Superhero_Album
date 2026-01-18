// src/App.tsx
import { Routes, Route, Navigate  } from 'react-router-dom'
import FullLayout from './layouts/FullLayout/FullLayout'
import SuperheroListPage from './pages/SuperheroListPage'
import SuperheroDetailsPage from './pages/SuperheroDetailsPage'
import SuperheroCreatePage from './pages/SuperheroCreatePage'

const App = () => {
  return (
    <FullLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/superheroes" replace />} />
        <Route path="/superheroes" element={<SuperheroListPage />} />
        <Route path="/superheroes/:id" element={<SuperheroDetailsPage />} />
        <Route path="/superheroes/new" element={<SuperheroCreatePage />} />
      </Routes>
    </FullLayout>
  )
}

export default App
