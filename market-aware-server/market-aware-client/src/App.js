 import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './Login';
import ContactForm from './ContactForm';
import ThreeScene from './ThreeScene';

function App() {
  const [data, setData] = useState(null);
  const [item, setItem] = useState('laptop');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/analyze/${item}`)
      .then(res => setData(res.data))
      .catch(() => console.log("Backend not running"));
  }, [item]);

  if (!data) return <h1>Loading Market Intelligence...</h1>;

  return (
    <div style={{ padding: '30px' }}>
      <h1>Smart Market App</h1>

      {/* Login */}
      <Login />
      <hr />

      {/* Product Buttons */}
      <button onClick={() => setItem('laptop')}>Laptop</button>
      <button onClick={() => setItem('shirt')}>Shirt</button>

      {/* Smart Card */}
      <div style={{
        border: data.isUrgent ? '3px solid red' : '1px solid gray',
        padding: '20px',
        marginTop: '20px'
      }}>
        <h2>{data.name}</h2>
        <p>${data.price}</p>
        <p>{data.newsHeadline}</p>
        <h3>{data.recommendation}</h3>
      </div>

      <hr />

      {/* Form */}
      <ContactForm />

      <hr />

      {/* 3D Scene */}
      <ThreeScene />
    </div>
  );
}

export default App;