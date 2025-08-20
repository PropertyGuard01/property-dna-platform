import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Properties from "@/pages/properties";
import Vault from "@/pages/vault";
import Policies from "@/pages/policies";
import Vendors from "@/pages/vendors";
import Maintenance from "@/pages/maintenance";
import Reports from "@/pages/reports";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import PropertyForm from "@/pages/property-form";
import PropertyDashboard from "@/pages/property-dashboard";
import LandingPage from "@/pages/marketing/landing";
import AppLayout from "@/components/layout/app-layout";

function AppRouter() {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">Loading...</div>
    </div>;
  }
  
  return (
    <Switch>
      {/* Public marketing pages */}
      <Route path="/" component={LandingPage} />
      <Route path="/signup" component={SignupPage} />
      <Route path="/login">
        {user ? <Dashboard /> : <LoginPage />}
      </Route>
      
      {/* Protected application routes */}
      <Route path="/app">
        {user ? (
          <AppLayout>
            <Switch>
              <Route path="/app" component={Dashboard} />
              <Route path="/app/dashboard" component={Dashboard} />
              <Route path="/app/properties" component={Properties} />
              <Route path="/app/vault" component={Vault} />
              <Route path="/app/policies" component={Policies} />
              <Route path="/app/vendors" component={Vendors} />
              <Route path="/app/maintenance" component={Maintenance} />
              <Route path="/app/reports" component={Reports} />
              <Route component={NotFound} />
            </Switch>
          </AppLayout>
        ) : (
          <LoginPage />
        )}
      </Route>
      
      {/* Individual user property routes */}
      <Route path="/properties/new">
        {user ? <PropertyForm /> : <LoginPage />}
      </Route>
      <Route path="/properties/:id">
        {user ? <PropertyDashboard /> : <LoginPage />}
      </Route>
      
      {/* Legacy dashboard routes - redirect to /app */}
      <Route path="/dashboard">
        {user ? <Dashboard /> : <LoginPage />}
      </Route>
      <Route path="/properties">
        {user ? <Properties /> : <LoginPage />}
      </Route>
      <Route path="/vault">
        {user ? <Vault /> : <LoginPage />}
      </Route>
      <Route path="/policies">
        {user ? <Policies /> : <LoginPage />}
      </Route>
      <Route path="/vendors">
        {user ? <Vendors /> : <LoginPage />}
      </Route>
      <Route path="/maintenance">
        {user ? <Maintenance /> : <LoginPage />}
      </Route>
      <Route path="/reports">
        {user ? <Reports /> : <LoginPage />}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <AppRouter />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
