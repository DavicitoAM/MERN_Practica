import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, CupSoda } from 'lucide-react';
import { deleteOrder } from '../services/api';
import './OrderList.css';

function OrderList({ orders, roundStatus, onOrderDeleted }) {
  const handleDelete = async (orderId) => {
    try {
      await deleteOrder(orderId);
      if (onOrderDeleted) onOrderDeleted();
    } catch (err) {
      console.error('Error eliminando pedido:', err);
    }
  };

  return (
    <motion.div
      className="order-list-card"
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="order-list-header">
        <div className="order-list-title">
          <div className="card-icon-badge navy">
            <ShoppingBag size={19} />
          </div>
          <div>
            <h3>Pedidos en la cola</h3>
            <p className="card-subtitle">
              {orders.length === 0
                ? 'Esperando el primer pedido'
                : `${orders.length} bebida${orders.length !== 1 ? 's' : ''} registrada${orders.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
        <span className="orders-badge">{orders.length}</span>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <CupSoda size={28} />
          <p>Aun no hay pedidos. Usa el formulario para agregar el primero.</p>
        </div>
      ) : (
        <ul className="orders-ul">
          <AnimatePresence initial={false}>
            {orders.map((order) => (
              <motion.li
                key={order._id}
                className="order-item"
                layout
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.94 }}
                transition={{ duration: 0.22 }}
              >
                <div className="order-avatar">
                  {order.personName.charAt(0).toUpperCase()}
                </div>

                <div className="order-info">
                  <div className="order-top-line">
                    <span className="order-person">{order.personName}</span>
                    <span className={`size-tag ${order.size}`}>{order.size}</span>
                  </div>
                  <span className="order-drink">{order.drink}</span>
                  {order.notes && <span className="order-notes">{order.notes}</span>}
                </div>

                {roundStatus === 'open' && (
                  <motion.button
                    type="button"
                    className="btn-danger-ghost"
                    onClick={() => handleDelete(order._id)}
                    title="Quitar pedido"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Trash2 size={16} />
                  </motion.button>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </motion.div>
  );
}

export default OrderList;
