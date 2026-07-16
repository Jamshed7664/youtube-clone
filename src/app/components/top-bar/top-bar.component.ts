import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Output,
  ViewChild
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgForOf } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ThemeService } from '../../theme.service';


interface NotificationItem {
  title: string;
  time: string;
  avatar: string;
  thumb?: string;
}

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [FormsModule, NgIf, NgForOf, TranslateModule],
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.css']
})
export class TopBarComponent {
  @Output() menuClick = new EventEmitter<void>();

  query = '';
  showNotifications = false;
  appearanceLabel = '';

  ngOnInit(): void {
    this.updateAppearanceLabel();
  }

  notifications: NotificationItem[] = [
    {
      title: 'For you: Phone Tech Pro',
      time: '6 days ago',
      avatar: 'P',
      thumb: 'https://via.placeholder.com/120x70.png?text=Phone'
    },
    {
      title: 'For you: Learn AI with Ritika',
      time: '6 days ago',
      avatar: 'R',
      thumb: 'https://via.placeholder.com/120x70.png?text=AI'
    },
    {
      title: 'New subscriber: keyvan rouzkhosh',
      time: '2 weeks ago',
      avatar: 'K'
    },
    {
      title: 'ABP NEWS is live: Gold-Silver Price Down News',
      time: '2 weeks ago',
      avatar: 'A',
      thumb: 'https://via.placeholder.com/120x70.png?text=News'
    },
    {
      title: 'For you: Animesh Harsh Vlogs',
      time: '1 month ago',
      avatar: 'A',
      thumb: 'https://via.placeholder.com/120x70.png?text=Vlog'
    }
  ];

  currentLang = 'en';
  showLangMenu = false;

  showAccountMenu = false;
  showCreateMenu = false;

  @ViewChild('createMenu') createMenuRef?: ElementRef;
  @ViewChild('createButton') createButtonRef?: ElementRef;
  @ViewChild('accountMenu') accountMenuRef?: ElementRef;
  @ViewChild('avatarButton') avatarButtonRef?: ElementRef;

  constructor(private router: Router, private translate: TranslateService, public theme: ThemeService) {
    this.currentLang =
      this.translate.currentLang || this.translate.getDefaultLang() || 'en';
  }

  get currentLangLabel() {
    switch (this.currentLang) {
      case 'hi':
        return 'हिन्दी';
      case 'ur':
        return 'اردو';
      default:
        return 'English';
    }
  }

  changeLang(lang: 'en' | 'hi' | 'ur') {
    
    this.currentLang = lang;
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
    this.showLangMenu = false;
  }

  onMenuClick() {
    this.showAccountMenu = false;
    this.showCreateMenu = false;
    this.menuClick.emit();
  }

  onSearch() {
    const trimmed = this.query.trim();
    if (!trimmed) return;
    this.router.navigate(['/search'], { queryParams: { q: trimmed } });
  }

  toggleNotifications() {
    this.showAccountMenu = false;
    this.showCreateMenu = false;
    this.showNotifications = !this.showNotifications;
  }

  toggleAccountMenu() {
    this.showNotifications = false;
    this.showCreateMenu = false;
    this.showAccountMenu = !this.showAccountMenu;
    if (this.showAccountMenu) {
      this.showNotifications = false;
    }
  }

  toggleCreateMenu() {
    this.showCreateMenu = !this.showCreateMenu;
    this.showAccountMenu = false;
    if (this.showCreateMenu) {
      this.showNotifications = false;
      this.showAccountMenu = false;
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;

    // close account menu
    if (this.showAccountMenu) {
      const menuEl = this.accountMenuRef?.nativeElement as HTMLElement | undefined;
      const avatarEl = this.avatarButtonRef?.nativeElement as HTMLElement | undefined;
      if (menuEl && avatarEl && !menuEl.contains(target) && !avatarEl.contains(target)) {
        this.showAccountMenu = false;
      }
    }

    // close create menu
    if (this.showCreateMenu) {
      const cMenu = this.createMenuRef?.nativeElement as HTMLElement | undefined;
      const cBtn = this.createButtonRef?.nativeElement as HTMLElement | undefined;
      if (cMenu && cBtn && !cMenu.contains(target) && !cBtn.contains(target)) {
        this.showCreateMenu = false;
      }
    }
  }
  private updateAppearanceLabel() {
    const theme = this.theme.currentTheme;
    if (theme === 'dark') {
      this.appearanceLabel = this.translate.instant('APPEARANCE_DARK');
    } else {
      this.appearanceLabel = this.translate.instant('APPEARANCE_LIGHT');
    }
  }

  onToggleAppearance() {
    this.theme.toggleTheme();
    this.updateAppearanceLabel();
  }
}
