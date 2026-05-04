import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  // State to hold the current date object
  const [now, setNow] = useState(new Date());

  // Effect to update the clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <div className="clock-card">
        <h1>Digital Clock</h1>
        {/* Using date-fns to format the time and date */}
        <p className="time-display">
          {format(now, 'hh:mm:ss a')}
        </p>
        <p className="date-display">
          {format(now, 'EEEE, MMMM do, yyyy')}
        </p>
      </div>
    </div>
  );
}

export default App;