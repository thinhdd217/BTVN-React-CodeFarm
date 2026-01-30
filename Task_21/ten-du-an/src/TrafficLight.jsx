import { useState } from 'react';
import LightDisplay from './LightDisplay';

function TrafficLight() {
  const [light, setLight] = useState('red');

  const nextLight = () => {
    if (light === 'red') {
      setLight('green');
    } else if (light === 'green') {
      setLight('yellow');
    } else if (light === 'yellow') {
      setLight('red');
    }
  };

  return (
    <div style={{
      textAlign: 'center',
      padding: '40px',
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      <h2>Đèn giao thông</h2>
      
      {/* Truyền trạng thái hiện tại xuống component con */}
      <LightDisplay light={light} />
      
      <button
        onClick={nextLight}
        style={{
          marginTop: '30px',
          padding: '12px 30px',
          fontSize: '18px',
          backgroundColor: '#0066cc',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Next
      </button>
    </div>
  );
}

export default TrafficLight;