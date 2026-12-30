// import { Suspense, lazy } from "react";
// import { Routes, Route } from "react-router-dom";
// import useScrollRestoration from "@/hooks/useScrollRestoration";
// import Home from "@/pages/Home.jsx";

// /**
//  * Home is imported eagerly - it's the landing page and the most common
//  * entry point, so code-splitting it would only add a round trip before
//  * first paint. Every other route is lazy, so a visitor who lands on the
//  * home page doesn't download the legal pages and both GHL embeds before
//  * seeing anything.
//  */
// const Services = lazy(() => import("@/pages/Services.jsx"));
// /* The blog: an index and one page per post. PostPage reads its own slug from
//    the route rather than taking a prop, so one lazy import serves every
//    /blog/:slug - adding a post is a data change, not a routing change. */
// const Blog = lazy(() => import("@/pages/Blog.jsx"));
// const BlogPost = lazy(() => import("@/pages/BlogPost.jsx"));
// const ServiceAiAgentsChatbots = lazy(() => import("@/pages/ServiceAiAgentsChatbots.jsx"));
// const ServiceWorkflowAutomation = lazy(() => import("@/pages/ServiceWorkflowAutomation.jsx"));
// const ServiceFunnelBuilds = lazy(() => import("@/pages/ServiceFunnelBuilds.jsx"));
// const ServiceGhlSubaccounts = lazy(() => import("@/pages/ServiceGhlSubaccounts.jsx"));
// const ServiceSocialMediaMarketing = lazy(() => import("@/pages/ServiceSocialMediaMarketing.jsx"));
// const ServiceEmailSmsCampaigns = lazy(() => import("@/pages/ServiceEmailSmsCampaigns.jsx"));
// const ServiceReportingDashboards = lazy(() => import("@/pages/ServiceReportingDashboards.jsx"));
// const ServiceCrmSubaccountSetup = lazy(() => import("@/pages/ServiceCrmSubaccountSetup.jsx"));
// const ServiceWhiteLabel = lazy(() => import("@/pages/ServiceWhiteLabel.jsx"));
// const ServiceWhiteLabelSupport = lazy(() => import("@/pages/ServiceWhiteLabelSupport.jsx"));
// const Pricing = lazy(() => import("@/pages/Pricing.jsx"));
// const Work = lazy(() => import("@/pages/Work.jsx"));
// const WorkDetail = lazy(() => import("@/pages/WorkDetail.jsx"));
// const Industries = lazy(() => import("@/pages/Industries.jsx"));
// const About = lazy(() => import("@/pages/About.jsx"));
// const Contact = lazy(() => import("@/pages/Contact.jsx"));
// const Book = lazy(() => import("@/pages/Book.jsx"));
// const Privacy = lazy(() => import("@/pages/Privacy.jsx"));
// const Terms = lazy(() => import("@/pages/Terms.jsx"));
// /* Not linked from anywhere in the public site (no nav item, no button, no
//    footer entry) - reached only by whoever is given the URL directly. See
//    the comment atop Onboarding.jsx for why. */
// const Onboarding = lazy(() => import("@/pages/Onboarding.jsx"));
// const ServiceComingSoon = lazy(() => import("@/pages/ServiceComingSoon.jsx"));
// const NotFound = lazy(() => import("@/pages/NotFound.jsx"));

// /**
//  * Deliberately minimal: routes resolve in a few ms from the same origin,
//  * and a spinner that flashes for 30ms reads as a glitch. The min-height
//  * keeps the header/footer from collapsing together during the swap.
//  */
// function RouteFallback() {
//   return <div style={{ minHeight: "60vh" }} aria-busy="true" aria-live="polite" />;
// }

// export default function App() {
//   useScrollRestoration();

