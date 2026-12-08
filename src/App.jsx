import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';

import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>

          </li>
          <li>
            <Link to="/home">Home</Link>
          </li>
         
          <li>
            <Link to="/contact">Contact</Link>
          </li>
         
          <li>
            <Link to="/gallery">Gallery</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </div>
  );
}

export default App;
