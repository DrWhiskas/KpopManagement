import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { getBandById, addBand, updateBand } from '../utils/localStorage';
import { Band, Member } from '../types';
import { X, PlusCircle, Save, ArrowLeft } from 'lucide-react';
import ImageUpload from './ImageUpload';

const BandForm: React.FC = () => {
	const { bandId } = useParams();
	const navigate = useNavigate();
	const isEditMode = !!bandId;

	const [name, setName] = useState('');
	const [imageUrl, setImageUrl] = useState('');
	const [members, setMembers] = useState<Member[]>([]);
	const [newMemberName, setNewMemberName] = useState('');
	const [newMemberRole, setNewMemberRole] = useState('');
	const [newMemberImage, setNewMemberImage] = useState('');

	useEffect(() => {
		if (isEditMode) {
			const band = getBandById(bandId);
			if (band) {
				setName(band.name);
				setImageUrl(band.imageUrl);
				setMembers(band.members);
			} else {
				navigate('/bands');
			}
		}
	}, [bandId, isEditMode, navigate]);

	const handleAddMember = () => {
		if (newMemberName.trim() && newMemberRole.trim()) {
			const newMember: Member = {
				id: uuidv4(),
				name: newMemberName.trim(),
				role: newMemberRole.trim(),
				imageUrl: newMemberImage,
			};

			setMembers([...members, newMember]);
			setNewMemberName('');
			setNewMemberRole('');
			setNewMemberImage('');
		}
	};

	const handleRemoveMember = (id: string) => {
		setMembers(members.filter((member) => member.id !== id));
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		if (!name.trim()) {
			alert('Please enter a band name');
			return;
		}

		const bandData: Band = {
			id: isEditMode ? bandId : uuidv4(),
			name: name.trim(),
			imageUrl,
			members,
			albums: isEditMode ? getBandById(bandId)?.albums || [] : [],
		};

		if (isEditMode) {
			updateBand(bandData);
		} else {
			addBand(bandData);
		}

		navigate(`/bands/${bandData.id}`);
	};

	return (
		<div className="container mx-auto p-4">
			<div className="bg-white rounded-lg shadow-md p-6">
				<div className="flex items-center mb-6">
					<button
						onClick={() => navigate(-1)}
						className="p-2 mr-4 rounded-full hover:bg-gray-100 transition-colors text-black"
					>
						<ArrowLeft size={20} />
					</button>
					<h1 className="text-2xl font-bold text-gray-900 text-black">
						{isEditMode ? `Edit ${name}` : 'Create New Band'}
					</h1>
				</div>

				<form onSubmit={handleSubmit}>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-2">
								Band Name *
							</label>
							<input
								type="text"
								value={name}
								onChange={(e) => setName(e.target.value)}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
								placeholder="Enter band name"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-black mb-2">
								Band Image
							</label>
							<ImageUpload
								currentImage={imageUrl}
								onImageSelect={setImageUrl}
								defaultText="Upload Band Image"
							/>
						</div>
					</div>

					<div className="mb-6">
						<label className="block text-sm font-medium text-black mb-2">
							Members
						</label>

						<div className="mb-4">
							{members.length > 0 ? (
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-black">
									{members.map((member) => (
										<div
											key={member.id}
											className="bg-gray-50 rounded-lg p-4 flex items-start"
										>
											{member.imageUrl && (
												<img
													src={member.imageUrl}
													alt={member.name}
													className="w-12 h-12 rounded-full object-cover mr-3"
												/>
											)}
											<div className="flex-1">
												<p className="font-medium text-gray-900">
													{member.name}
												</p>
												<p className="text-sm text-gray-500">{member.role}</p>
											</div>
											<button
												type="button"
												onClick={() => handleRemoveMember(member.id)}
												className="p-1 rounded-full hover:bg-gray-200 transition-colors"
											>
												<X size={16} className="text-red-500" />
											</button>
										</div>
									))}
								</div>
							) : (
								<div className="text-center py-4 bg-gray-50 rounded-lg text-gray-500">
									No members added yet
								</div>
							)}
						</div>

						<div className="bg-gray-50 p-4 rounded-lg">
							<h3 className="text-lg font-medium text-gray-900 mb-4">
								Add New Member
							</h3>
							<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">
										Name
									</label>
									<input
										type="text"
										value={newMemberName}
										onChange={(e) => setNewMemberName(e.target.value)}
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
										placeholder="Member name"
									/>
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 mb-2">
										Role
									</label>
									<input
										type="text"
										value={newMemberRole}
										onChange={(e) => setNewMemberRole(e.target.value)}
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-black"
										placeholder="e.g., Guitarist, Vocalist"
									/>
								</div>

								<div>
									<label className="block text-sm font-medium  mb-2 text-black">
										Photo
									</label>
									<ImageUpload
										currentImage={newMemberImage}
										onImageSelect={setNewMemberImage}
										defaultText="Upload Photo"
									/>
								</div>
							</div>

							<div className="mt-4 flex justify-end">
								<button
									type="button"
									onClick={handleAddMember}
									disabled={!newMemberName.trim() || !newMemberRole.trim()}
									className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed"
								>
									<PlusCircle size={18} className="mr-2" />
									Add Member
								</button>
							</div>
						</div>
					</div>

					<div className="flex justify-end">
						<button
							type="button"
							onClick={() => navigate(-1)}
							className="mr-4 px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-300 text-black"
						>
							Cancel
						</button>

						<button
							type="submit"
							className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
						>
							<Save size={18} className="mr-2" />
							{isEditMode ? 'Update Band' : 'Create Band'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default BandForm;
