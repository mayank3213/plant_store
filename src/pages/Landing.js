import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

function Landing() {
  return (
    <div className="landing" style={{
      backgroundImage: `url(/assets/bg.jpg)`,
      backgroundSize: 'cover',
      height: '100vh',
      padding: '50px'
    }}>
      <h1>GreenLeaf Co.</h1>
      <p>We sell the freshest, healthiest indoor and outdoor plants to green up your life.</p>
      <Link to="/products">
        <button style={{ padding: '10px 20px', fontSize: '18px' }}>Get Started</button>
      </Link>
    </div>
  );
}

export default Landing;
