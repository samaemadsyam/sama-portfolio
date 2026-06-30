import { Component, OnInit, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollRevealService } from '../../core/services/scroll-reveal.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <!-- HERO SECTION -->
    <section class="hero-section">
      <div class="hero-bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <div class="hero-badge reveal">
              <span class="status-dot"></span>
              Available for opportunities
            </div>
            <h1 class="hero-title reveal">
              Hi, I'm <span class="accent-text">Sama</span><br>
              Emad<span class="accent-text">.</span>
            </h1>
            <p class="hero-role reveal">{{ profile.title }}</p>
            <p class="hero-summary reveal">{{ profile.summary }}</p>
            <div class="hero-actions reveal">
              <a routerLink="/projects" class="btn-primary-custom">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 6l8 6-8 6V6z"/></svg>
                View Projects
              </a>
              <a routerLink="/contact" class="btn-outline-custom">Let's Talk</a>
              <a href="assets/Sama_Emad_CV.pdf" download class="btn-outline-custom">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-6 2h12v2H6v-2z"/></svg>
                Download CV
              </a>
            </div>
            <div class="hero-stats reveal">
              <div class="stat">
                <span class="stat-num">3.89</span>
                <span class="stat-label">GPA</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-num">10+</span>
                <span class="stat-label">Projects</span>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <span class="stat-num">2</span>
                <span class="stat-label">Platforms</span>
              </div>
            </div>
          </div>
          <div class="hero-visual reveal-right">
            <div class="avatar-ring">
              <div class="avatar-inner">
