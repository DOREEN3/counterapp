import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  const [counter, setCounter] = useState(0);

  const addCounter = () => setCounter(counter + 1);
  const minusCounter = () => setCounter(counter - 1);
  const resetButton = () => setCounter(0);

  // Dynamic color: green if positive, red if negative, yellow if zero
  const counterColor = counter > 0 ? 'text-success' : counter < 0 ? 'text-danger' : 'text-warning';

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 bg-dark">
      <div className="card text-center p-5 shadow-lg" style={{ width: '300px', borderRadius: '15px' }}>
        <h1 className="text-primary mb-4">Counter App</h1>
        <h2 className={`display-3 mb-4 ${counterColor}`}>{counter}</h2>
        <div className="d-flex justify-content-between">
          <button className="btn btn-success btn-lg mx-2" onClick={addCounter}>+</button>
          <button className="btn btn-danger btn-lg mx-2" onClick={minusCounter}>-</button>
          <button className="btn btn-secondary btn-lg mx-2" onClick={resetButton}>Reset</button>
        </div>
      </div>
    </div>
  );
};

export default App;
