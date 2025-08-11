import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { getBandById, updateBand } from '../utils/localStorage';
import { Album } from '../types';
import { ArrowLeft, Save } from 'lucide-react';
import ImageUpload from './ImageUpload';

const AlbumForm: React.FC = () => {
	const { bandId, albumId } = useParams();
	const navigate = useNavigate();
	const isEditMode = !!albumId;

	const [title, setTitle] = useState('');
	const [year, setYear] = useState<number>(new Date().getFullYear());
	const [coverUrl, setCoverUrl] = useState('');

	useEffect(() => {
		if (!bandId) {
			navigate('/bands');
			return;
		}

		const band = getBandById(bandId);
		if (!band) {
			navigate('/bands');
			return;
		}

		if (isEditMode && albumId) {
			const album = band.albums.find((a) => a.id === albumId);
			if (album) {
				setTitle(album.title);
				setYear(album.year);
				setCoverUrl(album.coverUrl);
			} else {
				navigate(`/bands/${bandId}`);
			}
		}
	}, [bandId, albumId, isEditMode, navigate]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		if (!bandId) return;

		if (!title.trim()) {
			alert('Please enter an album title');
			return;
		}

		const band = getBandById(bandId);
		if (!band) return;

		const albumData: Album = {
			id: isEditMode && albumId ? albumId : uuidv4(),
			title: title.trim(),
			year,
			coverUrl,
			songs:
				isEditMode && albumId
					? band.albums.find((a) => a.id === albumId)?.songs || []
					: [],
		};

		if (isEditMode && albumId) {
			const updatedAlbums = band.albums.map((album) =>
				album.id === albumId ? albumData : album
			);
			updateBand({
				...band,
				albums: updatedAlbums,
			});
		} else {
			updateBand({
				...band,
				albums: [...band.albums, albumData],
			});
		}

		navigate(`/bands/${bandId}/albums/${albumData.id}`);
	};

	const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = parseInt(e.target.value);
		if (isNaN(value)) return;
		setYear(value);
	};

	return (
		<div className="container mx-auto p-4">
			<div className="bg-white rounded-lg shadow-md p-6">
				<div className="flex items-center mb-6">
					<button
						onClick={() => navigate(-1)}
						className="p-2 mr-4 rounded-full hover:bg-gray-100 transition-colors"
					>
						<ArrowLeft size={20} />
					</button>
					<h1 className="text-2xl font-bold text-gray-900">
						{isEditMode ? 'Edit Album' : 'Add New Album'}
					</h1>
				</div>

				<form onSubmit={handleSubmit}>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Album Title *
							</label>
							<input
								type="text"
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
								placeholder="Enter album title"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Release Year *
							</label>
							<input
								type="number"
								value={year}
								onChange={handleYearChange}
								min="1900"
								max={new Date().getFullYear()}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
								required
							/>
						</div>
					</div>

					<div className="mb-6">
						<label className="block text-sm font-medium  mb-2 text-black">
							Album Cover
						</label>
						<ImageUpload
							currentImage={coverUrl}
							onImageSelect={setCoverUrl}
							defaultText="Upload Album Cover"
						/>
					</div>

					<div className="flex justify-end">
						<button
							type="button"
							onClick={() => navigate(-1)}
							className="mr-4 px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300"
						>
							Cancel
						</button>

						<button
							type="submit"
							className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
						>
							<Save size={18} className="mr-2" />
							{isEditMode ? 'Update Album' : 'Create Album'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AlbumForm;
