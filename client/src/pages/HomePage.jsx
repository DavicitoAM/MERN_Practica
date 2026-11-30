import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KeyRound, ArrowRight } from 'lucide-react';
import CreateRoundForm from '../components/CreateRoundForm';
import ActiveRoundsList from '../components/ActiveRoundsList';
import { getActiveRounds } from '../services/api';
import './HomePage.css';

function HomePage() {
  const [rounds, setRounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joinCode, setJoinCode] = useState('');
  const navigate = useNavigate();

  const fetchRounds = async () => {
    try {
      const data = await getActiveRounds();
      setRounds(data);
    } catch (err) {
      console.error('Error cargando rondas:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRounds();
  }, []);

  const handleJoin = (e) => {
    e.preventDefault();
    if (joinCode.trim()) {
      navigate(`/round/${joinCode.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="home-page">
      {/* Barra superior intuitiva para unirse rapido con un codigo */}
      <motion.section
        className="quick-join-bar"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="quick-join-info">
          <div className="quick-join-icon">
            <KeyRound size={20} />
          </div>
          <div>
            <h2>Tienes un codigo de ronda?</h2>
            <p>Ingresalo para sumar tu bebida al pedido del equipo</p>
          </div>
        </div>

        <form onSubmit={handleJoin} className="quick-join-form">
          <input
            type="text"
            placeholder="EJ: ABC123"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            maxLength={6}
            aria-label="Codigo de ronda"
          />
          <motion.button
            type="submit"
            className="btn btn-primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Unirme</span>
            <ArrowRight size={16} />
          </motion.button>
        </form>
      </motion.section>

      {/* Grilla principal: Crear Ronda + Rondas Activas */}
      <div className="home-grid">
        <div className="home-col">
          <CreateRoundForm onRoundCreated={fetchRounds} />
        </div>
        <div className="home-col">
          <ActiveRoundsList rounds={rounds} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
