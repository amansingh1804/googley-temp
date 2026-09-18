/** Googly root: Instrument-Panel Editorialism — the page controls its own carbon/bone theme shell. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import WebsiteDevelopmentPage from "./pages/WebsiteDevelopmentPage";
import AboutMePage from "./pages/AboutMePage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/website-development-management" component={WebsiteDevelopmentPage} />
      <Route path="/about" component={AboutMePage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return <ErrorBoundary><TooltipProvider><Toaster /><Router /></TooltipProvider></ErrorBoundary>;
}
