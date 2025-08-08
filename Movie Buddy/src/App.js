import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import HomeScreen from './components/HomeScreen';
import CreateRoomScreen from './components/CreateRoomScreen';
import RoomCreatedScreen from './components/RoomCreatedScreen';
import JoinRoomScreen from './components/JoinRoomScreen';
import MovieSwipeScreen from './components/MovieSwipeScreen';

function App() {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [userName, setUserName] = useState('');
  const [roomPin, setRoomPin] = useState('');

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route 
            path="/" 
            element={
              <HomeScreen 
                setCurrentRoom={setCurrentRoom}
                setUserName={setUserName}
                setRoomPin={setRoomPin}
              />
            } 
          />
          <Route 
            path="/create-room" 
            element={
              <CreateRoomScreen 
                setCurrentRoom={setCurrentRoom}
                setUserName={setUserName}
              />
            } 
          />
          <Route 
            path="/room-created" 
            element={
              <RoomCreatedScreen 
                currentRoom={currentRoom}
                setCurrentRoom={setCurrentRoom}
              />
            } 
          />
          <Route 
            path="/join-room" 
            element={
              <JoinRoomScreen 
                setCurrentRoom={setCurrentRoom}
                setUserName={setUserName}
                setRoomPin={setRoomPin}
              />
            } 
          />
          <Route 
            path="/swipe" 
            element={
              <MovieSwipeScreen 
                currentRoom={currentRoom}
                userName={userName}
              />
            } 
          />
        </Routes>
        <div className="home-indicator"></div>
      </div>
    </Router>
  );
}

export default App;
