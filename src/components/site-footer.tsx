import { Link } from "@tanstack/react-router";
import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

import { BrandLockup } from "@/components/brand-lockup";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com/kanprokagno", Icon: Twitter },
  { label: "Facebook", href: "https://www.facebook.com/kanprokagno", Icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/kanprokagno", Icon: Linkedin },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__top">
        <div className="site-footer__statement">
          <Link to="/" aria-label="KanProkaGno Innovation Private Limited home">
            <BrandLockup tone="light" size="lg" />
          </Link>
          <h2>
            Technology with purpose.
            <br />
            <em>Skills with practice.</em>
          </h2>
          <p>
            Our mission is to provide quality products and services through innovation, integrity,
            and practical technology solutions.
          </p>
          <Button asChild variant="footer" className="mt-6 site-cta">
            <Link to="/" hash="contact">
              Start a conversation
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="site-footer__grid">
          <section>
            <h3 className="site-footer__heading">Explore</h3>
            <ul className="site-footer__links">
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
              <li>
                <Link to="/" hash="services">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/" hash="contact">
                  Contact us
                </Link>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="site-footer__heading">Learn</h3>
            <ul className="site-footer__links">
              <li>
                <Link to="/training">Training programs</Link>
              </li>
              <li>
                <Link to="/courses">Courses</Link>
              </li>
              <li>
                <Link to="/blogs">Blog</Link>
              </li>
              <li>
                <Link to="/internships">Internships</Link>
              </li>
              <li>
                <Link to="/" hash="training">
                  R&amp;D
                </Link>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="site-footer__heading">Contact</h3>
            <ul className="site-footer__contact">
              <li>
                <Mail size={15} aria-hidden="true" />
                <div>
                  <a href="mailto:info@prokagno.co.in">info@prokagno.co.in</a>
                  <br />
                  <a href="mailto:kanprokagno@gmail.com">kanprokagno@gmail.com</a>
                </div>
              </li>
              <li>
                <Phone size={15} aria-hidden="true" />
                <a href="tel:+918985930500">+91 89859 30500</a>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>17-2-40, Chinakakani, Mangalagiri, Guntur, Andhra Pradesh 522503</span>
              </li>
            </ul>

            <h3 className="site-footer__heading mt-7">Follow</h3>
            <div className="site-footer__socials">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  className="site-social-link"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" size={17} />
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="site-container site-footer__bottom">
        <div>
          <p className="site-footer__cert">
            GSTIN: 37AAKCK9945K1ZO · DPIIT: DIPP169455 · MSME: UDYAM-AP-10-0065264
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} KanProkaGno Innovation Private Limited. All rights
            reserved.
          </p>
        </div>
        <a className="site-footer__back" href="#main">
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
