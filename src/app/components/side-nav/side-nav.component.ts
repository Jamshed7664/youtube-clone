import { Component, Input } from '@angular/core';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

interface NavItem {
  icon: string;
  labelKey: string;
  active?: boolean;
}

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [NgClass, NgForOf, NgIf, TranslateModule],
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent {
  @Input() collapsed = false;

  mainItems: NavItem[] = [
    { icon: 'home', labelKey: 'MENU_HOME', active: true },
    { icon: 'bolt', labelKey: 'MENU_SHORTS' },
    { icon: 'subscriptions', labelKey: 'MENU_SUBSCRIPTIONS' }
  ];

  youSection: NavItem[] = [
    { icon: 'video_library', labelKey: 'SIDENAV_YOUR_VIDEOS' },
    { icon: 'history', labelKey: 'SIDENAV_HISTORY' },
    { icon: 'playlist_play', labelKey: 'SIDENAV_PLAYLISTS' }
  ];

  subscriptions: NavItem[] = [
    { icon: 'account_circle', labelKey: 'ABP NEWS' },
    { icon: 'account_circle', labelKey: 'Vlad and Niki' },
    { icon: 'account_circle', labelKey: 'UX Trendz' },
    { icon: 'account_circle', labelKey: 'SET India' },
    { icon: 'account_circle', labelKey: 'Moto' },
    { icon: 'account_circle', labelKey: 'Rangers Cooking' },
    { icon: 'account_circle', labelKey: 'Gagan Pratap M...' }
  ];

  exploreSection: NavItem[] = [
    { icon: 'shopping_bag', labelKey: 'SIDENAV_SHOPPING' },
    { icon: 'music_note', labelKey: 'SIDENAV_MUSIC' },
    { icon: 'local_movies', labelKey: 'SIDENAV_MOVIES' }
  ];

  moreFromYoutube: NavItem[] = [
    { icon: 'play_circle', labelKey: 'SIDENAV_YT_PREMIUM' },
    { icon: 'sensors', labelKey: 'SIDENAV_YT_STUDIO' },
    { icon: 'music_note', labelKey: 'SIDENAV_YT_MUSIC' },
    { icon: 'child_care', labelKey: 'SIDENAV_YT_KIDS' }
  ];
}
