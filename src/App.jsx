import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

import OurWork from './pages/OurWork';
import Blog from './pages/Blog';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './pages/about';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-work" element={<OurWork />} />
        <Route path="/blog" element={<Blog />} />
        {/* Add more routes here */}
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
