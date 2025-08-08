import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockMovies } from '../data/mockMovies';

const MovieSwipeScreen = ({ currentRoom, userName }) => {
  const navigate = useNavigate();
  const [currentMovieIndex, setCurrentMovieIndex] = useState(0);
  const [likedMovies, setLikedMovies] = useState([]);
  const [dislikedMovies, setDislikedMovies] = useState([]);

  const currentMovie = mockMovies[currentMovieIndex];

  const handleLike = () => {
    setLikedMovies([...likedMovies, currentMovie]);
    nextMovie();
  };

  const handleDislike = () => {
    setDislikedMovies([...dislikedMovies, currentMovie]);
    nextMovie();
  };

  const nextMovie = () => {
    if (currentMovieIndex < mockMovies.length - 1) {
      setCurrentMovieIndex(currentMovieIndex + 1);
    } else {
      // End of movies - show results
      alert('You\'ve swiped through all movies! Check your matches.');
      navigate('/');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (!currentRoom) {
    navigate('/');
    return null;
  }

  return (
    <>
      <div className="header">
        <button className="back-btn" onClick={handleBack}>
          ←
        </button>
        <div className="vibecode-badge">vibecode</div>
        <div className="room-info">Room: {currentRoom.pin}</div>
        <div className="progress-info">{currentMovieIndex + 1} of {mockMovies.length}</div>
        <div className="room-heart">❤️</div>
      </div>
      
      <div className="content" style={{ padding: '0 20px' }}>
        <div className="movie-card">
          <img 
            src={currentMovie.poster} 
            alt={currentMovie.posterAlt}
            className="movie-poster"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div 
            style={{ 
              display: 'none', 
              width: '100%', 
              height: '300px', 
              background: 'linear-gradient(45deg, #ff6b35, #f7931e)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '24px',
              fontWeight: 'bold'
            }}
          >
            {currentMovie.title}
          </div>
          
          <div className="movie-info">
            <div className="movie-title">
              {currentMovie.title}
              <span className="movie-year">({currentMovie.year})</span>
            </div>
            
            <div className="movie-rating">
              ⭐ {currentMovie.rating}
            </div>
            
            <div className="movie-genres">
              {currentMovie.genres.map((genre, index) => (
                <span key={index} className="genre-tag">{genre}</span>
              ))}
            </div>
            
            <div className="movie-synopsis">
              {currentMovie.synopsis}
            </div>
          </div>
        </div>
        
        <div className="action-buttons">
          <button className="action-btn dislike" onClick={handleDislike}>
            ✕
          </button>
          <button className="action-btn like" onClick={handleLike}>
            ♥
          </button>
        </div>
      </div>
    </>
  );
};

export default MovieSwipeScreen;
