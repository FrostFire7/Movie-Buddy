import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const JoinRoomScreen = ({ setCurrentRoom, setUserName, setRoomPin }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');

  const handleJoinRoom = () => {
    if (name.trim() && pin.trim()) {
      setUserName(name);
      setRoomPin(pin);
      // For demo purposes, we'll create a mock room
      const room = {
        pin: pin,
        members: [name],
        createdAt: new Date().toISOString()
      };
      setCurrentRoom(room);
      navigate('/swipe');
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <>
      <div className="header">
        <div className="vibecode-badge">vibecode</div>
        <div style={{ width: '2px', height: '20px', background: '#ff6b35' }}></div>
      </div>
      
      <div className="content">
        <div className="icon-circle icon-blue">
          →
        </div>
        
        <h1 className="title">Join Room</h1>
        <p className="subtitle">
          Enter the 4-digit PIN shared by your friend
        </p>
        
        <div style={{ width: '100%', textAlign: 'left', marginBottom: '8px' }}>
          <label style={{ color: '#000', fontWeight: '500' }}>Your Name</label>
        </div>
        
        <input
          type="text"
          className="input-field"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        
        <div style={{ width: '100%', textAlign: 'left', marginBottom: '8px', marginTop: '16px' }}>
          <label style={{ color: '#000', fontWeight: '500' }}>Room PIN</label>
        </div>
        
        <input
          type="text"
          className="input-field"
          placeholder="0000"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          maxLength={4}
          pattern="[0-9]*"
        />
        
        <button 
          className="btn btn-blue" 
          onClick={handleJoinRoom}
          disabled={!name.trim() || !pin.trim()}
          style={{ opacity: (name.trim() && pin.trim()) ? 1 : 0.6 }}
        >
          Join Room
        </button>
        
        <button className="btn btn-secondary" onClick={handleBackToHome}>
          Back to Home
        </button>
        
        <div className="instructions">
          Ask your friend for the 4-digit PIN they received when creating the room
        </div>
      </div>
    </>
  );
};

export default JoinRoomScreen;
