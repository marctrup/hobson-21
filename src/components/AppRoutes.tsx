import React, { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { HuggingFaceCacheManager } from "@/components/HuggingFaceCacheManager";
const Homepage = lazy(() => import("./Homepage").then((m) => ({ default: m.Homepage })));
import { PublicLayout } from "./PublicLayout";
const Pricing = lazy(() => import("../pages/Pricing"));

// Lazy load secondary routes to keep initial navigation responsive
const LandingPageA = lazy(() => import("../pages/LandingPageA"));
const LandingPageB = lazy(() => import("../pages/LandingPageB"));
const LandingPageC = lazy(() => import("../pages/LandingPageC"));
const EmailPreview = lazy(() => import("../pages/EmailPreview"));

const Auth = lazy(() => import("../pages/Auth"));
const NotFound = lazy(() => import("../pages/NotFound"));

const ContactUs = lazy(() => import("../pages/ContactUs"));

const Blog = lazy(() => import("../pages/Blog"));
const BlogPost = lazy(() => import("../pages/BlogPost"));
const BlogManagement = lazy(() => import("../pages/admin/BlogManagement"));
const BlogEditor = lazy(() => import("../pages/admin/BlogEditor"));
const PrivacyPolicy = lazy(() => import("../pages/PrivacyPolicy"));
const DataProtection = lazy(() => import("../pages/DataProtection"));
const BreachProtocol = lazy(() => import("../pages/BreachProtocol"));
const RefundPolicy = lazy(() => import("../pages/RefundPolicy"));
const Learn = lazy(() => import("../pages/Learn"));
const LearnGuides = lazy(() => import("../pages/LearnGuides"));
const LearningGuide = lazy(() => import("../pages/LearningGuide"));
const LearnFaq = lazy(() => import("../pages/LearnFaq"));
const LearnGlossary = lazy(() => import("../pages/LearnGlossary"));
const LearnTutorials = lazy(() => import("../pages/LearnTutorials"));
const CaseStudies = lazy(() => import("../pages/CaseStudies"));
const CaseStudyNewLetting = lazy(() => import("../pages/CaseStudyNewLetting"));

const Status = lazy(() => import("../pages/Status"));
const Announcements = lazy(() => import("../pages/Announcements"));
const AnnouncementPost = lazy(() => import("../pages/AnnouncementPost"));
const FeatureRequests = lazy(() => import("../pages/FeatureRequests"));

const Admin = lazy(() => import("../pages/Admin"));
const FaqManagement = lazy(() => import("../pages/admin/FaqManagement"));
const GlossaryManagement = lazy(() => import("../pages/admin/GlossaryManagement"));
const InvestmentPassword = lazy(() => import("../pages/admin/InvestmentPassword"));
const InvestmentOpportunity = lazy(() => import("../pages/InvestmentOpportunity"));
const Prototype = lazy(() => import("../pages/Prototype"));
const PrototypeUnit = lazy(() => import("../pages/PrototypeUnit"));
const PrototypeDocuments = lazy(() => import("../pages/PrototypeDocuments"));
const PrototypeContacts = lazy(() => import("../pages/PrototypeContacts"));
const PrototypeCompliance = lazy(() => import("../pages/PrototypeCompliance"));
const PrototypeSecurity = lazy(() => import("../pages/PrototypeSecurity"));
const PrototypeNotes = lazy(() => import("../pages/PrototypeNotes"));
const PrototypeStatus = lazy(() => import("../pages/PrototypeStatus"));
const PrototypeResponsibilities = lazy(() => import("../pages/PrototypeResponsibilities"));
const PrototypePortfolioPapers = lazy(() => import("../pages/PrototypePortfolioPapers"));
const PrototypeDescription = lazy(() => import("../pages/PrototypeDescription"));
const PrototypeDescriptionUnitGroup = lazy(() => import("../pages/PrototypeDescriptionUnitGroup"));
const PrototypeDescriptionPortfolio = lazy(() => import("../pages/PrototypeDescriptionPortfolio"));
const PrototypeMarketing = lazy(() => import("../pages/PrototypeMarketing"));
const PrototypeBackOffice = lazy(() => import("../pages/PrototypeBackOffice"));
const PrototypeGate = lazy(() =>
  import("../components/prototype/PrototypeGate").then((m) => ({ default: m.PrototypeGate }))
);



const MeetTheFounder = lazy(() => import("../pages/MeetTheFounder"));
const Press = lazy(() => import("../pages/Press"));
const LeaseManagementSoftware = lazy(() => import("../pages/LeaseManagementSoftware"));
const PropertyManagementSoftware = lazy(() => import("../pages/PropertyManagementSoftware"));
const PropertyPortfolioSoftware = lazy(() => import("../pages/PropertyPortfolioSoftware"));
const PropertyGuide = lazy(() => import("../pages/PropertyGuide"));
const AILeaseAbstraction = lazy(() => import("../pages/AILeaseAbstraction"));


// CRM
const CrmGuard = lazy(() => import("./crm/CrmGuard").then(m => ({ default: m.CrmGuard })));
const CrmLayout = lazy(() => import("./crm/CrmLayout").then(m => ({ default: m.CrmLayout })));
const CrmDashboard = lazy(() => import("../pages/crm/CrmDashboard"));
const CrmClients = lazy(() => import("../pages/crm/CrmClients"));
const CrmClientNew = lazy(() => import("../pages/crm/CrmClientNew"));
const CrmClientDetail = lazy(() => import("../pages/crm/CrmClientDetail"));
const CrmSettings = lazy(() => import("../pages/crm/CrmSettings"));
const CrmSettingsTeam = lazy(() => import("../pages/crm/CrmSettingsTeam"));
const CrmSettingsIntegration = lazy(() => import("../pages/crm/CrmSettingsIntegration"));
const CrmSettingsIngestFailures = lazy(() => import("../pages/crm/CrmSettingsIngestFailures"));
const CrmSettingsAuditLog = lazy(() => import("../pages/crm/CrmSettingsAuditLog"));
const CrmPipeline = lazy(() => import("../pages/crm/CrmPipeline"));
const CrmCommunications = lazy(() => import("../pages/crm/CrmCommunications"));
const CrmIssues = lazy(() => import("../pages/crm/CrmIssues"));
const CrmTasks = lazy(() => import("../pages/crm/CrmTasks"));
const CrmReports = lazy(() => import("../pages/crm/CrmReports"));
const CrmAcceptInvite = lazy(() => import("../pages/crm/CrmAcceptInvite"));

// Loading component
// Quiet loader: shows nothing for brief loads (avoids a flash on refresh);
// the spinner only appears if the page genuinely takes a while.
const PageLoader = () => {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center">
      {visible && (
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      )}
    </div>
  );
};

