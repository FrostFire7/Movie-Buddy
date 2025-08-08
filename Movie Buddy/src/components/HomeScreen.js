import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeScreen = ({ setCurrentRoom, setUserName, setRoomPin }) => {
  const navigate = useNavigate();

  const handleStartGame = () => {
    navigate('/create-room');
  };

  const handleJoinGame = () => {
    navigate('/join-room');
  };

  return (
    <>
      <div className="header">
        <div className="vibecode-badge">vibecode</div>
        <div style={{ width: '2px', height: '20px', background: '#ff6b35' }}></div>
      </div>
      
      <div className="content">
        <div className="icon-circle icon-red">
          🎬
        </div>
        
        <h1 className="title">MovieMatch</h1>
        <p className="subtitle">
          Swipe on movies with friends and discover what you both want to watch!
        </p>
        
        <button className="btn btn-primary" onClick={handleStartGame}>
          Start Game
        </button>
        
        <button className="btn btn-secondary" onClick={handleJoinGame}>
          Join Game
        </button>
        
        <div className="instructions">
          <p>Create a room to get a 4-digit PIN</p>
          <p>Share it with friends to start matching!</p>
        </div>
      </div>
    </>
  );
};

export default HomeScreen;
