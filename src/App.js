import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import React from 'react';
import FirstAid from './components/FirstAid';
import BloodGroup from './components/BloodGroup';
import Medicine from './components/Medicine';
import Doctors from './components/Doctors';

import Contact from './components/Contact';
import Welfare from './components/Welfare';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {


  return (
    <Router>
      <div className="App">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Routes>
        <Route path="/firstAid" element={<FirstAid />} />
      </Routes>
      <Routes>
        <Route path="/blood-group" element={<BloodGroup />} />
      </Routes>
      <Routes>
        <Route path="/medicine" element={<Medicine />} />
      </Routes>
      <Routes>
        <Route path="/doctors" element={<Doctors />} />
      </Routes>
     
      <Routes>
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Routes>
        <Route path="/welfare" element={<Welfare />} />
      </Routes>
    </Router>
  );
}

export default App;
