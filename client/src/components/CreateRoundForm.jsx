import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, User, MapPin, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { createRound } from '../services/api';
import './CreateRoundForm.css';

const QUICK_PLACES = ['Starbucks', 'Punta del Cielo', 'Cielito Querido', 'Cafeteria local'];

function CreateRoundForm({ onRoundCreated }) {
  const [creatorName, setCreatorName] = useState('');
  const [place, setPlace] = useState('');
  const [loading, setLoading] = useState(false);
  const [createdCode, setCreatedCode] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!creatorName.trim() || !place.trim()) return;

    setLoading(true);
    try {
      const round = await createRound(creatorName.trim(), place.trim());
      setCreatedCode(round.code);
      setCreatorName('');
      setPlace('');
      setCopied(false);
      if (onRoundCreated) onRoundCreated();
    } catch (err) {
      console.error('Error creando ronda:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (!createdCode) return;
    navigator.clipboard.writeText(createdCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      className="create-round-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="card-header">
        <div className="card-icon-badge orange">
          <PlusCircle size={20} />
        </div>
        <div>
          <h2>Abrir nueva ronda</h2>
          <p className="card-subtitle">Avisa a la oficina que vas por cafe</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="create-round-form">
        <div className="form-group">
          <label htmlFor="creatorName">
            <User size={14} />
            <span>Tu nombre</span>
          </label>
          <input
            id="creatorName"
            type="text"
            placeholder="Ej: Juan"
            value={creatorName}
            onChange={(e) => setCreatorName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="place">
            <MapPin size={14} />
            <span>A donde vas?</span>
          </label>
          <input
            id="place"
            type="text"
            placeholder="Ej: Starbucks, Cafe de la esquina"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            required
          />
          <div className="quick-chips">
            {QUICK_PLACES.map((item) => (
              <motion.button
                key={item}
                type="button"
                className={`chip ${place === item ? 'active' : ''}`}
                onClick={() => setPlace(item)}
                whileTap={{ scale: 0.94 }}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          className="btn btn-primary submit-round-btn"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          <Sparkles size={17} />
          <span>{loading ? 'Creando ronda...' : 'Abrir ronda'}</span>
        </motion.button>
      </form>

      <AnimatePresence>
        {createdCode && (
          <motion.div
            className="created-code-banner"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="banner-label">Ronda lista. Comparte este codigo:</p>
            <div className="code-row">
              <span className="code-value">{createdCode}</span>
              <motion.button
                type="button"
                className="btn btn-outline copy-btn"
                onClick={handleCopyCode}
                whileTap={{ scale: 0.95 }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </motion.button>
            </div>
            <Link to={`/round/${createdCode}`} className="btn btn-navy enter-round-btn">
              <span>Entrar a la ronda</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default CreateRoundForm;
