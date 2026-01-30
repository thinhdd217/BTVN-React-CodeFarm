import { useState } from 'react';
import LightDisplay from './LightDisplay';
import './App.css';

const states = [
  { color: 'red',    text: 'DỪNG'    },
  { color: 'green',  text: 'ĐI'      },
  { color: 'yellow', text: 'CHUẨN BỊ' }
];

export default function TrafficLight() {
  const [index, setIndex] = useState(0);
  const current = states[index];

  const nextLight = () => {
    setIndex((prev) => (prev + 1) % 3);
  };

  return (
    <div className="traffic-container">
      <h1>Đèn Giao Thông</h1>
      
      {/* Truyền props light xuống component con */}
      <LightDisplay color={current.color} text={current.text} />
      
      <button className="next-btn" onClick={nextLight}>
        Chuyển trạng thái
      </button>
    </div>
  );
}