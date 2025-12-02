import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="react-app">
      <h2>React 子应用</h2>
      <p>这是一个使用 React 18 和 Single SPA 构建的微前端子应用</p>
      <div className="counter">
        <button onClick={() => setCount(count - 1)}>-</button>
        <span className="count">{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <p className="info">当前计数: {count}</p>
    </div>
  );
}

export default App;

