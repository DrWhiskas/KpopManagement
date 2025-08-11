import { Band } from '../types';

// Get all bands from localStorage
export const getBands = (): Band[] => {
  const bands = localStorage.getItem('bands');
  return bands ? JSON.parse(bands) : [];
};

// Save all bands to localStorage
export const saveBands = (bands: Band[]): void => {
  localStorage.setItem('bands', JSON.stringify(bands));
};

// Get a specific band by ID
export const getBandById = (id: string): Band | undefined => {
  const bands = getBands();
  return bands.find(band => band.id === id);
};

// Add a new band
export const addBand = (band: Band): void => {
  const bands = getBands();
  saveBands([...bands, band]);
};

// Update an existing band
export const updateBand = (updatedBand: Band): void => {
  const bands = getBands();
  const updatedBands = bands.map(band => 
    band.id === updatedBand.id ? updatedBand : band
  );
  saveBands(updatedBands);
};

// Delete a band
export const deleteBand = (id: string): void => {
  const bands = getBands();
  saveBands(bands.filter(band => band.id !== id));
};

// Get top songs across all bands
export const getTopSongs = (limit: number = 10): {
  songTitle: string;
  bandName: string;
  albumTitle: string;
  streams: number;
  coverUrl: string;
}[] => {
  const bands = getBands();
  const allSongs = bands.flatMap(band => 
    band.albums.flatMap(album => 
      album.songs.map(song => ({
        songTitle: song.title,
        bandName: band.name,
        albumTitle: album.title,
        streams: song.streams,
        coverUrl: album.coverUrl,
        songId: song.id,
        albumId: album.id,
        bandId: band.id
      }))
    )
  );
  
  return allSongs
    .sort((a, b) => b.streams - a.streams)
    .slice(0, limit);
};