import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBandById, updateBand } from '../utils/localStorage';
import { Band, Album, Song } from '../types';
import { 
  Edit, 
  Trash2, 
  PlusCircle, 
  ChevronLeft, 
  Music,
  BarChart2,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const AlbumDetail: React.FC = () => {
  const { bandId, albumId } = useParams();
  const navigate = useNavigate();
  const [band, setBand] = useState<Band | null>(null);
  const [album, setAlbum] = useState<Album | null>(null);
  const [showSongForm, setShowSongForm] = useState(false);
  const [newSong, setNewSong] = useState({ title: '', streams: 0 });
  const [editingSong, setEditingSong] = useState<{ id: string, title: string, streams: number } | null>(null);
  const [sortBy, setSortBy] = useState<'title' | 'streams'>('title');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  
  useEffect(() => {
    if (!bandId || !albumId) {
      navigate('/bands');
      return;
    }
    
    const bandData = getBandById(bandId);
    if (!bandData) {
      navigate('/bands');
      return;
    }
    
    const albumData = bandData.albums.find(a => a.id === albumId);
    if (!albumData) {
      navigate(`/bands/${bandId}`);
      return;
    }
    
    setBand(bandData);
    setAlbum(albumData);
  }, [bandId, albumId, navigate]);
  
  const handleDeleteAlbum = () => {
    if (!band || !album) return;
    
    if (window.confirm(`Are you sure you want to delete the album "${album.title}"?`)) {
      const updatedBand = {
        ...band,
        albums: band.albums.filter(a => a.id !== album.id)
      };
      
      updateBand(updatedBand);
      navigate(`/bands/${band.id}`);
    }
  };
  
  const handleAddSong = () => {
    if (!band || !album) return;
    if (!newSong.title.trim()) return;
    
    const song: Song = {
      id: uuidv4(),
      title: newSong.title.trim(),
      streams: Math.max(0, newSong.streams)
    };
    
    const updatedAlbum = {
      ...album,
      songs: [...album.songs, song]
    };
    
    const updatedBand = {
      ...band,
      albums: band.albums.map(a => a.id === album.id ? updatedAlbum : a)
    };
    
    updateBand(updatedBand);
    setBand(updatedBand);
    setAlbum(updatedAlbum);
    setNewSong({ title: '', streams: 0 });
    setShowSongForm(false);
  };
  
  const handleEditSong = (song: Song) => {
    setEditingSong({
      id: song.id,
      title: song.title,
      streams: song.streams
    });
  };
  
  const handleUpdateSong = () => {
    if (!band || !album || !editingSong) return;
    
    const updatedSongs = album.songs.map(song => 
      song.id === editingSong.id 
        ? { ...song, title: editingSong.title, streams: editingSong.streams }
        : song
    );
    
    const updatedAlbum = {
      ...album,
      songs: updatedSongs
    };
    
    const updatedBand = {
      ...band,
      albums: band.albums.map(a => a.id === album.id ? updatedAlbum : a)
    };
    
    updateBand(updatedBand);
    setBand(updatedBand);
    setAlbum(updatedAlbum);
    setEditingSong(null);
  };
  
  const handleDeleteSong = (songId: string) => {
    if (!band || !album) return;
    
    if (window.confirm('Are you sure you want to delete this song?')) {
      const updatedSongs = album.songs.filter(s => s.id !== songId);
      
      const updatedAlbum = {
        ...album,
        songs: updatedSongs
      };
      
      const updatedBand = {
        ...band,
        albums: band.albums.map(a => a.id === album.id ? updatedAlbum : a)
      };
      
      updateBand(updatedBand);
      setBand(updatedBand);
      setAlbum(updatedAlbum);
    }
  };
  
  const handleSort = (field: 'title' | 'streams') => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
  };
  
  if (!band || !album) {
    return (
      <div className="container mx-auto p-4 text-center py-12">
        <p>Loading album details...</p>
      </div>
    );
  }
  
  // Sort songs based on current sort settings
  const sortedSongs = [...album.songs].sort((a, b) => {
    if (sortBy === 'title') {
      return sortDir === 'asc' 
        ? a.title.localeCompare(b.title) 
        : b.title.localeCompare(a.title);
    } else {
      return sortDir === 'asc' 
        ? a.streams - b.streams 
        : b.streams - a.streams;
    }
  });
  
  // Total streams for this album
  const totalStreams = album.songs.reduce((sum, song) => sum + song.streams, 0);
  
  return (
		<div className="container mx-auto p-4">
			<div className="mb-6">
				<Link
					to={`/bands/${band.id}`}
					className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
				>
					<ChevronLeft size={20} />
					<span>Back to {band.name}</span>
				</Link>
			</div>

			<div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
				<div className="md:flex">
					<div className="md:w-1/3 bg-gray-100">
						<img
							src={
								album.coverUrl ||
								'https://via.placeholder.com/400?text=Album+Cover'
							}
							alt={album.title}
							className="w-full h-full object-cover object-center"
						/>
					</div>

					<div className="p-6 md:w-2/3">
						<div className="flex justify-between items-start">
							<div>
								<h1 className="text-3xl font-bold text-gray-900 mb-2">
									{album.title}
								</h1>
								<p className="text-xl text-gray-600 mb-4">{album.year}</p>

								<div className="flex space-x-4 mb-6">
									<div className="flex items-center text-gray-500">
										<Music size={18} className="mr-2 text-indigo-500" />
										<span>{album.songs.length} songs</span>
									</div>
									<div className="flex items-center text-gray-500">
										<BarChart2 size={18} className="mr-2 text-pink-500" />
										<span>{totalStreams.toLocaleString()} total streams</span>
									</div>
								</div>
							</div>

							<div className="flex space-x-2">
								<Link
									to={`/bands/${band.id}/albums/${album.id}/edit`}
									className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
								>
									<Edit size={18} className="text-indigo-600" />
								</Link>
								<button
									onClick={handleDeleteAlbum}
									className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
								>
									<Trash2 size={18} className="text-red-600" />
								</button>
							</div>
						</div>

						<div className="mt-6">
							<div className="flex justify-between items-center mb-4">
								<h2 className="text-xl font-bold text-gray-900">Songs</h2>
								<button
									onClick={() => setShowSongForm(true)}
									className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
								>
									<PlusCircle size={18} className="mr-2" />
									Add Song
								</button>
							</div>

							{showSongForm && (
								<div className="bg-gray-50 p-4 rounded-lg mb-4">
									<h3 className="text-lg font-medium mb-3 text-black">
										Add New Song
									</h3>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Song Title
											</label>
											<input
												type="text"
												value={newSong.title}
												onChange={(e) =>
													setNewSong({ ...newSong, title: e.target.value })
												}
												className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
												placeholder="Enter song title"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Streams
											</label>
											<input
												type="number"
												value={newSong.streams}
												onChange={(e) =>
													setNewSong({
														...newSong,
														streams: parseInt(e.target.value) || 0,
													})
												}
												min="0"
												className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
											/>
										</div>
									</div>
									<div className="flex justify-end space-x-3">
										<button
											type="button"
											onClick={() => {
												setShowSongForm(false);
												setNewSong({ title: '', streams: 0 });
											}}
											className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-black"
										>
											Cancel
										</button>
										<button
											type="button"
											onClick={handleAddSong}
											disabled={!newSong.title.trim()}
											className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
										>
											Add Song
										</button>
									</div>
								</div>
							)}

							{album.songs.length > 0 ? (
								<div className="bg-white rounded-lg border border-gray-200">
									<div className="grid grid-cols-12 px-4 py-3 bg-gray-50 border-b border-gray-200">
										<div
											className="col-span-7 flex items-center cursor-pointer"
											onClick={() => handleSort('title')}
										>
											<span className="font-medium text-gray-700">Title</span>
											{sortBy === 'title' &&
												(sortDir === 'asc' ? (
													<ArrowUp size={16} className="ml-1 text-indigo-600" />
												) : (
													<ArrowDown
														size={16}
														className="ml-1 text-indigo-600"
													/>
												))}
										</div>
										<div
											className="col-span-3 flex items-center cursor-pointer"
											onClick={() => handleSort('streams')}
										>
											<span className="font-medium text-gray-700">Streams</span>
											{sortBy === 'streams' &&
												(sortDir === 'asc' ? (
													<ArrowUp size={16} className="ml-1 text-indigo-600" />
												) : (
													<ArrowDown
														size={16}
														className="ml-1 text-indigo-600"
													/>
												))}
										</div>
										<div className="col-span-2 text-right">
											<span className="font-medium text-gray-700">Actions</span>
										</div>
									</div>

									{sortedSongs.map((song) => (
										<div
											key={song.id}
											className="grid grid-cols-12 px-4 py-3 border-b border-gray-200 items-center hover:bg-gray-50"
										>
											{editingSong && editingSong.id === song.id ? (
												<>
													<div className="col-span-7">
														<input
															type="text"
															value={editingSong.title}
															onChange={(e) =>
																setEditingSong({
																	...editingSong,
																	title: e.target.value,
																})
															}
															className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
														/>
													</div>
													<div className="col-span-3">
														<input
															type="number"
															value={editingSong.streams}
															onChange={(e) =>
																setEditingSong({
																	...editingSong,
																	streams: parseInt(e.target.value) || 0,
																})
															}
															min="0"
															className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
														/>
													</div>
													<div className="col-span-2 flex justify-end space-x-2">
														<button
															onClick={() => setEditingSong(null)}
															className="p-1 text-gray-500 hover:text-gray-700"
														>
															Cancel
														</button>
														<button
															onClick={handleUpdateSong}
															className="p-1 text-indigo-600 hover:text-indigo-800"
														>
															Save
														</button>
													</div>
												</>
											) : (
												<>
													<div className="col-span-7 font-medium text-gray-900">
														{song.title}
													</div>
													<div className="col-span-3 text-gray-600">
														{song.streams.toLocaleString()}
													</div>
													<div className="col-span-2 flex justify-end space-x-3">
														<button
															onClick={() => handleEditSong(song)}
															className="text-indigo-600 hover:text-indigo-800"
														>
															<Edit size={16} />
														</button>
														<button
															onClick={() => handleDeleteSong(song.id)}
															className="text-red-600 hover:text-red-800"
														>
															<Trash2 size={16} />
														</button>
													</div>
												</>
											)}
										</div>
									))}
								</div>
							) : (
								<div className="text-center py-8 bg-gray-50 rounded-lg">
									<p className="text-gray-500 mb-4">
										No songs added to this album yet
									</p>
									<button
										onClick={() => setShowSongForm(true)}
										className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
									>
										<PlusCircle size={18} className="mr-2" />
										Add First Song
									</button>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AlbumDetail;