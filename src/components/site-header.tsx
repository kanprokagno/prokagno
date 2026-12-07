import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

import { BrandLockup } from "@/components/brand-lockup";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const primaryLinks = [
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Training", to: "/training" },
  { label: "Blog", to: "/blogs" },
  { label: "Careers", to: "/careers" },
] as const;

const exploreLinks = [
  { label: "Internships", to: "/internships" },
  { label: "R&D and training", to: "/", hash: "training" },
  { label: "Our services", to: "/", hash: "services" },
  { label: "Contact us", to: "/", hash: "contact" },
] as const;

const mobileLinks = [...primaryLinks, ...exploreLinks] as const;

function linkIsActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="site-announcement">
        <div className="site-container site-announcement__inner">
          <p className="site-announcement__left">
            <span className="site-announcement__dot" aria-hidden="true" />
            Technology · Training · Enterprise
          </p>
          <div className="site-announcement__right">
            <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>
            <span aria-hidden="true">·</span>
            <span>Mangalagiri, Andhra Pradesh</span>
          </div>
        </div>
      </div>

      <div className="site-container site-header__inner">
        <Link
          className="site-brand"
          to="/"
          aria-label="KanProkaGno Innovation Private Limited home"
        >
          <BrandLockup />
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {primaryLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="site-nav-link"
              data-active={linkIsActive(pathname, item.to)}
              aria-current={linkIsActive(pathname, item.to) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="site-nav-link site-nav-link--button">
                Explore
                <ChevronDown className="size-3.5" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={10}
              className="w-60 rounded-xl border-border bg-popover p-2 shadow-raised"
            >
              <DropdownMenuLabel className="px-3 py-2 font-mono text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Explore
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border" />
              {exploreLinks.map((item) => (
                <DropdownMenuItem key={item.label} asChild>
                  <Link
                    to={item.to}
                    {...("hash" in item ? { hash: item.hash } : {})}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground focus:bg-muted focus:text-foreground"
                  >
                    {item.label}
                    <ArrowUpRight className="size-3.5 text-clay" aria-hidden="true" />
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <Button asChild size="sm" className="site-header__cta site-cta">
            <Link to="/" hash="contact">
              Talk to us
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="site-header__menu-button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <div className="site-mobile-menu" id="mobile-site-menu">
          <div className="site-container site-mobile-menu__inner">
            <nav aria-label="Mobile navigation">
              {mobileLinks.map((item, index) => (
                <Link
                  key={`${item.to}-${item.label}`}
                  to={item.to}
                  {...("hash" in item ? { hash: item.hash } : {})}
                  className="site-mobile-menu__link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="site-mobile-menu__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="site-mobile-menu__footer">
              <Button asChild size="lg" className="w-full site-cta">
                <Link to="/" hash="contact" onClick={() => setMenuOpen(false)}>
                  Talk to us
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <p className="site-mobile-menu__note">
                KanProkaGno Innovation Private Limited · Mangalagiri, Andhra Pradesh
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
