import React, {useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import BandList from './components/BandList';
import BandDetail from './components/BandDetail';
import BandForm from './components/BandForm';
import AlbumForm from './components/AlbumForm';
import AlbumDetail from './components/AlbumDetail';
import TopSongs from './components/TopSongs';

import { Moon, Sun } from 'lucide-react';
import './App.css'; // Assuming you have a CSS file for global styles

function App() {
  const [toggleNightMode, setToggleNightMode] = useState(false);
  
  const toggleNightModeHandler = () => {
    setToggleNightMode(!toggleNightMode);
    
  };

  return (
		<Router>
			<div
				className={`min-h-screen ${
					toggleNightMode ? 'night bg-gray-900' : 'bg-white'
				} ${toggleNightMode ? 'text-white' : 'text-gray-900'}`}
			>
				<Navigation />
				<main className="py-6">
					<button
						onClick={toggleNightModeHandler}
						className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded"
					>
						{toggleNightMode ? <Sun /> : <Moon />}
					</button>
					<Routes>
						<Route path="/" element={<Dashboard />} />
						<Route path="/bands" element={<BandList />} />
						<Route path="/bands/new" element={<BandForm />} />
						<Route path="/bands/:bandId" element={<BandDetail />} />
						<Route path="/bands/:bandId/edit" element={<BandForm />} />
						<Route path="/bands/:bandId/albums/new" element={<AlbumForm />} />
						<Route
							path="/bands/:bandId/albums/:albumId"
							element={<AlbumDetail />}
						/>
						<Route
							path="/bands/:bandId/albums/:albumId/edit"
							element={<AlbumForm />}
						/>
						<Route path="/top-songs" element={<TopSongs />} />
					</Routes>
				</main>
			</div>
		</Router>
	);
}

export default App;