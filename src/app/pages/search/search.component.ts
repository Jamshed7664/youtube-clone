import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { VideoCardComponent } from '../../components/video-card/video-card.component';
import { VideoItem } from '../home/home.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, VideoCardComponent],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  query = '';
  results: VideoItem[] = [];

  // ideally import shared data from a service; for demo we copy from Home
  private allVideos: VideoItem[] = [{
    id: 1,
    title:
      'Ramzan Naat Sharif 2026 ~ Nabi Ka Lab Par Joh Zikr ~ Kamal Aaya ~ Sandali Ahmed',
    channel: 'Rahe Khuda',
    views: '157K views',
    age: '6 days ago',
    duration: '1:03:57',
    thumbnailUrl:
      'https://i.ytimg.com/vi/kjuMu8bGVFs/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCLN8F4aTI-fG8HqxsQGrMNF4WxUQ',
    videoUrl: 'https://www.youtube.com/embed/kjuMu8bGVFs'
  },

    {
      id: 5,
      title:
        'Hazrat Umar Ka Insaaf | Umar Farooq R.A Ka Waqia Bayan Peer Ajmal Raza Qadri',
      channel: 'Ishq Wale Sound',
      views: '1.2M views',
      age: '3 months ago',
      duration: '3:20',
      thumbnailUrl:
        'https://i.ytimg.com/vi/NokFzFzOM9o/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCR2zQ3cAKPAkkivg9pJFwQy-MZRQ',
      videoUrl: 'https://www.youtube.com/embed/NokFzFzOM9o'
    },

    {
      id: 8,
      title: 'Learn JavaScript in 1 Hour',
      channel: 'Programming with Mosh',
      views: '5.6M views',
      age: '3 years ago',
      duration: '1:00:12',
      thumbnailUrl: 'https://i.ytimg.com/vi/W6NZfCO5SIk/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk'
    },
    {
      id: 9,
      title: 'Angular Crash Course',
      channel: 'Traversy Media',
      views: '2.1M views',
      age: '2 years ago',
      duration: '1:48:31',
      thumbnailUrl: 'https://i.ytimg.com/vi/Fdf5aTYRW0E/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/Fdf5aTYRW0E'
    },
    {
      id: 10,
      title: 'CSS Flexbox Full Tutorial',
      channel: 'Web Dev Simplified',
      views: '1.9M views',
      age: '3 years ago',
      duration: '29:45',
      thumbnailUrl: 'https://i.ytimg.com/vi/fYq5PXgSsbE/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/fYq5PXgSsbE'
    },
    {
      id: 11,
      title: 'Relaxing Lofi Beats to Code/Study',
      channel: 'Lofi Girl',
      views: '12M views',
      age: '1 year ago',
      duration: '2:00:00',
      thumbnailUrl: 'https://i.ytimg.com/vi/jfKfPfyJRdk/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/jfKfPfyJRdk'
    },
    {
      id: 12,
      title: 'Python for Beginners – Full Course',
      channel: 'freeCodeCamp.org',
      views: '30M views',
      age: '4 years ago',
      duration: '4:26:52',
      thumbnailUrl: 'https://i.ytimg.com/vi/rfscVS0vtbw/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw'
    },
    {
      id: 13,
      title: 'Build a Responsive Website with HTML & CSS',
      channel: 'Kevin Powell',
      views: '900K views',
      age: '1 year ago',
      duration: '1:15:33',
      thumbnailUrl: 'https://i.ytimg.com/vi/X1dz0xRbSJc/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/X1dz0xRbSJc'
    },
    {
      id: 14,
      title: 'Top 10 VS Code Extensions for Web Dev',
      channel: 'Fireship',
      views: '1.5M views',
      age: '2 years ago',
      duration: '7:59',
      thumbnailUrl: 'https://i.ytimg.com/vi/fJEbVCrEMSE/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/fJEbVCrEMSE'
    },
    {
      id: 15,
      title: 'TypeScript in 100 Seconds',
      channel: 'Fireship',
      views: '2.8M views',
      age: '3 years ago',
      duration: '1:40',
      thumbnailUrl: 'https://i.ytimg.com/vi/zQnBQ4tB3ZA/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/zQnBQ4tB3ZA'
    },
    {
      id: 16,
      title: 'Node.js Crash Course',
      channel: 'Traversy Media',
      views: '2.6M views',
      age: '4 years ago',
      duration: '1:15:23',
      thumbnailUrl: 'https://i.ytimg.com/vi/fBNz5xF-Kx4/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/fBNz5xF-Kx4'
    },
    {
      id: 17,
      title: 'React JS Full Course for Beginners',
      channel: 'freeCodeCamp.org',
      views: '4.2M views',
      age: '2 years ago',
      duration: '5:02:22',
      thumbnailUrl: 'https://i.ytimg.com/vi/bMknfKXIFA8/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8'
    },
    {
      id: 18,
      title: 'Tailwind CSS Crash Course',
      channel: 'Traversy Media',
      views: '1.3M views',
      age: '2 years ago',
      duration: '1:10:35',
      thumbnailUrl: 'https://i.ytimg.com/vi/dFgzHOX84xQ/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/dFgzHOX84xQ'
    },
    {
      id: 19,
      title: 'Building a Complete Angular App Step by Step',
      channel: 'Programming with Mosh',
      views: '600K views',
      age: '1 year ago',
      duration: '2:30:12',
      thumbnailUrl: 'https://i.ytimg.com/vi/_TLhUCjY9iA/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/_TLhUCjY9iA'
    },
    {
      id: 20,
      title: 'Docker for Beginners – Full Course',
      channel: 'freeCodeCamp.org',
      views: '2.3M views',
      age: '2 years ago',
      duration: '2:20:17',
      thumbnailUrl: 'https://i.ytimg.com/vi/3c-iBn73dDE/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/3c-iBn73dDE'
    },
    {
      id: 21,
      title: 'Git & GitHub Crash Course',
      channel: 'Traversy Media',
      views: '3.1M views',
      age: '5 years ago',
      duration: '33:21',
      thumbnailUrl: 'https://i.ytimg.com/vi/SWYqp7iY_Tc/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/SWYqp7iY_Tc'
    },
    {
      id: 22,
      title: 'Design Patterns in JavaScript',
      channel: 'Academind',
      views: '700K views',
      age: '2 years ago',
      duration: '2:10:11',
      thumbnailUrl: 'https://i.ytimg.com/vi/tAuRQs_d9F8/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/tAuRQs_d9F8'
    },
    {
      id: 23,
      title: 'Next.js 14 – Full Course',
      channel: 'freeCodeCamp.org',
      views: '900K views',
      age: '1 year ago',
      duration: '7:15:45',
      thumbnailUrl: 'https://i.ytimg.com/vi/Y6KDk5iyrYE/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/Y6KDk5iyrYE'
    },
    {
      id: 24,
      title: 'Build a REST API with NestJS',
      channel: 'Traversy Media',
      views: '450K views',
      age: '2 years ago',
      duration: '2:03:11',
      thumbnailUrl: 'https://i.ytimg.com/vi/F_oOtaxb0L8/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/F_oOtaxb0L8'
    },
    {
      id: 25,
      title: 'Clean Code Tips for JavaScript',
      channel: 'Fireship',
      views: '1.1M views',
      age: '1 year ago',
      duration: '9:45',
      thumbnailUrl: 'https://i.ytimg.com/vi/7EmboKQH8lM/hq720.jpg',
      videoUrl: 'https://www.youtube.com/embed/7EmboKQH8lM'
    }];

  constructor(private route: ActivatedRoute, private router: Router) {
    
    this.route.queryParamMap.subscribe(params => {
      this.query = (params.get('q') ?? '').toLowerCase();
      this.filterResults();
    });
  }

  private filterResults() {
    if (!this.query) {
      this.results = [];
      return;
    }
    this.results = this.allVideos.filter(v =>
      v.title.toLowerCase().includes(this.query) ||
      v.channel.toLowerCase().includes(this.query)
    );
  }

  openFromRelated(video: VideoItem) {
    this.router.navigate(['/watch', video.id], {
      queryParams: { url: video.videoUrl }
    });
  }
}
