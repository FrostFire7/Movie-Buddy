import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateRoomScreen = ({ setCurrentRoom, setUserName }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');

  const handleCreateRoom = () => {
    if (name.trim()) {
      setUserName(name);
      // Generate a random 4-digit PIN
      const pin = Math.floor(1000 + Math.random() * 9000).toString();
      const room = {
        pin: pin,
        creator: name,
        createdAt: new Date().toISOString()
      };
      setCurrentRoom(room);
      navigate('/room-created');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <>
      <div className="header">
        <button className="back-btn" onClick={handleBack}>
          ←
        </button>
        <div className="vibecode-badge">vibecode</div>
        <div style={{ width: '2px', height: '20px', background: '#ff6b35' }}></div>
      </div>
      
      <div className="content">
        <div className="icon-circle icon-red">
          +
        </div>
        
        <h1 className="title">Create Room</h1>
        <p className="subtitle">
          Enter your name to create a new game room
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
        
        <button 
          className="btn btn-primary" 
          onClick={handleCreateRoom}
          disabled={!name.trim()}
          style={{ opacity: name.trim() ? 1 : 0.6 }}
        >
          Create Room
        </button>
      </div>
    </>
  );
};

export default CreateRoomScreen;
