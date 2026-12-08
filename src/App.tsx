import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Consultation from "./pages/Consultation";
import Intake from "./pages/Intake";
import TherapySupplies from "./pages/TherapySupplies";
import SensorySeeker from "./pages/SensorySeeker";
import ThankYou from "./pages/ThankYou";
import Choose from "./pages/Choose";
import NotFound from "./pages/NotFound";
import { CartProvider } from "./contexts/CartContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SensorySeeker />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/choose" element={<Choose />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/intake" element={<Intake />} />
            <Route path="/lindseys-favorites" element={<TherapySupplies />} />
            {/* Redirect all store/assessment routes to coming soon */}
            <Route path="/products" element={<Navigate to="/" replace />} />
            <Route path="/checkout" element={<Navigate to="/" replace />} />
            <Route path="/upsell" element={<Navigate to="/" replace />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
