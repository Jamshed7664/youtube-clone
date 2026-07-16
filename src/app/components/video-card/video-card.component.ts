import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { VideoItem } from '../../pages/home/home.component';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-video-card',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './video-card.component.html',
  styleUrls: ['./video-card.component.css']
})
export class VideoCardComponent {
  @Input() video!: VideoItem;

  constructor(private router: Router) { }

  openVideo() {
    this.router.navigate(['/watch', this.video.id], {
      queryParams: { url: this.video.videoUrl }
    });
  }
}
