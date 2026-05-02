'use client';

import { useState, useEffect } from 'react';

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="landing-page">
      {/* ========== NAVBAR ========== */}
      <nav className="landing-nav">
        <div className="nav-inner">
          <div className="nav-brand">
            <div className="nav-logo">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="url(#logoGrad)" />
                <path d="M8 14L12 10L16 14L20 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 18L12 14L16 18L20 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                <defs>
                  <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28">
                    <stop stopColor="#6366f1" />
                    <stop offset="1" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="nav-brand-text">NexusFlow</span>
          </div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#tech" className="nav-link">Tech Stack</a>
          </div>
          <div className="nav-actions">
            <a href="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Sign In</a>
            <a href="/login" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Get Started</a>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className={`hero ${isVisible ? 'hero-visible' : ''}`}>
        <div className="hero-bg-effects">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
          <div className="hero-grid-overlay"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Built for PromptWars Hackathon 2026
          </div>
          <h1 className="hero-title">
            <span className="hero-title-line">Team Collaboration</span>
            <span className="hero-title-line hero-title-gradient">Powered by AI</span>
          </h1>
          <p className="hero-subtitle">
            Simplify workflows, improve visibility, and empower your team with
            intelligent task management powered by Google Gemini AI.
          </p>
          <div className="hero-cta">
            <a href="/login" className="btn btn-primary btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              Start Collaborating
            </a>
            <a href="#features" className="btn btn-secondary btn-lg">
              Learn More
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">7+</span>
              <span className="hero-stat-label">Google Services</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-value">AI</span>
              <span className="hero-stat-label">Gemini Powered</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-value">∞</span>
              <span className="hero-stat-label">Real-time Sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section className="features-section" id="features">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Features</span>
            <h2 className="section-title">Everything your team needs</h2>
            <p className="section-desc">
              From AI-powered task breakdown to real-time analytics — all in one platform.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card glass-card">
              <div className="feature-icon feature-icon-purple">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.58-3.25 3.93" />
                  <path d="M8.56 8.56A4 4 0 0 1 12 2" />
                  <path d="M12 9v3l2 1" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </div>
              <h3 className="feature-title">AI Task Breakdown</h3>
              <p className="feature-desc">
                Describe your project in natural language. Gemini AI generates structured tasks with priorities, deadlines, and effort estimates.
              </p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon feature-icon-blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h3 className="feature-title">Kanban Boards</h3>
              <p className="feature-desc">
                Drag-and-drop task management with customizable columns. Switch between Board, List, and Calendar views.
              </p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon feature-icon-green">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                  <path d="M22 12A10 10 0 0 0 12 2v10z" />
                </svg>
              </div>
              <h3 className="feature-title">Real-Time Analytics</h3>
              <p className="feature-desc">
                Live progress tracking with burndown charts, workload distribution, and AI-powered bottleneck detection.
              </p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon feature-icon-amber">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="feature-title">Task-Linked Chat</h3>
              <p className="feature-desc">
                Contextual messaging tied to specific tasks. AI-prioritized notifications so nothing important is missed.
              </p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon feature-icon-rose">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="feature-title">Enterprise Security</h3>
              <p className="feature-desc">
                Google Authentication, Secret Manager for API keys, and role-based access with granular permissions.
              </p>
            </div>

            <div className="feature-card glass-card">
              <div className="feature-icon feature-icon-cyan">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <h3 className="feature-title">AI Daily Standup</h3>
              <p className="feature-desc">
                Automatic daily summary of team progress and blockers. AI analyzes patterns and suggests workflow optimizations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="how-section" id="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">How It Works</span>
            <h2 className="section-title">Three steps to better teamwork</h2>
            <p className="section-desc">
              Get your team up and running in minutes, not days.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-connector"></div>
              <h3 className="step-title">Describe Your Project</h3>
              <p className="step-desc">
                Tell Gemini AI about your project in plain English. It understands context, complexity, and team dynamics.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-connector"></div>
              <h3 className="step-title">AI Generates Tasks</h3>
              <p className="step-desc">
                Gemini breaks down your project into structured tasks with priorities, deadlines, and assignee suggestions.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3 className="step-title">Collaborate & Ship</h3>
              <p className="step-desc">
                Your team works on tasks with real-time updates, Kanban boards, and AI-powered daily standups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TECH STACK ========== */}
      <section className="tech-section" id="tech">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Powered By Google</span>
            <h2 className="section-title">Built on trusted technology</h2>
          </div>

          <div className="tech-grid">
            {[
              { name: 'Gemini AI', desc: 'Intelligent task breakdown', color: '#4285F4' },
              { name: 'Firebase Auth', desc: 'Secure Google Sign-In', color: '#FFCA28' },
              { name: 'Firestore', desc: 'Real-time NoSQL database', color: '#FF7043' },
              { name: 'Cloud Run', desc: 'Serverless deployment', color: '#4285F4' },
              { name: 'Secret Manager', desc: 'Secure secrets storage', color: '#34A853' },
              { name: 'Cloud Logging', desc: 'Application monitoring', color: '#EA4335' },
            ].map((tech, i) => (
              <div key={i} className="tech-card glass-card">
                <div className="tech-dot" style={{ background: tech.color }}></div>
                <div>
                  <div className="tech-name">{tech.name}</div>
                  <div className="tech-desc">{tech.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-bg-orb"></div>
          <h2 className="cta-title">Ready to supercharge your team?</h2>
          <p className="cta-desc">
            Join the future of AI-powered collaboration. Start for free today.
          </p>
          <a href="/login" className="btn btn-primary btn-lg">
            Get Started Free
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="nav-brand-text">NexusFlow</span>
            <span className="footer-tagline">AI-Powered Team Collaboration</span>
          </div>
          <div className="footer-copy">
            © 2026 NexusFlow — Built for PromptWars Hackathon
          </div>
        </div>
      </footer>
    </div>
  );
}
