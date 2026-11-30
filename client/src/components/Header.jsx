import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Coffee } from 'lucide-react';
import logoImg from '../assets/logo.jpg';
import './Header.css';

function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <motion.header
      className="header"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="header-inner">
        <Link to="/" className="header-brand">
          <motion.div
            className="header-logo-wrap"
            whileHover={{ rotate: -4, scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 350, damping: 18 }}
          >
            <img src={logoImg} alt="La Cafe" className="header-logo" />
          </motion.div>
          <div className="header-text">
            <h1 className="header-title">
              <span className="brand-la">La</span>{' '}
              <span className="brand-cafe">Cafe</span>
            </h1>
            <p className="header-subtitle">Pedidos de oficina sin caos</p>
          </div>
        </Link>

        <div className="header-actions">
          {!isHome ? (
            <Link to="/" className="btn btn-outline header-home-btn">
              <Home size={16} />
              <span>Inicio</span>
            </Link>
          ) : (
            <div className="header-pill">
              <Coffee size={15} />
              <span>Rondas en vivo</span>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}

export default Header;
