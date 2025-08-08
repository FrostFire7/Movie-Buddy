import React from 'react';
import { useNavigate } from 'react-router-dom';

const RoomCreatedScreen = ({ currentRoom, setCurrentRoom }) => {
  const navigate = useNavigate();

  const handleStartSwiping = () => {
    navigate('/swipe');
  };

  const handleBackToHome = () => {
    setCurrentRoom(null);
    navigate('/');
  };

  if (!currentRoom) {
    navigate('/');
    return null;
  }

  return (
    <>
      <div className="header">
        <div className="vibecode-badge">vibecode</div>
        <div style={{ width: '2px', height: '20px', background: '#ff6b35' }}></div>
      </div>
      
      <div className="content">
        <div className="icon-circle icon-green">
          ✓
        </div>
        
        <h1 className="title">Room Created!</h1>
        <p className="subtitle">
          Share this PIN with your friends
        </p>
        
        <div className="pin-display">
          {currentRoom.pin}
        </div>
        
        <p className="instructions">
          Once your friends join using this PIN, you can start swiping on movies together!
        </p>
        
        <button className="btn btn-primary" onClick={handleStartSwiping}>
          Start Swiping
        </button>
        
        <button className="btn btn-secondary" onClick={handleBackToHome}>
          Back to Home
        </button>
      </div>
    </>
  );
};

export default RoomCreatedScreen;
