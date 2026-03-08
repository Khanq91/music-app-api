import { Controller, Get } from '@nestjs/common';
import { TracksService } from './tracks.service';

interface Track {
  id: number;
  title: string;
  artist: string;
}

@Controller('tracks')
export class TracksController {
  constructor(private readonly tracksService: TracksService) {}

  @Get()
  getTracks() : Track[] {
    return this.tracksService.getTracks();
  }
}
