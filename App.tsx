import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import AppLayout from "./components/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import GenerateKeys from "./pages/GenerateKeys";
import MyKeys from "./pages/MyKeys";
import Profile from "./pages/Profile";
import AdminUsers from "./pages/AdminUsers";
import AdminKeys from "./pages/AdminKeys";
import NotFound from "./pages/NotFound";

// Pages that don't need the app layout
const PUBLIC_ROUTES = ["/login"];

function Router() {
  const [location] = useLocation();
  const isPublic = PUBLIC_ROUTES.some((r) => location.startsWith(r));

  if (isPublic) {
    return (
      <Switch>
        <Route path="/login" component={Login} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/keys/generate" component={GenerateKeys} />
        <Route path="/keys" component={MyKeys} />
        <Route path="/profile" component={Profile} />
        <Route path="/admin/users" component={AdminUsers} />
        <Route path="/admin/keys" component={AdminKeys} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster richColors position="top-right" />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
