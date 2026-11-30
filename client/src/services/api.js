const API_URL = '/api';

// --- RONDAS ---

// Crear una ronda nueva
export async function createRound(creatorName, place) {
  const res = await fetch(`${API_URL}/rounds`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ creatorName, place }),
  });
  return res.json();
}

// Listar rondas abiertas
export async function getActiveRounds() {
  const res = await fetch(`${API_URL}/rounds`);
  return res.json();
}

// Obtener una ronda por codigo (con sus pedidos)
export async function getRound(code) {
  const res = await fetch(`${API_URL}/rounds/${code}`);
  return res.json();
}

// Cerrar una ronda
export async function closeRound(code) {
  const res = await fetch(`${API_URL}/rounds/${code}/close`, {
    method: 'PATCH',
  });
  return res.json();
}

// Obtener resumen de la ronda
export async function getRoundSummary(code) {
  const res = await fetch(`${API_URL}/rounds/${code}/summary`);
  return res.json();
}

// --- PEDIDOS ---

// Agregar un pedido a una ronda
export async function addOrder(code, orderData) {
  const res = await fetch(`${API_URL}/rounds/${code}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
  return res.json();
}

// Eliminar un pedido
export async function deleteOrder(orderId) {
  const res = await fetch(`${API_URL}/orders/${orderId}`, {
    method: 'DELETE',
  });
  return res.json();
}
