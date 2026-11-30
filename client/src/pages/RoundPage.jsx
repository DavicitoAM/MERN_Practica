import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Copy, Check, Lock, RefreshCw, MapPin, User, AlertCircle } from 'lucide-react';
import OrderForm from '../components/OrderForm';
import OrderList from '../components/OrderList';
import RoundSummary from '../components/RoundSummary';
import { getRound, closeRound, getRoundSummary } from '../services/api';
import './RoundPage.css';

function RoundPage() {
  const { code } = useParams();
  const [round, setRound] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [closing, setClosing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const fetchRound = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    try {
      const data = await getRound(code);
      if (data.error) {
        setError(data.error);
      } else {
        setRound(data);
        setError(null);

        if (data.status === 'closed') {
          const summaryData = await getRoundSummary(code);
          setSummary(summaryData);
        }
      }
    } catch (err) {
      setError('Error conectando con el servidor');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRound();
  }, [code]);

  const handleClose = async () => {
    if (!window.confirm('Seguro que quieres cerrar la ronda? Ya no se podran agregar pedidos.')) {
      return;
    }

    setClosing(true);
    try {
      await closeRound(code);
      await fetchRound();
    } catch (err) {
      console.error('Error cerrando ronda:', err);
    } finally {
      setClosing(false);
    }
  };

  const handleCopyCode = () => {
    if (!round) return;
    navigator.clipboard.writeText(round.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  if (loading) {
    return (
      <div className="round-page">
        <div className="round-skeleton-banner" />
        <div className="round-content">
          <div className="round-skeleton-box" />
          <div className="round-skeleton-box" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <motion.div
        className="round-page"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="error-card">
          <div className="error-icon">
            <AlertCircle size={32} />
          </div>
          <h2>Ronda no encontrada</h2>
          <p>
            El codigo <strong>{code.toUpperCase()}</strong> no corresponde a ninguna ronda activa o registrada.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>Volver al inicio</span>
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="round-page">
      <div className="round-top-nav">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          <span>Volver a rondas</span>
        </Link>

        {round.status === 'open' && (
          <motion.button
            type="button"
            className="btn btn-outline refresh-btn"
            onClick={() => fetchRound(true)}
            disabled={refreshing}
            whileTap={{ scale: 0.96 }}
          >
            <RefreshCw size={15} className={refreshing ? 'spin' : ''} />
            <span>{refreshing ? 'Actualizando...' : 'Actualizar'}</span>
          </motion.button>
        )}
      </div>

      {/* Banner principal de la ronda */}
      <motion.section
        className="round-hero-banner"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="round-hero-left">
          <div className="round-badges-row">
            <span className={`status-pill ${round.status}`}>
              {round.status === 'open' && <span className="status-dot" />}
              <span>{round.status === 'open' ? 'Ronda abierta' : 'Ronda cerrada'}</span>
            </span>

            <button
              type="button"
              className="code-copy-pill"
              onClick={handleCopyCode}
              title="Copiar codigo"
            >
              <span>Codigo: {round.code}</span>
              {copiedCode ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>

          <h2 className="round-hero-place">
            <MapPin size={22} />
            <span>{round.place}</span>
          </h2>
          <p className="round-hero-creator">
            <User size={15} />
            <span>Abierta por <strong>{round.creatorName}</strong></span>
          </p>
        </div>

        {round.status === 'open' && (
          <div className="round-hero-actions">
            <motion.button
              type="button"
              className="btn btn-primary close-round-btn"
              onClick={handleClose}
              disabled={closing}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <Lock size={16} />
              <span>{closing ? 'Cerrando...' : 'Cerrar ronda y ver resumen'}</span>
            </motion.button>
          </div>
        )}
      </motion.section>

      {round.status === 'open' ? (
        <div className="round-content">
          <div className="round-col">
            <OrderForm roundCode={code} onOrderAdded={() => fetchRound()} />
          </div>
          <div className="round-col">
            <OrderList
              orders={round.orders || []}
              roundStatus={round.status}
              onOrderDeleted={() => fetchRound()}
            />
          </div>
        </div>
      ) : (
        <div className="round-closed-content">
          <RoundSummary summary={summary} />
        </div>
      )}
    </div>
  );
}

export default RoundPage;
