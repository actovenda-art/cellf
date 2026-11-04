export const SERVICE_CATALOG_VERSION = 'models-v1';

// The old catalog lived inside the shared state JSON, not in a separate table.
// Snapshot historical labels before removing its entries so issued orders remain readable.
export function resetLegacyServiceCatalog(state) {
  if (!state || state.serviceCatalogVersion === SERVICE_CATALOG_VERSION) return state;
  const names = new Map((Array.isArray(state.services) ? state.services : []).map(service => [service.id, service.name]));
  const orders = (Array.isArray(state.orders) ? state.orders : []).map(order => ({
    ...order,
    serviceName: order.serviceName || names.get(order.serviceId) || order.issue || 'Serviço anterior'
  }));
  const deviceModels = [...new Set([
    ...(Array.isArray(state.deviceModels) ? state.deviceModels : []),
    ...orders.map(order => order.device)
  ].map(value => String(value || '').trim()).filter(Boolean))];
  return { ...state, services: [], orders, deviceModels, serviceCatalogVersion: SERVICE_CATALOG_VERSION };
}