// Declare global dataLayer for GTM
declare global {
  interface Window {
    dataLayer: any[];
  }
}

// GTM Page Tracker Component - MUST be inside BrowserRouter context
const GTMPageTracker = () => {
  const location = useLocation();

  useEffect(() => {
    // Initialize dataLayer if it doesn't exist
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      
      // Push page view event to GTM
      window.dataLayer.push({
        event: 'page_view',
        page_path: location.pathname + location.search,
        page_title: document.title,
      });
    }
  }, [location]);

  return null;
};

// Component that uses router hooks - must be inside BrowserRouter
const AppContent = () => {
  return (
    <>
      <GTMPageTracker />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Check if we're on pilot subdomain */}
          {window.location.hostname === 'pilot.hobsonschoice.ai' ? (
            <>
              <Route path="/" element={<LandingPageA />} />
              <Route path="/landing-a" element={<LandingPageA />} />
              <Route path="/landing-b" element={<LandingPageB />} />
              <Route path="/landing-c" element={<LandingPageC />} />
              <Route path="/email-1" element={<EmailPreview />} />
              <Route path="*" element={<LandingPageA />} />
            </>
          ) : (
            <>
              {/* Main website routes */}
              <Route path="/" element={<Homepage />} />
              <Route element={<PublicLayout />}>
                <Route path="/property-management-software" element={<PropertyManagementSoftware />} />
                <Route path="/property-portfolio-software" element={<PropertyPortfolioSoftware />} />
                <Route path="/lease-management-software" element={<LeaseManagementSoftware />} />
                <Route path="/ai-lease-abstraction" element={<AILeaseAbstraction />} />

                <Route path="/pricing" element={<Pricing />} />
                <Route path="/founder" element={<MeetTheFounder />} />
                <Route path="/press" element={<Press />} />
                <Route path="/web-summit" element={<Navigate to="/" replace />} />
                <Route path="/meet-the-founder" element={<Navigate to="/founder" replace />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/prototype-marketing" element={<PrototypeMarketing />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/data-protection" element={<DataProtection />} />
                <Route path="/breach-protocol" element={<BreachProtocol />} />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/guides" element={<LearnGuides />} />
                <Route path="/learn/guides/:slug" element={<LearningGuide />} />
                <Route path="/learn/what-is-lease-management-software" element={<PropertyGuide slug="what-is-lease-management-software" />} />
                <Route path="/learn/how-much-does-property-management-software-cost" element={<PropertyGuide slug="how-much-does-property-management-software-cost" />} />
                <Route path="/learn/best-property-management-software-uk" element={<PropertyGuide slug="best-property-management-software-uk" />} />
                <Route path="/learn/faq" element={<LearnFaq />} />
                <Route path="/learn/glossary" element={<LearnGlossary />} />
                <Route path="/learn/tutorials" element={<LearnTutorials />} />
                <Route path="/learn/case-studies" element={<CaseStudies />} />
                <Route path="/learn/case-studies/new-letting-less-administration" element={<CaseStudyNewLetting />} />
                <Route path="/learn/*" element={<Navigate to="/learn" replace />} />

                <Route path="/status" element={<Status />} />
                <Route path="/announcements" element={<Announcements />} />
                <Route path="/announcement/:slug" element={<AnnouncementPost />} />
                <Route path="/feature-requests" element={<FeatureRequests />} />
              </Route>

              {/* Legacy address still held in search indexes — send it home, never 404 */}
              <Route path="/usehobson" element={<Navigate to="/" replace />} />
              <Route path="/in-practice" element={<Navigate to="/" replace />} />
              <Route path="/investment-opportunity" element={<InvestmentOpportunity />} />
              <Route path="/investor-summary" element={<Navigate to="/investment-opportunity" replace />} />
              <Route
                path="/prototype-work"
                element={
                  <PrototypeGate>
                    <Prototype />
                  </PrototypeGate>
                }
              />
              <Route
                path="/prototype-unit"
                element={
                  <PrototypeGate scope="unit">
                    <PrototypeUnit />
                  </PrototypeGate>
                }
              />
              <Route
                path="/prototype-documents"
                element={
                  <PrototypeGate scope="documents">
                    <PrototypeDocuments />
                  </PrototypeGate>
                }
              />
              <Route path="/prototype-contacts" element={<PrototypeGate scope="unit"><PrototypeContacts /></PrototypeGate>} />
              <Route path="/prototype-compliance" element={<PrototypeGate scope="unit"><PrototypeCompliance /></PrototypeGate>} />
              <Route path="/prototype-security" element={<PrototypeGate scope="unit"><PrototypeSecurity /></PrototypeGate>} />
              <Route path="/prototype-notes" element={<PrototypeGate scope="unit"><PrototypeNotes /></PrototypeGate>} />
              <Route path="/prototype-status" element={<PrototypeGate scope="unit"><PrototypeStatus /></PrototypeGate>} />
              <Route path="/prototype-responsibilities" element={<PrototypeGate scope="unit"><PrototypeResponsibilities /></PrototypeGate>} />
              <Route path="/prototype-portfolio-papers" element={<PrototypeGate scope="unit"><PrototypePortfolioPapers /></PrototypeGate>} />
              <Route path="/prototype-description" element={<PrototypeGate scope="unit"><PrototypeDescription /></PrototypeGate>} />
              <Route path="/prototype-descriptionunitgroup" element={<PrototypeGate scope="unit"><PrototypeDescriptionUnitGroup /></PrototypeGate>} />
              <Route path="/prototype-descriptionportfolio" element={<PrototypeGate scope="unit"><PrototypeDescriptionPortfolio /></PrototypeGate>} />
              <Route path="/prototype-agents" element={<Navigate to="/prototype-responsibilities" replace />} />
              <Route path="/prototype-back-office" element={<PrototypeGate scope="backoffice"><PrototypeBackOffice /></PrototypeGate>} />
              {/* Old prototype address — redirect, never 404 */}
              <Route path="/prototype" element={<Navigate to="/prototype-work" replace />} />

              
              <Route path="/auth" element={<Auth />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/faq-management" element={<FaqManagement />} />
              <Route path="/admin/glossary-management" element={<GlossaryManagement />} />
              <Route path="/admin/investment-password" element={<InvestmentPassword />} />
              <Route path="/admin/blog" element={<BlogManagement />} />
              <Route path="/admin/blog/new" element={<BlogEditor />} />
              <Route path="/admin/blog/edit/:id" element={<BlogEditor />} />

              {/* CRM accept-invite is public (auth handled inside the page) */}
              <Route path="/crm/accept-invite" element={<CrmAcceptInvite />} />

              {/* CRM */}
              <Route path="/crm" element={<CrmGuard><CrmLayout /></CrmGuard>}>
                <Route index element={<CrmDashboard />} />
                <Route path="clients" element={<CrmClients />} />
                <Route path="clients/new" element={<CrmClientNew />} />
                <Route path="clients/:id" element={<CrmClientDetail />} />
                <Route path="pipeline" element={<CrmPipeline />} />
                <Route path="communications" element={<CrmCommunications />} />
                <Route path="issues" element={<CrmIssues />} />
                <Route path="tasks" element={<CrmTasks />} />
                <Route path="reports" element={<CrmReports />} />
                <Route path="settings" element={<CrmSettings />} />
                <Route path="settings/team" element={<CrmSettingsTeam />} />
                <Route path="settings/integration" element={<CrmSettingsIntegration />} />
                <Route path="settings/ingest-failures" element={<CrmSettingsIngestFailures />} />
                <Route path="settings/audit-log" element={<CrmSettingsAuditLog />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </>
          )}
        </Routes>
      </Suspense>
    </>
  );
};

export const AppRoutes = () => {
  return (
    <ErrorBoundary>
      <HuggingFaceCacheManager />
      {/* Skip Navigation Links for Accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <AppContent />
    </ErrorBoundary>
  );
};
