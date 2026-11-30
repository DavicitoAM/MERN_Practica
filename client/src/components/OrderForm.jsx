import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, User, FileText, Plus } from 'lucide-react';
import { addOrder } from '../services/api';

const QUICK_DRINKS = ['Americano', 'Latte', 'Cappuccino', 'Te Chai', 'Matcha', 'Frappe'];
const SIZES = [
  { value: 'chico', label: 'Chico' },
  { value: 'mediano', label: 'Mediano' },
  { value: 'grande', label: 'Grande' },
];

function OrderForm({ roundCode, onOrderAdded }) {
  const [personName, setPersonName] = useState('');
  const [drink, setDrink] = useState('');
  const [size, setSize] = useState('mediano');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!personName.trim() || !drink.trim()) return;

    setLoading(true);
    try {
      await addOrder(roundCode, {
        personName: personName.trim(),
        drink: drink.trim(),
        size,
        notes: notes.trim(),
      });
      setPersonName('');
      setDrink('');
      setSize('mediano');
      setNotes('');
      if (onOrderAdded) onOrderAdded();
    } catch (err) {
      console.error('Error agregando pedido:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="order-form-card"
      initial={{ opacity: 0, x: -14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-header">
        <div className="card-icon-badge orange">
          <Coffee size={20} />
        </div>
        <div>
          <h3>Agrega tu pedido</h3>
          <p className="card-subtitle">Elige tu bebida y personalizala</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="create-round-form">
        <div className="form-group">
          <label htmlFor="personName">
            <User size={14} />
            <span>Tu nombre</span>
          </label>
          <input
            id="personName"
            type="text"
            placeholder="Ej: Maria"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="drink">
            <Coffee size={14} />
            <span>Bebida</span>
          </label>
          <input
            id="drink"
            type="text"
            placeholder="Ej: Americano, Latte, Cappuccino"
            value={drink}
            onChange={(e) => setDrink(e.target.value)}
            required
          />
          <div className="quick-chips">
            {QUICK_DRINKS.map((item) => (
              <motion.button
                key={item}
                type="button"
                className={`chip ${drink === item ? 'active' : ''}`}
                onClick={() => setDrink(item)}
                whileTap={{ scale: 0.94 }}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Tamano</label>
          <div className="size-selector">
            {SIZES.map((s) => (
              <button
                key={s.value}
                type="button"
                className={`size-option ${size === s.value ? 'selected' : ''}`}
                onClick={() => setSize(s.value)}
              >
                {size === s.value && (
                  <motion.div
                    layoutId="size-pill"
                    className="size-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="size-label">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes">
            <FileText size={14} />
            <span>Notas (opcional)</span>
          </label>
          <input
            id="notes"
            type="text"
            placeholder="Ej: sin azucar, leche de almendra, extra shot"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          className="btn btn-primary submit-order-btn"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          <Plus size={18} />
          <span>{loading ? 'Agregando...' : 'Sumar mi pedido'}</span>
        </motion.button>
      </form>
    </motion.div>
  );
}

export default OrderForm;
