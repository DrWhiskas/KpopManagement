import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBands } from '../utils/localStorage';
import { Band } from '../types';
import { PlusCircle, Edit, Trash2, Users, Disc, Music } from 'lucide-react';

const BandList: React.FC = () => {
  const [bands, setBands] = useState<Band[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    setBands(getBands());
  }, []);
  
  const filteredBands = bands.filter(band => 
    band.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
		<div className="container mx-auto p-4">
			<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
				<h1 className="text-3xl font-bold text-dynamic-900 mb-4 md:mb-0">
					Bands
				</h1>
				<div className="flex flex-col md:flex-row w-full md:w-auto space-y-4 md:space-y-0 md:space-x-4">
					<input
						type="text"
						placeholder="Search bands..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
					/>
					<Link
						to="/bands/new"
						className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
					>
						<PlusCircle size={18} className="mr-2" />
						Add New Band
					</Link>
				</div>
			</div>

			{filteredBands.length > 0 ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredBands.map((band) => (
						<div
							key={band.id}
							className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
						>
							<div className="h-48 bg-gray-200 relative overflow-hidden">
								<img
									src={
										band.imageUrl ||
										'https://via.placeholder.com/400x200?text=Band+Image'
									}
									alt={band.name}
									className="w-full h-full object-cover object-center"
								/>
								<div className="absolute bottom-0 right-0 p-2 flex space-x-2">
									<Link
										to={`/bands/${band.id}/edit`}
										className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
									>
										<Edit size={16} className="text-indigo-600" />
									</Link>
									<button
										className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
										onClick={() => {
											if (
												window.confirm(
													`Are you sure you want to delete ${band.name}?`
												)
											) {
												// Delete band functionality
											}
										}}
									>
										<Trash2 size={16} className="text-red-600" />
									</button>
								</div>
							</div>

							<div className="p-4">
								<Link to={`/bands/${band.id}`}>
									<h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-indigo-600 transition-colors">
										{band.name}
									</h2>
								</Link>

								<div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
									<div className="flex items-center">
										<Users size={16} className="mr-1 text-indigo-500" />
										<span>{band.members.length} Members</span>
									</div>
									<div className="flex items-center">
										<Disc size={16} className="mr-1 text-pink-500" />
										<span>{band.albums.length} Albums</span>
									</div>
									<div className="flex items-center">
										<Music size={16} className="mr-1 text-purple-500" />
										<span>
											{band.albums.reduce(
												(sum, album) => sum + album.songs.length,
												0
											)}{' '}
											Songs
										</span>
									</div>
								</div>

								<Link
									to={`/bands/${band.id}`}
									className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 rounded-lg transition-colors duration-300"
								>
									View Details
								</Link>
							</div>
						</div>
					))}
				</div>
			) : (
				<div className="bg-white rounded-lg shadow-md p-8 text-center">
					<p className="text-gray-500 mb-4">
						{searchTerm
							? 'No bands matching your search.'
							: 'No bands found. Create your first band to get started!'}
					</p>
					{!searchTerm && (
						<Link
							to="/bands/new"
							className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
						>
							<PlusCircle size={18} className="mr-2" />
							Add New Band
						</Link>
					)}
				</div>
			)}
		</div>
	);
};

export default BandList;