//   return (
//     <Suspense fallback={<RouteFallback />}>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/services" element={<Services />} />
//         {/* A real slug ranks above the :slug catch-all below regardless of
//             declaration order - see that route's own comment. */}
//         <Route path="/services/ai-agents-chatbots" element={<ServiceAiAgentsChatbots />} />
//         <Route path="/services/workflow-automation" element={<ServiceWorkflowAutomation />} />
//         <Route path="/services/funnel-design-builds" element={<ServiceFunnelBuilds />} />
//         {/* <Route path="/services/gohighlevel-sub-accounts" element={<ServiceGhlSubaccounts />} /> */}
//         <Route path="/services/social-media-marketing" element={<ServiceSocialMediaMarketing />} />
//         <Route path="/services/email-sms-campaigns" element={<ServiceEmailSmsCampaigns />} />
//         <Route path="/services/reporting-dashboards" element={<ServiceReportingDashboards />} />
//         <Route path="/services/crm-sub-account-setup" element={<ServiceCrmSubaccountSetup />} />
//         <Route path="/services/white-label-support" element={<ServiceWhiteLabelSupport />} />
//         <Route path="/pricing" element={<Pricing />} />
//         {/* Static route above the dynamic one, same reasoning as every
//             other real-slug-above-:slug-catch-all route in this file. */}
//         <Route path="/work" element={<Work />} />
//         <Route path="/work/:slug" element={<WorkDetail />} />
//         {/* Static route above the dynamic one, the same reason the service
//             pages sit above their :slug catch-all. React Router ranks a
//             literal path higher anyway, but the order here makes it obvious
//             that /blog is a page and /blog/:slug is the article. */}
//         <Route path="/blog" element={<Blog />} />
//         <Route path="/blog/:slug" element={<BlogPost />} />
//         <Route path="/industries" element={<Industries />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/book" element={<Book />} />
//         <Route path="/privacy" element={<Privacy />} />
//         <Route path="/terms" element={<Terms />} />
//         <Route path="/onboarding" element={<Onboarding />} />
//         {/* Every service link in the nav and on the home page resolves
//             here until that specific service gets its own real page - see
//             the comment on ServiceComingSoon for why this exists instead
//             of every service quietly redirecting to the same page. Give a
//             specific slug its own route ABOVE this one later (e.g.
//             "/services/ai-agents-chatbots") and it takes over automatically -
//             React Router ranks a static path higher than a dynamic :slug
//             at the same position regardless of declaration order. */}
//         <Route path="/services/:slug" element={<ServiceComingSoon />} />
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </Suspense>
//   );
// }


import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import useScrollRestoration from "@/hooks/useScrollRestoration";
import Home from "@/pages/Home.jsx";

// true = show only the maintenance warning, false = normal site
const IS_UNDER_MAINTENANCE = true;
// Shown on the error page for emergencies
const CONTACT_EMAIL = "admin@ghlevelup.com";

// Which error screen to show: "503", "500" or "404"
const ERROR_CODE = "503";

const ERRORS = {
  503: {
    title: "Service Temporarily Unavailable",
    text: "The server is temporarily unable to service your request. Please try again later.",
  },
  500: {
    title: "Internal Server Error",
    text: "The server encountered an error and could not complete your request.",
  },
  404: {
    title: "Not Found",
    text: "The requested page was not found on this server.",
  },
};

/**
 * Home is imported eagerly - it's the landing page and the most common
 * entry point, so code-splitting it would only add a round trip before
 * first paint. Every other route is lazy, so a visitor who lands on the
 * home page doesn't download the legal pages and both GHL embeds before
 * seeing anything.
 */
const Services = lazy(() => import("@/pages/Services.jsx"));
/* The blog: an index and one page per post. PostPage reads its own slug from
   the route rather than taking a prop, so one lazy import serves every
   /blog/:slug - adding a post is a data change, not a routing change. */
const Blog = lazy(() => import("@/pages/Blog.jsx"));
const BlogPost = lazy(() => import("@/pages/BlogPost.jsx"));
const ServiceAiAgentsChatbots = lazy(() => import("@/pages/ServiceAiAgentsChatbots.jsx"));
const ServiceWorkflowAutomation = lazy(() => import("@/pages/ServiceWorkflowAutomation.jsx"));
const ServiceFunnelBuilds = lazy(() => import("@/pages/ServiceFunnelBuilds.jsx"));
// Unused while its route below is commented out
// const ServiceGhlSubaccounts = lazy(() => import("@/pages/ServiceGhlSubaccounts.jsx"));
const ServiceSocialMediaMarketing = lazy(() => import("@/pages/ServiceSocialMediaMarketing.jsx"));
const ServiceEmailSmsCampaigns = lazy(() => import("@/pages/ServiceEmailSmsCampaigns.jsx"));
const ServiceReportingDashboards = lazy(() => import("@/pages/ServiceReportingDashboards.jsx"));
const ServiceCrmSubaccountSetup = lazy(() => import("@/pages/ServiceCrmSubaccountSetup.jsx"));
const ServiceWhiteLabelSupport = lazy(() => import("@/pages/ServiceWhiteLabelSupport.jsx"));
const Pricing = lazy(() => import("@/pages/Pricing.jsx"));
const Work = lazy(() => import("@/pages/Work.jsx"));
const WorkDetail = lazy(() => import("@/pages/WorkDetail.jsx"));
const Industries = lazy(() => import("@/pages/Industries.jsx"));
const About = lazy(() => import("@/pages/About.jsx"));
const Contact = lazy(() => import("@/pages/Contact.jsx"));
const Book = lazy(() => import("@/pages/Book.jsx"));
const Privacy = lazy(() => import("@/pages/Privacy.jsx"));
const Terms = lazy(() => import("@/pages/Terms.jsx"));
/* Not linked from anywhere in the public site (no nav item, no button, no
   footer entry) - reached only by whoever is given the URL directly. See
   the comment atop Onboarding.jsx for why. */
