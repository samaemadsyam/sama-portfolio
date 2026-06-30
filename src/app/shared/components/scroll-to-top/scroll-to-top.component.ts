import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="scroll-top-btn" [class.visible]="show()" (click)="scrollTop()" title="Back to top">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 4l-8 8h5v8h6v-8h5z"/>
      </svg>
    </button>
  `,
  styles: [`
    .scroll-top-btn {
      position: fixed; bottom: 28px; right: 28px; z-index: 500;
      width: 48px; height: 48px; border-radius: 50%;
      background: var(--accent); color: #fff; border: none;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 16px rgba(230,57,70,0.4);
      opacity: 0; visibility: hidden; transform: translateY(12px);
      transition: all 0.35s ease;
      &.visible { opacity: 1; visibility: visible; transform: translateY(0); }
      &:hover { background: #c62833; transform: translateY(-3px); }
    }
  `]
})
export class ScrollToTopComponent {
  show = signal(false);

  @HostListener('window:scroll')
  onScroll() { this.show.set(window.scrollY > 400); }

  scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
