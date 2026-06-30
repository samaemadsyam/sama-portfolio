import { Component, OnInit, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { ScrollRevealService } from '../../../core/services/scroll-reveal.service';
import { Project } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <div style="padding-top:80px">
    <section class="projects-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">My <span>Projects</span></h2>
        <p class="section-subtitle reveal">{{ totalCount }} projects across web, mobile, and desktop platforms.</p>

        <!-- Filter -->
        <div class="filter-row reveal">
          <button *ngFor="let f of filters"
                  class="filter-btn" [class.active]="activeFilter === f.key"
                  (click)="setFilter(f.key)">
            {{ f.icon }} {{ f.label }}
            <span class="filter-count">{{ getCount(f.key) }}</span>
          </button>
        </div>

        <!-- Grid -->
        <div class="projects-grid">
          <div *ngFor="let p of filteredProjects; let i = index"
               class="project-card card-base reveal"
               [class.featured-card]="p.featured">
            <div *ngIf="p.featured" class="featured-badge">⭐ Featured</div>
            <div class="project-thumb" [style.background]="p.imageGradient">
              <div class="project-category-tag">{{ p.category }}</div>
              <div class="thumb-overlay">
                <a [routerLink]="['/projects', p.id]" class="thumb-link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
                  View Project
                </a>
              </div>
            </div>
            <div class="project-body">
              <h3 class="project-title">{{ p.title }}</h3>
              <p class="project-desc">{{ p.description }}</p>
              <div class="project-tech">
                <span *ngFor="let t of p.technologies" class="tech-badge">{{ t }}</span>
              </div>
              <div class="project-links">
                <a [routerLink]="['/projects', p.id]" class="btn-primary-custom" style="padding:10px 18px;font-size:0.85rem">Details</a>
                <a *ngIf="p.githubUrl" [href]="p.githubUrl" target="_blank" class="icon-link" title="GitHub">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a *ngIf="p.liveUrl" [href]="p.liveUrl" target="_blank" class="icon-link" title="Live Demo">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty state -->
        <div *ngIf="filteredProjects.length === 0" class="empty-state">
          <p>No projects in this category yet.</p>
        </div>
      </div>
    </section>
    </div>
  `,
  styles: [`
    .projects-section { padding: 60px 0 100px; }
    .filter-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 48px; }
    .filter-btn {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: 50px; padding: 10px 20px;
      font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 600;
      color: var(--text-secondary); cursor: pointer; transition: all 0.25s;
      display: flex; align-items: center; gap: 8px;
      &:hover, &.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    }
    .filter-count {
      background: rgba(255,255,255,0.2);
      border-radius: 50px; padding: 2px 8px; font-size: 0.75rem;
    }
    .filter-btn:not(.active) .filter-count { background: var(--bg-primary); color: var(--text-muted); }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 28px;
    }
    .project-card { position: relative; }
    .featured-card { border-color: var(--accent); }
    .featured-badge {
      position: absolute; top: -12px; right: 20px;
      background: var(--accent); color: #fff;
      font-size: 0.75rem; font-weight: 700;
      padding: 4px 14px; border-radius: 20px; z-index: 1;
    }
    .project-thumb {
      height: 180px; border-radius: 12px 12px 0 0;
      position: relative; overflow: hidden;
    }
    .project-category-tag {
      position: absolute; top: 12px; left: 12px;
      background: rgba(0,0,0,0.45); color: #fff;
      font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;
      padding: 4px 12px; border-radius: 20px;
    }
    .thumb-overlay {
      position: absolute; inset: 0;
      background: rgba(0,0,0,0);
      display: flex; align-items: center; justify-content: center;
      transition: background 0.3s;
    }
    .project-thumb:hover .thumb-overlay { background: rgba(0,0,0,0.5); }
    .thumb-link {
      color: #fff; font-family: 'Syne', sans-serif; font-size: 0.9rem; font-weight: 700;
      display: flex; align-items: center; gap: 8px;
      opacity: 0; transform: translateY(8px);
      transition: all 0.3s;
    }
    .project-thumb:hover .thumb-link { opacity: 1; transform: translateY(0); }

    .project-body { padding: 24px; }
    .project-title { font-family: 'Syne', sans-serif; font-size: 1.15rem; font-weight: 700; margin-bottom: 10px; }
    .project-desc { font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 16px; }
    .project-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 20px; }
    .project-links { display: flex; align-items: center; gap: 10px; }
    .icon-link {
      width: 38px; height: 38px; border-radius: 50%;
      background: var(--bg-primary); border: 1px solid var(--border);
      display: flex; align-items: center; justify-content: center;
      color: var(--text-secondary); transition: all 0.25s;
      &:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
    }
    .empty-state { text-align: center; padding: 60px; color: var(--text-muted); }
    @media (max-width: 600px) { .projects-grid { grid-template-columns: 1fr; } }
  `]
})
export class ProjectListComponent implements OnInit, AfterViewInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  activeFilter = 'all';

  filters = [
    { key: 'all', label: 'All', icon: '🗂️' },
    { key: 'web', label: 'Web', icon: '🌐' },
    { key: 'mobile', label: 'Mobile', icon: '📱' },
    { key: 'desktop', label: 'Desktop', icon: '🖥️' }
  ];

  constructor(private portfolioService: PortfolioService, private scrollReveal: ScrollRevealService) {}

  get totalCount() { return this.projects.length; }

  ngOnInit() {
    this.projects = this.portfolioService.getProjects();
    this.filteredProjects = this.projects;
  }

  ngAfterViewInit() { setTimeout(() => this.scrollReveal.init(), 150); }

  setFilter(key: string) {
    this.activeFilter = key;
    this.filteredProjects = key === 'all' ? this.projects : this.projects.filter(p => p.category === key);
  }

  getCount(key: string) {
    return key === 'all' ? this.projects.length : this.projects.filter(p => p.category === key).length;
  }
}
