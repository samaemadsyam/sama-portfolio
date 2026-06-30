import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollRevealService } from '../../core/services/scroll-reveal.service';
import { Skill } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding-top:80px">
    <section class="skills-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">Technical <span>Skills</span></h2>
        <p class="section-subtitle reveal">Technologies and tools I work with to bring ideas to life.</p>

        <!-- Category Filter -->
        <div class="filter-row reveal">
          <button *ngFor="let cat of categories"
                  class="filter-btn"
                  [class.active]="activeCategory === cat.key"
                  (click)="setCategory(cat.key)">
            {{ cat.icon }} {{ cat.label }}
          </button>
        </div>

        <!-- Skills Grid -->
        <div class="skills-by-category">
          <div *ngFor="let cat of getFilteredCategories()" class="category-block reveal">
            <div class="cat-header">
              <span class="cat-icon">{{ getCategoryMeta(cat).icon }}</span>
              <h3 class="cat-title">{{ getCategoryMeta(cat).label }}</h3>
            </div>
            <div class="skills-list">
              <div *ngFor="let skill of getSkillsByCategory(cat)" class="skill-row">
                <div class="skill-info">
                  <span class="skill-icon">{{ skill.icon }}</span>
                  <span class="skill-name">{{ skill.name }}</span>
                  <span class="skill-pct">{{ skill.level }}%</span>
                </div>
                <div class="skill-track">
                  <div class="skill-fill"
                       [style.width]="animatedWidths[skill.name] + '%'"
                       [style.background]="getBarColor(skill.level)">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tools / Tech Tags -->
        <div class="tools-section reveal" style="margin-top:60px">
          <div class="section-divider"></div>
          <h3 style="font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:700;margin-bottom:24px">All Technologies</h3>
          <div class="tags-cloud">
            <span *ngFor="let tech of allTech" class="tech-cloud-tag">{{ tech }}</span>
          </div>
        </div>
      </div>
    </section>
    </div>
  `,
  styles: [`
    .skills-section { padding: 60px 0 100px; }

    .filter-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 48px; }
    .filter-btn {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: 50px; padding: 10px 20px;
      font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 600;
      color: var(--text-secondary); cursor: pointer;
      transition: all 0.25s ease;
      &:hover, &.active {
        background: var(--accent); color: #fff; border-color: var(--accent);
      }
    }

    .skills-by-category { display: grid; grid-template-columns: repeat(auto-fill, minmax(400px,1fr)); gap: 32px; }
    .category-block {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 32px;
    }
    .cat-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
    .cat-icon { font-size: 1.6rem; }
    .cat-title { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; margin: 0; }

    .skill-row { margin-bottom: 22px; }
    .skill-info { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
    .skill-icon { font-size: 1.1rem; }
    .skill-name { font-weight: 500; font-size: 0.95rem; flex: 1; }
    .skill-pct { font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700; color: var(--text-muted); }
    .skill-track { height: 6px; background: var(--skill-track); border-radius: 3px; overflow: hidden; }
    .skill-fill { height: 100%; border-radius: 3px; transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }

    .tags-cloud { display: flex; flex-wrap: wrap; gap: 10px; }
    .tech-cloud-tag {
      display: inline-block; padding: 8px 18px; border-radius: 50px;
      font-size: 0.88rem; font-weight: 500;
      background: var(--bg-primary); border: 1px solid var(--border);
      color: var(--text-secondary);
      transition: all 0.25s ease;
      cursor: default;
      &:hover { background: var(--accent); color: #fff; border-color: var(--accent); transform: translateY(-2px); }
    }

    @media (max-width: 600px) {
      .skills-by-category { grid-template-columns: 1fr; }
    }
  `]
})
export class SkillsComponent implements OnInit, AfterViewInit {
  skills: Skill[] = [];
  activeCategory = 'all';
  animatedWidths: { [key: string]: number } = {};

  categories = [
    { key: 'all', label: 'All', icon: '✨' },
    { key: 'frontend', label: 'Frontend', icon: '🌐' },
    { key: 'mobile', label: 'Mobile', icon: '📱' },
    { key: 'language', label: 'Languages', icon: '💻' },
    { key: 'tools', label: 'Tools', icon: '🛠️' },
    { key: 'database', label: 'Database', icon: '🗃️' }
  ];

  categoryMeta: any = {
    frontend: { icon: '🌐', label: 'Frontend Development' },
    mobile:   { icon: '📱', label: 'Mobile Development' },
    language: { icon: '💻', label: 'Programming Languages' },
    tools:    { icon: '🛠️', label: 'Tools & Workflow' },
    database: { icon: '🗃️', label: 'Databases' }
  };

  allTech = ['Angular 19', 'Flutter 3', 'TypeScript', 'JavaScript ES2023', 'Dart', 'C++', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'REST APIs', 'Firebase', 'Git', 'GitHub', 'Angular CLI', 'SQL (DDL/DML)', 'LocalStorage', 'Agile / Scrum', 'OOP', 'Data Structures', 'Responsive Design'];

  constructor(private portfolioService: PortfolioService, private scrollReveal: ScrollRevealService) {}

  ngOnInit() {
    this.skills = this.portfolioService.getSkills();
    this.skills.forEach(s => this.animatedWidths[s.name] = 0);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.scrollReveal.init();
      this.animateSkills();
    }, 300);
  }

  animateSkills() {
    setTimeout(() => {
      this.skills.forEach(s => { this.animatedWidths[s.name] = s.level; });
    }, 600);
  }

  setCategory(cat: string) {
    this.activeCategory = cat;
    this.skills.forEach(s => this.animatedWidths[s.name] = 0);
    setTimeout(() => this.animateSkills(), 100);
  }

  getFilteredCategories(): string[] {
    const cats = [...new Set(this.skills.map(s => s.category))];
    if (this.activeCategory === 'all') return cats;
    return cats.filter(c => c === this.activeCategory);
  }

  getSkillsByCategory(cat: string) {
    return this.skills.filter(s => s.category === cat);
  }

  getCategoryMeta(cat: string) {
    return this.categoryMeta[cat] || { icon: '📦', label: cat };
  }

  getBarColor(level: number): string {
    if (level >= 90) return 'linear-gradient(90deg, #e63946, #f4a261)';
    if (level >= 75) return 'linear-gradient(90deg, #2a9d8f, #57cc99)';
    return 'linear-gradient(90deg, #764ba2, #667eea)';
  }
}
