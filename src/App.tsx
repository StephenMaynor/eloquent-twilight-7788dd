import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import BoardPage from "./pages/BoardPage";
import PrincessPage from "./pages/PrincessPage";
import ConferencePage from "./pages/ConferencePage";
import EventsPage from "./pages/EventsPage";
import SponsorsPage from "./pages/SponsorsPage";
import ResourcesPage from "./pages/ResourcesPage";
import DonatePage from "./pages/DonatePage";
import ContactPage from "./pages/ContactPage";
import SubscribePage from "./pages/SubscribePage";
import FAQsPage from "./pages/FAQsPage";
import MemorialPage from "./pages/MemorialPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import VendorBoothPage from "./pages/VendorBoothPage";
import ProgramAdPage from "./pages/ProgramAdPage";

import PageantRegistrationPage from "./pages/PageantRegistrationPage";
import ConferenceTicketsPage from "./pages/ConferenceTicketsPage";
import RegistrationConfirmation from "./pages/RegistrationConfirmation";
import TermsPage from "./pages/TermsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import WebsiteNoticesPage from "./pages/WebsiteNoticesPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/board" element={<BoardPage />} />
            <Route path="/princess" element={<PrincessPage />} />
            <Route path="/conference" element={<ConferencePage />} />
            <Route path="/conference/vendor-booth" element={<VendorBoothPage />} />
            <Route path="/conference/vendor-booth/confirmation" element={<RegistrationConfirmation />} />
            <Route path="/conference/program-ad" element={<ProgramAdPage />} />
            <Route path="/conference/program-ad/confirmation" element={<RegistrationConfirmation />} />
            
            <Route path="/conference/pageant" element={<PageantRegistrationPage />} />
            <Route path="/conference/tickets" element={<ConferenceTicketsPage />} />
            <Route path="/conference/tickets/confirmation" element={<RegistrationConfirmation />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/subscribe" element={<SubscribePage />} />
            <Route path="/faqs" element={<FAQsPage />} />
            <Route path="/memorial" element={<MemorialPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/notices" element={<WebsiteNoticesPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
