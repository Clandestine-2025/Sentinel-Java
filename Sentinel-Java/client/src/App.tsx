import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import Missions from "@/pages/missions";
import Profile from "@/pages/profile";
import RequestSecurity from "@/pages/request-security";
import BecomeAgent from "@/pages/become-agent";
import AgentApplication from "@/pages/agent-application";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/request-security" component={RequestSecurity} />
          <Route path="/become-agent" component={BecomeAgent} />
          <Route path="/agent-application" component={AgentApplication} />
        </>
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/missions" component={Missions} />
          <Route path="/profile" component={Profile} />
          <Route path="/request-security" component={RequestSecurity} />
          <Route path="/become-agent" component={BecomeAgent} />
          <Route path="/agent-application" component={AgentApplication} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
