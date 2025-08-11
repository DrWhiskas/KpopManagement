import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTopSongs, getBands } from '../utils/localStorage';
import { Music, Trophy } from 'lucide-react';

interface TopSong {
  songTitle: string;
  bandName: string;
  albumTitle: string;
  streams: number;
  coverUrl: string;
  bandId: string;
  albumId: string;
  songId: string;
}

const TopSongs: React.FC = () => {
  const [topSongs, setTopSongs] = useState<TopSong[]>([]);
  const [limit, setLimit] = useState(10);
  
  useEffect(() => {
    setTopSongs(getTopSongs(limit));
  }, [limit]);
  
  return (
		<div className="container mx-auto p-4">
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-3xl font-bold text-gray-900 flex items-center dark:text-white">
					<Trophy size={28} className="text-yellow-500 mr-3" />
					Top Songs
				</h1>
				<select
					value={limit}
					onChange={(e) => setLimit(parseInt(e.target.value))}
					className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
				>
					<option value={10}>Top 10</option>
					<option value={20}>Top 20</option>
					<option value={50}>Top 50</option>
					<option value={100}>Top 100</option>
				</select>
			</div>

			{topSongs.length > 0 ? (
				<div className="bg-white rounded-lg shadow-md overflow-hidden">
					<table className="min-w-full divide-y divide-gray-200">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
									Rank
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
									Cover
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Song
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Artist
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
								<tr
									key={index}
									className={index < 3 ? 'bg-yellow-50' : 'hover:bg-gray-50'}
								>
									<td className="px-6 py-4 whitespace-nowrap">
										<div
											className={`
                      flex items-center justify-center w-8 h-8 rounded-full font-bold 
                      ${
												index === 0
													? 'bg-yellow-100 text-yellow-800'
													: index === 1
													? 'bg-gray-100 text-gray-800'
													: index === 2
													? 'bg-amber-100 text-amber-800'
													: 'bg-gray-50 text-gray-600'
											}
                    `}
										>
											{index + 1}
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<img
											src={song.coverUrl || 'https://via.placeholder.com/40'}
											alt={`${song.albumTitle} cover`}
											className="h-10 w-10 rounded-md object-cover"
										/>
									</td>
									<td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
										<div className="flex items-center">
											{index < 3 && (
												<Trophy size={16} className="text-yellow-500 mr-2" />
											)}
											{song.songTitle}
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-gray-500">
										<Link
											to={`/bands/${song.bandId}`}
											className="text-indigo-600 hover:text-indigo-900 transition-colors"
										>
											{song.bandName}
										</Link>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-gray-500">
										<Link
											to={`/bands/${song.bandId}/albums/${song.albumId}`}
											className="text-indigo-600 hover:text-indigo-900 transition-colors"
										>
											{song.albumTitle}
										</Link>
									</td>
									<td className="px-6 py-4 whitespace-nowrap font-medium text-dynamic">
										<div className="flex items-center ">
											<Music size={16} className="text-indigo-400 mr-2" />
											<div className="text-gray-900">
												{song.streams.toLocaleString()}
											</div>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			) : (
				<div className="bg-white rounded-lg shadow-md p-8 text-center">
					<p className="text-gray-500 mb-4">No songs found in the database.</p>
					<Link
						to="/bands"
						className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
					>
						Add Bands and Songs
					</Link>
				</div>
			)}
		</div>
	);
};

export default TopSongs;