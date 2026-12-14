"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building2, ArrowRight, Wrench, ShieldCheck, Home, CreditCard, Bell, Users, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/app/components/ThemeToggle";
import BrandLink from "@/app/components/BrandLink";
import { useAuth } from "@/lib/context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"owners" | "tenants">("owners");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ownerSteps = [
    {
      num: 1,
      title: "Create units",
      desc: "Add flats, rent amounts, occupancy status, and tenant assignments.",
    },
    {
      num: 2,
      title: "Manage tenants",
      desc: "Register tenants, generate house codes, and keep resident records in one place.",
    },
    {
      num: 3,
      title: "Generate bills",
      desc: "Create monthly bills using rent, electricity, water, and service charges.",
    },
    {
      num: 4,
      title: "Handle repairs",
      desc: "Review maintenance requests and update repair status for tenants.",
    },
  ];

  const tenantSteps = [
    {
      num: 1,
      title: "See balance",
      desc: "Open your dashboard and view current dues, notices, and recent activity.",
    },
    {
      num: 2,
      title: "Pay bills",
      desc: "Review rent and utility breakdowns before completing payment.",
    },
    {
      num: 3,
      title: "Request repair",
      desc: "Upload issue photos and send maintenance requests to the owner.",
    },
    {
      num: 4,
      title: "Update profile",
      desc: "Keep your contact details and password up to date from the same account page.",
    },
  ];

  const activeSteps = activeTab === "owners" ? ownerSteps : tenantSteps;

  return (
    <div className="landing-container">
      <div className="landing-top-scene">
      <div className="landing-organic-shape" aria-hidden="true" />
      <header className="landing-navbar">
        <BrandLink
          className="landing-logo"
          logoClassName="landing-logo-icon"
          logoSize={28}
          nameClassName="landing-logo-title"
        />

        <button
          type="button"
          className="landing-mobile-menu"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`landing-nav-links ${mobileMenuOpen ? "open" : ""}`} aria-label="Main navigation">
          <Link href="/#home" className="landing-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link href="/#features" className="landing-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Features
          </Link>
          <Link href="/#flow" className="landing-nav-link" onClick={() => setMobileMenuOpen(false)}>
            Workflows
          </Link>
          {user ? (
            <Link href="/dashboard" className="landing-login-btn" onClick={() => setMobileMenuOpen(false)}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="landing-nav-link landing-nav-login" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link href="/register" className="landing-login-btn landing-signup-btn" onClick={() => setMobileMenuOpen(false)}>
                Sign Up
              </Link>
            </>
          )}
          <ThemeToggle />
        </nav>
      </header>

      <section id="home" className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-hero-tag">One home for property operations</span>
          <h1 className="landing-hero-title">Manage well,<br /><span className="landing-title-accent">enjoy</span> living more.</h1>
          <p className="landing-hero-desc">
            Keep units, residents, rent, maintenance, and notices moving together in one clear workspace.
          </p>
          <div className="landing-hero-ctas">
            {user ? (
              <Link href="/dashboard" className="hero-btn-primary">
                Open Dashboard <ArrowRight size={18} />
              </Link>
            ) : (
              <>
                <Link href="/register" className="hero-btn-primary">
                  Create Account <ArrowRight size={18} />
                </Link>
                <Link href="/login" className="hero-link-action">
                  <span className="hero-action-icon"><ArrowRight size={18} /></span>
                  <span>Login</span>
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="landing-hero-visual">
          <Image
            src="/assets/images/login-bg.png"
            alt="Apartment building exterior"
            width={1920}
            height={1277}
            priority
            sizes="(max-width: 900px) 90vw, 430px"
            className="landing-building-photo"
          />
        </div>
      </section>
      </div>

      <section id="roles" className="landing-roles-sec">
        <div className="landing-section-inner">
          <span className="section-tag">One shared workspace</span>
          <h2 className="section-title">The right tools for every role</h2>
          <div className="landing-role-grid">
            <article className="landing-role-item">
              <Home size={21} />
              <h3>Owners</h3>
              <p>Coordinate units, leases, billing, repairs, and resident communication.</p>
            </article>
            <article className="landing-role-item">
              <Users size={21} />
              <h3>Tenants</h3>
              <p>Review balances, make eligible payments, follow notices, and request repairs.</p>
            </article>
            <article className="landing-role-item">
              <ShieldCheck size={21} />
              <h3>Administrators</h3>
              <p>Manage platform users and keep account access organized.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="features" className="landing-features-sec">
        <div className="landing-section-inner">
        <span className="section-tag">Property operations</span>
        <h2 className="section-title">The work of a well-run building, connected</h2>
        <p className="section-desc">
          A consistent place to handle everyday property tasks, from move-in details to monthly payments.
        </p>

        <div className="features-grid">
          <div className="feature-box">
            <div className="feature-icon-wrapper blue">
              <Building2 size={24} />
            </div>
            <span className="feature-title">Unit &amp; Tenant Directory</span>
            <p className="feature-desc">
              Keep apartment details, occupancy, resident contacts, and assignments together.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper green">
              <CreditCard size={24} />
            </div>
            <span className="feature-title">Monthly Billing &amp; Invoices</span>
            <p className="feature-desc">
              Review rent and utility charges with a clear invoice breakdown and payment status.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper amber">
              <Wrench size={24} />
            </div>
            <span className="feature-title">Maintenance Tracking</span>
            <p className="feature-desc">
              Submit repair requests with evidence and follow progress through resolution.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper red">
              <Bell size={24} />
            </div>
            <span className="feature-title">Notices &amp; Notifications</span>
            <p className="feature-desc">
              Share building updates and keep important account, billing, and repair alerts visible.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon-wrapper blue">
              <ShieldCheck size={24} />
            </div>
            <span className="feature-title">KYC &amp; Account Security</span>
            <p className="feature-desc">
              Submit identity documents and manage account details through protected workflows.
            </p>
          </div>
        </div>
        </div>
      </section>

      <section id="flow" className="landing-flow-sec">
        <span className="section-tag">A clear everyday flow</span>
        <h2 className="section-title">
          Move from the next task to the next step
        </h2>

        <div className="flow-tabs-header">
          <button
            onClick={() => setActiveTab("owners")}
            className={`flow-tab-btn ${activeTab === "owners" ? "active" : ""}`}
          >
            For Owners
          </button>
          <button
            onClick={() => setActiveTab("tenants")}
            className={`flow-tab-btn ${activeTab === "tenants" ? "active" : ""}`}
          >
            For Tenants
          </button>
        </div>

        <div className="flow-steps-grid">
          {activeSteps.map((step) => (
            <div key={step.num} className="flow-step-card">
              <div className="flow-step-num">{step.num}</div>
              <span className="flow-step-title">{step.title}</span>
              <p className="flow-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-cta-banner">
        <h2 className="cta-title">Bring your property tasks into one place</h2>
        <p className="cta-desc">
          Start with the account role that fits your work and continue in a secure dashboard.
        </p>
        <div className="cta-buttons">
          {user ? (
            <Link href="/dashboard" className="cta-btn-white">
              Open Dashboard
            </Link>
          ) : (
            <>
              <Link href="/register" className="cta-btn-white">
                Register
              </Link>
              <Link href="/login" className="cta-btn-outline">
                Login
              </Link>
            </>
          )}
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <BrandLink
              className="landing-logo"
              logoClassName="landing-logo-icon"
              logoSize={24}
              nameClassName="landing-logo-title landing-logo-title-footer"
            />
            <p className="footer-brand-desc">Property management for the people who own, manage, and live in each home.</p>
          </div>

          <div className="footer-links-col">
            <span className="footer-links-title">Product</span>
            <Link href="/dashboard" className="footer-link">
              Dashboard
            </Link>
            <Link href="/dashboard/billing" className="footer-link">
              Billing
            </Link>
            <Link href="/dashboard/maintenance" className="footer-link">
              Maintenance
            </Link>
            <Link href="/dashboard/notices" className="footer-link">
              Notices
            </Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-links-title">Resources</span>
            <Link href="/login" className="footer-link">
              Login
            </Link>
            <Link href="/register" className="footer-link">
              Register
            </Link>
            <Link href="/dashboard/settings" className="footer-link">
              Profile
            </Link>
            <Link href="/dashboard/settings" className="footer-link">
              Settings
            </Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-links-title">Explore</span>
            <Link href="/#roles" className="footer-link">
              Who it serves
            </Link>
            <Link href="/#features" className="footer-link">
              Capabilities
            </Link>
            <Link href="/#flow" className="footer-link">
              How it works
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 Apartment Sewa. All rights reserved. Built for Nepal.
          </p>
        </div>
      </footer>
    </div>
  );
}
