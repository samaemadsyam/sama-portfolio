import { Component, OnInit, HostListener, signal } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <nav class="navbar-custom" [class.scrolled]="scrolled()">
      <div class="container">
        <div class="nav-inner">
          <!-- Logo -->
          <a routerLink="/" class="nav-logo">
            Sama<span class="dot">.</span>
          </a>

          <!-- Desktop Links -->
          <ul class="nav-links" [class.open]="menuOpen()">
            <li *ngFor="let link of navLinks">
              <a [routerLink]="link.path"
                 [class.active]="isActive(link.path)"
                 (click)="closeMenu()">
                {{ link.label }}
              </a>
            </li>
          </ul>

          <!-- Actions -->
          <div class="nav-actions">
            <!-- Theme Toggle -->
            <button class="theme-btn" (click)="theme.toggle()" [title]="theme.isDark() ? 'Light mode' : 'Dark mode'">
              <span *ngIf="!theme.isDark()">🌙</span>
              <span *ngIf="theme.isDark()">☀️</span>
            </button>

            <!-- Download CV -->
            <a href="/assets/Sama_Emad_CV.pdf" download="Sama_Emad_CV.pdf" class="btn-primary-custom cv-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-6 2h12v2H6v-2z"/>
              </svg>
              CV
            </a>

            <!-- Hamburger -->
            <button class="hamburger" (click)="toggleMenu()" [class.active]="menuOpen()">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar-custom {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 1000;
      padding: 20px 0;
      transition: all 0.4s ease;
      background: transparent;
    }
    .navbar-custom.scrolled {
      background: var(--navbar-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      padding: 14px 0;
      box-shadow: 0 2px 20px rgba(0,0,0,0.08);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .nav-logo {
      font-family: 'Syne', sans-serif;
      font-size: 1.6rem;
      font-weight: 800;
      color: var(--text-primary);
      text-decoration: none;
      .dot { color: var(--accent); }
    }
    .nav-links {
      display: flex;
      list-style: none;
      gap: 8px;
      margin: 0;
      li a {
        font-family: 'Syne', sans-serif;
        font-weight: 600;
        font-size: 0.9rem;
        color: var(--text-secondary);
        text-decoration: none;
        padding: 8px 14px;
        border-radius: 8px;
        transition: all 0.25s ease;
        position: relative;
        &:hover, &.active {
          color: var(--accent);
          background: rgba(230,57,70,0.08);
        }
      }
    }
    .nav-actions {
      display: flex; align-items: center; gap: 12px;
    }
    .theme-btn {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 50%;
      width: 40px; height: 40px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.3s ease;
      &:hover { transform: scale(1.1); border-color: var(--accent); }
    }
    .cv-btn {
      padding: 10px 20px;
      font-size: 0.85rem;
      text-decoration: none;
    }
    .hamburger {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none; border: none; cursor: pointer; padding: 4px;
      span {
        display: block; width: 24px; height: 2px;
        background: var(--text-primary);
        border-radius: 2px;
        transition: all 0.3s ease;
      }
      &.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
      &.active span:nth-child(2) { opacity: 0; }
      &.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
    }
    @media (max-width: 900px) {
      .hamburger { display: flex; }
      .nav-links {
        position: fixed;
        top: 72px; left: 0; right: 0;
        background: var(--bg-secondary);
        flex-direction: column;
        padding: 20px;
        border-bottom: 1px solid var(--border);
        transform: translateY(-110%);
        transition: transform 0.35s ease;
        opacity: 0;
        &.open { transform: translateY(0); opacity: 1; }
      }
      .cv-btn { display: none; }
    }
  `]
})
export class NavbarComponent implements OnInit {
  scrolled = signal(false);
  menuOpen = signal(false);
  currentPath = '';

  navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/experience', label: 'Experience' },
    { path: '/education', label: 'Education' },
    { path: '/contact', label: 'Contact' }
  ];

  constructor(public theme: ThemeService, private router: Router) {}

  ngOnInit() {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => { this.currentPath = e.urlAfterRedirects; });
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 40);
  }

  isActive(path: string): boolean {
    if (path === '/') return this.currentPath === '/';
    return this.currentPath.startsWith(path);
  }

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu()  { this.menuOpen.set(false); }
}
