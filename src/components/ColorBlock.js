import React, { useState, useEffect } from 'react';

function ColorBlock() {
  // 1. Створюємо стан для кольору (початковий - червоний)
  const [color, setColor] = useState('red');

  // 2. Функція для чергування кольорів
  const toggleColor = () => {
    setColor((prevColor) => (prevColor === 'red' ? 'blue' : 'red'));
  };

  // 3. Використання useEffect для відслідковування змін
  useEffect(() => {
    console.log(`Колір змінився на: ${color}`);
    // Цей код спрацьовує кожного разу, коли змінюється [color]
  }, [color]);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Зміна кольору блока</h2>
      
      {/* 4. Блок, колір якого залежить від стану */}
      <div 
        style={{
          width: '200px',
          height: '200px',
          backgroundColor: color,
          margin: '20px auto',
          borderRadius: '10px',
          transition: 'background-color 0.3s ease' // для плавності
        }}
      ></div>

      {/* 5. Кнопка для зміни */}
      <button 
        onClick={toggleColor}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Змінити колір
      </button>
    </div>
  );
}

export default ColorBlock;