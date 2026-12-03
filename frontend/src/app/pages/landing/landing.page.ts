
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="landing-page">

      <!-- Navigation -->
      <header class="navbar">
        <a routerLink="/" class="brand">
          <span class="brand-icon">🏦</span>
          <span>MiniBank | HCL Hackathon 2026</span>
        </a>

        <nav>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a routerLink="/login" class="login-link">Sign In</a>
          <a routerLink="/login" class="nav-button">Get Started</a>
        </nav>
      </header>

      <!-- Hero -->
      <section class="hero">
        <div class="hero-content">
          <span class="eyebrow">YOUR MONEY. YOUR CONTROL.</span>

          <h1>
            Banking Made
            <span>Simple & Secure.</span>
          </h1>

          <p>

            Manage your account, transfer money and track your
            transactions with a simple and convenient digital
            banking experience.

            A Smart Digital Banking Experience Built for HCL Hackathon 2026.
          </p>

          <div class="hero-actions">
            <a routerLink="/login" class="primary-button">
              Get Started →
            </a>
            <a href="#features" class="secondary-button">
              Explore Features
            </a>
          </div>

          <div class="trust-note">
            <span>🔒</span>
            Secure authentication · Easy account management
          </div>
        </div>

        <div class="hero-visual">
          <div class="decor-circle"></div>

          <div class="bank-card">
            <div class="card-top">
              <span>MiniBank</span>
              <span>💳</span>
            </div>

            <p class="card-label">YOUR DIGITAL BANKING</p>
            <div class="card-number">•••• &nbsp; •••• &nbsp; ••••</div>

            <div class="card-bottom">
              <span>Simple. Secure. Smart.</span>
              <strong>₹ INR</strong>
            </div>
          </div>

          <div class="floating-note">
            <span class="success-icon">✓</span>
            <div>
              <strong>Easy Transfers</strong>
              <small>Manage payments simply</small>
            </div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="features section" id="features">
        <div class="section-heading">
          <span class="eyebrow">WHAT YOU CAN DO</span>
          <h2>Everything you need, in one place.</h2>
          <p>Simple tools to manage your everyday banking activities.</p>
        </div>

        <div class="feature-grid">
          <article class="feature-card">
            <div class="feature-icon blue">📊</div>
            <h3>Account Dashboard</h3>
            <p>View your account information and available balance.</p>
          </article>

          <article class="feature-card">
            <div class="feature-icon gold">💸</div>
            <h3>Money Transfers</h3>
            <p>Transfer funds to your saved beneficiaries conveniently.</p>
          </article>

          <article class="feature-card">
            <div class="feature-icon green">👥</div>
            <h3>Payee Management</h3>
            <p>Add and manage your beneficiary details in one place.</p>
          </article>

          <article class="feature-card">
            <div class="feature-icon purple">📋</div>
            <h3>Transaction History</h3>
            <p>Review your previous transfers and transaction details.</p>
          </article>
        </div>
      </section>

      <!-- How it works -->
      <section class="how-section section" id="how-it-works">
        <div class="section-heading">
          <span class="eyebrow">GET STARTED</span>
          <h2>Banking in three simple steps.</h2>
        </div>

        <div class="steps">
          <div class="step">
            <span class="step-number">01</span>
            <h3>Sign In</h3>
            <p>Access your account through secure authentication.</p>
          </div>

          <div class="step">
            <span class="step-number">02</span>
            <h3>Manage Your Account</h3>
            <p>View your balance and manage your saved payees.</p>
          </div>

          <div class="step">
            <span class="step-number">03</span>
            <h3>Transfer & Track</h3>
            <p>Make transfers and review your transaction history.</p>
          </div>
        </div>
      </section>

      <!-- Call to action -->
      <section class="cta-section">
        <h2>Ready to experience simpler banking?</h2>
        <p>Access your MiniBank account and manage your banking activities.</p>
        <a routerLink="/login" class="cta-button">Sign In to MiniBank →</a>
      </section>

     
    </div>
  `,
  styles: [`
    :host {
      display: block;
      font-family: system-ui, sans-serif;
      color: #10243a;
    }

    * {
      box-sizing: border-box;
    }

    .landing-page {
      background: #fff;
      overflow: hidden;
    }

    .navbar {
      min-height: 76px;
      padding: 0 7%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #fff;
      border-bottom: 1px solid #e8edf3;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #10243a;
      font-size: 23px;
      font-weight: 800;
      text-decoration: none;
    }

    .brand-icon {
      font-size: 27px;
    }

    nav {
      display: flex;
      align-items: center;
      gap: 28px;
    }

    nav a {
      color: #475569;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }

    nav a:hover {
      color: #d49b24;
    }

    .nav-button,
    .primary-button,
    .cta-button {
      background: #f5b942;
      color: #10243a !important;
      padding: 12px 21px;
      border-radius: 7px;
      font-weight: 700;
      text-decoration: none;
    }

    .hero {
      min-height: 530px;
      padding: 75px 9%;
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      align-items: center;
      gap: 45px;
      background: linear-gradient(120deg, #f8fafc, #edf3fa);
    }

    .eyebrow {
      color: #c18a19;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 2px;
    }

    .hero h1 {
      max-width: 600px;
      margin: 18px 0;
      color: #10243a;
      font-size: clamp(38px, 5vw, 59px);
      line-height: 1.12;
      letter-spacing: -2px;
    }

    .hero h1 span {
      display: block;
      color: #d49b24;
    }

    .hero-content > p {
      max-width: 520px;
      color: #64748b;
      font-size: 16px;
      line-height: 1.8;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 15px;
      margin-top: 28px;
    }

    .primary-button {
      display: inline-block;
      padding: 15px 25px;
    }

    .secondary-button {
      color: #10243a;
      font-weight: 700;
      text-decoration: none;
      padding: 12px;
    }

    .trust-note {
      margin-top: 27px;
      color: #64748b;
      font-size: 12px;
    }

    .trust-note span {
      margin-right: 6px;
    }

    .hero-visual {
      min-height: 330px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .decor-circle {
      position: absolute;
      width: 320px;
      height: 320px;
      border-radius: 50%;
      background: #dce8f5;
    }

    .bank-card {
      position: relative;
      z-index: 1;
      width: min(100%, 350px);
      min-height: 210px;
      padding: 27px;
      border-radius: 17px;
      color: white;
      background: linear-gradient(135deg, #193c60, #10243a);
      box-shadow: 0 22px 45px #10243a35;
      transform: rotate(-5deg);
    }

    .card-top,
    .card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .card-top {
      font-size: 19px;
      font-weight: 800;
    }

    .card-label {
      margin-top: 32px;
      color: #cbd5e1;
      font-size: 10px;
      letter-spacing: 2px;
    }

    .card-number {
      margin: 10px 0 24px;
      font-size: 20px;
      letter-spacing: 3px;
    }

    .card-bottom {
      color: #f5b942;
      font-size: 12px;
    }

    .floating-note {
      position: absolute;
      z-index: 2;
      right: -10px;
      bottom: 15px;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 15px 19px;
      border-radius: 10px;
      background: white;
      box-shadow: 0 10px 30px #10243a18;
    }

    .success-icon {
      display: grid;
      place-items: center;
      width: 35px;
      height: 35px;
      border-radius: 50%;
      background: #dcfce7;
      color: #15803d;
      font-weight: 800;
    }

    .floating-note strong,
    .floating-note small {
      display: block;
    }

    .floating-note strong {
      font-size: 13px;
    }

    .floating-note small {
      margin-top: 4px;
      color: #64748b;
      font-size: 11px;
    }

    .section {
      padding: 75px 8%;
    }

    .section-heading {
      margin-bottom: 38px;
      text-align: center;
    }

    .section-heading h2,
    .cta-section h2 {
      margin: 12px 0;
      color: #10243a;
      font-size: clamp(25px, 3vw, 35px);
    }

    .section-heading > p,
    .cta-section p {
      color: #64748b;
      line-height: 1.7;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .feature-card {
      padding: 25px 20px;
      border: 1px solid #e8edf3;
      border-radius: 12px;
      background: white;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .feature-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 30px #10243a12;
    }

    .feature-icon {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 10px;
      font-size: 23px;
    }

    .blue { background: #dbeafe; }
    .gold { background: #fef3c7; }
    .green { background: #dcfce7; }
    .purple { background: #ede9fe; }

    .feature-card h3 {
      margin: 19px 0 9px;
      font-size: 17px;
    }

    .feature-card p,
    .step p {
      color: #64748b;
      font-size: 13px;
      line-height: 1.8;
    }

    .how-section {
      background: #f8fafc;
    }

    .steps {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 30px;
    }

    .step {
      padding: 25px;
      border-left: 3px solid #f5b942;
      background: white;
    }

    .step-number {
      color: #d49b24;
      font-size: 25px;
      font-weight: 800;
    }

    .step h3 {
      margin-bottom: 8px;
    }

    .cta-section {
      padding: 65px 20px;
      text-align: center;
      background: #10243a;
      color: white;
    }

    .cta-section h2 {
      color: white;
    }

    .cta-section p {
      margin-bottom: 28px;
      color: #cbd5e1;
    }

    .cta-button {
      display: inline-block;
    }

    .footer {
      padding: 35px 8% 18px;
      background: #0b1c2d;
      color: white;
      border-top: 3px solid #f5b942;
    }

    .footer-main {
      display: flex;
      justify-content: space-between;
      gap: 25px;
      flex-wrap: wrap;
    }

    .footer-brand {
      color: white;
    }

    .footer-main p {
      color: #cbd5e1;
      font-size: 13px;
    }

    .footer-security strong {
      color: #f5b942;
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 25px;
      padding-top: 16px;
      border-top: 1px solid #405166;
      color: #cbd5e1;
      font-size: 12px;
    }

    @media (max-width: 850px) {
      .hero {
        grid-template-columns: 1fr;
        padding: 60px 7%;
      }

      .hero-visual {
        min-height: 300px;
      }

      .feature-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .navbar {
        padding: 17px 5%;
        align-items: flex-start;
        gap: 15px;
        flex-direction: column;
      }

      nav {
        width: 100%;
        gap: 14px;
        flex-wrap: wrap;
      }

      nav a {
        font-size: 12px;
      }

      .hero {
        padding: 48px 6%;
      }

      .hero h1 {
        letter-spacing: -1px;
      }

      .floating-note {
        right: 0;
      }

      .section {
        padding: 55px 6%;
      }

      .feature-grid,
      .steps {
        grid-template-columns: 1fr;
      }

      .footer-bottom {
        flex-direction: column;
      }
    }
  `]
})
export class LandingPage {}