const Onboarding = lazy(() => import("@/pages/Onboarding.jsx"));
const ServiceComingSoon = lazy(() => import("@/pages/ServiceComingSoon.jsx"));
const NotFound = lazy(() => import("@/pages/NotFound.jsx"));

/**
 * Plain server-style error page. It sits above everything, so no header,
 * footer or page content is visible.
 */
function Maintenance() {
  const heading = `${ERROR_CODE} ${ERRORS[ERROR_CODE].title}`;

  // Show the error in the browser tab too
  useEffect(() => {
    document.title = heading;
  }, [heading]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        overflowY: "auto",
        padding: "16px",
        background: "#fff",
        color: "#000",
        textAlign: "center",
        fontFamily: '"Times New Roman", Times, serif',
      }}
    >
      <h1 style={{ margin: "20px 0", fontSize: "2em", fontWeight: 700, color: "#000" }}>
        {heading}
      </h1>
      <hr style={{ border: 0, borderTop: "1px solid #ccc" }} />
      <p>
        {ERRORS[ERROR_CODE].text}
      </p>
      <p>
        For emergencies, contact{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#00e", textDecoration: "underline" }}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}

/**
 * Deliberately minimal: routes resolve in a few ms from the same origin,
 * and a spinner that flashes for 30ms reads as a glitch. The min-height
 * keeps the header/footer from collapsing together during the swap.
 */
function RouteFallback() {
  return <div style={{ minHeight: "60vh" }} aria-busy="true" aria-live="polite" />;
}

export default function App() {
  useScrollRestoration();

  if (IS_UNDER_MAINTENANCE) return <Maintenance />;

  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        {/* A real slug ranks above the :slug catch-all below regardless of
            declaration order - see that route's own comment. */}
        <Route path="/services/ai-agents-chatbots" element={<ServiceAiAgentsChatbots />} />
        <Route path="/services/workflow-automation" element={<ServiceWorkflowAutomation />} />
        <Route path="/services/funnel-design-builds" element={<ServiceFunnelBuilds />} />
        {/* <Route path="/services/gohighlevel-sub-accounts" element={<ServiceGhlSubaccounts />} /> */}
        <Route path="/services/social-media-marketing" element={<ServiceSocialMediaMarketing />} />
        <Route path="/services/email-sms-campaigns" element={<ServiceEmailSmsCampaigns />} />
        <Route path="/services/reporting-dashboards" element={<ServiceReportingDashboards />} />
        <Route path="/services/crm-sub-account-setup" element={<ServiceCrmSubaccountSetup />} />
        <Route path="/services/white-label-support" element={<ServiceWhiteLabelSupport />} />
        <Route path="/pricing" element={<Pricing />} />
        {/* Static route above the dynamic one, same reasoning as every
            other real-slug-above-:slug-catch-all route in this file. */}
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<WorkDetail />} />
        {/* Static route above the dynamic one, the same reason the service
            pages sit above their :slug catch-all. React Router ranks a
            literal path higher anyway, but the order here makes it obvious
            that /blog is a page and /blog/:slug is the article. */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={<Book />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/onboarding" element={<Onboarding />} />
        {/* Every service link in the nav and on the home page resolves
            here until that specific service gets its own real page - see
            the comment on ServiceComingSoon for why this exists instead
            of every service quietly redirecting to the same page. Give a
            specific slug its own route ABOVE this one later (e.g.
            "/services/ai-agents-chatbots") and it takes over automatically -
            React Router ranks a static path higher than a dynamic :slug
            at the same position regardless of declaration order. */}
        <Route path="/services/:slug" element={<ServiceComingSoon />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
