import { Injectable } from '@nestjs/common';

interface Track {
  id: number;
  title: string;
  artist: string;
}

@Injectable()
export class TracksService {
    getTracks(): Track[] {
        const tracks: Track[] = [
            { "id": 1, "title": "Hoa Hải Đường", "artist": "Sơn Tùng M-TP" },
            { "id": 2, "title": "Chúng Ta", "artist": "Sơn Tùng M-TP" }            
        ];
        return tracks;
    }
}
