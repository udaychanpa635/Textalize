import './App.css';
import { Navbar } from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';

function App() {
  const [mode, setMode] = useState('light');

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743'; // dark blue
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white'; // valid color
    }
  };

  return (
    <>
      <Navbar title="Textalize" mode={mode} toggleMode={toggleMode} />

      <div className="container my-3">
        <TextForm heading="Enter the text below to analyze" mode={mode} />
      </div>

      {/* <About /> */}
    </>
  );
}

export default App;
