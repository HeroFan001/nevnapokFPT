import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Home from './components/Home'
import FindNames from './components/FindNames'
import FindDates from './components/FindDates'
import './App.css'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nevnapok" element={<FindNames />} />
          <Route path="/datum" element={<FindDates />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
