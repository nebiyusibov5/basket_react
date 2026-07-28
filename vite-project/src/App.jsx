import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './layout/MainLayout';
import HomePages from './pages/HomePages';
import BasketPages from './pages/BasketPages';
import MainProvaider from './context/MainProvaider';

function App() {

  return (
    <>
    <MainProvaider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePages />} />
          <Route path="basketPages" element={<BasketPages />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </MainProvaider>
    </>
  )
}

export default App
