"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clientHasAuthFlag } from "@/shared/auth-flag";
import { Lettermark } from "@/shared/lettermark";
import { footerNav, headerNav, routes } from "@/shared/routes";

export function Mark() {
  return <Lettermark />;
}

export function SiteHeader() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setAuthed(clientHasAuthFlag()), 0);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="brand" href={routes.home}>
          <Mark />
          Nr8tr
        </Link>
        <nav className="nav" aria-label="Primary">
          {headerNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          {authed ? (
            <Link className="btn small" href={routes.app}>
              Open Studio
            </Link>
          ) : (
            <>
              <Link className="header-login" href={routes.login}>
                Log in
              </Link>
              <Link className="btn small" href={routes.signup}>
                Start a brief
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <nav className="footer-nav" aria-label="Footer">
          {footerNav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="footer-copy">
          © {year} Nr8tr. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