<img src="/profile-photo.png" alt="Sama Emad" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">              </div>
              <div class="orbit-badge badge-1">Angular</div>
              <div class="orbit-badge badge-2">Flutter</div>
              <div class="orbit-badge badge-3">TypeScript</div>
              <div class="orbit-badge badge-4">React Native</div>
            </div>
          </div>
        </div>
      </div>
      <a class="scroll-hint" href="#featured">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17l-7-7h14l-7 7z"/>
        </svg>
      </a>
    </section>

    <!-- TECH STRIP -->
    <section class="tech-strip" id="featured">
      <div class="container">
        <div class="strip-inner">
          <span *ngFor="let t of techStrip" class="strip-item">{{ t }}</span>
        </div>
      </div>
    </section>

    <!-- FEATURED PROJECTS -->
    <section class="featured-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">Featured <span>Projects</span></h2>
        <p class="section-subtitle reveal">A selection of my best work across web, mobile and desktop platforms.</p>

        <div class="projects-grid">
          <div *ngFor="let p of featuredProjects; let i = index"
               class="project-card card-base reveal"
               [style.animation-delay]="i * 0.1 + 's'">
            <div class="project-thumb" [style.background]="p.imageGradient">
              <div class="project-category">{{ p.category }}</div>
            </div>
            <div class="project-body">
              <h3 class="project-title">{{ p.title }}</h3>
              <p class="project-desc">{{ p.description }}</p>
              <div class="project-tech">
                <span *ngFor="let t of p.technologies.slice(0,3)" class="tech-badge">{{ t }}</span>
              </div>
              <div class="project-links">
                <a [routerLink]="['/projects', p.id]" class="btn-primary-custom" style="padding:10px 20px;font-size:0.85rem;">View Details</a>
                <a *ngIf="p.githubUrl" [href]="p.githubUrl" target="_blank" class="btn-outline-custom" style="padding:10px 20px;font-size:0.85rem;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  Code
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-5 reveal">
          <a routerLink="/projects" class="btn-outline-custom">
            View All Projects →
          </a>
        </div>
      </div>
    </section>

    <!-- CTA SECTION -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card reveal">
          <div class="cta-content">
            <h2>Ready to build something <span>amazing</span>?</h2>
            <p>I'm currently available for frontend and mobile development opportunities. Let's create something great together.</p>
            <div class="cta-actions">
              <a routerLink="/contact" class="btn-primary-custom">Get In Touch</a>
              <a href="assets/Sama_Emad_CV.pdf" download class="btn-outline-custom" style="border-color:rgba(255,255,255,0.3);color:#fff;">
                Download CV
              </a>
            </div>
          </div>
          <div class="cta-deco">
            <div class="deco-circle"></div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* ── HERO ─────────────────────────────────────────────── */
    .hero-section {
      min-height: 100vh;
      display: flex; align-items: center;
      background: var(--gradient-hero);
      padding: 120px 0 80px;
      position: relative; overflow: hidden;
    }
    .hero-bg-shapes {
      position: absolute; inset: 0; pointer-events: none;
    }
    .shape {
      position: absolute; border-radius: 50%;
      opacity: 0.06;
    }
    .shape-1 {
      width: 600px; height: 600px;
      background: var(--accent);
      top: -200px; right: -200px;
    }
    .shape-2 {
      width: 400px; height: 400px;
      background: var(--accent-2);
      bottom: -100px; left: -100px;
    }
    .shape-3 {
      width: 200px; height: 200px;
      background: var(--accent-3);
      top: 40%; left: 35%;
    }
    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 50px; padding: 8px 18px;
      font-size: 0.85rem; font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 24px;
    }
    .status-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: #2a9d8f;
      animation: pulse 2s ease infinite;
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(42,157,143,0.4); }
      50% { box-shadow: 0 0 0 6px rgba(42,157,143,0); }
    }
    .hero-title {
      font-size: clamp(3rem, 6vw, 5.5rem);
      font-weight: 800; line-height: 1.05;
      margin-bottom: 16px;
    }
    .hero-role {
      font-family: 'Syne', sans-serif;
      font-size: 1.2rem; font-weight: 600;
      color: var(--accent-2);
      margin-bottom: 20px;
    }
    .hero-summary {
      font-size: 1rem; color: var(--text-secondary);
      max-width: 520px; line-height: 1.8;
      margin-bottom: 36px;
    }
    .hero-actions {
      display: flex; flex-wrap: wrap; gap: 12px;
      margin-bottom: 48px;
    }
    .hero-stats {
      display: flex; align-items: center; gap: 28px;
    }
    .stat { text-align: center; }
    .stat-num {
      display: block;
      font-family: 'Syne', sans-serif;
      font-size: 2rem; font-weight: 800;
      color: var(--accent);
    }
    .stat-label { font-size: 0.82rem; color: var(--text-muted); }
    .stat-divider { width: 1px; height: 40px; background: var(--border); }

    /* Avatar */
    .hero-visual { display: flex; justify-content: center; }
    .avatar-ring {
      position: relative; width: 380px; height: 380px;
    }
    .avatar-inner {
      width: 220px; height: 220px; border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      display: flex; align-items: center; justify-content: center;
      position: absolute; top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      box-shadow: 0 20px 60px rgba(230,57,70,0.3);
    }
    .avatar-initials {
      font-family: 'Syne', sans-serif;
      font-size: 4rem; font-weight: 800; color: #fff;
    }
    .orbit-badge {
      position: absolute;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 50px;
      padding: 8px 16px;
      font-family: 'Syne', sans-serif;
      font-size: 0.82rem; font-weight: 700;
      color: var(--text-primary);
      box-shadow: var(--shadow);
    }
    .badge-1 { top: 0; left: -10px; animation: floatBadge 3s ease-in-out infinite; }
    .badge-2 { bottom: 0; left: -10px; animation: floatBadge 3.5s ease-in-out infinite 0.5s; }
    .badge-3 { top: 0; right: -10px; animation: floatBadge 4s ease-in-out infinite 1s; }
    .badge-4 { bottom: 0; right: -10px; animation: floatBadge 3.2s ease-in-out infinite 1.5s; }
    @keyframes floatBadge {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    @media (max-width: 600px) {
      .avatar-ring { width: 300px; height: 300px; }
      .orbit-badge { font-size: 0.7rem; padding: 5px 10px; }
    }

    .scroll-hint {
      position: absolute; bottom: 32px; left: 50%;
      transform: translateX(-50%);
      color: var(--text-muted); animation: bounce 2s ease infinite;
    }
    @keyframes bounce {
      0%, 100% { transform: translateX(-50%) translateY(0); }
      50% { transform: translateX(-50%) translateY(8px); }
    }

    /* Tech strip */
    .tech-strip {
      padding: 24px 0;
      background: var(--bg-card);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .strip-inner {
      display: flex; gap: 32px; overflow-x: auto;
      padding: 8px 0; scrollbar-width: none;
      &::-webkit-scrollbar { display: none; }
    }
    .strip-item {
      font-family: 'Syne', sans-serif;
      font-size: 0.88rem; font-weight: 700;
      color: var(--text-muted);
      white-space: nowrap;
      text-transform: uppercase; letter-spacing: 1px;
    }

    /* Projects grid */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 28px;
    }
    .project-thumb {
      height: 160px; border-radius: 12px 12px 0 0;
      position: relative; overflow: hidden;
    }
    .project-category {
      position: absolute; bottom: 12px; left: 12px;
      background: rgba(0,0,0,0.5); color: #fff;
      font-size: 0.75rem; font-weight: 700;
      text-transform: uppercase; letter-spacing: 1px;
      padding: 4px 12px; border-radius: 20px;
    }
    .project-body { padding: 24px; }
    .project-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.15rem; font-weight: 700;
      margin-bottom: 10px;
    }
    .project-desc {
      font-size: 0.9rem; color: var(--text-secondary);
      line-height: 1.6; margin-bottom: 16px;
    }
    .project-tech { margin-bottom: 20px; display: flex; flex-wrap: wrap; gap: 6px; }
    .project-links { display: flex; gap: 10px; flex-wrap: wrap; }

    /* CTA */
    .cta-section { padding: 0 0 100px; }
    .cta-card {
      background: linear-gradient(135deg, var(--accent) 0%, #c62833 100%);
      border-radius: 24px;
      padding: 64px 56px;
      position: relative; overflow: hidden;
      display: flex; align-items: center; justify-content: space-between;
    }
    .cta-content {
      position: relative; z-index: 1;
      h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); color: #fff; margin-bottom: 16px; span { color: var(--accent-2); } }
      p { color: rgba(255,255,255,0.85); max-width: 500px; margin-bottom: 32px; }
    }
    .cta-actions { display: flex; gap: 16px; flex-wrap: wrap; }
    .cta-actions .btn-primary-custom { background: #fff; color: var(--accent); &:hover { background: #f0f0f0; } }
    .deco-circle {
      width: 300px; height: 300px; border-radius: 50%;
      border: 60px solid rgba(255,255,255,0.1);
      position: absolute; right: -60px; top: -80px;
    }

    @media (max-width: 900px) {
      .hero-content { grid-template-columns: 1fr; gap: 40px; }
      .hero-visual { display: none; }
      .cta-card { padding: 40px 28px; flex-direction: column; }
    }
    @media (max-width: 600px) {
      .hero-actions { flex-direction: column; }
      .hero-stats { gap: 16px; }
    }
  `]
})
export class HomeComponent implements OnInit, AfterViewInit {
  profile: any;
  featuredProjects: any[] = [];

  techStrip = ['Angular', 'Flutter', 'React Native', 'TypeScript', 'Dart', 'JavaScript', 'HTML5', 'CSS3 / SCSS', 'C++', 'REST APIs', 'Firebase', 'Git & GitHub', 'SQL'];

  constructor(private portfolioService: PortfolioService, private scrollReveal: ScrollRevealService) {}

  ngOnInit() {
    this.profile = this.portfolioService.getProfile();
    this.featuredProjects = this.portfolioService.getProjects().filter(p => p.featured);
  }

  ngAfterViewInit() {
    setTimeout(() => this.scrollReveal.init(), 200);
  }
}
