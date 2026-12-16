import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

// Shared page shell: every route renders inside <Outlet />
export default function Layout() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="container main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
