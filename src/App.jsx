import { useEffect } from "react";
import { Routes, Route, Navigate, Outlet, Link, useLocation, useParams } from "react-router-dom";
import Arc from "./pages/Arc.jsx";
import About from "./pages/About.jsx";
import Resume from "./pages/Resume.jsx";
import NotFound from "./pages/NotFound.jsx";
import { getProject } from "./data/projects/index.js";
import { ArrowLeft } from "./arc/icons.jsx";
import "./arc/arc.css";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: "smooth" }); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// The written pages (About, the résumé page, not-found) share the home page's
// dark look: one column on black, and a pill that leads back to the projects.
function Page({ children }) {
  useEffect(() => {
    document.documentElement.classList.add("dark-on");
    return () => document.documentElement.classList.remove("dark-on");
  }, []);
  return (
    <div className="dark-page">
      <ScrollToTop />
      <Link to="/" className="sheet-back"><ArrowLeft size={16} /> All projects</Link>
      <main>{children ?? <Outlet />}</main>
    </div>
  );
}

// `/` is the ribbon; `/offerloop` is the ribbon with that project open on it.
function Home() {
  const { projectId } = useParams();
  if (projectId && !getProject(projectId)) return <Page><NotFound /></Page>;
  return <Arc />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Page />}>
        <Route path="/about" element={<About />} />
        <Route path="/resume" element={<Resume />} />
      </Route>
      <Route path="/projects" element={<Navigate to="/" replace />} />
      <Route path="/:projectId?" element={<Home />} />
      <Route path="*" element={<Page><NotFound /></Page>} />
    </Routes>
  );
}
