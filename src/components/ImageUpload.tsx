import React, { useRef, useState, useEffect } from 'react';
import { Upload, Link as LinkIcon } from 'lucide-react';

interface ImageUploadProps {
	currentImage?: string;
	onImageSelect: (imageData: string) => void;
	className?: string;
	defaultText?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
	currentImage,
	onImageSelect,
	className = '',
	defaultText = 'Upload Image',
}) => {
	const [preview, setPreview] = useState<string | undefined>(currentImage);
	const [showUrlInput, setShowUrlInput] = useState(false);
	const [imageUrl, setImageUrl] = useState('');
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		// Validate file type
		if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
			alert('Veuillez sélectionner une image ou une vidéo');
			return;
		}

		// Validate file size (max 5MB)
		if (file.size > 5 * 1024 * 1024) {
			alert('Image size should be less than 5MB');
			return;
		}

		const reader = new FileReader();
		reader.onloadend = () => {
			const base64String = reader.result as string;
			setPreview(base64String);
			onImageSelect(base64String);
			setShowUrlInput(false);
		};
		reader.readAsDataURL(file);
	};

	const handleUrlSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (imageUrl.trim()) {
			setPreview(imageUrl);
			onImageSelect(imageUrl);
			setShowUrlInput(false);
			setImageUrl('');
		}
	};
    useEffect(() => {
			if (
				imageUrl.trim() &&
				imageUrl.match(/\.(jpeg|jpg|gif|png|webp|svg|mp4|webm|ogg)$/i)
			) {
				setPreview(imageUrl);
				onImageSelect(imageUrl);
				setShowUrlInput(false);
				setImageUrl('');
			}
		}, [imageUrl]);

	return (
		<div className={`relative ${className}`}>
			<input
				type="file"
				ref={fileInputRef}
				onChange={handleFileSelect}
				accept="image/*"
				className="hidden"
			/>

			{preview ? (
				<div className="relative group">
					{preview?.match(/\.(mp4|webm|ogg)$/i) ? (
						<video
							src={preview}
							controls
							className="w-full h-40 object-cover rounded-lg"
						/>
					) : (
						<img
							src={preview}
							alt="Preview"
							className="w-full h-40 object-cover rounded-lg"
							onError={(e) => {
								(e.target as HTMLImageElement).src =
									'https://via.placeholder.com/400x200?text=Invalid+Media';
							}}
						/>
					)}

					<div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center gap-4">
						<button
							type="button"
							onClick={() => fileInputRef.current?.click()}
							className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
						>
							<Upload className="text-gray-700" size={20} />
						</button>
						<button
							type="button"
							onClick={() => setShowUrlInput(true)}
							className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
						>
							<LinkIcon className="text-gray-700" size={20} />
						</button>
					</div>
				</div>
			) : (
				<div className="w-full h-40 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-500 transition-colors duration-200">
					{showUrlInput ? (
						<div className="h-full flex flex-col items-center justify-center p-4">
							<div className="w-full max-w-sm">
								<input
									type="url"
									value={imageUrl}
									onChange={(e) => setImageUrl(e.target.value)}
									placeholder="Enter image URL"
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-2"
									autoFocus
								/>
								<div className="flex justify-end gap-2">
									<button
										type="button"
										onClick={() => setShowUrlInput(false)}
										className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
									>
										Annuler
									</button>
								</div>
							</div>
						</div>
					) : (
						<div className="h-full flex flex-col items-center justify-center p-4 space-y-4">
							<div className="flex gap-2">
								<button
									type="button"
									onClick={() => fileInputRef.current?.click()}
									className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
								>
									<Upload size={18} className="mr-2" />
									Upload File
								</button>
								<button
									type="button"
									onClick={() => setShowUrlInput(true)}
									className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
								>
									<LinkIcon size={18} className="mr-2" />
									Add URL
								</button>
							</div>
							<p className="text-sm text-gray-500">Max file size: 5MB</p>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default ImageUpload;
