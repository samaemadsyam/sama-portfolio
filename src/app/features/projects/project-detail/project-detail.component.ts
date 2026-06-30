import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../../core/services/portfolio.service';
import { Project } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <div style="padding-top:80px">
    <section class="detail-section" *ngIf="project">
      <div class="container">
        <!-- Back -->
        <a routerLink="/projects" class="back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>
          All Projects
        </a>

        <!-- Hero banner -->
        <div class="detail-hero" [style.background]="project.imageGradient">
          <div class="detail-hero-content">
            <span class="hero-category">{{ project.category }}</span>
            <h1 class="detail-title">{{ project.title }}</h1>
          </div>
        </div>

        <!-- Content grid -->
        <div class="detail-grid">
          <!-- Main content -->
          <div class="detail-main">
            <div class="detail-card card-base">
              <h2 class="detail-section-heading">About this project</h2>
              <p class="detail-long-desc">{{ project.longDescription }}</p>
            </div>

            <div class="detail-card card-base">
              <h2 class="detail-section-heading">Technologies Used</h2>
              <div class="tech-grid">
                <div *ngFor="let tech of project.technologies" class="tech-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:var(--accent)"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  {{ tech }}
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="detail-sidebar">
            <div class="detail-card card-base">
              <h3 class="sidebar-heading">Project Info</h3>
              <div class="info-rows">
                <div class="info-row">
                  <span class="info-label">Category</span>
                  <span class="info-val">{{ project.category | titlecase }}</span>
                </div>
                <div class="info-row">
                  <span class="info-label">Stack</span>
                  <span class="info-val">{{ project.technologies.slice(0,2).join(', ') }}</span>
                </div>
              </div>
              <div class="sidebar-links">
                <a *ngIf="project.githubUrl" [href]="project.githubUrl" target="_blank" class="btn-outline-custom" style="width:100%;justify-content:center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  View on GitHub
                </a>
                <a *ngIf="project.liveUrl" [href]="project.liveUrl" target="_blank" class="btn-primary-custom" style="width:100%;justify-content:center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>
                  Live Demo
                </a>
              </div>
            </div>

            <!-- Other projects -->
            <div class="detail-card card-base" *ngIf="otherProjects.length">
              <h3 class="sidebar-heading">Other Projects</h3>
              <div class="other-list">
                <a *ngFor="let p of otherProjects" [routerLink]="['/projects', p.id]" class="other-item">
                  <div class="other-thumb" [style.background]="p.imageGradient"></div>
                  <div>
                    <p class="other-title">{{ p.title }}</p>
                    <p class="other-cat">{{ p.category }}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Not found -->
    <section *ngIf="!project" style="padding:200px 0;text-align:center">
      <div class="container">
        <h2>Project not found</h2>
        <a routerLink="/projects" class="btn-primary-custom" style="margin-top:24px">Back to Projects</a>
      </div>
    </section>
    </div>
  `,
  styles: [`
    .detail-section { padding: 60px 0 100px; }
    .back-link {
      display: inline-flex; align-items: center; gap: 6px;
      color: var(--text-secondary); font-weight: 500;
      font-size: 0.9rem; margin-bottom: 32px;
      transition: color 0.2s;
      &:hover { color: var(--accent); }
    }
    .detail-hero {
      height: 280px; border-radius: 20px;
      display: flex; align-items: flex-end;
      padding: 32px 40px; margin-bottom: 40px;
      position: relative; overflow: hidden;
      &::after {
        content: ''; position: absolute; inset: 0;
        background: linear-gradient(0deg, rgba(0,0,0,0.6) 0%, transparent 60%);
      }
    }
    .detail-hero-content { position: relative; z-index: 1; }
    .hero-category {
      color: rgba(255,255,255,0.8); font-size: 0.8rem;
      font-weight: 700; text-transform: uppercase; letter-spacing: 2px;
      display: block; margin-bottom: 8px;
    }
    .detail-title { color: #fff; font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 800; margin: 0; }

    .detail-grid { display: grid; grid-template-columns: 1fr 300px; gap: 32px; align-items: start; }
    .detail-card { padding: 32px; margin-bottom: 24px; }
    .detail-section-heading { font-family: 'Syne', sans-serif; font-size: 1.2rem; font-weight: 700; margin-bottom: 20px; }
    .detail-long-desc { color: var(--text-secondary); line-height: 1.85; }

    .tech-grid { display: flex; flex-wrap: wrap; gap: 12px; }
    .tech-item {
      display: flex; align-items: center; gap: 8px;
      font-weight: 500; font-size: 0.95rem;
    }

    .sidebar-heading { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; margin-bottom: 20px; }
    .info-rows { margin-bottom: 24px; }
    .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); }
    .info-label { font-size: 0.85rem; color: var(--text-muted); }
    .info-val { font-size: 0.85rem; font-weight: 600; }
    .sidebar-links { display: flex; flex-direction: column; gap: 12px; }

    .other-list { display: flex; flex-direction: column; gap: 12px; }
    .other-item { display: flex; align-items: center; gap: 12px; text-decoration: none; &:hover .other-title { color: var(--accent); } }
    .other-thumb { width: 48px; height: 48px; border-radius: 8px; flex-shrink: 0; }
    .other-title { font-size: 0.88rem; font-weight: 600; color: var(--text-primary); transition: color 0.2s; }
    .other-cat { font-size: 0.78rem; color: var(--text-muted); text-transform: capitalize; }

    @media (max-width: 900px) { .detail-grid { grid-template-columns: 1fr; } }
  `]
})
export class ProjectDetailComponent implements OnInit {
  project: Project | undefined;
  otherProjects: Project[] = [];

  constructor(private route: ActivatedRoute, private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.project = this.portfolioService.getProjectById(params['id']);
      this.otherProjects = this.portfolioService.getProjects()
        .filter(p => p.id !== params['id']).slice(0, 4);
    });
  }
}
