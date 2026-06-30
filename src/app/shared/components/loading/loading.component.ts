import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loading-screen" [class.hidden]="hidden">
      <div class="loader-name">Sama<span>.</span></div>
      <div class="loader-dot-row">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
    </div>
  `
})
export class LoadingComponent implements OnInit {
  hidden = false;

  ngOnInit() {
    setTimeout(() => { this.hidden = true; }, 1800);
  }
}
