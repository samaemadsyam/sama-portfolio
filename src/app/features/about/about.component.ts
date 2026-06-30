import { Component, OnInit, AfterViewInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollRevealService } from '../../core/services/scroll-reveal.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <div style="padding-top:80px">
    <section class="about-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">About <span>Me</span></h2>
        <p class="section-subtitle reveal">Get to know who I am, what I do, and why I love building things.</p>

        <div class="about-grid">
          <!-- LEFT: Bio -->
          <div class="about-left reveal-left">
            <div class="about-avatar">
             <img src="/profile-photo.png" alt="Sama Emad" >              </div>
            <div class="about-quick-info">
              <div class="info-row" *ngFor="let item of quickInfo">
                <span class="info-icon">{{ item.icon }}</span>
                <div>
                  <span class="info-label">{{ item.label }}</span>
                  <span class="info-value">{{ item.value }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: Text -->
          <div class="about-right reveal-right">
            <h3 class="about-greeting">Hello, world! 👋</h3>
            <!-- <p class="about-bio">{{ profile?.summary }}</p> -->
      <p class="about-bio">I'm a Final-year Information Systems student at <strong>High Valley Institute for Administrative Sciences</strong> with a GPA of <span class="accent-text"><strong>3.89/4.0</strong></span>. My journey spans both web and mobile platforms, with a passion for building sleek, user-friendly interfaces.</p>

<p class="about-bio">I specialize in <strong>Angular</strong> for building powerful web applications and <strong>Flutter</strong> &amp; <strong>React Native</strong> for cross-platform mobile development. I love writing clean, maintainable code and turning ideas into real, functional products that people enjoy using.</p>

<p class="about-bio">I completed my summer training at <strong>ITI – Minya Branch</strong>, where I sharpened my skills in real-world projects and teamwork. When I'm not coding, I'm exploring new technologies and continuously leveling up in the ever-evolving tech world. 🚀</p>   <div class="about-values">
              <p class="about-bio">I also completed a full <strong>6-month Frontend Development course</strong> with <strong>Coding Developer</strong>, covering HTML, CSS, JavaScript, TypeScript, Angular, and Bootstrap — which gave me a solid professional foundation in modern frontend development. 💻</p>
<div class="value-chip" *ngFor="let v of values">
                <span class="v-icon">{{ v.icon }}</span>
                {{ v.text }}
              </div>
            </div>

            <div class="about-ctas">
              <a routerLink="/projects" class="btn-primary-custom">See My Work</a>
              <a routerLink="/contact" class="btn-outline-custom">Let's Connect</a>
            </div>
          </div>
        </div>

        <!-- LANGUAGES -->
        <div class="languages-section reveal" style="margin-top:80px">
          <div class="section-divider"></div>
          <h3 class="subsection-title">Languages</h3>
          <div class="lang-grid">
            <div class="lang-card card-base" *ngFor="let l of languages">
              <div class="lang-flag">{{ l.flag }}</div>
              <div class="lang-info">
                <span class="lang-name">{{ l.language }}</span>
                <span class="lang-level" [style.color]="l.color">{{ l.level }}</span>
              </div>
              <div class="lang-bar-track">
                <div class="lang-bar-fill" [style.width]="l.percent" [style.background]="l.color"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
    </div>
  `,
  styles: [`
    .about-section { padding: 60px 0 100px; }
    .about-grid {
      display: grid; grid-template-columns: 1fr 1.6fr; gap: 64px; align-items: start;
    }
    .about-avatar {
      width: 180px; height: 180px; border-radius: 24px;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 3.5rem; font-weight: 800; color: #fff;
      margin-bottom: 28px;
      box-shadow: 0 20px 48px rgba(230,57,70,0.25);
    }
    .about-quick-info { display: flex; flex-direction: column; gap: 16px; }
    .info-row {
      display: flex; align-items: center; gap: 14px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px; padding: 14px 18px;
    }
    .info-icon { font-size: 1.3rem; }
    .info-label { display: block; font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .info-value { display: block; font-family: 'Syne', sans-serif; font-size: 0.92rem; font-weight: 600; color: var(--text-primary); }

    .about-greeting {
      font-family: 'Syne', sans-serif; font-size: 1.6rem; font-weight: 700;
      margin-bottom: 20px;
    }
    .about-bio { color: var(--text-secondary); line-height: 1.85; margin-bottom: 20px; }
    .about-values { display: flex; flex-wrap: wrap; gap: 10px; margin: 28px 0 32px; }
    .value-chip {
      display: flex; align-items: center; gap: 8px;
      background: var(--bg-primary); border: 1px solid var(--border);
      border-radius: 50px; padding: 8px 16px;
      font-size: 0.85rem; color: var(--text-secondary);
      .v-icon { font-size: 1rem; }
    }
    .about-ctas { display: flex; gap: 14px; flex-wrap: wrap; }

    .subsection-title {
      font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 700;
      margin-bottom: 28px;
    }
    .about-avatar {
  width: 220px;
  height: 220px;
  border-radius: 10%;
  overflow: hidden;
  padding: 6px;
  background: linear-gradient(135deg, #ff4d4d, #ff8a00);
}

.about-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10%;
  display: block;
}
.about-avatar {
  box-shadow:
    0 0 25px rgba(255,77,77,.5),
    0 10px 40px rgba(0,0,0,.4);
}
    .lang-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px,1fr)); gap: 20px; }
    .lang-card { padding: 24px; }
    .lang-flag { font-size: 2rem; margin-bottom: 12px; }
    .lang-info { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .lang-name { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1rem; }
    .lang-level { font-size: 0.85rem; font-weight: 600; }
    .lang-bar-track { height: 4px; background: var(--skill-track); border-radius: 2px; overflow: hidden; }
    .lang-bar-fill { height: 100%; border-radius: 2px; transition: width 1s ease; }

    @media (max-width: 900px) {
      .about-grid { grid-template-columns: 1fr; gap: 40px; }
    }
  `]
})
export class AboutComponent implements OnInit, AfterViewInit {
  profile: any;

  quickInfo = [
    { icon: '📍', label: 'Location', value: 'El-Obour, Al-Qaliubia, Egypt' },
    { icon: '🎓', label: 'GPA', value: '3.89 / 4.0' },
    { icon: '📚', label: 'Status', value: 'Senior Student – 2026' },
    { icon: '💼', label: 'Open to', value: 'Frontend & Mobile Roles' },
    { icon: '📧', label: 'Email', value: 'emadsama03@gmail.com' }
  ];

  values = [
    { icon: '🚀', text: 'Fast Learner' },
    { icon: '🤝', text: 'Team Player' },
    { icon: '💡', text: 'Problem Solver' },
    { icon: '🎯', text: 'Detail Oriented' },
    { icon: '🔄', text: 'Agile Mindset' },
    { icon: '📱', text: 'Mobile-First' }
  ];

  languages = [
    { flag: '🇪🇬', language: 'Arabic', level: 'Native', percent: '100%', color: '#2a9d8f' },
    { flag: '🇬🇧', language: 'English', level: 'B1 Intermediate', percent: '60%', color: '#e63946' }
  ];

  constructor(private portfolioService: PortfolioService, private scrollReveal: ScrollRevealService) {}
  ngOnInit() { this.profile = this.portfolioService.getProfile(); }
  ngAfterViewInit() { setTimeout(() => this.scrollReveal.init(), 100); }
}
