import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useEnrolments } from '../../context/EnrolmentContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/dashboard', label: 'My Dashboard' },
  { to: '/profile', label: 'Profile' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { enrolments } = useEnrolments();
  const count = Object.keys(enrolments).length;

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__logo" onClick={() => setOpen(false)}>
          Learn<span>Hub</span>
        </NavLink>

        <button
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav aria-label="Main navigation">
          <ul id="main-menu" className={`navbar__links ${open ? 'is-open' : ''}`}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
                  {link.label}
                  {link.to === '/dashboard' && count > 0 && (
                    <span className="badge" aria-label={`${count} enrolled courses`}>
                      {count}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
