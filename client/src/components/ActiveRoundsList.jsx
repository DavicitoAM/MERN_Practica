import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, User, ShoppingBag, ArrowRight, Radio } from 'lucide-react';
import './ActiveRoundsList.css';

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

function ActiveRoundsList({ rounds, loading }) {
  return (
    <div className="active-rounds-panel">
      <div className="panel-header">
        <div className="panel-title-wrap">
          <div className="card-icon-badge navy">
            <Radio size={19} />
          </div>
          <div>
            <h2>Rondas activas</h2>
            <p className="card-subtitle">Súmate a un pedido en curso</p>
          </div>
        </div>
        {!loading && rounds.length > 0 && (
          <span className="rounds-count-pill">{rounds.length} abierta{rounds.length !== 1 ? 's' : ''}</span>
        )}
      </div>

      {loading ? (
        <div className="rounds-skeleton">
          <div className="skeleton-card" />
          <div className="skeleton-card" />
        </div>
      ) : rounds.length === 0 ? (
        <motion.div
          className="empty-rounds"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="empty-icon">
            <Coffee size={32} />
          </div>
          <h3>Sin rondas abiertas</h3>
          <p>Nadie ha salido por cafe todavia. Abre una ronda a la izquierda para empezar.</p>
        </motion.div>
      ) : (
        <motion.div
          className="rounds-list"
          variants={listVariants}
          initial="hidden"
          animate="visible"
        >
          {rounds.map((round) => (
            <motion.div
              key={round._id}
              variants={cardVariants}
              whileHover={{ y: -3, transition: { duration: 0.15 } }}
            >
              <Link to={`/round/${round.code}`} className="round-card">
                <div className="round-card-top">
                  <div className="round-place-wrap">
                    <span className="live-dot" />
                    <span className="round-place">{round.place}</span>
                  </div>
                  <span className="round-code-tag">{round.code}</span>
                </div>

                <div className="round-card-bottom">
                  <div className="round-meta-items">
                    <span className="meta-item">
                      <User size={14} />
                      <span>{round.creatorName}</span>
                    </span>
                    <span className="meta-item orders-highlight">
                      <ShoppingBag size={14} />
                      <span>
                        {round.orderCount || 0} pedido{round.orderCount !== 1 ? 's' : ''}
                      </span>
                    </span>
                  </div>

                  <span className="round-enter-arrow">
                    <span>Entrar</span>
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default ActiveRoundsList;
