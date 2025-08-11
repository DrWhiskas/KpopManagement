import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBands, getTopSongs } from '../utils/localStorage';
import { Band } from '../types';
import { PlusCircle, Music, Users, Disc } from 'lucide-react';

interface TopSong {
  songTitle: string;
  bandName: string;
  albumTitle: string;
  streams: number;
  coverUrl: string;
  bandId: string;
}

const Dashboard: React.FC = () => {
  const [bands, setBands] = useState<Band[]>([]);
  const [topSongs, setTopSongs] = useState<TopSong[]>([]);
  
  useEffect(() => {
    setBands(getBands());
    setTopSongs(getTopSongs(10));
  }, []);
  
  const totalBands = bands.length;
  const totalAlbums = bands.reduce((sum, band) => sum + band.albums.length, 0);
  const totalSongs = bands.reduce(
    (sum, band) => sum + band.albums.reduce(
      (albumSum, album) => albumSum + album.songs.length, 0
    ), 0
  );
  
  return (
		<div className="container mx-auto p-4">
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-3xl font-bold text-gray-900 text-dynamic">
					Dashboard
				</h1>
				<Link
					to="/bands/new"
					className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
				>
					<PlusCircle size={18} className="mr-2" />
					Add New Band
				</Link>
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
				<StatsCard
					title="Total Bands"
					value={totalBands}
					icon={<Music size={24} className="text-indigo-500" />}
					linkTo="/bands"
				/>
				<StatsCard
					title="Total Albums"
					value={totalAlbums}
					icon={<Disc size={24} className="text-pink-500" />}
				/>
				<StatsCard
					title="Total Songs"
					value={totalSongs}
					icon={<Music size={24} className="text-purple-500" />}
				/>
			</div>

			{/* Top Songs Section */}
			<div className="bg-white rounded-lg shadow-md p-6 mb-8">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold  text-gray-900">Top 10 Songs</h2>
					<Link
						to="/top-songs"
						className="text-indigo-600 hover:text-indigo-800 transition-colors duration-300"
					>
						View All
					</Link>
				</div>

				{topSongs.length > 0 ? (
					<div className="overflow-x-auto">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
										Rank
									</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
										Cover
									</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
										Song
									</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
										Band
									</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
										Album
									</th>
									<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
										Streams
									</th>
								</tr>
							</thead>
							<tbody className="bg-white divide-y divide-gray-200">
								{topSongs.map((song, index) => (
									<tr key={index} className="hover:bg-gray-50">
										<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
											{index + 1}
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<img
												src={song.coverUrl || 'https://via.placeholder.com/40'}
												alt={`${song.albumTitle} cover`}
												className="h-10 w-10 rounded-md object-cover"
											/>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
											{song.songTitle}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
											<Link
												to={`/bands/${song.bandId}`}
												className="text-indigo-600 hover:text-indigo-900"
											>
												{song.bandName}
											</Link>
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
											{song.albumTitle}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
											{song.streams.toLocaleString()}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				) : (
					<div className="text-center py-6 text-gray-500">
						No songs found. Add some bands, albums, and songs to see the top 10!
					</div>
				)}
			</div>

			{/* Recent Bands */}
			<div className="bg-white rounded-lg shadow-md p-6">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold text-gray-900">Recent Bands</h2>
					<Link
						to="/bands"
						className="text-indigo-600 hover:text-indigo-800 transition-colors duration-300"
					>
						View All
					</Link>
				</div>

				{bands.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{bands.slice(0, 3).map((band) => (
							<Link
								key={band.id}
								to={`/bands/${band.id}`}
								className="block bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
							>
								<div className="h-40 bg-gray-200 overflow-hidden">
									<img
										src={
											band.imageUrl ||
											'https://via.placeholder.com/400x200?text=Band+Image'
										}
										alt={band.name}
										className="w-full h-full object-cover object-center"
									/>
								</div>
								<div className="p-4">
									<h3 className="text-lg font-semibold text-gray-900 mb-1">
										{band.name}
									</h3>
									<div className="flex items-center text-gray-500 text-sm">
										<Users size={16} className="mr-1" />
										<span>{band.members.length} members</span>
										<span className="mx-2">•</span>
										<Disc size={16} className="mr-1" />
										<span>{band.albums.length} albums</span>
									</div>
								</div>
							</Link>
						))}
					</div>
				) : (
					<div className="text-center py-6 text-gray-500">
						No bands found. Create your first band to get started!
					</div>
				)}
			</div>
		</div>
	);
};

interface StatsCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  linkTo?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, linkTo }) => {
  const Content = (
    <div className="bg-white rounded-lg shadow-md p-6 flex items-center">
      <div className="p-3 rounded-full bg-indigo-100 mr-4">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
  
  if (linkTo) {
    return <Link to={linkTo} className="block hover:opacity-90 transition-opacity duration-300">{Content}</Link>;
  }
  
  return Content;
};

export default Dashboard;