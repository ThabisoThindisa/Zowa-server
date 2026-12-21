import React, { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import ArrowIcon from "./ArrowIcon.jsx";

const navigation = [
  { label: "Home", href: "/welcome" },
  { label: "About us", href: "/about" },
  { label: "BOQ & Cost Estimation", href: "/Project_Cost" },
  { label: "Our projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "Profile", href: "/profile" },
];



function Brand({ footer = false }) {
  return (
    <Link className={footer ? "brand brand--footer" : "brand"} to="/" aria-label="Zowa Civil & Infrastructure home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M5 29V8l13 11L31 8v21" />
          <path d="M11 29V18m14 11V18" />
        </svg>
      </span>
      <span className="brand-copy">
        <strong>ZOWA</strong>
        <span>CIVIL &amp; INFRASTRUCTURE</span>
      </span>
    </Link>
  );
}

function SiteHeader({ activePath, isAuthenticated, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"} aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            to={item.href}
            key={item.href}
            aria-current={activePath === item.href ? "page" : undefined}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
        <div className="mobile-auth-links">
          {isAuthenticated ? (
            <Link to="/" onClick={() => { closeMenu(); onSignOut(); }}>Sign out</Link>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>Sign in</Link>
              <Link to="/register" onClick={closeMenu}>Create account</Link>
            </>
          )}
        </div>
      </nav>
      <div className="header-actions">
        {isAuthenticated ? (
          <Link className="header-login" to="/" onClick={onSignOut}>Sign out</Link>
        ) : (
          <>
            <Link className="header-login" to="/login">Sign in</Link>
            <Link className="header-cta" to="/register">Create account <ArrowIcon diagonal /></Link>
          </>
        )}
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <Brand footer />
        <p>Building a better way forward.<br />Proudly South African.</p>
        <div className="footer-links">
          {navigation.map((item) => <Link to={item.href} key={item.href}>{item.label}</Link>)}
        </div>
        <a className="back-top" href="#top" aria-label="Back to top">
          <ArrowIcon diagonal />
        </a>
      </div>
      <div className="footer-bottom page-width">
        <span>© {new Date().getFullYear()} Zowa Civil &amp; Infrastructure</span>
        <span>Built on trust. Built to last.</span>
      </div>
    </footer>
  );
}

export default function StructuralLayout() {
  const { pathname } = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(window.localStorage.getItem("zowa-token"))
  );
  const pageTitles = {
    "/welcome": "Home",
    "/about": "About us",
    "/Project_Cost": "BOQ & Cost Estimation",
    "/projects": "Our projects",
    "/Plant_Invoice": "Plant_Invoice",
    "/Service_Requests": "My Service Requests",
    "/Service_Invoice": "Service_invoice",
    "/Vehicles": "Plant and Machinery hire",
    "/contact": "Contact",
    "/profile": "Profile",
    "/login": "Sign in",
    "/register": "Create account",
  };

  useEffect(() => {
    document.title = `${pageTitles[pathname] || "Page not found"} | Zowa Civil & Infrastructure`;
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    function syncAuthentication() {
      setIsAuthenticated(Boolean(window.localStorage.getItem("zowa-token")));
    }

    window.addEventListener("storage", syncAuthentication);
    window.addEventListener("zowa-auth-change", syncAuthentication);
    return () => {
      window.removeEventListener("storage", syncAuthentication);
      window.removeEventListener("zowa-auth-change", syncAuthentication);
    };
  }, []);

  function handleSignOut() {
    window.localStorage.removeItem("zowa-token");
    window.localStorage.removeItem("zowa-user");
    setIsAuthenticated(false);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="top" />
      <SiteHeader
        activePath={pathname === "/" ? null : pathname}
        isAuthenticated={isAuthenticated}
        onSignOut={handleSignOut}
      />
      <main id="main-content"><Outlet /></main>
      <SiteFooter />
    </>
  );
}
