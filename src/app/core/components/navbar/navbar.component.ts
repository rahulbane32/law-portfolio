import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  signal,
  computed
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {
  readonly navLinks: NavLink[] = [
    { label: 'Home',     path: '/' },
    { label: 'About',    path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact',  path: '/contact' }
  ];

  isMenuOpen   = signal(false);
  isScrolled   = signal(false);
  isMobile     = signal(false);

  navClass = computed(() =>
    this.isScrolled() ? 'navbar navbar--scrolled' : 'navbar'
  );

  ngOnInit(): void {
    this.checkMobile();
  }

  ngOnDestroy(): void {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkMobile();
    if (!this.isMobile()) {
      this.isMenuOpen.set(false);
    }
  }

  private checkMobile(): void {
    this.isMobile.set(window.innerWidth < 1024);
  }

  toggleMenu(): void {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
