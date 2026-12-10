import { Outlet } from "@tanstack/react-router";

import { Toaster } from "@/components/ui/sonner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "KanProkaGno Innovation Private Limited",
  legalName: "KanProkaGno Innovation Private Limited",
  url: "https://prokagno.co.in",
  logo: "https://prokagno.co.in/brand/kanprokagno-logo.png",
  foundingDate: "2023",
  contactPoint: {
    "@type": "ContactPoint",
    email: "info@prokagno.co.in",
    contactType: "customer service",
  },
  sameAs: [
    "https://twitter.com/kanprokagno",
    "https://www.facebook.com/kanprokagno",
    "https://www.linkedin.com/company/kanprokagno",
  ],
};

export function SiteShell() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="site-main">
        <Outlet />
      </main>
      <SiteFooter />
      <Toaster position="bottom-center" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}
