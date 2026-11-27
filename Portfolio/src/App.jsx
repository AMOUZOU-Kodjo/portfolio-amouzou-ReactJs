import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const Cv = lazy(() => import("./pages/Cv"));
const Blog = lazy(() => import("./pages/Blog"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function PageWrapper({ children }) {
  return <div className="page-enter">{children}</div>;
}

function PageLoader() {
  return (
    <div className="flex justify-center py-20" role="status" aria-label="Chargement de la page">
      <span className="loading loading-spinner loading-lg text-primary" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="projects" element={<PageWrapper><Projects /></PageWrapper>} />
            <Route path="contact" element={<PageWrapper><Contact /></PageWrapper>} />
            <Route path="cv" element={<PageWrapper><Cv /></PageWrapper>} />
            <Route path="blog" element={<PageWrapper><Blog /></PageWrapper>} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
