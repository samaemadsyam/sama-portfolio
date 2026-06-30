import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollRevealService } from '../../core/services/scroll-reveal.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding-top:80px">
    <section class="exp-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">My <span>Experience</span></h2>
        <p class="section-subtitle reveal">Training, internships, and professional milestones that shaped my development journey.</p>

        <div class="timeline">
          <div *ngFor="let exp of experiences; let i = index"
               class="timeline-item reveal"
               [class.left]="i % 2 === 0"
               [class.right]="i % 2 !== 0">
            <div class="timeline-dot">
              <span class="dot-inner">{{ exp.type === 'training' ? '🎓' : exp.type === 'work' ? '💼' : '📚' }}</span>
            </div>
            <div class="timeline-content card-base">
              <div class="exp-header">
                <span class="exp-type">{{ exp.type }}</span>
                <span class="exp-period">{{ exp.period }}</span>
              </div>
              <h3 class="exp-role">{{ exp.role }}</h3>
              <h4 class="exp-org">{{ exp.organization }}</h4>
              <ul class="exp-points">
                <li *ngFor="let point of exp.description">{{ point }}</li>
              </ul>
              <div class="exp-tech">
                <span *ngFor="let t of exp.technologies" class="tech-badge">{{ t }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Soft Skills -->
        <div class="soft-skills reveal" style="margin-top:80px">
          <div class="section-divider"></div>
          <h3 style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:700;margin-bottom:28px">Soft Skills</h3>
          <div class="soft-grid">
            <div *ngFor="let s of softSkills" class="soft-card card-base">
              <div class="soft-icon">{{ s.icon }}</div>
              <div class="soft-name">{{ s.name }}</div>
              <div class="soft-desc">{{ s.desc }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  `,
  styles: [`
    .exp-section { padding: 60px 0 100px; }

    /* Timeline */
    .timeline { position: relative; max-width: 800px; margin: 0 auto; }
    .timeline::before {
      content: ''; position: absolute;
      left: 50%; top: 0; bottom: 0;
      width: 2px; background: var(--border);
      transform: translateX(-50%);
    }
    .timeline-item {
      position: relative; width: 47%; padding: 20px 0;
      &.left { left: 0; text-align: right; }
      &.right { left: 53%; }
    }
    .timeline-dot {
      position: absolute;
      width: 52px; height: 52px;
      border-radius: 50%;
      background: var(--bg-card);
      border: 3px solid var(--accent);
      display: flex; align-items: center; justify-content: center;
      z-index: 1;
    }
    .timeline-item.left .timeline-dot { right: -14%; }
    .timeline-item.right .timeline-dot { left: -14%; }
    .dot-inner { font-size: 1.3rem; }

    .timeline-content { padding: 28px; }
    .exp-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px; }
    .exp-type {
      background: rgba(230,57,70,0.1); color: var(--accent);
      border: 1px solid rgba(230,57,70,0.2);
      border-radius: 20px; padding: 3px 12px;
      font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;
    }
    .exp-period { font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
    .exp-role { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; margin-bottom: 6px; }
    .exp-org { font-size: 0.95rem; color: var(--accent-2); font-weight: 600; margin-bottom: 16px; }
    .exp-points {
      list-style: none; padding: 0; margin-bottom: 20px;
      li {
        position: relative;
        padding-left: 20px;
        font-size: 0.9rem; color: var(--text-secondary);
        margin-bottom: 8px; line-height: 1.6;
        &::before { content: '→'; position: absolute; left: 0; color: var(--accent); font-weight: 700; }
      }
    }
    .timeline-item.left .exp-points li { padding-left: 0; padding-right: 20px; &::before { left: auto; right: 0; } }
    .exp-tech { display: flex; flex-wrap: wrap; gap: 6px; }
    .timeline-item.left .exp-tech { justify-content: flex-end; }

    /* Soft skills */
    .soft-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px,1fr)); gap: 20px; }
    .soft-card { padding: 24px; text-align: center; }
    .soft-icon { font-size: 2rem; margin-bottom: 12px; }
    .soft-name { font-family: 'Syne', sans-serif; font-weight: 700; margin-bottom: 8px; }
    .soft-desc { font-size: 0.82rem; color: var(--text-muted); }

    @media (max-width: 700px) {
      .timeline::before { left: 20px; }
      .timeline-item { width: 100%; left: 0 !important; text-align: left; padding-left: 56px; }
      .timeline-item.left .timeline-dot,
      .timeline-item.right .timeline-dot { left: -4px !important; right: auto; }
      .timeline-item.left .exp-points li { padding-left: 20px; padding-right: 0; &::before { left: 0; right: auto; } }
      .timeline-item.left .exp-tech { justify-content: flex-start; }
    }
  `]
})
export class ExperienceComponent implements OnInit, AfterViewInit {
  experiences: any[] = [];

  softSkills = [
    { icon: '🤝', name: 'Teamwork', desc: 'Collaborative mindset and effective communication in group settings.' },
    { icon: '💡', name: 'Problem Solving', desc: 'Analytical approach to breaking down complex challenges.' },
    { icon: '🔄', name: 'Flexibility', desc: 'Adaptive to changing requirements and new technologies.' },
    { icon: '⚡', name: 'Fast Learner', desc: 'Quickly grasp new concepts and apply them effectively.' },
    { icon: '🎯', name: 'Detail Oriented', desc: 'Focused on quality and precision in every deliverable.' },
    { icon: '📅', name: 'Time Management', desc: 'Prioritizing tasks and meeting deadlines consistently.' }
  ];

  constructor(private portfolioService: PortfolioService, private scrollReveal: ScrollRevealService) {}
  ngOnInit() { this.experiences = this.portfolioService.getExperiences(); }
  ngAfterViewInit() { setTimeout(() => this.scrollReveal.init(), 100); }
}
