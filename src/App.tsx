import { Route, Switch } from "wouter";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { PortfolioDetail } from "./components/PortfolioDetail";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen">
          <Navigation />
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/portfolio/:id" component={PortfolioDetail} />
          </Switch>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}