# MovieMatch 🎬

A modern movie matching app that allows friends to swipe on the same set of movies and discover what they both want to watch together!

## Features

- **Create Rooms**: Generate a 4-digit PIN to share with friends
- **Join Rooms**: Enter a PIN to join an existing room
- **Movie Swiping**: Swipe through curated movie selections with like/dislike buttons
- **Real-time Matching**: See which movies you and your friends both like
- **Modern UI**: Clean, mobile-first design with smooth animations

## Screenshots

The app includes the following screens:
1. **Home Screen** - MovieMatch logo with Start Game and Join Game buttons
2. **Create Room** - Enter your name to create a new room
3. **Room Created** - Display the 4-digit PIN for sharing
4. **Join Room** - Enter name and PIN to join an existing room
5. **Movie Swiping** - Swipe through movies with like/dislike buttons

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-buddy
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## How to Use

1. **Start a Game**: Click "Start Game" and enter your name to create a room
2. **Share PIN**: Share the 4-digit PIN with your friends
3. **Join Room**: Friends can click "Join Game" and enter the PIN
4. **Swipe Movies**: All users in the room will see the same movies and can swipe to like/dislike
5. **Find Matches**: See which movies you and your friends both liked!

## Technology Stack

- **Frontend**: React.js
- **Routing**: React Router DOM
- **Styling**: CSS3 with mobile-first design
- **Mock Data**: Local JSON data for movies

## Project Structure

```
src/
├── components/
│   ├── HomeScreen.js
│   ├── CreateRoomScreen.js
│   ├── RoomCreatedScreen.js
│   ├── JoinRoomScreen.js
│   └── MovieSwipeScreen.js
├── data/
│   └── mockMovies.js
├── App.js
├── index.js
└── index.css
```

## Future Enhancements

- Backend integration with real-time features
- User authentication and profiles
- Movie recommendations based on preferences
- Push notifications for matches
- Social features and friend lists
- Movie streaming integration

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Movie data sourced from various movie databases
- UI design inspired by modern mobile app patterns
- Icons and styling using modern CSS techniques
