import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ScrollRevealService } from '../../core/services/scroll-reveal.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div style="padding-top:80px">
    <section class="contact-section">
      <div class="container">
        <div class="section-divider reveal"></div>
        <h2 class="section-title reveal">Get In <span>Touch</span></h2>
        <p class="section-subtitle reveal">Have a project in mind or just want to say hello? I'd love to hear from you!</p>

        <div class="contact-grid">
          <div class="contact-info reveal-left">
            <h3 class="info-heading">Let's build something together</h3>
            <p class="info-text">I'm currently available for frontend and mobile development opportunities, freelance projects, and internships. Don't hesitate to reach out!</p>

            <div class="contact-cards">
              <div class="contact-card" *ngFor="let c of contactItems">
                <div class="cc-icon">{{ c.icon }}</div>
                <div>
                  <div class="cc-label">{{ c.label }}</div>
                  <a [href]="c.href" class="cc-value">{{ c.value }}</a>
                </div>
              </div>
            </div>

            <div class="social-row">
              <a href="https://github.com/samaemadsyam" target="_blank" class="social-link" title="GitHub">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/sama-emad-7409492a6/" target="_blank" class="social-link" title="LinkedIn">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          <div class="contact-form-wrap reveal-right">
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form card-base">

              <div *ngIf="success" class="success-banner">
                ✅ Message sent successfully! I'll get back to you soon.
              </div>

              <div *ngIf="errorMsg" class="error-banner">
                ❌ {{ errorMsg }}
              </div>

              <div class="form-row">
                <div class="form-group" [class.error]="hasError('name')">
                  <label class="form-label">Full Name *</label>
                  <input formControlName="name" type="text" class="form-input" placeholder="Your full name">
                  <div *ngIf="hasError('name')" class="error-msg">
                    <span *ngIf="contactForm.get('name')?.errors?.['required']">Name is required</span>
                    <span *ngIf="contactForm.get('name')?.errors?.['minlength']">Minimum 2 characters</span>
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group" [class.error]="hasError('email')">
                  <label class="form-label">Email Address *</label>
                  <input formControlName="email" type="email" class="form-input" placeholder="your@email.com">
                  <div *ngIf="hasError('email')" class="error-msg">
                    <span *ngIf="contactForm.get('email')?.errors?.['required']">Email is required</span>
                    <span *ngIf="contactForm.get('email')?.errors?.['email']">Please enter a valid email</span>
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group" [class.error]="hasError('subject')">
                  <label class="form-label">Subject *</label>
                  <input formControlName="subject" type="text" class="form-input" placeholder="Project inquiry, collaboration...">
                  <div *ngIf="hasError('subject')" class="error-msg">Subject is required</div>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group" [class.error]="hasError('message')">
                  <label class="form-label">Message *</label>
                  <textarea formControlName="message" class="form-input form-textarea" rows="5" placeholder="Tell me about your project..."></textarea>
                  <div *ngIf="hasError('message')" class="error-msg">
                    <span *ngIf="contactForm.get('message')?.errors?.['required']">Message is required</span>
                    <span *ngIf="contactForm.get('message')?.errors?.['minlength']">Minimum 20 characters</span>
                  </div>
                </div>
              </div>

              <button type="submit" class="btn-primary-custom submit-btn" [disabled]="loading">
                <span *ngIf="!loading">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                  Send Message
                </span>
                <span *ngIf="loading">⏳ Sending...</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
    </div>
  `,
  styles: [`
    .contact-section { padding: 60px 0 100px; }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 60px; align-items: start; }
    .info-heading { font-family: 'Syne', sans-serif; font-size: 1.6rem; font-weight: 700; margin-bottom: 16px; }
    .info-text { color: var(--text-secondary); line-height: 1.8; margin-bottom: 40px; }
    .contact-cards { display: flex; flex-direction: column; gap: 16px; margin-bottom: 40px; }
    .contact-card { display: flex; align-items: center; gap: 18px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 18px 22px; }
    .cc-icon { font-size: 1.6rem; flex-shrink: 0; }
    .cc-label { font-size: 0.78rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .cc-value { font-weight: 600; font-size: 0.95rem; color: var(--text-primary); transition: color 0.2s; &:hover { color: var(--accent); } }
    .social-row { display: flex; gap: 14px; }
    .social-link { width: 46px; height: 46px; border-radius: 50%; background: var(--bg-card); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--text-secondary); transition: all 0.25s; &:hover { background: var(--accent); color: #fff; border-color: var(--accent); transform: translateY(-3px); } }
    .contact-form { padding: 40px; }
    .form-row { margin-bottom: 22px; }
    .form-label { display: block; font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; }
    .form-input { width: 100%; background: var(--bg-primary); border: 1.5px solid var(--border); border-radius: 10px; padding: 14px 16px; font-family: 'DM Sans', sans-serif; font-size: 0.95rem; color: var(--text-primary); transition: border-color 0.25s, box-shadow 0.25s; outline: none; &:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(230,57,70,0.12); } &::placeholder { color: var(--text-muted); } }
    .form-textarea { resize: vertical; min-height: 120px; }
    .form-group.error .form-input { border-color: #e63946; }
    .error-msg { margin-top: 6px; font-size: 0.8rem; color: var(--accent); }
    .submit-btn { width: 100%; justify-content: center; padding: 16px; font-size: 1rem; margin-top: 8px; }
    .submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
    .success-banner { background: rgba(42,157,143,0.12); border: 1px solid rgba(42,157,143,0.3); border-radius: 10px; padding: 14px 18px; margin-bottom: 24px; font-weight: 500; color: var(--accent-3); font-size: 0.95rem; }
    .error-banner { background: rgba(230,57,70,0.1); border: 1px solid rgba(230,57,70,0.3); border-radius: 10px; padding: 14px 18px; margin-bottom: 24px; font-weight: 500; color: var(--accent); font-size: 0.95rem; }
    @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; gap: 40px; } }
  `]
})
export class ContactComponent implements OnInit, AfterViewInit {
  contactForm!: FormGroup;
  submitted = false;
  success = false;
  loading = false;
  errorMsg = '';

  private readonly SERVICE_ID  = 'service_civ8ine';
  private readonly TEMPLATE_ID = 'template_k2mhrpk';
private readonly PUBLIC_KEY  = 'nIiUcQpLb4Vn2teju';
  contactItems = [
    { icon: '📧', label: 'Email', value: 'emadsama03@gmail.com', href: 'mailto:emadsama03@gmail.com' },
    { icon: '📱', label: 'Phone', value: '01060465845', href: 'tel:01060465845' },
    { icon: '📍', label: 'Location', value: 'El-Obour, Al-Qaliubia, Egypt', href: '#' }
  ];

  constructor(private fb: FormBuilder, private scrollReveal: ScrollRevealService) {}

  ngOnInit() {
    this.loadEmailJS();
    this.contactForm = this.fb.group({
      name:    ['', [Validators.required, Validators.minLength(2)]],
      email:   ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  ngAfterViewInit() { setTimeout(() => this.scrollReveal.init(), 100); }

loadEmailJS() {
  if ((window as any).emailjs) {
    (window as any).emailjs.init({ publicKey: this.PUBLIC_KEY });
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
  script.onload = () => {
    (window as any).emailjs.init({ publicKey: this.PUBLIC_KEY });
  };
  document.head.appendChild(script);
}

  hasError(field: string): boolean {
    const ctrl = this.contactForm.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched || this.submitted));
  }

onSubmit() {
  this.submitted = true;
  this.errorMsg = '';
  this.success = false;
  if (this.contactForm.invalid) return;
  this.loading = true;
  const { name, email, subject, message } = this.contactForm.value;

  const emailjs = (window as any).emailjs;
  
  if (!emailjs) {
    this.loading = false;
    this.errorMsg = 'Email service not loaded. Please refresh and try again.';
    return;
  }

  emailjs.send(
    this.SERVICE_ID,
    this.TEMPLATE_ID,
    { from_name: name, email: email, subject: subject, message: message, title: subject }
  ).then(() => {
    this.loading = false;
    this.success = true;
    this.submitted = false;
    this.contactForm.reset();
    setTimeout(() => { this.success = false; }, 6000);
  }).catch((err: any) => {
    this.loading = false;
    this.errorMsg = 'Failed to send. Please try again.';
    console.error('EmailJS error:', err);
  });
}
}