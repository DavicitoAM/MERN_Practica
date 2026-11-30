import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, Copy, Check, Coffee, MapPin, User, Layers } from 'lucide-react';
import './RoundSummary.css';

function RoundSummary({ summary }) {
  const [copied, setCopied] = useState(false);

  if (!summary) return null;

  const handleCopySummary = () => {
    const lines = [
      `La Cafe - Resumen (${summary.place})`,
      `Total de bebidas: ${summary.totalDrinks}`,
      '',
      'Agrupado:',
      ...(summary.grouped || []).map((g) => `- ${g.count}x ${g.drink} (${g.size})`),
      '',
      'Detalle por persona:',
      ...(summary.orders || []).map(
        (o, idx) =>
          `${idx + 1}. ${o.drink} ${o.size}${o.notes ? ` (${o.notes})` : ''} -- ${o.personName}`
      ),
    ];

    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <motion.div
      className="summary-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="summary-top">
        <div className="summary-title-group">
          <div className="card-icon-badge orange">
            <ClipboardCheck size={20} />
          </div>
          <div>
            <h3>Resumen para comprar</h3>
            <p className="card-subtitle">Listo para pedir en barra</p>
          </div>
        </div>

        <motion.button
          type="button"
          className="btn btn-outline copy-summary-btn"
          onClick={handleCopySummary}
          whileTap={{ scale: 0.96 }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? 'Resumen copiado' : 'Copiar lista'}</span>
        </motion.button>
      </div>

      <div className="summary-stats-grid">
        <div className="stat-box">
          <MapPin size={16} />
          <div>
            <span className="stat-label">Lugar</span>
            <span className="stat-value">{summary.place}</span>
          </div>
        </div>
        <div className="stat-box">
          <User size={16} />
          <div>
            <span className="stat-label">Organiza</span>
            <span className="stat-value">{summary.creatorName}</span>
          </div>
        </div>
        <div className="stat-box highlight">
          <Coffee size={16} />
          <div>
            <span className="stat-label">Total bebidas</span>
            <span className="stat-value">{summary.totalDrinks}</span>
          </div>
        </div>
      </div>

      {summary.grouped && summary.grouped.length > 0 && (
        <div className="summary-section">
          <h4>
            <Layers size={15} />
            <span>Agrupado (para pedir rapido)</span>
          </h4>
          <div className="grouped-grid">
            {summary.grouped.map((group, i) => (
              <motion.div
                key={i}
                className="grouped-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="grouped-count">{group.count}x</span>
                <div className="grouped-details">
                  <span className="grouped-drink">{group.drink}</span>
                  <span className="grouped-size">{group.size}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <div className="summary-section">
        <h4>Detalle por persona</h4>
        {summary.orders.length === 0 ? (
          <p className="empty-summary-text">No se registraron pedidos en esta ronda.</p>
        ) : (
          <ul className="summary-list">
            {summary.orders.map((order, i) => (
              <li key={i} className="summary-item">
                <span className="summary-num">{i + 1}</span>
                <div className="summary-item-main">
                  <span className="summary-drink">
                    {order.drink} <span className="summary-size-pill">{order.size}</span>
                  </span>
                  {order.notes && <span className="summary-notes">{order.notes}</span>}
                </div>
                <span className="summary-person">{order.personName}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default RoundSummary;
