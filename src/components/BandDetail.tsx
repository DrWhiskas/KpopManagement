import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBandById, deleteBand, updateBand } from '../utils/localStorage';
import { Band, Album, Song } from '../types';
import { 
  Edit, 
  Trash2, 
  PlusCircle, 
  ChevronLeft, 
  Users, 
  Disc, 
  Music, 
  BarChart2,
  Star
} from 'lucide-react';

const BandDetail: React.FC = () => {
  const { bandId } = useParams();
  const navigate = useNavigate();
  const [band, setBand] = useState<Band | null>(null);
  
  useEffect(() => {
    if (bandId) {
      const bandData = getBandById(bandId);
      if (bandData) {
        setBand(bandData);
      } else {
        navigate('/bands');
      }
    }
  }, [bandId, navigate]);
  
  const handleDeleteBand = () => {
    if (band && window.confirm(`Are you sure you want to delete ${band.name}?`)) {
      deleteBand(band.id);
      navigate('/bands');
    }
  };
  
  if (!band) {
    return (
      <div className="container mx-auto p-4 text-center py-12">
        <p>Loading band details...</p>
      </div>
    );
  }
  
  // Find most streamed song for this band
  const allSongs: { song: Song, album: Album }[] = band.albums.flatMap(album => 
    album.songs.map(song => ({ song, album }))
  );
  
  const topSongs = [...allSongs].sort((a, b) => b.song.streams - a.song.streams);
  const mostStreamedSong = topSongs.length > 0 ? topSongs[0] : null;
  
  // Calculate total streams for the band
  const totalStreams = allSongs.reduce((sum, { song }) => sum + song.streams, 0);
  
  return (
		<div className="container mx-auto p-4">
			<div className="mb-6">
				<Link
					to="/bands"
					className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
				>
					<ChevronLeft size={20} />
					<span className="text-dynamic">Back to Bands</span>
				</Link>
			</div>

			<div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
				<div className="relative h-64 bg-gray-200">
					<img
						src={
							band.imageUrl ||
							'https://via.placeholder.com/1200x400?text=Band+Image'
						}
						alt={band.name}
						className="w-full h-full object-cover object-center"
					/>

					<div className="absolute top-4 right-4 flex space-x-2">
						<Link
							to={`/bands/${band.id}/edit`}
							className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
						>
							<Edit size={18} className="text-indigo-600" />
						</Link>
						<button
							onClick={handleDeleteBand}
							className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
						>
							<Trash2 size={18} className="text-red-600" />
						</button>
					</div>
				</div>

				<div className="p-6">
					<h1 className="text-3xl font-bold text-gray-900 mb-4">{band.name}</h1>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
						<div className="bg-indigo-50 rounded-lg p-4 flex items-center">
							<div className="p-3 bg-indigo-100 rounded-full mr-4">
								<Users size={24} className="text-indigo-600" />
							</div>
							<div>
								<p className="text-sm font-medium text-indigo-600">Members</p>
								<p className="text-2xl font-bold text-gray-900">
									{band.members.length}
								</p>
							</div>
						</div>

						<div className="bg-pink-50 rounded-lg p-4 flex items-center">
							<div className="p-3 bg-pink-100 rounded-full mr-4">
								<Disc size={24} className="text-pink-600" />
							</div>
							<div>
								<p className="text-sm font-medium text-pink-600">Albums</p>
								<p className="text-2xl font-bold text-gray-900">
									{band.albums.length}
								</p>
							</div>
						</div>

						<div className="bg-purple-50 rounded-lg p-4 flex items-center">
							<div className="p-3 bg-purple-100 rounded-full mr-4">
								<BarChart2 size={24} className="text-purple-600" />
							</div>
							<div>
								<p className="text-sm font-medium text-purple-600">
									Total Streams
								</p>
								<p className="text-2xl font-bold text-gray-900">
									{totalStreams.toLocaleString()}
								</p>
							</div>
						</div>
					</div>

					{mostStreamedSong && (
						<div className="mb-6 p-4 border border-indigo-100 bg-indigo-50 rounded-lg">
							<h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
								<Star size={18} className="text-yellow-500 mr-2" />
								Most Streamed Song
							</h3>
							<div className="flex items-center">
								<img
									src={
										mostStreamedSong.album.coverUrl ||
										'https://via.placeholder.com/60'
									}
									alt={mostStreamedSong.album.title}
									className="w-12 h-12 object-cover rounded-md mr-4"
								/>
								<div>
									<p className="font-medium text-gray-900">
										{mostStreamedSong.song.title}
									</p>
									<p className="text-sm text-gray-600">
										{mostStreamedSong.album.title} •{' '}
										{mostStreamedSong.song.streams.toLocaleString()} streams
									</p>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Member Section */}
			<div className="bg-white rounded-lg shadow-md p-6 mb-8">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold text-gray-900">Members</h2>
					<Link
						to={`/bands/${band.id}/edit`}
						className="text-indigo-600 hover:text-indigo-800 transition-colors"
					>
						Manage Members
					</Link>
				</div>

				{band.members.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						{band.members.map((member) => (
							<div
								key={member.id}
								className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-300"
							>
								<p className="font-semibold text-gray-900">{member.name}</p>
								<p className="text-gray-600">{member.role}</p>
							</div>
						))}
					</div>
				) : (
					<div className="text-center py-4 bg-gray-50 rounded-lg text-gray-500">
						No members added yet
					</div>
				)}
			</div>

			{/* Albums Section */}
			<div className="bg-white rounded-lg shadow-md p-6">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold text-gray-900">Albums</h2>
					<Link
						to={`/bands/${band.id}/albums/new`}
						className="flex items-center text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors"
					>
						<PlusCircle size={18} className="mr-2" />
						Add Album
					</Link>
				</div>

				{band.albums.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{band.albums.map((album) => (
							<Link
								key={album.id}
								to={`/bands/${band.id}/albums/${album.id}`}
								className="block bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
							>
								<div className="h-48 bg-gray-200 overflow-hidden">
									<img
										src={
											album.coverUrl ||
											'https://via.placeholder.com/300?text=Album+Cover'
										}
										alt={album.title}
										className="w-full h-full object-cover object-center"
									/>
								</div>
								<div className="p-4">
									<h3 className="text-lg font-semibold text-gray-900 mb-1">
										{album.title}
									</h3>
									<p className="text-gray-600 mb-2">{album.year}</p>

									<div className="flex justify-between text-sm">
										<div className="flex items-center text-gray-500">
											<Music size={16} className="mr-1" />
											<span>{album.songs.length} songs</span>
										</div>
										<div className="flex items-center text-gray-500">
											<BarChart2 size={16} className="mr-1" />
											<span>
												{album.songs
													.reduce((sum, song) => sum + song.streams, 0)
													.toLocaleString()}{' '}
												streams
											</span>
										</div>
									</div>
								</div>
							</Link>
						))}
					</div>
				) : (
					<div className="text-center py-8 bg-gray-50 rounded-lg">
						<p className="text-gray-500 mb-4">No albums added yet</p>
						<Link
							to={`/bands/${band.id}/albums/new`}
							className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
						>
							<PlusCircle size={18} className="mr-2" />
							Add First Album
						</Link>
					</div>
				)}
			</div>
		</div>
	);
};

export default BandDetail;