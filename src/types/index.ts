export interface Member {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface Song {
  id: string;
  title: string;
  streams: number;
}

export interface Album {
  id: string;
  title: string;
  year: number;
  coverUrl: string;
  songs: Song[];
}

export interface Band {
  id: string;
  name: string;
  imageUrl: string;
  members: Member[];
  albums: Album[];
}