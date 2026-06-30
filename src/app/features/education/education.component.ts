import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollRevealService } from '../../core/services/scroll-reveal.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding-top:80px">
    <section class="edu-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">Education & <span>Certificates</span></h2>
        <p class="section-subtitle reveal">Academic background and continuous learning journey.</p>

        <!-- Main Education Card -->
        <div class="edu-hero reveal">
          <div class="edu-hero-icon">🎓</div>
          <div class="edu-hero-content">
            <div class="edu-meta">
              <span class="edu-badge">{{ edu?.status }}</span>
            </div>
            <h3 class="edu-degree">{{ edu?.degree }}</h3>
            <h4 class="edu-institution">{{ edu?.institution }}</h4>
            <div class="edu-details">
              <span class="detail-chip">📍 {{ edu?.location }}</span>
              <span class="detail-chip">📅 {{ edu?.period }}</span>
              <span class="detail-chip gpa-chip">⭐ GPA: {{ edu?.gpa }}</span>
            </div>
            <div class="gpa-bar-section">
              <div class="gpa-label">Academic Performance</div>
              <div class="gpa-track">
                <div class="gpa-fill" [style.width]="animatedGpa + '%'"></div>
              </div>
              <div class="gpa-note">Top 10% of class</div>
            </div>
          </div>
        </div>

        <!-- Courses -->
        <div class="courses-section reveal" style="margin-top:60px">
          <div class="section-divider"></div>
          <h3 class="subsection-title">Relevant Coursework</h3>
          <div class="courses-grid">
            <div *ngFor="let c of courses" class="course-card card-base">
              <div class="course-icon">{{ c.icon }}</div>
              <div class="course-name">{{ c.name }}</div>
              <div class="course-desc">{{ c.desc }}</div>
            </div>
          </div>
        </div>

        <!-- Certificates / Training -->
        <div class="certs-section reveal" style="margin-top:60px">
          <div class="section-divider"></div>
          <h3 class="subsection-title">Training & Certificates</h3>
          <div class="certs-grid">
            <div *ngFor="let cert of certs" class="cert-card card-base">
              <div class="cert-header">
                <div class="cert-icon">{{ cert.icon }}</div>
                <span class="cert-year">{{ cert.year }}</span>
              </div>
              <h4 class="cert-name">{{ cert.name }}</h4>
              <p class="cert-issuer">{{ cert.issuer }}</p>
              <p class="cert-desc">{{ cert.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  `,
  styles: [`
    .edu-section { padding: 60px 0 100px; }

    .edu-hero {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 40px 48px;
      display: flex; gap: 40px; align-items: flex-start;
      box-shadow: var(--shadow);
      border-left: 4px solid var(--accent);
    }
    .edu-hero-icon { font-size: 4rem; flex-shrink: 0; }
    .edu-meta { margin-bottom: 16px; }
    .edu-badge {
      background: rgba(230,57,70,0.1); color: var(--accent);
      border: 1px solid rgba(230,57,70,0.2);
      border-radius: 20px; padding: 4px 16px;
      font-size: 0.8rem; font-weight: 700;
    }
    .edu-degree { font-family: 'Syne', sans-serif; font-size: 1.6rem; font-weight: 800; margin: 12px 0 8px; }
    .edu-institution { font-size: 1.05rem; color: var(--accent-2); font-weight: 600; margin-bottom: 20px; }
    .edu-details { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 28px; }
    .detail-chip {
      background: var(--bg-primary); border: 1px solid var(--border);
      border-radius: 50px; padding: 6px 14px;
      font-size: 0.85rem; color: var(--text-secondary);
    }
    .gpa-chip { border-color: var(--accent); color: var(--accent); background: rgba(230,57,70,0.06); }

    .gpa-label { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px; }
    .gpa-track { height: 8px; background: var(--skill-track); border-radius: 4px; overflow: hidden; margin-bottom: 8px; }
    .gpa-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent-2)); border-radius: 4px; transition: width 1.5s cubic-bezier(0.4,0,0.2,1); }
    .gpa-note { font-size: 0.78rem; color: var(--accent-3); font-weight: 600; }

    .subsection-title { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 700; margin-bottom: 28px; }
    .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px,1fr)); gap: 18px; }
    .course-card { padding: 22px; text-align: center; }
    .course-icon { font-size: 1.8rem; margin-bottom: 10px; }
    .course-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.92rem; margin-bottom: 8px; }
    .course-desc { font-size: 0.78rem; color: var(--text-muted); }

    .certs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px,1fr)); gap: 24px; }
    .cert-card { padding: 28px; border-left: 3px solid var(--accent-3); }
    .cert-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .cert-icon { font-size: 2rem; }
    .cert-year { font-size: 0.82rem; color: var(--text-muted); font-weight: 600; background: var(--bg-primary); border: 1px solid var(--border); border-radius: 20px; padding: 3px 12px; }
    .cert-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; margin-bottom: 6px; }
    .cert-issuer { color: var(--accent-3); font-weight: 600; font-size: 0.88rem; margin-bottom: 10px; }
    .cert-desc { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; }

    @media (max-width: 700px) {
      .edu-hero { flex-direction: column; padding: 28px; }
    }
  `]
})
export class EducationComponent implements OnInit, AfterViewInit {
  edu: any;
  animatedGpa = 0;

  courses = [
    { icon: '🌐', name: 'Web Development', desc: 'HTML, CSS, JS fundamentals' },
    { icon: '🗃️', name: 'Database Systems', desc: 'SQL, DDL/DML, normalization' },
    { icon: '📊', name: 'Information Systems', desc: 'Systems analysis & design' },
    { icon: '⚙️', name: 'Data Structures', desc: 'Algorithms & complexity' },
    { icon: '🤝', name: 'Project Management', desc: 'Agile & Scrum methods' },
    { icon: '🔒', name: 'Software Engineering', desc: 'SDLC & best practices' }
  ];

  certs = [
    {
      icon: '🏫',
      name: 'Frontend & Mobile Development Training',
      issuer: 'ITI – Information Technology Institute',
      year: 'Summer 2025',
      desc: 'Intensive summer training program at ITI Minya Branch covering frontend web development and cross-platform mobile development with Flutter.'
    },
    {
      icon: '🅰️',
      name: 'Angular Advanced Development',
      issuer: 'Self-Directed Learning',
      year: '2024',
      desc: 'Deep dive into Angular architecture, standalone components, reactive forms, routing, lazy loading, and state management.'
    },
    {
      icon: '💙',
      name: 'Flutter & Dart Development',
      issuer: 'Self-Directed Learning',
      year: '2024',
      desc: 'Cross-platform mobile development with Flutter, covering widgets, state management, API integration, and Firebase.'
    }
  ];

  constructor(private portfolioService: PortfolioService, private scrollReveal: ScrollRevealService) {}

  ngOnInit() { this.edu = this.portfolioService.getEducation(); }

  ngAfterViewInit() {
    setTimeout(() => {
      this.scrollReveal.init();
      this.animatedGpa = (3.89 / 4.0) * 100;
    }, 300);
  }
}
