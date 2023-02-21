import React, { useState } from 'react';

/* Implement changes to accept request */
function App() {
  const [playerName, setPlayerName] = useState('');
  const [predictedPoints, setPredictedPoints] = useState('');
  const [buttonClicked, setButtonClicked] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    /* Update URI for GET requests - Respect Cors */
    /* Also set the URI to an AWS stack or a MERN stack */
    fetch('http://localhost:8000/predict', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ player_name: playerName })
    })
    .then(response => response.json())
    .then(data => {
      setPredictedPoints(data.predicted_points_per_game);
      setButtonClicked(true);
    })
    .catch(error => console.error(error));
  };
/* Be sure to handle button clicks separetly from listening events */
  const handleClick = () => {
    setButtonClicked(true);
  };

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <label style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          Player Name:
          <input type="text" value={playerName} onChange={e => setPlayerName(e.target.value)} style={{margin: '10px'}} />
        </label>
        <button type="submit" onClick={handleClick} style={{margin: '10px'}}>Predict</button>
      </form>
      {buttonClicked ? <p>Predicted Points Next Game: {predictedPoints}</p> : null}
    </div>
  );
}

export default App;
