import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideoDataService } from '../../video-data.service';
import { VideoItem } from '../home/home.component';
import { VideoCardComponent } from '../../components/video-card/video-card.component';

@Component({
  selector: 'app-watch',
  standalone: true,
  imports: [CommonModule, VideoCardComponent],
  templateUrl: './watch.component.html',
  styleUrls: ['./watch.component.css']
})
export class WatchComponent {
  videoId!: number;
  videoUrl!: SafeResourceUrl;
  currentVideo?: VideoItem;
  relatedVideos: VideoItem[] = [];

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
    private router: Router,
    private videoData: VideoDataService
  ) {
    this.route.paramMap.subscribe(params => {
      this.videoId = Number(params.get('id'));
      this.currentVideo = this.videoData.getById(this.videoId);
      this.buildRelated();
    });

    this.route.queryParamMap.subscribe(params => {
      const baseUrl = params.get('url') ?? '';
      const autoplayUrl = baseUrl.includes('?')
        ? baseUrl + '&autoplay=1'
        : baseUrl + '?autoplay=1';
      this.videoUrl =
        this.sanitizer.bypassSecurityTrustResourceUrl(autoplayUrl);
    });
  }

  private buildRelated() {
    const all = this.videoData.getAll();
    // simple example: all other videos as "Up next"
    this.relatedVideos = all.filter(v => v.id !== this.videoId); // exclude current[web:72][web:73][web:75][web:78]
  }

  // inside WatchComponent class

  comments = [
    {
      user: 'AbdulManan-tk7v',
      time: '2 years ago',
      text: 'I listen to this naat every day, it brings so much peace to my heart.',
      likes: 57
    },
    {
      user: 'Student5251',
      time: '3 years ago',
      text: 'Heard this in my 2nd year of graduation, still my favourite till today.',
      likes: 127
    },
    {
      user: 'RehanaFarooq6720',
      time: '4 years ago',
      text: 'What a beautiful voice, this naat always makes my eyes teary but heart happy.',
      likes: 162
    },
    {
      user: 'RafiyaMajeed-rk8fy',
      time: '7 hours ago',
      text: 'So blessed to be listening to this, proud to be a Muslim.',
      likes: 23
    },
    {
      user: 'CodeWithAli',
      time: '1 year ago',
      text: 'Perfect background while coding and reflecting, may Allah bless the reciter.',
      likes: 89
    },
    {
      user: 'AyeshaKhan',
      time: '8 months ago',
      text: 'I play this every Ramadan night, it makes the atmosphere so peaceful.',
      likes: 74
    },
    {
      user: 'HamzaDev',
      time: '11 months ago',
      text: 'Came for a few minutes, stayed for the whole hour. Absolutely soulful.',
      likes: 51
    },
    {
      user: 'QuranLover',
      time: '2 years ago',
      text: 'Listening with my parents, whole family silently making dua together.',
      likes: 1299
    },
    {
      user: 'SilentListener',
      time: '5 months ago',
      text: 'I never comment but this naat deserves a million more views.',
      likes: 64
    },
    {
      user: 'Imran786',
      time: '3 weeks ago',
      text: 'Whoever is reading this, may your worries be removed. Ameen.',
      likes: 41
    },
    {
      user: 'NaatFan',
      time: '9 months ago',
      text: 'The way the words are recited directly touches the soul.',
      likes: 96
    },
    {
      user: 'SaraAhmed',
      time: '1 year ago',
      text: 'Playing this while studying keeps me calm and focused.',
      likes: 39
    },
    {
      user: 'MohammadUsman',
      time: '2 years ago',
      text: 'Listened randomly once, now it’s a part of my daily routine.',
      likes: 58
    },
    {
      user: 'PeaceSeeker',
      time: '6 months ago',
      text: 'Every time I feel low I come back to this naat and feel better.',
      likes: 72
    },
    {
      user: 'Ayub',
      time: '10 months ago',
      text: 'May Allah grant Jannah to everyone who shared and recited this.',
      likes: 47
    },
    {
      user: 'FrontendNerd',
      time: '3 days ago',
      text: 'Working on my projects with this in the background feels so peaceful.',
      likes: 19
    },
    {
      user: 'Zara',
      time: '1 year ago',
      text: 'I don’t understand every word'
    }
  ]

  openFromRelated(video: VideoItem) {
    this.router.navigate(['/watch', video.id], {
      queryParams: { url: video.videoUrl }
    });
  }

}
