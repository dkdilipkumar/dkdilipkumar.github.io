import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";
import AboutPage from "@/pages/About";
import BrandsPage from "@/pages/Brands";
import ContactPage from "@/pages/Contact";
import ContactThanks from "@/pages/ContactThanks";
import Home from "@/pages/Home";
import IndustriesPage from "@/pages/Industries";
import InsightsPage from "@/pages/Insights";
import NotFound from "./pages/NotFound";
import PolicyPages from "@/pages/PolicyPages";
import { ProjectDetailPage, ProjectsPage } from "@/pages/Projects";
import { ServiceDetailPage, ServicesPage } from "@/pages/Services";
import StudioPage from "@/pages/Studio";

const queryClient = new QueryClient();

export const AppRoutes = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SiteLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact/thanks" element={<ContactThanks />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PolicyPages />} />
          <Route path="/terms" element={<PolicyPages />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteLayout>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
