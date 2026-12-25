import { useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import About from './pages/About';
import Changelog from './pages/Changelog';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectDetail from './pages/ProjectDetail';
import ProjectIndex from './pages/ProjectIndex';

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return <>
    <ScrollToTop />
    <Routes><Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="home" element={<Navigate to="/" replace />} />
      <Route path="projects" element={<ProjectIndex />} />
      <Route path="projects/:slug" element={<ProjectDetail />} />
      <Route path="changelog" element={<Changelog />} />
      <Route path="logs" element={<Navigate to="/changelog" replace />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes>
  </>;
}


