import React, { useState } from 'react';
import { setTrialDuration, getTrialDuration } from '../config/trialConfig';

const TrialAdmin = () => {
  const [newDuration, setNewDuration] = useState(getTrialDuration());

  const handleDurationChange = () => {
    setTrialDuration(newDuration);
  };

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'white',
      padding: '10px',
      border: '1px solid #ccc',
      borderRadius: '5px',
      zIndex: 9999
    }}>
      <h4>Trial Admin</h4>
      <input
        type="number"
        value={newDuration}
        onChange={(e) => setNewDuration(parseInt(e.target.value))}
        min="1"
        max="60"
        style={{ marginRight: '10px' }}
      />
      <button onClick={handleDurationChange}>
        Change Duration ({newDuration} min)
      </button>
    </div>
  );
};

export default TrialAdmin; 