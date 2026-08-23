import { Routes, Route } from "react-router-dom";
import { Header } from "./components/layout/header";
import { Footer } from "./components/layout/footer";
import { ThemeToggle } from "./components/layout/theme-toggle";
import { HomePage } from "./pages/HomePage";
import { IpcPage } from "./pages/IpcPage";
import { BnsPage } from "./pages/BnsPage";
import { IpcSectionPage } from "./pages/IpcSectionPage";
import { BnsSectionPage } from "./pages/BnsSectionPage";
import { CategoriesPage } from "./pages/CategoriesPage";
import { CategoryDetailPage } from "./pages/CategoryDetailPage";
import { ComparePage } from "./pages/ComparePage";
import { SearchPage } from "./pages/SearchPage";
import { AboutPage } from "./pages/AboutPage";
import { SourcesPage } from "./pages/SourcesPage";
import { DisclaimerPage } from "./pages/DisclaimerPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ipc" element={<IpcPage />} />
          <Route path="/bns" element={<BnsPage />} />
          <Route path="/ipc/section/:number" element={<IpcSectionPage />} />
          <Route path="/bns/section/:number" element={<BnsSectionPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryDetailPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
}
