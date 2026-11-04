const PAYMENT_LABELS = { pix: 'Pix', debit: 'Cartão de débito', credit: 'Cartão de crédito', cash: 'Dinheiro', transfer: 'Transferência', stripe: 'Stripe Checkout' };
const APPOINTMENT_LABELS = { repair: 'Reparo', delivery: 'Entrega', consultation: 'Atendimento', reminder: 'Lembrete', meeting: 'Reunião' };
const ATTENDANCE_LABELS = { delivery: 'Entrega', pickup_return: 'Serviço Busca e Leva', counter_sale: 'Venda balcão', in_store_service: 'Serviço em loja' };
const DELIVERY_KIND_LABELS = { sale_delivery: 'Entrega de compra', repair_pickup: 'Busca de aparelho', repair_return: 'Devolução do reparo' };
const DELIVERY_STATUS_LABELS = { scheduled: 'Agendada', in_transit: 'Em andamento', completed: 'Concluída', cancelled: 'Cancelada' };
const QUOTE_STATUS_LABELS = { pending: 'Aguardando aprovação', approved: 'Aprovado', rejected: 'Recusado' };
const DEVICE_CHECKLIST = [
  ['screen', 'Tela e touch'],
  ['cameras', 'Câmeras'],
  ['audio', 'Áudio e microfone'],
  ['buttons', 'Botões'],
  ['charging', 'Conector de carga'],
  ['biometrics', 'Biometria / Face ID'],
  ['wifi', 'Wi-Fi e Bluetooth'],
  ['battery', 'Bateria'],
  ['network', 'Rede e chip']
];
const OPERATIONAL_DATA_VERSION = 'controle-cellf-2026-09-v1';
const ANONYMOUS_CUSTOMER = 'Cliente sem identificação';
const SETTINGS_TABS = [
  { id: 'empresa', label: 'Empresa', icon: 'building' },
  { id: 'branding', label: 'Branding', icon: 'palette' },
  { id: 'documentos', label: 'Documentos', icon: 'file' },
  { id: 'loja', label: 'Loja online', icon: 'building' },
  { id: 'operacao', label: 'Operação', icon: 'sliders' },
  { id: 'avisos', label: 'Avisos', icon: 'bell' },
  { id: 'dados', label: 'Privacidade', icon: 'shield' }
];
const MAX_COMPANY_DOCUMENT_BYTES = 10 * 1024 * 1024;
const CLOUD_SAVE_DEBOUNCE_MS = 350;
const ALLOWED_COMPANY_DOCUMENT_EXTENSIONS = new Set(['pdf', 'jpg', 'jpeg', 'png', 'webp', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'csv']);
const ALLOWED_COMPANY_DOCUMENT_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
  'text/csv'
]);

function localDate(date = new Date()) {
  const value = new Date(date);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
}

function offsetDate(days = 0, reference = new Date()) {
  const date = new Date(reference);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

const seed = {
  products: [
    { id: 'prd-carregador-iphone', sku: 'CAR-IPH-TC-LG', name: 'Carregador iPhone tipo C/Lightning', category: 'Carregadores', cost: 20, price: 40, stock: 0, minimum: 0 },
    { id: 'prd-cabo-lightning-2m', sku: 'CAB-LGT-2M', name: 'Cabo Lightning 2M', category: 'Cabos', cost: 13, price: 35, stock: 0, minimum: 0 },
    { id: 'prd-cabo-fita', sku: 'CAB-FITA-TC-LG', name: 'Cabo fita tipo C/Lightning', category: 'Cabos', cost: 14, price: 35, stock: 0, minimum: 0 },
    { id: 'prd-pelicula-xr', sku: 'PEL-IPXR-3D', name: 'Película iPhone XR 3D Vidro', category: 'Películas', cost: 2, price: 35, stock: 0, minimum: 0 },
    { id: 'prd-chip-tim', sku: 'CHIP-TIM', name: 'Chip Tim', category: 'Telefonia', cost: 10, price: 25, stock: 0, minimum: 0 },
    { id: 'prd-pelicula-g84', sku: 'PEL-G84-3D', name: 'Película G84 Vidro 3D', category: 'Películas', cost: 2, price: 20, stock: 0, minimum: 0 },
    { id: 'prd-carregador-gold', sku: 'CAR-TC-GOLD', name: 'Carregador tipo C Gold', category: 'Carregadores', cost: 23, price: 49, stock: 0, minimum: 0 },
    { id: 'prd-pelicula-g62', sku: 'PEL-G62', name: 'Película G62 Tela', category: 'Películas', cost: 0, price: 20, stock: 0, minimum: 0 },
    { id: 'prd-pelicula-a05s', sku: 'PEL-A05S', name: 'Película A05s', category: 'Películas', cost: 0, price: 0, stock: 0, minimum: 0 },
    { id: 'prd-gaveta-g8', sku: 'GAV-CHIP-G8P', name: 'Gaveta Chip G8+', category: 'Peças', cost: 20, price: 35, stock: 0, minimum: 0 },
    { id: 'prd-suporte-veicular', sku: 'SUP-VEIC', name: 'Suporte veicular', category: 'Acessórios', cost: 15, price: 40, stock: 0, minimum: 0 },
    { id: 'prd-pendrive-16gb', sku: 'PEN-16GB', name: 'Pendrive 16GB', category: 'Armazenamento', cost: 0, price: 20, stock: 0, minimum: 0 }
  ],
  services: [],
  deviceModels: [],
  serviceCatalogVersion: 'models-v1',
  orders: [
    { id: 'OS-20260912-01', customerId: '', customer: ANONYMOUS_CUSTOMER, phone: '', device: 'Moto G84', imei: '', issue: 'Conserto de tela', serviceId: 'srv-g84-tela', serviceCost: 0, value: 280, payment: 'pix', paymentDetails: 'Pix', status: 'delivered', createdAt: '2026-09-12', dueAt: '2026-09-12', deliveredAt: '2026-09-12T12:00:00-03:00', attendanceType: 'in_store_service', reminderAt: '', reminder: '' },
    { id: 'OS-20260915-01', customerId: '', customer: ANONYMOUS_CUSTOMER, phone: '', device: 'Moto G62', imei: '', issue: 'Conserto de tela', serviceId: 'srv-g62-tela', serviceCost: 128, value: 330, payment: 'cash', paymentDetails: 'Dinheiro', status: 'delivered', createdAt: '2026-09-15', dueAt: '2026-09-15', deliveredAt: '2026-09-15T12:00:00-03:00', attendanceType: 'in_store_service', reminderAt: '', reminder: '' },
    { id: 'OS-20260916-01', customerId: '', customer: ANONYMOUS_CUSTOMER, phone: '', device: 'iPhone XR', imei: '', issue: 'Troca de bateria', serviceId: 'srv-iphone-xr-bateria', serviceCost: 94, value: 190, payment: 'credit', paymentDetails: 'Crédito 3x', status: 'delivered', createdAt: '2026-09-16', dueAt: '2026-09-16', deliveredAt: '2026-09-16T12:00:00-03:00', attendanceType: 'in_store_service', reminderAt: '', reminder: '' },
    { id: 'OS-20260916-02', customerId: '', customer: ANONYMOUS_CUSTOMER, phone: '', device: 'Samsung A05s', imei: '', issue: 'Conserto de tela', serviceId: 'srv-a05s-tela', serviceCost: 103, value: 280, payment: 'debit', paymentDetails: 'Débito', status: 'delivered', createdAt: '2026-09-16', dueAt: '2026-09-16', deliveredAt: '2026-09-16T13:00:00-03:00', attendanceType: 'in_store_service', reminderAt: '', reminder: '' },
    { id: 'OS-20260916-03', customerId: '', customer: ANONYMOUS_CUSTOMER, phone: '', device: 'iPhone', imei: '', issue: 'Limpeza do conector', serviceId: 'srv-iphone-limpeza-conector', serviceCost: 12, value: 60, payment: 'cash', paymentDetails: 'Dinheiro', status: 'delivered', createdAt: '2026-09-16', dueAt: '2026-09-16', deliveredAt: '2026-09-16T14:00:00-03:00', attendanceType: 'in_store_service', reminderAt: '', reminder: '' },
    { id: 'OS-20260917-01', customerId: '', customer: ANONYMOUS_CUSTOMER, phone: '', device: 'Moto G8+', imei: '', issue: 'Reparo da gaveta do chip', serviceId: 'srv-g8-gaveta-chip', serviceCost: 0, value: 20, payment: 'pix', paymentDetails: 'Pix', status: 'delivered', createdAt: '2026-09-17', dueAt: '2026-09-17', deliveredAt: '2026-09-17T12:00:00-03:00', attendanceType: 'in_store_service', reminderAt: '', reminder: '' }
  ],
  payables: [
    { id: 'fix-alimentacao', description: 'Alimentação', supplier: 'Não informado', category: 'Despesa fixa', amount: 756, dueAt: '2026-09-01', paid: false },
    { id: 'fix-aluguel', description: 'Aluguel', supplier: 'Não informado', category: 'Despesa fixa', amount: 1950, dueAt: '2026-09-10', paid: false },
    { id: 'fix-internet', description: 'Internet', supplier: 'Não informado', category: 'Despesa fixa', amount: 110, dueAt: '2026-09-10', paid: false },
    { id: 'fix-dae', description: 'DAE', supplier: 'Não informado', category: 'Despesa fixa', amount: 180, dueAt: '2026-09-25', paid: false },
    { id: 'fix-cpfl', description: 'CPFL', supplier: 'Não informado', category: 'Despesa fixa', amount: 100, dueAt: '2026-09-25', paid: false }
  ],
  customers: [],
  sales: [
    { id: 'v-20260910-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-carregador-iphone', name: 'Carregador iPhone tipo C/Lightning', sku: 'CAR-IPH-TC-LG', quantity: 1, unitPrice: 40, cost: 20 }], subtotal: 40, discount: 0, total: 40, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-10T12:00:00-03:00' },
    { id: 'v-20260910-02', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-cabo-lightning-2m', name: 'Cabo Lightning 2M', sku: 'CAB-LGT-2M', quantity: 1, unitPrice: 35, cost: 13 }], subtotal: 35, discount: 0, total: 35, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-10T12:05:00-03:00' },
    { id: 'v-20260911-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-cabo-fita', name: 'Cabo fita tipo C/Lightning', sku: 'CAB-FITA-TC-LG', quantity: 1, unitPrice: 35, cost: 14 }], subtotal: 35, discount: 0, total: 35, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-11T12:00:00-03:00' },
    { id: 'v-20260911-02', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-pelicula-xr', name: 'Película iPhone XR 3D Vidro', sku: 'PEL-IPXR-3D', quantity: 1, unitPrice: 35, cost: 2 }], subtotal: 35, discount: 0, total: 35, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-11T12:05:00-03:00' },
    { id: 'v-20260911-03', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-chip-tim', name: 'Chip Tim', sku: 'CHIP-TIM', quantity: 1, unitPrice: 25, cost: 10 }], subtotal: 25, discount: 0, total: 25, payment: 'debit', paymentDetails: 'Débito', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-11T12:10:00-03:00' },
    { id: 'v-20260912-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-pelicula-g84', name: 'Película G84 Vidro 3D', sku: 'PEL-G84-3D', quantity: 1, unitPrice: 20, cost: 2 }], subtotal: 20, discount: 0, total: 20, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-12T12:05:00-03:00' },
    { id: 'v-20260914-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-carregador-gold', name: 'Carregador tipo C Gold', sku: 'CAR-TC-GOLD', quantity: 1, unitPrice: 49, cost: 23 }], subtotal: 49, discount: 0, total: 49, payment: 'debit', paymentDetails: 'Débito', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-14T12:00:00-03:00' },
    { id: 'v-20260915-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-pelicula-g62', name: 'Película G62 Tela', sku: 'PEL-G62', quantity: 1, unitPrice: 20, cost: 0 }], subtotal: 20, discount: 0, total: 20, payment: 'cash', paymentDetails: 'Dinheiro', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-15T12:05:00-03:00' },
    { id: 'v-20260916-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-pelicula-a05s', name: 'Película A05s', sku: 'PEL-A05S', quantity: 1, unitPrice: 0, cost: 0 }], subtotal: 0, discount: 0, total: 0, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-16T13:05:00-03:00' },
    { id: 'v-20260917-01', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-gaveta-g8', name: 'Gaveta Chip G8+', sku: 'GAV-CHIP-G8P', quantity: 1, unitPrice: 35, cost: 20 }], subtotal: 35, discount: 0, total: 35, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-17T12:05:00-03:00' },
    { id: 'v-20260917-02', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-suporte-veicular', name: 'Suporte veicular', sku: 'SUP-VEIC', quantity: 1, unitPrice: 40, cost: 15 }], subtotal: 40, discount: 0, total: 40, payment: 'pix', paymentDetails: 'Pix', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-17T12:10:00-03:00' },
    { id: 'v-20260917-03', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-pendrive-16gb', name: 'Pendrive 16GB', sku: 'PEN-16GB', quantity: 1, unitPrice: 20, cost: 0 }], subtotal: 20, discount: 0, total: 20, payment: 'debit', paymentDetails: 'Débito', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-17T12:15:00-03:00' },
    { id: 'v-20260917-04', customerId: '', customer: ANONYMOUS_CUSTOMER, customerDocument: '', customerPhone: '', items: [{ productId: 'prd-chip-tim', name: 'Chip Tim', sku: 'CHIP-TIM', quantity: 1, unitPrice: 25, cost: 10 }], subtotal: 25, discount: 0, total: 25, payment: 'debit', paymentDetails: 'Débito', attendanceType: 'counter_sale', deliveryAddress: null, status: 'paid', createdAt: '2026-09-17T12:20:00-03:00' }
  ],
  deliveries: [],
  appointments: [],
  stockMovements: [],
  activity: [],
  issuedDocuments: [],
  companyDocuments: [],
  operationalDataVersion: OPERATIONAL_DATA_VERSION,
  settings: {
    companyName: 'Cellf',
    slogan: 'Reparo e Comércio',
    branding: { primaryColor: '#d9f15a', secondaryColor: '#00aeef', logo: null },
    legalName: 'Cellf — Reparo e Comércio',
    document: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    managerName: 'Marcos Almeida',
    managerRole: 'Administrador',
    openingTime: '09:00',
    closingTime: '18:00',
    warrantyDays: 90,
    deliverySlots: [],
    defaultDeadlineDays: 2,
    dailyRevenueGoal: 500,
    googleReviewUrl: '',
    lowStockAlert: true,
    dueDateAlert: true,
    appointmentAlert: true,
    orderNotes: 'Garantia válida conforme condições descritas na ordem de serviço.'
  }
};

let state = loadState();
let currentView = 'dashboard';
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedAgendaDate = localDate();
let reportPeriod = 30;
let salesQuery = '';
let lastFocusedElement = null;
let cart = { items: [], customerId: '', payment: 'pix', discount: 0, attendanceType: 'counter_sale', deliveryAddress: null };
let activeSettingsTab = 'empresa';
let companyDocumentUploadInFlight = false;
let cloudConnection = { status: 'connecting', authenticated: false, detail: '', updatedAt: null };
let pendingStateRevision = 0;
let persistedStateRevision = 0;
let stateSaveTimer = null;
let activeStateSavePromise = null;
let applicationReady = false;
let applicationBootstrapPromise = null;
let currentAccess = { admin: true, modules: [], financial: true };
let cellfExtraViews = {};
let cellfExtensions = null;
function canAccess(view) { return currentAccess.admin || (view === 'dashboard' ? currentAccess.financial && currentAccess.modules.includes('reports') : currentAccess.modules.includes(view)); }
const content = document.querySelector('#app-content');
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' });
const statusMap = {
  analysis: ['Em análise', 'analysis'],
  approved: ['Aprovado', 'progress'],
  progress: ['Em reparo', 'progress'],
  waiting: ['Aguardando', 'waiting'],
  ready: ['Pronto para retirada', 'ready'],
  delivered: ['Entregue', 'paid'],
  cancelled: ['Cancelado', 'overdue']
};

function loadState(source = null, { applyOperationalImport = false } = {}) {
  const fallback = structuredClone(seed);

  try {
    const storedSource = source && typeof source === 'object' && !Array.isArray(source)
      ? source
      : fallback;
    const sourceState = storedSource && typeof storedSource === 'object' && !Array.isArray(storedSource) ? storedSource : fallback;
    const stored = applyOperationalImport && sourceState.operationalDataVersion !== OPERATIONAL_DATA_VERSION
      ? {
          ...sourceState,
          products: structuredClone(seed.products),
          services: structuredClone(seed.services),
          orders: structuredClone(seed.orders),
          payables: structuredClone(seed.payables),
          customers: [],
          sales: structuredClone(seed.sales),
          deliveries: [],
          appointments: [],
          stockMovements: [],
          activity: [],
          issuedDocuments: [],
          operationalDataVersion: OPERATIONAL_DATA_VERSION
        }
      : sourceState;
    const migrated = {
      ...stored,
      products: Array.isArray(stored.products) ? stored.products : structuredClone(seed.products),
      services: Array.isArray(stored.services) ? stored.services : structuredClone(seed.services),
      deviceModels: Array.isArray(stored.deviceModels) ? stored.deviceModels : [],
      orders: (Array.isArray(stored.orders) ? stored.orders : structuredClone(seed.orders)).map(order => ({
        ...order,
        attendanceType: order.attendanceType === 'pickup_return' ? 'pickup_return' : 'in_store_service',
        quoteStatus: order.quoteStatus || (order.status === 'cancelled' ? 'rejected' : ['approved', 'progress', 'ready', 'delivered'].includes(order.status) ? 'approved' : 'pending'),
        technicalDescription: order.technicalDescription || '',
        deviceCondition: order.deviceCondition || '',
        accessories: order.accessories || '',
        checklist: order.checklist && typeof order.checklist === 'object' ? order.checklist : {},
        photos: Array.isArray(order.photos) ? order.photos : [],
        parts: Array.isArray(order.parts) ? order.parts : [],
        partsReserved: Boolean(order.partsReserved)
      })),
      payables: Array.isArray(stored.payables) ? stored.payables : structuredClone(seed.payables),
      customers: Array.isArray(stored.customers) ? stored.customers.map(removeCustomerAddressData) : [],
      sales: Array.isArray(stored.sales) ? stored.sales.map(sale => ({ ...sale, attendanceType: sale.attendanceType === 'delivery' ? 'delivery' : 'counter_sale' })) : [],
      deliveries: Array.isArray(stored.deliveries) ? stored.deliveries : [],
      appointments: Array.isArray(stored.appointments) ? stored.appointments : [],
      stockMovements: Array.isArray(stored.stockMovements) ? stored.stockMovements : [],
      activity: Array.isArray(stored.activity) ? stored.activity : [],
      issuedDocuments: Array.isArray(stored.issuedDocuments) ? stored.issuedDocuments : [],
      companyDocuments: Array.isArray(stored.companyDocuments) ? stored.companyDocuments : [],
      settings: { ...seed.settings, ...(stored.settings && typeof stored.settings === 'object' ? stored.settings : {}) }
    };

    migrated.orders.forEach(order => {
      const digits = String(order.phone || '').replace(/\D/g, '');
      let customer = migrated.customers.find(entry => {
        const phone = String(entry.phone || '').replace(/\D/g, '');
        return (digits && phone === digits) || entry.name?.toLowerCase() === String(order.customer || '').toLowerCase();
      });

      if (!customer && order.customer && normalize(order.customer) !== normalize(ANONYMOUS_CUSTOMER)) {
        customer = {
          id: `customer-${order.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          name: order.customer,
          phone: order.phone || '',
          email: '',
          document: '',
          notes: '',
          createdAt: order.createdAt || localDate(),
          active: true
        };
        migrated.customers.push(customer);
      }

      if (customer && !order.customerId) order.customerId = customer.id;
      if (!customer && normalize(order.customer) === normalize(ANONYMOUS_CUSTOMER)) order.customerId = '';
    });

    return migrated;
  } catch {
    return {
      ...structuredClone(seed),
      customers: seed.orders.map(order => ({
        id: `customer-${order.id.toLowerCase()}`,
        name: order.customer,
        phone: order.phone,
        email: '',
        document: '',
        notes: '',
        createdAt: order.createdAt,
        active: true
      }))
    };
  }
}

function setCloudStatus(status, detail = '') {
  cloudConnection.status = status;
  cloudConnection.detail = String(detail || '');
  if (status === 'connected') cloudConnection.authenticated = true;
  if (status === 'locked' || status === 'unconfigured') cloudConnection.authenticated = false;
  return cloudConnection;
}

async function apiRequest(path, options = {}) {
  const headers = { Accept: 'application/json', ...(options.headers || {}) };
  const response = await fetch(path, { ...options, credentials: 'same-origin', cache: 'no-store', headers });
  let payload = {};
  try { payload = await response.json(); }
  catch { payload = {}; }
  if (!response.ok) {
    const error = new Error(payload.message || `A solicitação falhou (${response.status || 'sem resposta'}).`);
    error.code = payload.code || 'REQUEST_FAILED';
    error.status = Number(response.status || 0);
    throw error;
  }
  return payload;
}

function handleCloudError(error, { showAccessScreen = true } = {}) {
  if (error?.status === 401) {
    setCloudStatus('locked');
    if (showAccessScreen) renderCloudAccess('login', error.message || 'Sua sessão expirou. Entre novamente para continuar.');
    return;
  }
  if (/NOT_CONFIGURED|CONFIGURATION/i.test(String(error?.code || ''))) {
    setCloudStatus('unconfigured');
    if (showAccessScreen) renderCloudAccess('configuration', error.message);
    return;
  }
  setCloudStatus('error');
  if (showAccessScreen && !applicationReady) renderCloudAccess('connection', error?.message);
}

function saveState() {
  if (!cloudConnection.authenticated) {
    toast('Entre novamente para salvar os dados no Supabase.', 'error');
    return false;
  }

  pendingStateRevision += 1;
  refreshBadges();
  syncShell();
  setCloudStatus('saving');
  if (stateSaveTimer) clearTimeout(stateSaveTimer);
  stateSaveTimer = setTimeout(() => {
    stateSaveTimer = null;
    flushStateSave().catch(error => {
      handleCloudError(error);
      if (error?.status !== 401) toast(error?.message || 'Não foi possível sincronizar os dados com o Supabase.', 'error');
    });
  }, CLOUD_SAVE_DEBOUNCE_MS);
  return true;
}

async function flushStateSave() {
  if (stateSaveTimer) {
    clearTimeout(stateSaveTimer);
    stateSaveTimer = null;
  }
  if (activeStateSavePromise) {
    await activeStateSavePromise;
    return pendingStateRevision > persistedStateRevision ? flushStateSave() : true;
  }
  if (pendingStateRevision <= persistedStateRevision) return true;
  if (!cloudConnection.authenticated) {
    const error = new Error('Sua sessão expirou. Entre novamente para salvar seus dados.');
    error.code = 'UNAUTHENTICATED';
    error.status = 401;
    throw error;
  }

  activeStateSavePromise = (async () => {
    while (pendingStateRevision > persistedStateRevision) {
      const revision = pendingStateRevision;
      setCloudStatus('saving');
      const payload = await apiRequest('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state, updatedAt: cloudConnection.updatedAt })
      });
      persistedStateRevision = revision;
      cloudConnection.updatedAt = payload.updatedAt || new Date().toISOString();
    }
    setCloudStatus('connected');
    return true;
  })();

  try {
    return await activeStateSavePromise;
  } catch (error) {
    handleCloudError(error);
    throw error;
  } finally {
    activeStateSavePromise = null;
  }
}
function uid(prefix) { return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}`; }
function esc(value = '') { return String(value).replace(/[&<>'"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[c])); }
function isoToday() { return localDate(); }
function formatDate(value) {
  if (!value) return '—';
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.valueOf()) ? '—' : dateFmt.format(date).replace('.', '');
}
function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? '—' : date.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}
function initials(value = '') {
  return String(value).trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'C';
}
function normalize(value = '') {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function formatPostalCode(value = '') {
  return String(value).replace(/\D/g, '').slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2');
}
function normalizeAddress(address = {}, fallbackId = '') {
  const source = address && typeof address === 'object' ? address : { street: String(address || '') };
  return {
    id: String(source.id || fallbackId || uid('end')),
    label: String(source.label || 'Endereço do pedido').trim() || 'Endereço do pedido',
    postalCode: formatPostalCode(source.postalCode || source.cep || ''),
    street: String(source.street || source.address || source.logradouro || '').trim(),
    number: String(source.number || source.numero || '').trim(),
    complement: String(source.complement || source.complemento || '').trim(),
    neighborhood: String(source.neighborhood || source.bairro || '').trim(),
    city: String(source.city || source.cidade || '').trim(),
    region: String(source.region || source.state || source.uf || '').trim().toUpperCase().slice(0, 2),
    reference: String(source.reference || source.referencia || '').trim(),
    primary: Boolean(source.primary)
  };
}
function removeCustomerAddressData(customer = {}) {
  const { addresses, address, postalCode, cep, street, number, complement, neighborhood, city, region, state: addressState, uf, reference, ...record } = customer;
  return record;
}
function formatAddress(address, { compact = false } = {}) {
  if (!address) return '';
  const line = [address.street, address.number].filter(Boolean).join(', ');
  const location = [address.neighborhood, [address.city, address.region].filter(Boolean).join(' / ')].filter(Boolean).join(' · ');
  return [line, address.complement, location, compact ? '' : address.postalCode ? `CEP ${formatPostalCode(address.postalCode)}` : ''].filter(Boolean).join(' · ');
}
function validateAddress(address) {
  if (String(address.postalCode || '').replace(/\D/g, '').length !== 8) return 'Informe um CEP válido com oito números.';
  if (!address.street) return 'Informe a rua ou avenida do endereço.';
  if (!address.number) return 'Informe o número do endereço ou “S/N”.';
  if (!address.neighborhood) return 'Informe o bairro do endereço.';
  if (!address.city) return 'Informe a cidade do endereço.';
  if (!/^[A-Z]{2}$/.test(address.region || '')) return 'Informe a UF do endereço com duas letras.';
  return '';
}
function addressFromForm(data, existing = {}) {
  return normalizeAddress({
    ...existing,
    label: existing.label || 'Endereço do pedido',
    postalCode: data.postalCode,
    street: data.street,
    number: data.number,
    complement: data.complement,
    neighborhood: data.neighborhood,
    city: data.city,
    region: data.region,
    reference: data.reference,
    primary: existing.primary ?? false
  }, existing.id);
}
function addressFieldsMarkup(address = {}, { required = false, action = '' } = {}) {
  const mandatory = required ? ' required' : '';
  const fieldAction = action ? ` data-action="${esc(action)}"` : '';
  return `<div class="field"><label>CEP${required ? ' *' : ''}</label><input name="postalCode" inputmode="numeric" maxlength="9" autocomplete="postal-code" value="${esc(formatPostalCode(address.postalCode))}" placeholder="00000-000"${mandatory}${fieldAction}></div><div class="field full"><label>RUA / AVENIDA${required ? ' *' : ''}</label><input name="street" autocomplete="address-line1" value="${esc(address.street)}" placeholder="Nome da rua, avenida ou travessa"${mandatory}${fieldAction}></div><div class="field"><label>NÚMERO${required ? ' *' : ''}</label><input name="number" value="${esc(address.number)}" placeholder="Número ou S/N"${mandatory}${fieldAction}></div><div class="field"><label>COMPLEMENTO</label><input name="complement" autocomplete="address-line2" value="${esc(address.complement)}" placeholder="Apartamento, bloco, casa..."${fieldAction}></div><div class="field"><label>BAIRRO${required ? ' *' : ''}</label><input name="neighborhood" value="${esc(address.neighborhood)}" placeholder="Bairro"${mandatory}${fieldAction}></div><div class="field"><label>CIDADE${required ? ' *' : ''}</label><input name="city" autocomplete="address-level2" value="${esc(address.city)}" placeholder="Cidade"${mandatory}${fieldAction}></div><div class="field"><label>UF${required ? ' *' : ''}</label><input name="region" maxlength="2" autocomplete="address-level1" value="${esc(address.region)}" placeholder="SP"${mandatory}${fieldAction}></div><div class="field"><label>PONTO DE REFERÊNCIA</label><input name="reference" value="${esc(address.reference)}" placeholder="Portaria, comércio próximo..."${fieldAction}></div>`;
}
function formatCnpj(value = '') {
  return String(value).replace(/\D/g, '').slice(0, 14)
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}
function formatCpfCnpj(value = '') {
  const digits = String(value).replace(/\D/g, '').slice(0, 14);
  if (digits.length <= 11) {
    return digits
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2');
  }
  return formatCnpj(digits);
}
function isValidCpf(value = '') {
  const digits = String(value).replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  const verifier = length => {
    const total = digits.slice(0, length).split('').reduce((sum, digit, index) => sum + Number(digit) * (length + 1 - index), 0);
    const remainder = (total * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };
  return verifier(9) === Number(digits[9]) && verifier(10) === Number(digits[10]);
}
function isValidCpfCnpj(value = '') {
  const digits = String(value).replace(/\D/g, '');
  return digits.length === 11 ? isValidCpf(digits) : digits.length === 14 ? isValidCnpj(digits) : false;
}
function isValidCnpj(value = '') {
  const digits = String(value).replace(/\D/g, '');
  if (digits.length !== 14 || /^(\d)\1{13}$/.test(digits)) return false;
  const verifier = (base, weights) => {
    const total = [...base].reduce((sum, digit, index) => sum + Number(digit) * weights[index], 0);
    const remainder = total % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };
  return verifier(digits.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) === Number(digits[12])
    && verifier(digits.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]) === Number(digits[13]);
}
function formatFileSize(bytes = 0) {
  const size = Number(bytes || 0);
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} KB`;
  return `${(size / (1024 * 1024)).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB`;
}
function validateCompanyDocument(file) {
  if (!file) return { valid: false, error: 'Escolha um arquivo para anexar.' };
  const name = String(file.name || '').trim();
  const extension = name.includes('.') ? name.split('.').at(-1).toLowerCase() : '';
  if (!name || !ALLOWED_COMPANY_DOCUMENT_EXTENSIONS.has(extension)) return { valid: false, error: 'Formato não permitido. Envie PDF, imagem, Word, Excel, TXT ou CSV.' };
  if (!Number.isFinite(Number(file.size)) || Number(file.size) <= 0) return { valid: false, error: 'O arquivo está vazio ou não pôde ser lido.' };
  if (Number(file.size) > MAX_COMPANY_DOCUMENT_BYTES) return { valid: false, error: 'O arquivo ultrapassa o limite de 10 MB.' };
  const type = String(file.type || '').toLowerCase().split(';')[0];
  if (type && !ALLOWED_COMPANY_DOCUMENT_TYPES.has(type)) return { valid: false, error: 'O tipo do arquivo não é aceito por segurança.' };
  return { valid: true, error: '', extension };
}
function companyDocumentStorageAvailable() {
  return cloudConnection.authenticated && !['locked', 'connecting', 'unconfigured'].includes(cloudConnection.status);
}
async function saveCompanyDocument(id, file, scope = 'company') {
  const contentType = file.type || 'application/octet-stream';
  const upload = await apiRequest('/api/documents?operation=upload-url', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scope, id, fileName: file.name, contentType, size: Number(file.size) })
  });
  if (!upload.signedUrl || !upload.path) throw new Error('O servidor não forneceu um endereço seguro para enviar o documento.');
  const response = await fetch(upload.signedUrl, {
    method: 'PUT',
    headers: { 'Content-Type': contentType, 'x-upsert': 'false' },
    body: file
  });
  if (!response.ok) {
    const error = new Error('Não foi possível enviar o documento para o armazenamento seguro do Supabase.');
    error.status = Number(response.status || 0);
    throw error;
  }
  return { signedUrl: upload.signedUrl, path: upload.path };
}
async function readCompanyDocument(id, scope = 'company') {
  const result = await apiRequest(`/api/documents?operation=download-url&scope=${encodeURIComponent(scope)}&id=${encodeURIComponent(id)}`);
  if (!result.signedUrl) throw new Error('O servidor não forneceu um link seguro para baixar o documento.');
  return result.signedUrl;
}
async function deleteCompanyDocument(id, scope = 'company') {
  const endpoint = scope === 'company'
    ? `/api/documents?id=${encodeURIComponent(id)}`
    : `/api/documents?scope=${encodeURIComponent(scope)}&id=${encodeURIComponent(id)}`;
  return apiRequest(endpoint, { method: 'DELETE' });
}
function sum(records, field = 'amount') { return records.reduce((total, record) => total + Number(record[field] || 0), 0); }
function customerOrders(customer) {
  return state.orders.filter(order => order.customerId === customer.id || normalize(order.customer) === normalize(customer.name));
}
function customerSales(customer) { return state.sales.filter(sale => sale.customerId === customer.id); }
function createDeliveryRecord({ sourceType, sourceId, kind, customer, address, scheduledDate }) {
  return {
    id: uid('ent'),
    sourceType,
    sourceId,
    kind,
    customerId: customer.id,
    customer: customer.name,
    phone: customer.phone || '',
    address: { ...address },
    scheduledDate: scheduledDate || isoToday(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
    completedAt: ''
  };
}
function syncRepairDeliveries(order, customer, address) {
  const existing = state.deliveries.filter(delivery => delivery.sourceType === 'order' && delivery.sourceId === order.id);
  if (order.attendanceType !== 'pickup_return' || order.status === 'cancelled') {
    existing.filter(delivery => !['completed', 'cancelled'].includes(delivery.status)).forEach(delivery => { delivery.status = 'cancelled'; });
    return;
  }
  for (const [kind, scheduledDate] of [['repair_pickup', order.createdAt], ['repair_return', order.dueAt]]) {
    const delivery = existing.find(item => item.kind === kind && item.status !== 'cancelled');
    if (delivery) {
      delivery.customerId = customer.id;
      delivery.customer = customer.name;
      delivery.phone = customer.phone || '';
      delivery.address = { ...address };
      delivery.scheduledDate = scheduledDate;
    } else state.deliveries.unshift(createDeliveryRecord({ sourceType: 'order', sourceId: order.id, kind, customer, address, scheduledDate }));
  }
}
function completeOrderDeliveries(order) {
  if (order.attendanceType !== 'pickup_return') return;
  state.deliveries.filter(delivery => delivery.sourceType === 'order' && delivery.sourceId === order.id && delivery.status !== 'cancelled').forEach(delivery => {
    delivery.status = 'completed';
    delivery.completedAt ||= new Date().toISOString();
  });
}
function recordActivity(kind, description) {
  state.activity.unshift({ id: uid('log'), kind, description, createdAt: new Date().toISOString() });
  state.activity = state.activity.slice(0, 80);
}
function statusLabel(status) { return statusMap[status]?.[0] || status; }
function checklistStatus(value) { return value === true || value === 'ok' ? 'OK' : value === 'attention' ? 'Atenção' : 'Não testado'; }
function serviceName(id, order = null) { return state.services.find(s => s.id === id)?.name || order?.serviceName || order?.issue || 'Serviço personalizado'; }
function orderParts(order = {}) { return Array.isArray(order.parts) ? order.parts : []; }
function orderPartsCost(parts = []) { return parts.reduce((total, part) => total + Number(part.cost || 0) * Number(part.quantity || 0), 0); }
function updateOrderPartReservation(order, nextParts, shouldReserve, sourceId = order.id || 'Nova ordem') {
  const previousReserved = order.partsReserved ? orderParts(order) : [];
  const nextReserved = shouldReserve ? nextParts : [];
  const previousById = new Map(previousReserved.map(part => [part.productId, Number(part.quantity || 0)]));
  const nextById = new Map(nextReserved.map(part => [part.productId, Number(part.quantity || 0)]));
  for (const product of state.products) {
    const delta = Number(nextById.get(product.id) || 0) - Number(previousById.get(product.id) || 0);
    if (delta > Number(product.stock || 0)) return `Estoque insuficiente de ${product.name}. Disponível: ${product.stock}.`;
  }
  for (const product of state.products) {
    const delta = Number(nextById.get(product.id) || 0) - Number(previousById.get(product.id) || 0);
    if (delta) {
      product.stock = Number(product.stock || 0) - delta;
      state.stockMovements.unshift({ id: uid('mov'), productId: product.id, productName: product.name, type: delta > 0 ? 'out' : 'in', quantity: Math.abs(delta), reason: `${delta > 0 ? 'Reserva' : 'Devolução'} de peça · ${sourceId}`, createdAt: new Date().toISOString() });
    }
  }
  state.stockMovements = state.stockMovements.slice(0, 200);
  return '';
}
function paymentLabel(record = {}) { return record.paymentDetails || PAYMENT_LABELS[record.payment] || record.payment || 'Não informado'; }
function pageHeading(eyebrow, title, subtitle, actions = '') {
  return `<div class="page-heading page-header"><div><p class="eyebrow">${esc(eyebrow)}</p><h1 class="page-title">${esc(title)}</h1><p>${esc(subtitle)}</p></div>${actions ? `<div class="heading-actions page-actions">${actions}</div>` : ''}</div>`;
}
function emptyState(title, description, action = '') {
  return `<div class="empty-state"><span class="empty-icon" aria-hidden="true">◇</span><strong>${esc(title)}</strong><p>${esc(description)}</p>${action}</div>`;
}
function associateFormLabels(root = document) {
  root.querySelectorAll('.field').forEach((field, index) => {
    const label = field.querySelector(':scope > label');
    const control = field.querySelector(':scope > input, :scope > select, :scope > textarea');
    if (!label || !control || label.contains(control)) return;
    if (!control.id) {
      const scope = root.id || currentView || 'cellf';
      const name = String(control.name || `campo-${index}`).replace(/[^a-zA-Z0-9_-]/g, '-');
      control.id = `${scope}-${name}-${index}`;
    }
    label.htmlFor = control.id;
  });
}
function syncShell() {
  globalThis.CellfBranding?.apply(state.settings);
  const profile = document.querySelector('#profile-name');
  const role = document.querySelector('#profile-role');
  const avatar = document.querySelector('.user-card .avatar');
  const breadcrumbBrand = document.querySelector('.breadcrumb > span:first-child');
  const topbarDate = document.querySelector('#topbar-date');
  if (profile) profile.textContent = state.settings.managerName || 'Equipe Cellf';
  if (role) role.textContent = state.settings.managerRole || 'Administrador';
  if (avatar) avatar.textContent = initials(state.settings.managerName);
  if (breadcrumbBrand) breadcrumbBrand.textContent = state.settings.companyName || 'Cellf';
  if (topbarDate) topbarDate.textContent = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }).format(new Date()).replaceAll('.', '');
  if (typeof document.title === 'string') document.title = [state.settings.companyName || 'Cellf', state.settings.slogan ?? 'Reparo e Comércio'].filter(Boolean).join(' — ');
}

function renderDashboard() {
  const today = isoToday();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  const firstName = (state.settings.managerName || 'equipe').trim().split(/\s+/)[0];
  const fullDate = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }).format(new Date()).toUpperCase();
  const active = state.orders.filter(order => !['ready', 'delivered', 'cancelled'].includes(order.status));
  const ready = state.orders.filter(order => order.status === 'ready');
  const lowProducts = state.products.filter(product => product.stock <= product.minimum).sort((a, b) => a.stock - b.stock);
  const openPayables = state.payables.filter(payable => !payable.paid);
  const payable = sum(openPayables);
  const todaySales = state.sales.filter(sale => String(sale.createdAt).slice(0, 10) === today && sale.status === 'paid');
  const todayServices = state.orders.filter(order => order.status === 'delivered' && String(order.deliveredAt || order.createdAt).slice(0, 10) === today);
  const todayRevenue = productSalesRevenue(todaySales) + sum(todayServices, 'value');
  const dailyGoal = Number(state.settings.dailyRevenueGoal || 0);
  const goalProgress = dailyGoal ? Math.min(Math.round((todayRevenue / dailyGoal) * 100), 999) : 0;
  const recentOrders = [...state.orders].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, 5);
  const reminders = state.orders.filter(order => order.reminderAt && order.reminder).sort((a, b) => a.reminderAt.localeCompare(b.reminderAt)).slice(0, 3);
  const appointmentCount = state.appointments.filter(appointment => appointment.date === today && appointment.status !== 'cancelled').length;
  content.innerHTML = `
    ${pageHeading(fullDate, `${greeting}, ${firstName}.`, 'Acompanhe o que precisa da sua atenção hoje.', '<button class="ghost-button" data-view="agenda">◷ Ver agenda</button><button class="primary-button" data-action="new-order">＋ Nova ordem</button>')}
    <div class="stats-grid">
      ${statCard('ORDENS EM ANDAMENTO', active.length, '⌁', `${active.filter(order => order.dueAt < today).length} com prazo vencido`, true)}
      ${statCard('PRONTAS PARA RETIRADA', ready.length, '✓', ready.length ? 'Aguardando contato com os clientes' : 'Nenhum aparelho aguardando')}
      ${statCard('FATURAMENTO DE HOJE', brl.format(todayRevenue), '↗', dailyGoal ? `${goalProgress}% da meta de ${brl.format(dailyGoal)}` : `${todaySales.length} vendas · ${todayServices.length} serviços`)}
      ${statCard('CONTAS EM ABERTO', brl.format(payable), '↘', `${openPayables.filter(item => item.dueAt < today).length} vencidas · ${openPayables.length} no total`)}
    </div>
    <section class="quick-actions" aria-label="Ações rápidas">
      <button class="quick-action action-card" data-action="new-order"><span aria-hidden="true">▤</span><strong>Abrir ordem</strong><small>Registrar um novo aparelho</small></button>
      <button class="quick-action action-card" data-view="sales"><span aria-hidden="true">◈</span><strong>Nova venda</strong><small>Ir para o ponto de venda</small></button>
      <button class="quick-action action-card" data-action="new-customer"><span aria-hidden="true">♧</span><strong>Cadastrar cliente</strong><small>Adicionar contato à carteira</small></button>
      <button class="quick-action action-card" data-action="new-appointment"><span aria-hidden="true">◷</span><strong>Agendar atendimento</strong><small>${appointmentCount} ${appointmentCount === 1 ? 'compromisso hoje' : 'compromissos hoje'}</small></button>
    </section>
    <div class="dashboard-grid">
      <section class="card">
        <header class="card-header"><div><p class="eyebrow">MOVIMENTO RECENTE</p><h2>Ordens em andamento</h2></div><button class="text-button" data-view="orders">Ver todas →</button></header>
        <div class="orders-list">${recentOrders.length ? recentOrders.map(orderRow).join('') : emptyState('Nenhuma ordem registrada', 'Abra a primeira ordem para acompanhar seus reparos.')}</div>
      </section>
      <section class="card imei-card">
        <div class="imei-inner"><div class="imei-icon">⌕</div><h2>Consulta rápida de IMEI</h2><p>Verifique a situação legal de um aparelho antes de recebê-lo ou revendê-lo.</p>
          <form class="imei-form" id="imei-form"><input id="imei-input" inputmode="numeric" maxlength="18" placeholder="Digite os 15 dígitos" aria-label="IMEI" required><button aria-label="Consultar IMEI">→</button></form>
          <div class="imei-hint"><span>ⓘ</span><span>Integração segura via Infosimples / Anatel</span></div><div id="imei-result" role="status"></div>
        </div>
      </section>
    </div>
    <div class="bottom-grid">
      <section class="card"><header class="card-header"><div><p class="eyebrow">INVENTÁRIO</p><h2>Atenção ao estoque</h2></div><button class="text-button" data-view="products">Gerenciar →</button></header>
        <div class="stock-list">${lowProducts.length ? lowProducts.slice(0, 5).map(stockRow).join('') : emptyState('Estoque em dia', 'Nenhum produto está abaixo do mínimo configurado.')}</div>
      </section>
      <section class="card"><header class="card-header"><div><p class="eyebrow">AGENDA</p><h2>Próximos lembretes</h2></div><button class="text-button" id="open-reminders">Ver central →</button></header>
        <div class="reminders">${reminders.length ? reminders.map(reminderRow).join('') : emptyState('Tudo organizado', 'Nenhum lembrete pendente para suas ordens.')}</div>
      </section>
    </div>`;
  document.querySelector('#imei-form').addEventListener('submit', consultImei);
  document.querySelector('#open-reminders')?.addEventListener('click', openNotifications);
}

function statCard(label, value, icon, caption, highlight = false) {
  return `<article class="stat-card ${highlight ? 'highlight' : ''}"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><strong class="stat-value">${value}</strong><span class="stat-caption">${caption}</span></article>`;
}
function orderRow(o) {
  const deviceInitials = String(o.device || '').split(' ').map(part => part[0]).slice(0, 2).join('');
  return `<div class="order-row"><div class="device-thumb">${esc(deviceInitials)}</div><div class="order-main"><strong>${esc(o.customer)}</strong><small>${esc(o.id)} · ${formatDate(o.createdAt)}</small></div><div class="order-device"><strong>${esc(o.device)}</strong><small>${esc(o.issue)}</small></div><span class="status order-status ${statusMap[o.status]?.[1] || ''}" title="${esc(statusLabel(o.status))}">${esc(statusLabel(o.status))}</span><strong class="money order-value">${o.value == null ? 'A consultar' : brl.format(o.value)}</strong><button class="more-button" data-action="view-order" data-id="${esc(o.id)}" aria-label="Ver ordem ${esc(o.id)}">•••</button></div>`;
}
function stockRow(p) {
  const ratio = Math.min(100, Math.round((p.stock / Math.max(p.minimum * 3, 1)) * 100));
  return `<div class="stock-row"><div><strong>${esc(p.name)}</strong><small>${esc(p.sku)} · Mín. ${p.minimum}</small></div><span>${p.stock} un.</span><div class="stock-bar ${p.stock <= p.minimum ? 'danger' : ''}"><i style="width:${ratio}%"></i></div><strong class="money">${brl.format(p.price)}</strong></div>`;
}
function reminderRow(o) {
  const d = new Date(o.reminderAt);
  return `<div class="reminder"><div class="reminder-date"><span><strong>${String(d.getDate()).padStart(2,'0')}</strong>${d.toLocaleDateString('pt-BR',{month:'short'}).replace('.','').toUpperCase()}</span></div><div><strong>${esc(o.customer)} · ${esc(o.device)}</strong><small>${esc(o.reminder)} · ${d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</small></div></div>`;
}

function renderProducts() {
  const lowStock = state.products.filter(product => product.stock <= product.minimum);
  const stockCost = state.products.reduce((total, product) => total + Number(product.cost || 0) * Number(product.stock || 0), 0);
  const stockRetail = state.products.reduce((total, product) => total + Number(product.price || 0) * Number(product.stock || 0), 0);
  content.innerHTML = `${pageHeading('INVENTÁRIO', 'Produtos e estoque', `${state.products.length} produtos cadastrados na sua loja`, '<button class="ghost-button" data-action="stock-movement">↕ Movimentar estoque</button><button class="primary-button" data-action="new-product">＋ Novo produto</button>')}
  <div class="summary-strip insight-grid">
    ${statCard('PRODUTOS CADASTRADOS', state.products.length, '◇', `${new Set(state.products.map(product => product.category)).size} categorias`)}
    ${statCard('ESTOQUE BAIXO', lowStock.length, '!', lowStock.length ? 'Precisam de reposição' : 'Nenhum item em alerta')}
    ${statCard('CUSTO DO ESTOQUE', brl.format(stockCost), '↘', `${state.products.reduce((total, product) => total + Number(product.stock || 0), 0)} unidades disponíveis`)}
    ${statCard('VALOR POTENCIAL', brl.format(stockRetail), '↗', 'Considerando o preço de venda')}
  </div>
  ${tableShell('products', `<option value="">Todas as categorias</option><option value="__low__">Estoque baixo</option>${[...new Set(state.products.map(product => product.category))].map(category => `<option value="${esc(category)}">${esc(category)}</option>`).join('')}`, productRows(state.products), productMobile(state.products), state.products.length)}`;
  bindTableFilter('products');
}
function productRows(list) {
  return `<thead><tr><th>PRODUTO</th><th>CATEGORIA</th><th>PREÇO</th><th>ESTOQUE</th><th>STATUS</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${list.length ? list.map(product => `<tr><td><div class="cell-main"><span class="product-thumb">${esc(product.name?.[0] || 'P')}</span><span><strong>${esc(product.name)}</strong><small>${esc(product.sku)}${product.online ? ' · Loja online' : ''}</small></span></div></td><td>${esc(product.category)}</td><td class="money">${brl.format(product.price)}</td><td><span class="stock-pill ${product.stock <= product.minimum ? 'low' : ''}">${product.stock} un.</span><br><small>Mínimo: ${product.minimum}</small></td><td><span class="status ${product.stock <= product.minimum ? 'overdue' : 'ready'}">${product.stock === 0 ? 'Sem estoque' : product.stock <= product.minimum ? 'Estoque baixo' : 'Disponível'}</span></td><td><button class="more-button" data-action="edit-product" data-id="${esc(product.id)}" aria-label="Editar ${esc(product.name)}">•••</button></td></tr>`).join('') : '<tr><td colspan="6"><div class="table-empty">Nenhum produto encontrado.</div></td></tr>'}</tbody>`;
}
function productMobile(list) { return list.map(product => `<article class="mobile-card"><div class="mobile-card-top"><div><strong>${esc(product.name)}</strong><small>${esc(product.sku)} · ${esc(product.category)}</small></div><button class="more-button" data-action="edit-product" data-id="${esc(product.id)}" aria-label="Editar produto">•••</button></div><div class="mobile-card-bottom"><span>${Number(product.stock || 0)} un.</span><strong class="money">${brl.format(product.price)}</strong></div></article>`).join(''); }

const SERVICE_CATEGORIES = ['Tela', 'Conector', 'Bateria', 'Vírus', 'Software', 'Desbloqueio', 'Reparo de placa', 'Tampa traseira', 'Carcaça', 'Periféricos'];
let selectedServiceModel = '';
const serviceCategoryOptions = selected => SERVICE_CATEGORIES.map(category => `<option value="${esc(category)}" ${selected === category ? 'selected' : ''}>${esc(category)}</option>`).join('');
const servicesForModel = model => state.services.filter(service => service.model === model);

function renderServices() {
  const models = (state.deviceModels || []).slice().sort((a, b) => a.localeCompare(b, 'pt-BR'));
  if (selectedServiceModel && !models.includes(selectedServiceModel)) selectedServiceModel = '';
  if (!selectedServiceModel) {
    content.innerHTML = `${pageHeading('CATÁLOGO', 'Serviços por modelo', 'Selecione um aparelho para consultar e cadastrar os reparos.', '<button class="ghost-button" data-action="bulk-service">Cadastro em massa</button><button class="primary-button" data-action="new-device-model">＋ Novo modelo</button>')}
      <div class="service-model-summary"><span>${models.length} ${models.length === 1 ? 'modelo' : 'modelos'}</span><span>${state.services.length} ${state.services.length === 1 ? 'serviço cadastrado' : 'serviços cadastrados'}</span></div>
      ${models.length ? `<div class="service-model-grid">${models.map(model => `<article class="service-model-tile"><button class="service-model-card" data-action="open-service-model" data-model="${esc(model)}"><span class="service-model-glyph" aria-hidden="true">▣</span><span><strong>${esc(model)}</strong><small>${servicesForModel(model).length} ${servicesForModel(model).length === 1 ? 'reparo cadastrado' : 'reparos cadastrados'}</small></span><span aria-hidden="true">↗</span></button>${currentAccess.admin ? `<button class="service-model-delete" type="button" data-action="delete-device-model" data-model="${esc(model)}" aria-label="Excluir modelo ${esc(model)}" title="Excluir modelo">×</button>` : ''}</article>`).join('')}</div>` : `<div class="empty-state"><span class="empty-state-icon">▣</span><h2>Nenhum modelo cadastrado</h2><p>Cadastre o primeiro aparelho para montar sua ficha de reparos.</p><button class="primary-button" data-action="new-device-model">Cadastrar modelo</button></div>`}`;
    return;
  }
  const list = servicesForModel(selectedServiceModel);
  content.innerHTML = `${pageHeading('CATÁLOGO · MODELO', selectedServiceModel, `${list.length} ${list.length === 1 ? 'reparo cadastrado' : 'reparos cadastrados'}`, `<button class="ghost-button" data-action="back-service-models">← Modelos</button><button class="primary-button" data-action="new-service" data-model="${esc(selectedServiceModel)}">＋ Novo serviço</button>`)}
    <div class="service-category-grid">${SERVICE_CATEGORIES.map(category => { const entries = list.filter(service => service.category === category); return `<section class="service-category-card"><header><h2>${esc(category)}</h2><span>${entries.length}</span></header>${entries.length ? entries.map(service => `<article class="service-entry"><div><strong>${esc(service.name)}</strong><small>${service.deadline ? `Prazo: ${esc(service.deadline)}` : 'Prazo não informado'}${service.notes ? ` · ${esc(service.notes)}` : ''}</small><small>${service.photos?.length || 0} foto(s)${service.videoUrl ? ' · vídeo de instrução' : ''}</small></div><div class="service-entry-actions"><strong>${brl.format(Number(service.price || 0))}</strong><button class="ghost-button" data-action="edit-service" data-id="${esc(service.id)}">Ver ficha / editar</button></div></article>`).join('') : '<p class="service-category-empty">Nenhum reparo cadastrado.</p>'}</section>`; }).join('')}</div>`;
}
function serviceRows(list) { return `<thead><tr><th>SERVIÇO</th><th>MODELO</th><th>CATEGORIA</th><th>VALOR</th><th>PRAZO</th></tr></thead><tbody>${list.map(service => `<tr><td>${esc(service.name)}</td><td>${esc(service.model || '')}</td><td>${esc(service.category)}</td><td>${brl.format(Number(service.price || 0))}</td><td>${esc(service.deadline || '')}</td></tr>`).join('')}</tbody>`; }
function serviceMobile(list) { return list.map(service => `<article class="mobile-card"><strong>${esc(service.name)}</strong><small>${esc(service.model || '')} · ${esc(service.category)}</small><strong class="money">${brl.format(Number(service.price || 0))}</strong></article>`).join(''); }

function renderCustomers() {
  const active = state.customers.filter(customer => customer.active !== false);
  const recurring = active.filter(customer => customerOrders(customer).length + customerSales(customer).length > 1);
  const currentMonth = isoToday().slice(0, 7);
  const recent = active.filter(customer => String(customer.createdAt || '').slice(0, 7) === currentMonth);
  content.innerHTML = `${pageHeading('RELACIONAMENTO', 'Clientes', `${active.length} clientes na carteira da Cellf`, '<button class="primary-button" data-action="new-customer">＋ Novo cliente</button>')}
    <div class="summary-strip insight-grid">${statCard('CLIENTES ATIVOS', active.length, '♧', `${state.customers.length - active.length} inativos`)}${statCard('CLIENTES RECORRENTES', recurring.length, '↻', 'Com mais de um atendimento')}${statCard('NOVOS ESTE MÊS', recent.length, '＋', 'Cadastros no mês atual')}${statCard('COM ORDENS ABERTAS', active.filter(customer => customerOrders(customer).some(order => !['delivered', 'cancelled'].includes(order.status))).length, '⌁', 'Acompanhamento em andamento')}</div>
    ${tableShell('customers', '<option value="">Todos os clientes</option><option value="active-orders">Com ordens abertas</option><option value="recurring">Recorrentes</option><option value="inactive">Inativos</option>', customerRows(state.customers), customerMobile(state.customers), state.customers.length)}`;
  bindTableFilter('customers');
  cellfExtensions?.renderRelationships();
}

function customerRows(list) {
  return `<thead><tr><th>CLIENTE</th><th>CONTATO</th><th>ATENDIMENTOS</th><th>TOTAL MOVIMENTADO</th><th>ÚLTIMO ATENDIMENTO</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${list.length ? list.map(customer => {
    const orders = customerOrders(customer);
    const sales = customerSales(customer);
    const last = [...orders.map(order => order.createdAt), ...sales.map(sale => String(sale.createdAt).slice(0, 10))].filter(Boolean).sort().at(-1);
    const total = sum(orders.filter(order => order.status !== 'cancelled'), 'value') + productSalesRevenue(sales.filter(sale => sale.status === 'paid'));
    return `<tr><td><div class="cell-main"><span class="customer-avatar avatar">${esc(initials(customer.name))}</span><span><strong>${esc(customer.name)}</strong><small>${customer.active === false ? 'Cadastro inativo' : esc(customer.document || 'Cliente Cellf')}</small></span></div></td><td>${esc(customer.phone || '—')}<br><small>${esc(customer.email || 'Sem e-mail')}</small></td><td>${orders.length} ${orders.length === 1 ? 'ordem' : 'ordens'} · ${sales.length} ${sales.length === 1 ? 'venda' : 'vendas'}</td><td class="money">${brl.format(total)}</td><td>${formatDate(last)}</td><td><button class="more-button" data-action="view-customer" data-id="${esc(customer.id)}" aria-label="Ver ${esc(customer.name)}">•••</button></td></tr>`;
  }).join('') : '<tr><td colspan="6"><div class="table-empty">Nenhum cliente encontrado.</div></td></tr>'}</tbody>`;
}

function customerMobile(list) {
  return list.map(customer => `<article class="mobile-card customer-card"><div class="mobile-card-top"><div class="customer-meta"><span class="customer-avatar avatar">${esc(initials(customer.name))}</span><div><strong>${esc(customer.name)}</strong><small>${esc(customer.phone || 'Telefone não informado')}</small></div></div><button class="more-button" data-action="view-customer" data-id="${esc(customer.id)}" aria-label="Ver cliente">•••</button></div><div class="mobile-card-bottom"><span>${customerOrders(customer).length} atendimentos</span><strong class="money">${brl.format(sum(customerSales(customer), 'total'))}</strong></div></article>`).join('');
}

function renderOrders() {
  const open = state.orders.filter(order => !['delivered', 'cancelled'].includes(order.status));
  const overdue = open.filter(order => order.dueAt < isoToday());
  const completed = state.orders.filter(order => order.status === 'delivered');
  const quotes = state.orders.filter(order => order.value != null && order.quoteStatus);
  const approvedQuotes = quotes.filter(order => order.quoteStatus === 'approved');
  const pendingQuotes = quotes.filter(order => order.quoteStatus === 'pending');
  const conversion = quotes.length ? Math.round((approvedQuotes.length / quotes.length) * 100) : 0;
  content.innerHTML = `${pageHeading('ASSISTÊNCIA TÉCNICA', 'Ordens de serviço', `${open.length} ordens em acompanhamento`, '<button class="ghost-button" data-view="agenda">◷ Agenda de entregas</button><button class="primary-button" data-action="new-order">＋ Nova ordem</button>')}
  <div class="summary-strip insight-grid">${statCard('EM ANÁLISE', state.orders.filter(order => order.status === 'analysis').length, '⌕', 'Aguardando diagnóstico')}${statCard('CONVERSÃO DE ORÇAMENTOS', `${conversion}%`, '↗', `${approvedQuotes.length} aprovados · ${pendingQuotes.length} pendentes`)}${statCard('PRONTAS', state.orders.filter(order => order.status === 'ready').length, '✓', 'Disponíveis para retirada')}${statCard('VALOR EM ABERTO', brl.format(sum(open, 'value')), '⌁', `${overdue.length} com prazo vencido · ${completed.length} entregues`)}</div>
  <section class="repair-bench" aria-labelledby="repair-bench-title"><header><div><p class="eyebrow">MESA TÉCNICA</p><h2 id="repair-bench-title">Fluxo da bancada</h2></div><small>Abra uma ordem para consultar checklist, fotos e orçamento</small></header><div class="repair-bench-grid">${[['analysis','Em análise'],['waiting','Aguardando'],['progress','Em reparo'],['ready','Prontos']].map(([status, label]) => { const items = state.orders.filter(order => order.status === status || status === 'progress' && order.status === 'approved'); return `<div class="bench-column"><div class="bench-column-heading"><strong>${label}</strong><span>${items.length}</span></div>${items.length ? items.map(order => `<button data-action="view-order" data-id="${esc(order.id)}"><strong>${esc(order.device)}</strong><small>${esc(order.customer)} · ${esc(order.id)}</small><span>${order.value == null ? 'A consultar' : brl.format(order.value)}</span></button>`).join('') : '<p>Nenhuma ordem</p>'}</div>`; }).join('')}</div></section>
  ${tableShell('orders', `<option value="">Todos os status</option><option value="quote-pending">Orçamento pendente</option><option value="quote-approved">Orçamento aprovado</option><option value="quote-rejected">Orçamento recusado</option><option value="overdue">Prazo vencido</option>${Object.entries(statusMap).map(([value, [label]]) => `<option value="${value}">${label}</option>`).join('')}`, orderRows(state.orders), orderMobile(state.orders), state.orders.length)}`;
  bindTableFilter('orders');
}
function orderRows(list) {
  return `<thead><tr><th>ORDEM / CLIENTE</th><th>APARELHO</th><th>SERVIÇO</th><th>PREVISÃO</th><th>VALOR</th><th>STATUS</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${list.length ? list.map(order => {
    const overdue = order.dueAt < isoToday() && !['delivered', 'cancelled'].includes(order.status);
    return `<tr><td><div class="cell-main"><span class="product-thumb">${esc(order.id.slice(-2))}</span><span><strong>${esc(order.customer)}</strong><small>${esc(order.id)} · ${esc(ATTENDANCE_LABELS[order.attendanceType] || ATTENDANCE_LABELS.in_store_service)}</small></span></div></td><td><strong>${esc(order.device)}</strong><br><small>${esc(order.issue)}</small></td><td>${esc(serviceName(order.serviceId, order))}<br><span class="quote-pill quote-${esc(order.quoteStatus || 'pending')}">${esc(QUOTE_STATUS_LABELS[order.quoteStatus] || QUOTE_STATUS_LABELS.pending)}</span></td><td><span class="${overdue ? 'text-danger' : ''}">${formatDate(order.dueAt)}</span>${overdue ? '<br><small class="text-danger">Prazo vencido</small>' : ''}</td><td class="money">${order.value == null ? 'A consultar' : brl.format(order.value)}</td><td><select class="inline-status" data-action="order-status" data-id="${esc(order.id)}" aria-label="Status da ordem ${esc(order.id)}">${Object.entries(statusMap).map(([value, [label]]) => `<option value="${value}" ${order.status === value ? 'selected' : ''}>${label}</option>`).join('')}</select></td><td><button class="more-button" data-action="view-order" data-id="${esc(order.id)}" aria-label="Ver ordem ${esc(order.id)}">•••</button></td></tr>`;
  }).join('') : '<tr><td colspan="7"><div class="table-empty">Nenhuma ordem encontrada.</div></td></tr>'}</tbody>`;
}
function orderMobile(list) { return list.map(order => `<article class="mobile-card"><div class="mobile-card-top"><div><strong>${esc(order.customer)}</strong><small>${esc(order.id)} · ${esc(order.device)}</small></div><button class="more-button" data-action="view-order" data-id="${esc(order.id)}" aria-label="Ver ordem">•••</button></div><div class="mobile-card-bottom"><span class="status order-status ${statusMap[order.status]?.[1] || 'waiting'}" title="${esc(statusLabel(order.status))}">${esc(statusLabel(order.status))}</span><span class="quote-pill quote-${esc(order.quoteStatus || 'pending')}">${esc(QUOTE_STATUS_LABELS[order.quoteStatus] || QUOTE_STATUS_LABELS.pending)}</span><strong class="money order-value">${order.value == null ? 'A consultar' : brl.format(order.value)}</strong></div></article>`).join(''); }

function deliveryStatusClass(status) {
  return { scheduled: 'analysis', in_transit: 'progress', completed: 'paid', cancelled: 'overdue' }[status] || 'waiting';
}
function renderDeliveries() {
  const active = state.deliveries.filter(delivery => !['completed', 'cancelled'].includes(delivery.status));
  const today = active.filter(delivery => delivery.scheduledDate === isoToday());
  const pickups = active.filter(delivery => delivery.kind === 'repair_pickup');
  const completed = state.deliveries.filter(delivery => delivery.status === 'completed');
  content.innerHTML = `${pageHeading('LOGÍSTICA', 'Entregas e busca e leva', `${active.length} ${active.length === 1 ? 'movimentação pendente' : 'movimentações pendentes'}`, '<button class="ghost-button" data-view="orders">⌁ Ordens de serviço</button><button class="primary-button" data-view="sales">＋ Nova entrega</button>')}
    <div class="summary-strip insight-grid">${statCard('PENDENTES', active.length, '↗', `${active.filter(delivery => delivery.scheduledDate < isoToday()).length} em atraso`, true)}${statCard('PARA HOJE', today.length, '◷', 'Entregas e coletas do dia')}${statCard('BUSCAS DE APARELHOS', pickups.length, '⌁', 'Coletas aguardando saída')}${statCard('CONCLUÍDAS', completed.length, '✓', 'Movimentações finalizadas')}</div>
    ${tableShell('deliveries', '<option value="">Todas as movimentações</option><option value="scheduled">Agendadas</option><option value="in_transit">Em andamento</option><option value="sale_delivery">Entrega de compra</option><option value="repair_pickup">Busca de aparelho</option><option value="repair_return">Devolução do reparo</option><option value="completed">Concluídas</option><option value="cancelled">Canceladas</option>', deliveryRows(state.deliveries), deliveryMobile(state.deliveries), state.deliveries.length)}`;
  bindTableFilter('deliveries');
}
function deliveryRows(list) {
  return `<thead><tr><th>MOVIMENTAÇÃO</th><th>CLIENTE</th><th>ENDEREÇO</th><th>PREVISÃO</th><th>STATUS</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${list.length ? list.map(delivery => `<tr><td><div class="cell-main"><span class="product-thumb">${delivery.kind === 'repair_pickup' ? '↥' : '↗'}</span><span><strong>${esc(DELIVERY_KIND_LABELS[delivery.kind] || 'Entrega')}</strong><small>${esc(String(delivery.sourceId || '').toUpperCase())}</small></span></div></td><td><strong>${esc(delivery.customer)}</strong><br><small>${esc(delivery.phone || 'Sem telefone')}</small></td><td><span class="delivery-address-cell">${esc(formatAddress(delivery.address, { compact: true }) || 'Endereço não informado')}</span></td><td>${formatDate(delivery.scheduledDate)}</td><td><select class="inline-status delivery-status-select" data-action="delivery-status" data-id="${esc(delivery.id)}" aria-label="Status da movimentação de ${esc(delivery.customer)}">${Object.entries(DELIVERY_STATUS_LABELS).map(([value, label]) => `<option value="${value}" ${delivery.status === value ? 'selected' : ''}>${label}</option>`).join('')}</select></td><td><button class="more-button" data-action="view-delivery" data-id="${esc(delivery.id)}" aria-label="Ver movimentação de ${esc(delivery.customer)}">•••</button></td></tr>`).join('') : '<tr><td colspan="6"><div class="table-empty">Nenhuma entrega ou busca e leva registrada.</div></td></tr>'}</tbody>`;
}
function deliveryMobile(list) {
  return list.map(delivery => `<article class="mobile-card delivery-mobile-card"><div class="mobile-card-top"><div><strong>${esc(delivery.customer)}</strong><small>${esc(DELIVERY_KIND_LABELS[delivery.kind] || 'Entrega')} · ${formatDate(delivery.scheduledDate)}</small></div><button class="more-button" data-action="view-delivery" data-id="${esc(delivery.id)}" aria-label="Ver entrega">•••</button></div><p class="delivery-mobile-address">${esc(formatAddress(delivery.address, { compact: true }))}</p><div class="mobile-card-bottom"><span class="status ${deliveryStatusClass(delivery.status)}">${esc(DELIVERY_STATUS_LABELS[delivery.status] || delivery.status)}</span><strong>${esc(String(delivery.sourceId || '').toUpperCase())}</strong></div></article>`).join('');
}

function renderPayables() {
  const open = state.payables.filter(payable => !payable.paid);
  const overdue = open.filter(payable => payable.dueAt < isoToday());
  const dueSoon = open.filter(payable => payable.dueAt >= isoToday() && payable.dueAt <= offsetDate(7));
  const paidMonth = state.payables.filter(payable => payable.paid && String(payable.paidAt || payable.dueAt).slice(0, 7) === isoToday().slice(0, 7));
  content.innerHTML = `${pageHeading('FINANCEIRO', 'Contas a pagar', `${brl.format(sum(open))} em compromissos pendentes`, '<button class="primary-button" data-action="new-payable">＋ Nova conta</button>')}
  <div class="summary-strip insight-grid">${statCard('TOTAL EM ABERTO', brl.format(sum(open)), '↘', `${open.length} ${open.length === 1 ? 'lançamento' : 'lançamentos'}`, true)}${statCard('VENCIDAS', brl.format(sum(overdue)), '!', `${overdue.length} aguardando pagamento`)}${statCard('PRÓXIMOS 7 DIAS', brl.format(sum(dueSoon)), '◷', `${dueSoon.length} vencimentos próximos`)}${statCard('PAGO NO MÊS', brl.format(sum(paidMonth)), '✓', `${paidMonth.length} pagamentos registrados`)}</div>
  ${tableShell('payables', '<option value="">Todos os lançamentos</option><option value="open">Em aberto</option><option value="overdue">Vencidas</option><option value="soon">Próximos 7 dias</option><option value="paid">Pagas</option>', payableRows(state.payables), payableMobile(state.payables), state.payables.length)}`;
  bindTableFilter('payables');
}
function payableRows(list) { return `<thead><tr><th>DESCRIÇÃO</th><th>FORNECEDOR</th><th>CATEGORIA</th><th>VENCIMENTO</th><th>VALOR</th><th>STATUS</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${list.length ? list.map(payable => `<tr><td><div class="cell-main"><span class="product-thumb">↘</span><span><strong>${esc(payable.description)}</strong><small>${esc(payable.id.toUpperCase())}</small></span></div></td><td>${esc(payable.supplier)}</td><td>${esc(payable.category)}</td><td>${formatDate(payable.dueAt)}</td><td class="money">${brl.format(payable.amount)}</td><td><span class="status ${payable.paid ? 'paid' : payable.dueAt < isoToday() ? 'overdue' : 'waiting'}">${payable.paid ? 'Paga' : payable.dueAt < isoToday() ? 'Vencida' : 'Em aberto'}</span></td><td><div class="inline-actions"><button class="more-button" data-action="edit-payable" data-id="${esc(payable.id)}" aria-label="Editar conta">✎</button><button class="more-button" data-action="toggle-payable" data-id="${esc(payable.id)}" title="${payable.paid ? 'Reabrir' : 'Marcar como paga'}">${payable.paid ? '↶' : '✓'}</button></div></td></tr>`).join('') : '<tr><td colspan="7"><div class="table-empty">Nenhuma conta encontrada.</div></td></tr>'}</tbody>`; }
function payableMobile(list) { return list.map(payable => `<article class="mobile-card"><div class="mobile-card-top"><div><strong>${esc(payable.description)}</strong><small>${esc(payable.supplier)} · vence ${formatDate(payable.dueAt)}</small></div><button class="more-button" data-action="toggle-payable" data-id="${esc(payable.id)}" aria-label="${payable.paid ? 'Reabrir conta' : 'Marcar conta como paga'}">${payable.paid ? '↶' : '✓'}</button></div><div class="mobile-card-bottom"><span class="status ${payable.paid ? 'paid' : payable.dueAt < isoToday() ? 'overdue' : 'waiting'}">${payable.paid ? 'Paga' : payable.dueAt < isoToday() ? 'Vencida' : 'Em aberto'}</span><strong class="money">${brl.format(payable.amount)}</strong></div></article>`).join(''); }

function tableShell(type, options, rows, mobile, total = 0) {
  return `<section class="table-card"><div class="table-toolbar toolbar filter-bar"><label class="filter-search search-box"><span aria-hidden="true">⌕</span><input data-filter-query="${esc(type)}" placeholder="Buscar por nome, código ou descrição..." aria-label="Buscar registros"></label><div class="filter-group"><span class="result-count" data-result-count="${esc(type)}">${total} registros</span><select data-filter-select="${esc(type)}" aria-label="Filtrar registros">${options}</select></div></div><table class="data-table" data-table="${esc(type)}">${rows}</table><div class="mobile-cards" data-mobile="${esc(type)}">${mobile || '<div class="table-empty">Nenhum registro encontrado.</div>'}</div></section>`;
}
function bindTableFilter(type) {
  const input = document.querySelector(`[data-filter-query="${type}"]`);
  const select = document.querySelector(`[data-filter-select="${type}"]`);
  if (!input || !select) return;
  const update = () => {
    const q = normalize(input.value.trim());
    const f = select.value;
    let list = state[type].filter(item => normalize(`${Object.values(item).join(' ')} ${item.address ? formatAddress(item.address) : ''} ${item.deliveryAddress ? formatAddress(item.deliveryAddress) : ''}`).includes(q));
    if (f) {
      if (type === 'products') list = list.filter(product => f === '__low__' ? product.stock <= product.minimum : product.category === f);
      if (type === 'services') list = list.filter(service => f === 'inactive' ? !service.active : service.pricing === f);
      if (type === 'orders') list = list.filter(order => f.startsWith('quote-') ? order.quoteStatus === f.slice(6) : f === 'overdue' ? order.dueAt < isoToday() && !['delivered', 'cancelled'].includes(order.status) : order.status === f);
      if (type === 'payables') list = list.filter(payable => f === 'paid' ? payable.paid : f === 'overdue' ? !payable.paid && payable.dueAt < isoToday() : f === 'soon' ? !payable.paid && payable.dueAt >= isoToday() && payable.dueAt <= offsetDate(7) : !payable.paid);
      if (type === 'customers') list = list.filter(customer => f === 'inactive' ? customer.active === false : f === 'recurring' ? customerOrders(customer).length + customerSales(customer).length > 1 : customerOrders(customer).some(order => !['delivered', 'cancelled'].includes(order.status)));
      if (type === 'deliveries') list = list.filter(delivery => delivery.status === f || delivery.kind === f);
    }
    const renderers = { products:[productRows,productMobile], services:[serviceRows,serviceMobile], orders:[orderRows,orderMobile], payables:[payableRows,payableMobile], customers:[customerRows,customerMobile], deliveries:[deliveryRows,deliveryMobile] }[type];
    document.querySelector(`[data-table="${type}"]`).innerHTML = renderers[0](list);
    document.querySelector(`[data-mobile="${type}"]`).innerHTML = renderers[1](list) || '<div class="table-empty">Nenhum resultado.</div>';
    const count = document.querySelector(`[data-result-count="${type}"]`);
    if (count) count.textContent = `${list.length} ${list.length === 1 ? 'registro' : 'registros'}`;
  };
  input.addEventListener('input', update); select.addEventListener('change', update);
}

function renderSales() {
  const today = isoToday();
  const todaySales = state.sales.filter(sale => String(sale.createdAt).slice(0, 10) === today && sale.status === 'paid');
  const monthSales = state.sales.filter(sale => String(sale.createdAt).slice(0, 7) === today.slice(0, 7) && sale.status === 'paid');
  const products = state.products.filter(product => normalize(`${product.name} ${product.sku} ${product.category}`).includes(normalize(salesQuery)));
  const activeCustomers = state.customers.filter(customer => customer.active !== false);
  const deliverySale = cart.attendanceType === 'delivery';
  content.innerHTML = `${pageHeading('COMERCIAL', 'Vendas e caixa', 'Venda produtos, acompanhe o caixa e mantenha o estoque sincronizado.')}
    <div class="summary-strip insight-grid">${statCard('VENDAS DE HOJE', brl.format(sum(todaySales, 'total')), '↗', `${todaySales.length} ${todaySales.length === 1 ? 'atendimento' : 'atendimentos'}`, true)}${statCard('FATURAMENTO NO MÊS', brl.format(sum(monthSales, 'total')), '◈', `${monthSales.length} vendas concluídas`)}${statCard('TÍQUETE MÉDIO', monthSales.length ? brl.format(sum(monthSales, 'total') / monthSales.length) : brl.format(0), '⌁', 'Média por venda no mês')}${statCard('PRODUTOS VENDIDOS', monthSales.reduce((total, sale) => total + sale.items.reduce((quantity, item) => quantity + item.quantity, 0), 0), '◇', 'Unidades vendidas no mês')}</div>
    <div class="pos-layout">
      <section class="card pos-catalog"><header class="card-header"><div><p class="eyebrow">PONTO DE VENDA</p><h2>Escolha os produtos</h2></div><span class="result-count">${products.length} itens</span></header>
        <div class="pos-search"><label class="filter-search search-box"><span aria-hidden="true">⌕</span><input id="pos-search" value="${esc(salesQuery)}" placeholder="Buscar por produto, SKU ou categoria" aria-label="Buscar produto para venda"></label></div>
        <div class="pos-products">${products.length ? products.map(product => {
          const reserved = cart.items.find(item => item.productId === product.id)?.quantity || 0;
          const available = availableProductStock(product.id) - reserved;
          return `<button class="pos-product product-card ${available <= 0 ? 'is-unavailable' : ''}" data-action="add-cart-product" data-id="${esc(product.id)}" ${available <= 0 ? 'disabled' : ''}><span class="product-thumb">${esc(product.name?.[0] || 'P')}</span><span class="pos-product-copy"><strong>${esc(product.name)}</strong><small>${esc(product.category)} · ${available} disponíveis</small></span><strong class="money">${brl.format(product.price)}</strong><span class="pos-add" aria-hidden="true">＋</span></button>`;
        }).join('') : emptyState('Nenhum produto encontrado', 'Experimente buscar por outro nome, código ou categoria.')}</div>
      </section>
      <aside class="card pos-cart"><header class="card-header"><div><p class="eyebrow">CAIXA</p><h2>Venda atual</h2></div>${cart.items.length ? '<button class="text-button" data-action="clear-cart">Limpar</button>' : ''}</header>
        <div class="pos-cart-content">${cart.items.length ? cart.items.map(item => `<div class="cart-item"><div class="cart-item-info"><strong>${esc(item.name)}</strong><small>${brl.format(item.unitPrice)} cada</small></div><div class="cart-item-actions"><button class="icon-action" data-action="cart-decrease" data-id="${esc(item.productId)}" aria-label="Diminuir quantidade">−</button><strong>${item.quantity}</strong><button class="icon-action" data-action="cart-increase" data-id="${esc(item.productId)}" aria-label="Aumentar quantidade">＋</button></div><strong class="money">${brl.format(item.quantity * item.unitPrice)}</strong></div>`).join('') : emptyState('Sua venda começa aqui', 'Escolha produtos ao lado para adicionar ao carrinho.')}
          ${cart.items.length ? `<div class="cart-fields"><div class="field"><label for="sale-attendance-type">TIPO DE ATENDIMENTO</label><select id="sale-attendance-type" data-action="sale-attendance-type"><option value="counter_sale" ${!deliverySale ? 'selected' : ''}>${ATTENDANCE_LABELS.counter_sale}</option><option value="delivery" ${deliverySale ? 'selected' : ''}>${ATTENDANCE_LABELS.delivery}</option></select></div><div class="field"><label for="sale-customer">CLIENTE${deliverySale ? ' *' : ''}</label><select id="sale-customer" data-action="sale-customer"><option value="">${deliverySale ? 'Selecione o cliente da entrega' : 'Cliente de balcão'}</option>${activeCustomers.map(customer => `<option value="${esc(customer.id)}" ${customer.id === cart.customerId ? 'selected' : ''}>${esc(customer.name)}${customer.document ? ` · ${esc(formatCpfCnpj(customer.document))}` : ''}</option>`).join('')}</select><small class="field-help">Selecione um cliente com CPF/CNPJ para emitir comprovante, recibo e garantia nominais.</small></div>${deliverySale ? `<section class="sale-delivery-address"><div class="address-form-heading"><h3>Endereço deste pedido</h3><p>Informado somente nesta entrega, sem alterar o cadastro do cliente.</p></div><div class="form-grid sale-address-grid">${addressFieldsMarkup(cart.deliveryAddress || {}, { required: true, action: 'sale-address-field' })}</div></section>` : ''}<div class="field"><label for="sale-payment">FORMA DE PAGAMENTO</label><select id="sale-payment" data-action="sale-payment">${Object.entries(PAYMENT_LABELS).map(([value, label]) => `<option value="${value}" ${value === cart.payment ? 'selected' : ''}>${label}</option>`).join('')}</select>${cart.payment === 'stripe' ? '<small class="field-help stripe-payment-help">Pagamento seguro por cartão, Pix ou carteira habilitada na Stripe.</small>' : ''}</div><div class="field"><label for="sale-discount">DESCONTO (R$)</label><input id="sale-discount" data-action="sale-discount" type="number" min="0" step="0.01" value="${cart.discount || ''}" placeholder="0,00"></div></div>
          <div class="cart-summary"><div><span>Subtotal</span><strong>${brl.format(cartSubtotal())}</strong></div><div><span>Desconto</span><strong>− ${brl.format(Math.min(Number(cart.discount || 0), cartProductSubtotal()))}</strong></div><div class="cart-total"><span>Total a receber</span><strong>${brl.format(cartTotal())}</strong></div></div><button class="primary-button pos-checkout${cart.payment === 'stripe' ? ' stripe-checkout-button' : ''}" data-action="complete-sale">${cart.payment === 'stripe' ? '↗ Cobrar com Stripe' : '✓ Finalizar venda'}</button>` : ''}
        </div>
      </aside>
    </div>
    <section class="card sale-history"><header class="card-header"><div><p class="eyebrow">MOVIMENTO</p><h2>Últimas vendas</h2></div><button class="text-button" data-action="export-sales">Exportar CSV ↓</button></header>
      ${state.sales.length ? `<table class="data-table"><thead><tr><th>VENDA</th><th>CLIENTE / ATENDIMENTO</th><th>ITENS</th><th>PAGAMENTO</th><th>STATUS</th><th>DATA</th><th>TOTAL</th><th><span class="sr-only">Ações</span></th></tr></thead><tbody>${state.sales.map(sale => `<tr><td><strong>${esc(sale.id.toUpperCase())}</strong></td><td>${esc(sale.customer || 'Cliente de balcão')}<br><small>${esc(ATTENDANCE_LABELS[sale.attendanceType] || ATTENDANCE_LABELS.counter_sale)}</small></td><td>${sale.items.reduce((total, item) => total + item.quantity, 0)} un.</td><td>${esc(paymentLabel(sale))}</td><td>${saleStatusMarkup(sale)}</td><td>${formatDateTime(sale.createdAt)}</td><td class="money">${brl.format(sale.total)}</td><td><button class="more-button" data-action="view-sale" data-id="${esc(sale.id)}">•••</button></td></tr>`).join('')}</tbody></table><div class="mobile-cards">${state.sales.map(sale => `<article class="mobile-card"><div class="mobile-card-top"><div><strong>${esc(sale.customer || 'Cliente de balcão')}</strong><small>${esc(ATTENDANCE_LABELS[sale.attendanceType] || ATTENDANCE_LABELS.counter_sale)} · ${formatDateTime(sale.createdAt)}</small></div><button class="more-button" data-action="view-sale" data-id="${esc(sale.id)}">•••</button></div><div class="mobile-card-bottom"><span>${saleStatusMarkup(sale)}</span><strong class="money">${brl.format(sale.total)}</strong></div></article>`).join('')}</div>` : emptyState('Nenhuma venda registrada', 'Finalize uma venda para acompanhar o histórico do caixa.')}
    </section>`;

  associateFormLabels(content);
  document.querySelector('#pos-search')?.addEventListener('input', event => {
    salesQuery = event.target.value;
    const position = event.target.selectionStart;
    renderSales();
    const search = document.querySelector('#pos-search');
    search?.focus();
    search?.setSelectionRange(position, position);
  });
  cellfExtensions?.decorateSales(cart);
}

function cartProductSubtotal() { return cart.items.reduce((total, item) => total + item.quantity * item.unitPrice, 0); }
function productSalesRevenue(sales) { return sales.reduce((sum,s)=>sum+Number(s.total || 0)-Number(s.servicePayment?.amount || 0),0); }
function cartServicePayment() {
  if (!cart.includeService || !cart.sourceOrderId) return null;
  const order = state.orders.find(o=>o.id===cart.sourceOrderId && o.status!=='cancelled');
  const pending = state.sales.filter(s=>s.status==='pending_payment' && s.servicePayment?.orderId===order?.id).reduce((sum,s)=>sum+Number(s.servicePayment.amount),0);
  const amount = order ? Math.max(0, Number(order.value || 0) - (cellfExtensions?.received(order) || 0) - pending) : 0;
  return amount >= 0.005 ? { orderId: order.id, amount: Math.round(amount*100)/100 } : null;
}
function cartSubtotal() { return cartProductSubtotal() + Number(cartServicePayment()?.amount || 0); }
function cartTotal() { return Math.max(0, cartSubtotal() - Math.min(Number(cart.discount || 0), cartProductSubtotal())); }
function pendingStripeQuantity(productId) { return state.sales.filter(sale => sale.payment === 'stripe' && sale.status === 'pending_payment').reduce((total, sale) => total + (sale.items || []).filter(item => item.productId === productId).reduce((quantity, item) => quantity + Number(item.quantity || 0), 0), 0); }
function availableProductStock(productId) { const product = state.products.find(item => item.id === productId); return Number(product?.stock || 0) - pendingStripeQuantity(productId); }
function saleStatusMarkup(sale) {
  if (sale.status === 'paid') return '<span class="status paid">Pago</span>';
  if (sale.status === 'pending_payment') return '<span class="status waiting">Aguardando Stripe</span>';
  if (sale.status === 'payment_failed') return '<span class="status overdue">Pagamento falhou</span>';
  return '<span class="status overdue">Cancelada</span>';
}
function updateCartSummary() {
  const rows = document.querySelectorAll('.pos-cart .cart-summary > div:not(.service-checkout-line)');
  if (rows.length < 3) return;
  rows[0].querySelector('strong').textContent = brl.format(cartSubtotal());
  rows[1].querySelector('strong').textContent = `− ${brl.format(Math.min(Number(cart.discount || 0), cartProductSubtotal()))}`;
  rows[2].querySelector('strong').textContent = brl.format(cartTotal());
}

function addCartProduct(id, quantity = 1) {
  const product = state.products.find(item => item.id === id);
  if (!product) return toast('Produto não encontrado.', 'error');
  const existing = cart.items.find(item => item.productId === id);
  const nextQuantity = (existing?.quantity || 0) + quantity;
  const available = availableProductStock(product.id);
  if (nextQuantity > available) return toast(`Apenas ${available} unidades disponíveis em estoque.`, 'error');
  if (nextQuantity <= 0) cart.items = cart.items.filter(item => item.productId !== id);
  else if (existing) existing.quantity = nextQuantity;
  else cart.items.push({ productId: product.id, name: product.name, sku: product.sku, quantity: 1, unitPrice: Number(product.price), cost: Number(product.cost || 0) });
  renderSales();
}

function validateCartForSale() {
  if (!cart.items.length) return toast('Adicione pelo menos um produto antes de finalizar.', 'error');
  for (const item of cart.items) {
    const product = state.products.find(entry => entry.id === item.productId);
    if (!product || availableProductStock(item.productId) < item.quantity) {
      toast(`Estoque insuficiente para ${item.name}.`, 'error');
      return null;
    }
  }

  const customer = state.customers.find(entry => entry.id === cart.customerId);
  if (cart.sourceOrderId && !state.orders.some(o => o.id === cart.sourceOrderId && o.status !== 'cancelled' && (o.customerId || '') === (cart.customerId || ''))) return toast('Confira o cliente da ordem vinculada à venda.', 'error');
  if (cartServicePayment() && !currentAccess.admin && !currentAccess.modules.includes('cash')) return toast('A cobrança do serviço exige permissão de Caixa.', 'error');
  const deliverySale = cart.attendanceType === 'delivery';
  if (deliverySale && !customer) return toast('Selecione o cliente para realizar uma entrega.', 'error');
  const deliveryAddress = deliverySale && cart.deliveryAddress ? normalizeAddress(cart.deliveryAddress) : null;
  if (deliverySale && !deliveryAddress) return toast('Informe o endereço de entrega diretamente neste pedido.', 'error');
  if (deliverySale && validateAddress(deliveryAddress)) return toast(validateAddress(deliveryAddress), 'error');
  return { customer, deliverySale, deliveryAddress };
}

function saleFromCart({ status = 'paid', payment = cart.payment } = {}) {
  const validation = validateCartForSale();
  if (!validation) return null;
  const { customer, deliverySale, deliveryAddress } = validation;
  return {
    id: uid('v'),
    sourceOrderId: cart.sourceOrderId || '',
    servicePayment: cartServicePayment(),
    customerId: customer?.id || '',
    customer: customer?.name || 'Cliente de balcão',
    customerDocument: formatCpfCnpj(customer?.document || ''),
    customerPhone: customer?.phone || '',
    items: cart.items.map(item => ({ ...item })),
    subtotal: cartSubtotal(),
    discount: Math.min(Number(cart.discount || 0), cartProductSubtotal()),
    total: cartTotal(),
    payment,
    paymentDetails: PAYMENT_LABELS[payment] || payment,
    attendanceType: deliverySale ? 'delivery' : 'counter_sale',
    deliveryAddress: deliveryAddress ? { ...deliveryAddress } : null,
    status,
    warrantyDays: Number(state.settings.warrantyDays || 0),
    warrantyNotes: state.settings.orderNotes || '',
    createdAt: new Date().toISOString()
  };
}

function applyPaidSale(sale, { createDelivery = true } = {}) {
  const customer = state.customers.find(entry => entry.id === sale.customerId);

  for (const item of sale.items) {
    const product = state.products.find(entry => entry.id === item.productId);
    product.stock -= item.quantity;
    const device = (state.devices || []).find(entry => entry.productId === product.id);
    if (device && product.stock <= 0) { device.status = 'sold'; device.published = false; }
    state.stockMovements.unshift({ id: uid('mov'), productId: product.id, productName: product.name, type: 'out', quantity: item.quantity, reason: `Venda ${sale.id.toUpperCase()}`, createdAt: sale.createdAt });
  }

  state.sales.unshift(sale);
  cellfExtensions?.recordSaleReceipt(sale);
  if (createDelivery && sale.attendanceType === 'delivery') state.deliveries.unshift(createDeliveryRecord({ sourceType: 'sale', sourceId: sale.id, kind: 'sale_delivery', customer, address: sale.deliveryAddress, scheduledDate: isoToday() }));
  state.stockMovements = state.stockMovements.slice(0, 200);
  recordActivity('sale', `Venda ${sale.id.toUpperCase()} concluída · ${brl.format(sale.total)}`);
}

function completeSale() {
  if (cart.payment === 'stripe') return startStripeCheckout();
  const sale = saleFromCart();
  if (!sale) return;
  applyPaidSale(sale);
  cart = { items: [], customerId: '', payment: 'pix', discount: 0, attendanceType: 'counter_sale', deliveryAddress: null };
  saveState();
  renderSales();
  toast(`Venda concluída: ${brl.format(sale.total)} via ${PAYMENT_LABELS[sale.payment]}${sale.attendanceType === 'delivery' ? ' · entrega adicionada à logística' : ''}.`);
}

async function startStripeCheckout(existingSale = null) {
  const sale = existingSale || saleFromCart({ status: 'pending_payment', payment: 'stripe' });
  if (!sale) return;
  sale.stripeAttemptId = uid('stripe');
  const button = document.querySelector('[data-action="complete-sale"]');
  if (button) { button.disabled = true; button.textContent = 'Abrindo checkout seguro…'; }

  if (!existingSale) {
    state.sales.unshift(sale);
    recordActivity('sale', `Venda ${sale.id.toUpperCase()} aguardando pagamento pela Stripe`);
    if (!saveState()) return;
  } else {
    sale.status = 'pending_payment';
    sale.paymentFailure = '';
    saveState();
  }

  try {
    await flushStateSave();
    const result = await apiRequest('/api/stripe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ saleId: sale.id })
    });
    if (!result.url || !/^https:\/\/checkout\.stripe\.com\//.test(result.url)) throw new Error('A Stripe retornou um endereço de checkout inválido.');
    cart = { items: [], customerId: '', payment: 'pix', discount: 0, attendanceType: 'counter_sale', deliveryAddress: null };
    window.location.assign(result.url);
  } catch (error) {
    sale.status = 'payment_failed';
    sale.paymentFailure = error?.message || 'Não foi possível abrir o checkout.';
    saveState();
    renderSales();
    toast(error?.message || 'Não foi possível iniciar o pagamento pela Stripe.', 'error');
  }
}

function viewSale(sale) {
  if (!sale) return;
  const customer = transactionCustomer(sale);
  const paid = sale.status === 'paid';
  const retry = sale.payment === 'stripe' && ['pending_payment', 'payment_failed'].includes(sale.status);
  openModal(sale.id.toUpperCase(), paid ? 'COMPROVANTE DE VENDA' : 'COBRANÇA DA VENDA', `<div class="receipt"><div class="detail-grid"><div class="field"><label>CLIENTE</label><strong>${esc(sale.customer)}</strong></div><div class="field"><label>CPF / CNPJ</label><strong>${esc(customer.document || 'Não informado')}</strong></div><div class="field"><label>DATA E HORA</label><strong>${formatDateTime(sale.createdAt)}</strong></div><div class="field"><label>ATENDIMENTO</label><strong>${esc(ATTENDANCE_LABELS[sale.attendanceType] || ATTENDANCE_LABELS.counter_sale)}</strong></div><div class="field"><label>PAGAMENTO</label><strong>${esc(paymentLabel(sale))}</strong></div><div class="field"><label>STATUS</label>${saleStatusMarkup(sale)}</div></div>${sale.paymentFailure ? `<div class="detail-section stripe-payment-error"><h3>Pagamento não iniciado</h3><p>${esc(sale.paymentFailure)}</p></div>` : ''}${sale.deliveryAddress ? `<div class="detail-section address-detail-section"><h3>Endereço de entrega</h3><p>${esc(formatAddress(sale.deliveryAddress))}</p>${sale.deliveryAddress.reference ? `<small>Referência: ${esc(sale.deliveryAddress.reference)}</small>` : ''}</div>` : ''}<div class="detail-section"><h3>Itens da venda</h3>${sale.items.map(item => `<div class="cart-item"><div class="cart-item-info"><strong>${esc(item.name)}</strong><small>${item.quantity} × ${brl.format(item.unitPrice)}</small></div><strong class="money">${brl.format(item.quantity * item.unitPrice)}</strong></div>`).join('')}</div><div class="cart-summary"><div><span>Subtotal</span><strong>${brl.format(sale.subtotal)}</strong></div><div><span>Desconto</span><strong>− ${brl.format(sale.discount)}</strong></div><div class="cart-total"><span>${paid ? 'Total pago' : 'Total a receber'}</span><strong>${brl.format(sale.total)}</strong></div></div><div class="form-actions"><button class="ghost-button" data-action="close-modal">Fechar</button>${retry ? `<button class="ghost-button" data-action="cancel-stripe-sale" data-id="${esc(sale.id)}">Cancelar cobrança</button><button class="primary-button" data-action="retry-stripe-sale" data-id="${esc(sale.id)}">↗ Abrir Stripe</button>` : ''}${paid ? `<button class="ghost-button" data-action="print-sale-receipt" data-id="${esc(sale.id)}">Emitir recibo</button><button class="ghost-button" data-action="print-sale-warranty" data-id="${esc(sale.id)}">Emitir garantia</button><button class="primary-button" data-action="print-sale-proof" data-id="${esc(sale.id)}">Imprimir comprovante</button>` : ''}</div></div>`);
}

function transactionCustomer(record = {}) {
  const customer = state.customers.find(entry => entry.id === record.customerId);
  return {
    name: record.customer || customer?.name || 'Cliente de balcão',
    document: formatCpfCnpj(record.customerDocument || customer?.document || ''),
    phone: record.customerPhone || record.phone || customer?.phone || ''
  };
}

function requireDocumentCustomer(record) {
  const customer = transactionCustomer(record);
  if (!isValidCpfCnpj(customer.document)) {
    toast('Cadastre um CPF ou CNPJ válido no cliente antes de emitir o documento.', 'error');
    return null;
  }
  return customer;
}

function datePlusDays(value, days = 0) {
  const date = new Date(value || Date.now());
  if (Number.isNaN(date.valueOf())) return '';
  date.setDate(date.getDate() + Number(days || 0));
  return localDate(date);
}

function registerDocumentIssue(type, sourceId, customer) {
  state.issuedDocuments.unshift({ id: uid('doc'), type, sourceId, customer: customer.name, customerDocument: customer.document, createdAt: new Date().toISOString() });
  state.issuedDocuments = state.issuedDocuments.slice(0, 500);
  recordActivity('document', `${type} emitido · ${String(sourceId).toUpperCase()} · ${customer.name}`);
  saveState();
}

function openPrintableDocument({ title, number, customer, issuedAt, body, total = '', notes = '', paper = 'a4' }) {
  const popup = window.open('', '_blank', 'width=920,height=760');
  if (!popup) {
    toast('O navegador bloqueou a janela de impressão. Permita pop-ups para este site.', 'error');
    return false;
  }
  popup.opener = null;
  const company = state.settings;
  const companyLocation = [company.address, company.city, company.postalCode ? `CEP ${company.postalCode}` : ''].filter(Boolean).join(' · ');
  const thermal = paper === 'thermal80' || paper === 'thermal58';
  const width = paper === 'thermal58' ? '58mm' : paper === 'thermal80' ? '80mm' : '210mm';
  const pageSize = thermal ? width : 'A4';
  popup.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(title)} ${esc(number)}</title><style>*{box-sizing:border-box}body{font:${thermal ? '11px/1.35' : '14px/1.5'} Arial,sans-serif;color:#111;margin:0;background:#f3f6f8}.sheet{width:${width};min-height:${thermal ? 'auto' : '270mm'};margin:16px auto;padding:${thermal ? '5mm 3mm' : '18mm'};background:#fff}.brand{display:flex;${thermal ? 'flex-direction:column;' : ''}justify-content:space-between;gap:${thermal ? '4px' : '24px'};padding-bottom:${thermal ? '8px' : '18px'};border-bottom:${thermal ? '1px' : '3px'} solid #129cff}.brand h1{font-size:${thermal ? '20px' : '30px'};margin:0}.brand p,.muted{color:#5b6570;margin:3px 0}.document-title{display:flex;${thermal ? 'flex-direction:column;align-items:flex-start;' : 'justify-content:space-between;align-items:end;'}gap:4px;margin:${thermal ? '12px 0 8px' : '28px 0 18px'}.document-title h2{font-size:${thermal ? '16px' : '22px'};margin:0}.number{font-weight:700;color:#0877c9}.grid{display:grid;grid-template-columns:${thermal ? '1fr' : '1fr 1fr'};gap:${thermal ? '5px' : '12px'};margin:${thermal ? '9px 0' : '16px 0'}.box{border:1px solid #dbe2e8;border-radius:${thermal ? '4px' : '10px'};padding:${thermal ? '6px' : '12px'}.box small{display:block;color:#66727c;text-transform:uppercase;letter-spacing:.08em}.box strong{display:block;margin-top:2px}.content{margin:${thermal ? '10px 0' : '22px 0'}.content table{width:100%;border-collapse:collapse}.content th,.content td{padding:${thermal ? '5px 2px' : '10px 8px'};border-bottom:1px solid #dde3e8;text-align:left}.content th:last-child,.content td:last-child{text-align:right}.total{margin:${thermal ? '10px 0 0' : '20px 0 0 auto'};width:${thermal ? '100%' : '48%'};padding:${thermal ? '8px' : '14px'};border-radius:${thermal ? '4px' : '10px'};background:#edf8ff;font-size:${thermal ? '14px' : '18px'};display:flex;justify-content:space-between}.notes{margin-top:${thermal ? '10px' : '24px'};padding:${thermal ? '7px' : '14px'};border-left:${thermal ? '2px' : '4px'} solid #129cff;background:#f7fafc;white-space:pre-line}.signatures{display:grid;grid-template-columns:${thermal ? '1fr' : '1fr 1fr'};gap:${thermal ? '34px' : '50px'};margin-top:${thermal ? '35px' : '70px'};text-align:center}.signature{border-top:1px solid #222;padding-top:6px}.footer{margin-top:${thermal ? '22px' : '45px'};border-top:1px solid #dbe2e8;padding-top:8px;color:#66727c;font-size:${thermal ? '9px' : '12px'}}@media print{body{background:#fff}.sheet{margin:0;width:auto;min-height:auto;padding:${thermal ? '2mm' : '10mm'}}@page{size:${pageSize};margin:0}}</style></head><body><main class="sheet"><header class="brand"><div><img src="${location.origin}/cellf-logo-brand.svg" alt="CELLF" style="width:${thermal ? '130px' : '190px'};max-width:100%;height:auto"><h1>${esc(company.companyName || 'Cellf')}</h1><p>${esc(company.slogan || 'Reparo e Comércio')}</p></div><div><strong>${esc(company.legalName || '')}</strong><p>${esc(company.document ? `CNPJ ${company.document}` : '')}</p><p>${esc(company.phone || '')}</p></div></header><section class="document-title"><div><p class="muted">DOCUMENTO COMERCIAL</p><h2>${esc(title)}</h2></div><span class="number">Nº ${esc(number)}</span></section><section class="grid"><div class="box"><small>Cliente</small><strong>${esc(customer.name)}</strong></div><div class="box"><small>CPF / CNPJ</small><strong>${esc(customer.document || 'Não informado')}</strong></div><div class="box"><small>Emissão</small><strong>${esc(formatDateTime(issuedAt || new Date().toISOString()))}</strong></div><div class="box"><small>Telefone</small><strong>${esc(customer.phone || 'Não informado')}</strong></div></section><section class="content">${body}</section>${total ? `<div class="total"><span>Total</span><strong>${esc(total)}</strong></div>` : ''}${notes ? `<div class="notes">${esc(notes)}</div>` : ''}<section class="signatures"><div class="signature">${esc(customer.name)}</div><div class="signature">${esc(company.companyName || 'Cellf')}</div></section><footer class="footer">${esc(companyLocation)}${company.email ? ` · ${esc(company.email)}` : ''}<br>Documento emitido pelo sistema Cellf.</footer></main><script>window.addEventListener('load',()=>{window.focus();window.print();});<\/script></body></html>`);
  if (globalThis.CellfBranding) {
    const printBrand = globalThis.CellfBranding.normalize(company.branding);
    const logo = popup.document.querySelector('.brand img');
    if (logo) { logo.src = new URL(globalThis.CellfBranding.logoUrl(company), location.origin).href; logo.alt = company.companyName || 'Cellf'; }
    popup.document.querySelector('.brand')?.style.setProperty('border-color', printBrand.secondaryColor);
    popup.document.querySelector('.notes')?.style.setProperty('border-color', printBrand.secondaryColor);
    popup.document.querySelector('.number')?.style.setProperty('color', globalThis.CellfBranding.textColor(printBrand.secondaryColor));
    popup.document.querySelector('.total')?.style.setProperty('background', `color-mix(in srgb, ${printBrand.primaryColor} 24%, white)`);
  }
  popup.document.close();
  return true;
}

function printSaleDocument(sale, type) {
  if (!sale) return;
  const customer = requireDocumentCustomer(sale);
  if (!customer) return;
  const number = sale.id.toUpperCase();
  const items = `<table><thead><tr><th>Item</th><th>Qtd.</th><th>Valor</th></tr></thead><tbody>${sale.items.map(item => `<tr><td>${esc(item.name)}</td><td>${Number(item.quantity)}</td><td>${esc(brl.format(item.quantity * item.unitPrice))}</td></tr>`).join('')}${sale.servicePayment ? `<tr><td>Serviço ${esc(sale.servicePayment.orderId)}</td><td>1</td><td>${esc(brl.format(sale.servicePayment.amount))}</td></tr>` : ''}</tbody></table>`;
  let payload;
  if (type === 'recibo') payload = { title: 'Recibo', number: `REC-${number}`, customer, issuedAt: new Date().toISOString(), body: `<p>Recebemos de <strong>${esc(customer.name)}</strong>, CPF/CNPJ ${esc(customer.document)}, o valor referente à venda ${esc(number)}, pago por ${esc(paymentLabel(sale))}.</p>${items}`, total: brl.format(sale.total), notes: 'Este recibo comprova o recebimento do valor indicado.' };
  else if (type === 'garantia') {
    const days = Number(sale.warrantyDays ?? state.settings.warrantyDays ?? 0);
    payload = { title: 'Termo de garantia', number: `GAR-${number}`, customer, issuedAt: new Date().toISOString(), body: `${items}<div class="grid"><div class="box"><small>Início da garantia</small><strong>${esc(formatDate(sale.createdAt))}</strong></div><div class="box"><small>Validade</small><strong>${esc(formatDate(datePlusDays(sale.createdAt, days)))}</strong></div></div>`, total: '', notes: sale.warrantyNotes || state.settings.orderNotes || `Garantia de ${days} dias.` };
  } else payload = { title: 'Comprovante de venda', number, customer, issuedAt: sale.createdAt, body: `${items}<div class="grid"><div class="box"><small>Pagamento</small><strong>${esc(paymentLabel(sale))}</strong></div><div class="box"><small>Atendimento</small><strong>${esc(ATTENDANCE_LABELS[sale.attendanceType] || ATTENDANCE_LABELS.counter_sale)}</strong></div></div>`, total: brl.format(sale.total), notes: sale.deliveryAddress ? `Endereço de entrega: ${formatAddress(sale.deliveryAddress)}` : '' };
  if (openPrintableDocument(payload)) {
    registerDocumentIssue(type === 'garantia' ? 'Garantia de venda' : type === 'recibo' ? 'Recibo de venda' : 'Comprovante de venda', sale.id, customer);
    toast('Documento preparado para impressão.');
  }
}

function printOrderDocument(order, type, paper = 'a4') {
  if (!order) return;
  const amountReceived = cellfExtensions?.received(order) ?? Number(order.value || 0);
  if (type === 'recibo' && amountReceived <= 0) return toast('Registre o recebimento no Caixa antes de emitir o recibo.', 'error');
  const commercialType = ['orcamento', 'ordem', 'etiqueta'].includes(type);
  const customer = commercialType ? transactionCustomer(order) : requireDocumentCustomer(order);
  if (!customer) return;
  const service = serviceName(order.serviceId, order);
  const days = Number(order.warrantyDays ?? state.settings.warrantyDays ?? 0);
  const warrantyStart = order.deliveredAt || new Date().toISOString();
  const checked = DEVICE_CHECKLIST.map(([key, label]) => `${label}: ${checklistStatus(order.checklist?.[key])}`);
  const parts = orderParts(order);
  const partsTable = parts.length ? `<table><thead><tr><th>Peça / produto</th><th>Qtd.</th></tr></thead><tbody>${parts.map(part => `<tr><td>${esc(part.name)}</td><td>${Number(part.quantity || 0)}</td></tr>`).join('')}</tbody></table>` : '';
  const facts = `<div class="grid"><div class="box"><small>Aparelho</small><strong>${esc(order.device)}</strong></div><div class="box"><small>IMEI</small><strong>${esc(order.imei || 'Não informado')}</strong></div><div class="box"><small>Serviço</small><strong>${esc(service)}</strong></div><div class="box"><small>Ordem de serviço</small><strong>${esc(order.id)}</strong></div></div><p><strong>Defeito relatado:</strong> ${esc(order.issue)}</p>${order.technicalDescription ? `<p><strong>Descrição técnica:</strong> ${esc(order.technicalDescription)}</p>` : ''}${order.deviceCondition ? `<p><strong>Estado na entrada:</strong> ${esc(order.deviceCondition)}</p>` : ''}${order.accessories ? `<p><strong>Acessórios recebidos:</strong> ${esc(order.accessories)}</p>` : ''}${checked.length ? `<p><strong>Checklist de recebimento:</strong> ${esc(checked.join(', '))}</p>` : ''}${partsTable}`;
  let payload;
  if (type === 'orcamento') payload = { title: 'Orçamento de serviço', number: `ORC-${order.id}`, customer, issuedAt: new Date().toISOString(), body: `${facts}<div class="grid"><div class="box"><small>Aprovação</small><strong>${esc(QUOTE_STATUS_LABELS[order.quoteStatus] || QUOTE_STATUS_LABELS.pending)}</strong></div><div class="box"><small>Previsão</small><strong>${esc(formatDate(order.dueAt))}</strong></div></div>`, total: order.value == null ? 'A consultar' : brl.format(order.value), notes: `Orçamento sujeito à aprovação do cliente. Garantia prevista: ${days} dias.` };
  else if (type === 'ordem') payload = { title: 'Ordem de serviço', number: order.id, customer, issuedAt: order.createdAt, body: `${facts}<div class="grid"><div class="box"><small>Status da ordem</small><strong>${esc(statusLabel(order.status))}</strong></div><div class="box"><small>Status do orçamento</small><strong>${esc(QUOTE_STATUS_LABELS[order.quoteStatus] || QUOTE_STATUS_LABELS.pending)}</strong></div></div>`, total: order.value == null ? '' : brl.format(order.value), notes: order.warrantyNotes || state.settings.orderNotes || '' };
  else if (type === 'etiqueta') payload = { title: 'Etiqueta de bancada', number: order.id, customer, issuedAt: order.createdAt, body: `<p><strong>${esc(order.device)}</strong></p><p>${esc(order.issue)}</p><p><strong>Status:</strong> ${esc(statusLabel(order.status))}</p>`, notes: order.imei ? `IMEI: ${order.imei}` : '' , paper: 'thermal58' };
  else payload = type === 'garantia'
    ? { title: 'Termo de garantia de serviço', number: `GAR-${order.id}`, customer, issuedAt: new Date().toISOString(), body: `${facts}<div class="grid"><div class="box"><small>Início da garantia</small><strong>${esc(formatDate(warrantyStart))}</strong></div><div class="box"><small>Validade</small><strong>${esc(formatDate(datePlusDays(warrantyStart, days)))}</strong></div></div>`, notes: order.warrantyNotes || state.settings.orderNotes || `Garantia de ${days} dias.` }
    : { title: 'Recibo de serviço', number: `REC-${order.id}`, customer, issuedAt: new Date().toISOString(), body: `<p>Recebemos de <strong>${esc(customer.name)}</strong>, CPF/CNPJ ${esc(customer.document)}, o valor referente ao serviço abaixo.</p>${facts}`, total: brl.format(Number(order.value || 0)), notes: 'Este recibo comprova o recebimento do valor indicado.' };
  if (cellfExtensions) payload.body += cellfExtensions.signatureMarkup(order);
  if (type === 'recibo') {
    payload.total = brl.format(amountReceived);
    payload.notes = `Recebimentos registrados até a emissão. Saldo do serviço: ${brl.format(Math.max(0, Number(order.value || 0) - amountReceived))}. Este documento não é uma nota fiscal.`;
  }
  if (openPrintableDocument({ ...payload, paper: payload.paper || paper })) {
    const labels = { garantia: 'Garantia de serviço', recibo: 'Recibo de serviço', orcamento: 'Orçamento de serviço', ordem: 'Ordem de serviço', etiqueta: 'Etiqueta de bancada' };
    registerDocumentIssue(labels[type] || 'Documento de serviço', order.id, customer);
    toast('Documento preparado para impressão.');
  }
}

function agendaEvents(date) {
  const scheduled = state.appointments.filter(appointment => appointment.date === date).map(appointment => ({
    id: appointment.id,
    title: appointment.title,
    subtitle: appointment.customer || APPOINTMENT_LABELS[appointment.type] || 'Compromisso',
    time: appointment.time || '09:00',
    type: appointment.type,
    status: appointment.status || 'scheduled',
    editable: true,
    duration: appointment.duration || 30
  }));
  const deliveries = state.orders.filter(order => order.dueAt === date && !['delivered', 'cancelled'].includes(order.status) && order.attendanceType !== 'pickup_return').map(order => ({
    id: order.id,
    title: `Entrega prevista · ${order.device}`,
    subtitle: `${order.customer} · ${order.id}`,
    time: state.settings.closingTime || '18:00',
    type: 'delivery',
    status: order.status,
    orderId: order.id
  }));
  const logistics = state.deliveries.filter(delivery => delivery.scheduledDate === date && !['completed', 'cancelled'].includes(delivery.status)).map(delivery => ({
    id: delivery.id,
    title: DELIVERY_KIND_LABELS[delivery.kind] || 'Entrega',
    subtitle: `${delivery.customer} · ${formatAddress(delivery.address, { compact: true })}`,
    time: delivery.kind === 'repair_pickup' ? state.settings.openingTime || '09:00' : state.settings.closingTime || '18:00',
    type: 'delivery',
    status: delivery.status,
    deliveryId: delivery.id
  }));
  const reminders = state.orders.filter(order => order.reminder && String(order.reminderAt).slice(0, 10) === date).map(order => ({
    id: `reminder-${order.id}`,
    title: order.reminder,
    subtitle: `${order.customer} · ${order.id}`,
    time: String(order.reminderAt).slice(11, 16) || '09:00',
    type: 'reminder',
    status: 'scheduled',
    orderId: order.id
  }));
  const payables = state.payables.filter(payable => !payable.paid && payable.dueAt === date).map(payable => ({
    id: `payable-${payable.id}`,
    title: `Pagar · ${payable.description}`,
    subtitle: `${payable.supplier} · ${brl.format(payable.amount)}`,
    time: '12:00',
    type: 'payment',
    status: 'waiting',
    payableId: payable.id
  }));
  return [...scheduled, ...deliveries, ...logistics, ...reminders, ...payables].sort((a, b) => a.time.localeCompare(b.time));
}

function renderAgenda() {
  const firstDay = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
  const firstWeekday = firstDay.getDay();
  const totalDays = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const calendarStart = new Date(firstDay);
  calendarStart.setDate(firstDay.getDate() - firstWeekday);
  const cells = Math.ceil((firstWeekday + totalDays) / 7) * 7;
  const monthLabel = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(calendarMonth);
  const selectedLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }).format(new Date(`${selectedAgendaDate}T12:00:00`));
  const events = agendaEvents(selectedAgendaDate);
  const monthPrefix = localDate(firstDay).slice(0, 7);
  const monthAppointments = state.appointments.filter(appointment => appointment.date?.startsWith(monthPrefix) && appointment.status !== 'cancelled');
  const monthDeliveries = [...state.orders.filter(order => order.dueAt?.startsWith(monthPrefix) && !['delivered', 'cancelled'].includes(order.status) && order.attendanceType !== 'pickup_return'), ...state.deliveries.filter(delivery => delivery.scheduledDate?.startsWith(monthPrefix) && !['completed', 'cancelled'].includes(delivery.status))];

  let days = '';
  for (let index = 0; index < cells; index++) {
    const date = new Date(calendarStart);
    date.setDate(calendarStart.getDate() + index);
    const key = localDate(date);
    const dayEvents = agendaEvents(key);
    const classes = ['calendar-day', date.getMonth() === calendarMonth.getMonth() ? '' : 'is-outside', key === isoToday() ? 'is-today' : '', key === selectedAgendaDate ? 'is-selected' : ''].filter(Boolean).join(' ');
    days += `<button class="${classes}" data-action="calendar-select" data-date="${key}" aria-label="${date.toLocaleDateString('pt-BR')} · ${dayEvents.length} compromissos" ${key === selectedAgendaDate ? 'aria-current="date"' : ''}><span class="calendar-day-number">${date.getDate()}</span>${dayEvents.length ? `<span class="calendar-day-events">${dayEvents.slice(0, 3).map(event => `<i class="calendar-event-dot event-${esc(event.type)}"></i>`).join('')}${dayEvents.length > 3 ? `<small>+${dayEvents.length - 3}</small>` : ''}</span>` : ''}</button>`;
  }

  content.innerHTML = `${pageHeading('ORGANIZAÇÃO', 'Agenda', 'Acompanhe atendimentos, entregas, lembretes e vencimentos.', '<button class="ghost-button" data-action="calendar-today">Hoje</button><button class="primary-button" data-action="new-appointment">＋ Novo compromisso</button>')}
    <div class="summary-strip insight-grid">${statCard('COMPROMISSOS NO MÊS', monthAppointments.length, '◷', `${monthAppointments.filter(item => item.status === 'done').length} concluídos`)}${statCard('ENTREGAS PREVISTAS', monthDeliveries.length, '▤', 'Ordens com entrega neste mês')}${statCard('HOJE', agendaEvents(isoToday()).length, '⌁', 'Eventos e tarefas na agenda')}${statCard('HORÁRIO DE ATENDIMENTO', `${state.settings.openingTime} – ${state.settings.closingTime}`, '◷', 'Configurável em ajustes')}</div>
    <div class="agenda-layout"><section class="card calendar-card"><header class="card-header calendar-header"><div><p class="eyebrow">CALENDÁRIO</p><h2>${esc(monthLabel[0].toUpperCase() + monthLabel.slice(1))}</h2></div><div class="calendar-controls"><button class="icon-button" data-action="calendar-prev" aria-label="Mês anterior">‹</button><button class="icon-button" data-action="calendar-next" aria-label="Próximo mês">›</button></div></header><div class="calendar-grid" role="grid"><span class="calendar-weekday">DOM</span><span class="calendar-weekday">SEG</span><span class="calendar-weekday">TER</span><span class="calendar-weekday">QUA</span><span class="calendar-weekday">QUI</span><span class="calendar-weekday">SEX</span><span class="calendar-weekday">SÁB</span>${days}</div><div class="calendar-legend"><span><i class="calendar-event-dot event-repair"></i> Atendimento</span><span><i class="calendar-event-dot event-delivery"></i> Entrega</span><span><i class="calendar-event-dot event-reminder"></i> Lembrete</span><span><i class="calendar-event-dot event-payment"></i> Pagamento</span></div></section>
    <section class="card agenda-panel"><header class="card-header"><div><p class="eyebrow">${selectedAgendaDate === isoToday() ? 'HOJE' : 'DIA SELECIONADO'}</p><h2>${esc(selectedLabel[0].toUpperCase() + selectedLabel.slice(1))}</h2></div><button class="text-button" data-action="new-appointment">＋ Agendar</button></header><div class="agenda-list">${events.length ? events.map(event => `<article class="agenda-item event-${esc(event.type)} ${event.status === 'done' ? 'is-done' : ''}"><div class="agenda-time">${esc(event.time)}</div><div class="agenda-item-content"><strong>${esc(event.title)}</strong><small>${esc(event.subtitle)}</small>${event.editable ? `<span class="status ${event.status === 'done' ? 'paid' : event.status === 'cancelled' ? 'overdue' : 'analysis'}">${event.status === 'done' ? 'Concluído' : event.status === 'cancelled' ? 'Cancelado' : 'Agendado'}</span>` : ''}</div><div class="agenda-item-actions">${event.editable ? `<button class="more-button" data-action="edit-appointment" data-id="${esc(event.id)}" aria-label="Editar compromisso">✎</button>${event.status !== 'done' ? `<button class="more-button" data-action="complete-appointment" data-id="${esc(event.id)}" aria-label="Concluir compromisso">✓</button>` : ''}` : event.orderId ? `<button class="more-button" data-action="view-order" data-id="${esc(event.orderId)}" aria-label="Ver ordem">→</button>` : event.deliveryId ? `<button class="more-button" data-action="view-delivery" data-id="${esc(event.deliveryId)}" aria-label="Ver entrega">→</button>` : ''}</div></article>`).join('') : emptyState('Agenda livre neste dia', 'Cadastre um compromisso ou selecione outra data.', '<button class="ghost-button" data-action="new-appointment">Agendar atendimento</button>')}</div></section></div>`;
}

function appointmentModal(appointment = {}) {
  const customers = state.customers.filter(customer => customer.active !== false);
  openModal(appointment.id ? 'Editar compromisso' : 'Novo compromisso', 'AGENDA', `<form id="appointment-form" class="form-grid"><div class="field full"><label>TÍTULO *</label><input name="title" required value="${esc(appointment.title)}" placeholder="Ex.: Avaliação de aparelho ou retirada"></div><div class="field"><label>TIPO *</label><select name="type">${Object.entries(APPOINTMENT_LABELS).map(([value, label]) => `<option value="${value}" ${appointment.type === value ? 'selected' : ''}>${label}</option>`).join('')}</select></div><div class="field"><label>CLIENTE</label><select name="customerId"><option value="">Sem cliente vinculado</option>${customers.map(customer => `<option value="${esc(customer.id)}" ${appointment.customerId === customer.id ? 'selected' : ''}>${esc(customer.name)}</option>`).join('')}</select></div><div class="field"><label>DATA *</label><input name="date" type="date" required value="${esc(appointment.date || selectedAgendaDate)}"></div><div class="field"><label>HORÁRIO *</label><input name="time" type="time" required value="${esc(appointment.time || state.settings.openingTime || '09:00')}"></div><div class="field"><label>DURAÇÃO (MINUTOS)</label><input name="duration" type="number" min="5" step="5" value="${Number(appointment.duration || 30)}"></div><div class="field"><label>STATUS</label><select name="status"><option value="scheduled" ${appointment.status !== 'done' && appointment.status !== 'cancelled' ? 'selected' : ''}>Agendado</option><option value="done" ${appointment.status === 'done' ? 'selected' : ''}>Concluído</option><option value="cancelled" ${appointment.status === 'cancelled' ? 'selected' : ''}>Cancelado</option></select></div><div class="field full"><label>OBSERVAÇÕES</label><textarea name="notes" placeholder="Informações importantes para o atendimento...">${esc(appointment.notes)}</textarea></div>${formActions(appointment.id ? 'Salvar alterações' : 'Agendar compromisso')}</form>`);
  document.querySelector('#appointment-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const customer = state.customers.find(entry => entry.id === data.customerId);
    const record = { id: appointment.id || uid('ag'), title: data.title.trim(), type: data.type, customerId: customer?.id || '', customer: customer?.name || '', date: data.date, time: data.time, duration: Number(data.duration || 30), status: data.status, notes: data.notes.trim(), createdAt: appointment.createdAt || new Date().toISOString() };
    if (appointment.id) state.appointments = state.appointments.map(item => item.id === appointment.id ? record : item);
    else state.appointments.push(record);
    selectedAgendaDate = record.date;
    calendarMonth = new Date(`${record.date.slice(0, 7)}-01T12:00:00`);
    recordActivity('appointment', `${appointment.id ? 'Atualizado' : 'Agendado'}: ${record.title}`);
    saveState();
    closeModal();
    navigate('agenda');
    toast(appointment.id ? 'Compromisso atualizado.' : 'Compromisso agendado.');
  });
}

function withinPeriod(value, days = reportPeriod) {
  if (!value || !days) return Boolean(value);
  const key = String(value).slice(0, 10);
  return key >= offsetDate(-(days - 1)) && key <= isoToday();
}

function inclusiveDaySpan(values = []) {
  const days = values.map(value => String(value || '').slice(0, 10)).filter(value => /^\d{4}-\d{2}-\d{2}$/.test(value)).sort();
  if (!days.length) return 1;
  const first = new Date(`${days[0]}T12:00:00`);
  const last = new Date(`${days.at(-1)}T12:00:00`);
  return Math.max(1, Math.round((last - first) / 86400000) + 1);
}

function reportData() {
  // The OS already contributes service revenue; a combined checkout must not count it twice.
  const sales = state.sales.filter(sale => sale.status === 'paid' && withinPeriod(sale.createdAt)).map(sale=>({...sale,total:Number(sale.total)-Number(sale.servicePayment?.amount || 0)}));
  const orders = state.orders.filter(order => withinPeriod(order.createdAt));
  const delivered = state.orders.filter(order => order.status === 'delivered' && withinPeriod(order.deliveredAt || order.createdAt));
  const paidPayables = state.payables.filter(payable => payable.paid && withinPeriod(payable.paidAt || payable.dueAt));
  const salesRevenue = sum(sales, 'total');
  const serviceRevenue = sum(delivered, 'value');
  const costOfSales = sales.reduce((total, sale) => total + sale.items.reduce((cost, item) => cost + Number(item.cost || 0) * item.quantity, 0), 0);
  const deliveredWithCost = delivered.map(order => {
    const service = state.services.find(item => item.id === order.serviceId);
    const cost = order.serviceCost != null ? Number(order.serviceCost) : service?.cost == null ? null : Number(service.cost);
    return { order, cost };
  });
  const serviceCosts = deliveredWithCost.reduce((total, entry) => total + Number(entry.cost || 0), 0);
  const serviceMargins = deliveredWithCost.filter(entry => Number(entry.order.value) > 0 && entry.cost != null).map(entry => (Number(entry.order.value) - entry.cost) / Number(entry.order.value));
  const productMargins = sales.flatMap(sale => sale.items).filter(item => Number(item.unitPrice) > 0 && item.cost != null).map(item => (Number(item.unitPrice) - Number(item.cost)) / Number(item.unitPrice));
  const expenses = sum(paidPayables);
  const revenue = salesRevenue + serviceRevenue;
  const totalProfit = revenue - costOfSales - serviceCosts;
  const daySpan = inclusiveDaySpan([...sales.map(sale => sale.createdAt), ...delivered.map(order => order.deliveredAt || order.createdAt)]);
  const serviceCount = delivered.length;
  const productCount = sales.reduce((total, sale) => total + sale.items.reduce((quantity, item) => quantity + Number(item.quantity || 0), 0), 0);
  return {
    sales, orders, delivered, paidPayables, salesRevenue, serviceRevenue, costOfSales, serviceCosts, expenses, revenue,
    totalProfit,
    grossProfit: totalProfit - expenses,
    averageServiceMargin: serviceMargins.length ? serviceMargins.reduce((total, value) => total + value, 0) / serviceMargins.length : null,
    averageProductMargin: productMargins.length ? productMargins.reduce((total, value) => total + value, 0) / productMargins.length : null,
    servicesPerDay: serviceCount / daySpan,
    productsPerDay: productCount / daySpan,
    serviceCount,
    productCount,
    daySpan
  };
}

function renderReports() {
  const data = reportData();
  const periodLabel = reportPeriod ? `Últimos ${reportPeriod} dias` : 'Todo o histórico';
  const openReceivables = state.orders.filter(order => order.status !== 'cancelled' && order.value != null).map(order=>({...order,value:Math.max(0,Number(order.value)-(cellfExtensions?.received(order) ?? (order.status==='delivered'?Number(order.value):0)))})).filter(order=>order.value>0);
  const margin = data.revenue ? Math.round((data.grossProfit / data.revenue) * 100) : 0;
  const chartDays = reportPeriod && reportPeriod <= 7 ? 7 : 14;
  const buckets = Array.from({ length: chartDays }, (_, index) => {
    const date = offsetDate(index - chartDays + 1);
    const productSales = sum(data.sales.filter(sale => String(sale.createdAt).slice(0, 10) === date), 'total');
    const serviceSales = sum(data.delivered.filter(order => String(order.deliveredAt || order.createdAt).slice(0, 10) === date), 'value');
    return { date, total: productSales + serviceSales };
  });
  const maxBucket = Math.max(...buckets.map(bucket => bucket.total), 1);
  const paymentTotals = Object.entries(PAYMENT_LABELS).map(([key, label]) => {
    const matchingSales = data.sales.filter(sale => sale.payment === key);
    const matchingServices = data.delivered.filter(order => order.payment === key);
    return { label, amount: sum(matchingSales, 'total') + sum(matchingServices, 'value'), count: matchingSales.length + matchingServices.length };
  }).filter(item => item.count);
  const serviceTotals = new Map();
  for (const order of data.orders) {
    const name = serviceName(order.serviceId, order);
    const item = serviceTotals.get(name) || { name, count: 0, value: 0 };
    item.count += 1;
    if (order.status !== 'cancelled') item.value += Number(order.value || 0);
    serviceTotals.set(name, item);
  }
  const services = [...serviceTotals.values()].sort((a, b) => b.value - a.value).slice(0, 5);
  const categories = [...new Set(state.products.map(product => product.category))].map(category => {
    const matching = data.sales.flatMap(sale => sale.items).filter(item => state.products.find(product => product.id === item.productId)?.category === category);
    return { label: category, amount: matching.reduce((total, item) => total + item.quantity * item.unitPrice, 0), count: matching.reduce((total, item) => total + item.quantity, 0) };
  }).filter(item => item.amount).sort((a, b) => b.amount - a.amount).slice(0, 5);
  const expenseCategories = [...new Set(data.paidPayables.map(payable => payable.category))].map(category => ({ label: category, amount: sum(data.paidPayables.filter(payable => payable.category === category)), count: data.paidPayables.filter(payable => payable.category === category).length })).sort((a, b) => b.amount - a.amount);
  const percent = value => value == null ? '—' : `${(value * 100).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
  const daily = value => Number(value || 0).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const quotedOrders = data.orders.filter(order => order.value != null && order.quoteStatus);
  const approvedQuotes = quotedOrders.filter(order => order.quoteStatus === 'approved');
  const rejectedQuotes = quotedOrders.filter(order => order.quoteStatus === 'rejected');
  const pendingQuotes = quotedOrders.filter(order => order.quoteStatus === 'pending');
  const quoteConversion = quotedOrders.length ? approvedQuotes.length / quotedOrders.length : 0;
  const pendingOpportunity = sum(pendingQuotes, 'value');

  content.innerHTML = `${pageHeading('INTELIGÊNCIA DO NEGÓCIO', 'Relatórios e resultados', 'Entenda o desempenho da loja com dados reais da operação.', '<button class="ghost-button" data-action="export-report">↓ Exportar relatório</button>')}
    <div class="report-toolbar"><div class="segmented-control" role="group" aria-label="Período do relatório"><button class="segment ${reportPeriod === 7 ? 'active' : ''}" data-action="report-period" data-days="7">7 dias</button><button class="segment ${reportPeriod === 30 ? 'active' : ''}" data-action="report-period" data-days="30">30 dias</button><button class="segment ${reportPeriod === 90 ? 'active' : ''}" data-action="report-period" data-days="90">90 dias</button><button class="segment ${reportPeriod === 0 ? 'active' : ''}" data-action="report-period" data-days="0">Tudo</button></div><span class="result-count">${esc(periodLabel)} · atualizado agora</span></div>
    <section class="report-priority" aria-labelledby="report-priority-title"><header class="report-priority-heading"><div><p class="eyebrow">INDICADORES EM DESTAQUE</p><h2 id="report-priority-title">Rentabilidade e produtividade</h2></div><span>${data.daySpan} ${data.daySpan === 1 ? 'dia analisado' : 'dias analisados'}</span></header><div class="report-priority-grid"><article class="report-priority-card is-primary"><div><span>Lucro total</span><span class="report-priority-icon">↗</span></div><strong>${brl.format(data.totalProfit)}</strong><small>Receita menos custos diretos de produtos e serviços</small></article><article class="report-priority-card"><div><span>Lucro médio /serviço</span><span class="report-priority-icon">⌁</span></div><strong>${percent(data.averageServiceMargin)}</strong><small>${data.averageServiceMargin == null ? 'Cadastre o custo estimado dos serviços' : `${data.serviceCount} serviços concluídos`}</small></article><article class="report-priority-card"><div><span>Lucro médio /produto</span><span class="report-priority-icon">◇</span></div><strong>${percent(data.averageProductMargin)}</strong><small>${data.productCount} unidades vendidas</small></article><article class="report-priority-card"><div><span>Serviços /dia</span><span class="report-priority-icon">◷</span></div><strong>${daily(data.servicesPerDay)}</strong><small>Média diária de serviços entregues</small></article><article class="report-priority-card"><div><span>Produtos /dia</span><span class="report-priority-icon">＋</span></div><strong>${daily(data.productsPerDay)}</strong><small>Média diária de unidades vendidas</small></article></div></section>
    <section class="quote-insights" aria-label="Desempenho dos orçamentos">${statCard('CONVERSÃO DE ORÇAMENTOS', percent(quoteConversion), '↗', `${approvedQuotes.length} de ${quotedOrders.length} aprovados`, true)}${statCard('OPORTUNIDADE PENDENTE', brl.format(pendingOpportunity), '◷', `${pendingQuotes.length} aguardando resposta`)}${statCard('ORÇAMENTOS RECUSADOS', rejectedQuotes.length, '×', `${brl.format(sum(rejectedQuotes, 'value'))} não convertidos`)}${statCard('TÍQUETE MÉDIO APROVADO', approvedQuotes.length ? brl.format(sum(approvedQuotes, 'value') / approvedQuotes.length) : '—', '◇', 'Valor médio dos orçamentos aprovados')}</section>
    <div class="stats-grid report-support-grid">${statCard('FATURAMENTO TOTAL', brl.format(data.revenue), '↗', `${data.sales.length} vendas · ${data.delivered.length} ordens entregues`)}${statCard('RESULTADO LÍQUIDO', brl.format(data.grossProfit), '◈', `${margin}% de margem após custos e despesas`)}${statCard('A RECEBER', brl.format(sum(openReceivables, 'value')), '⌁', `${openReceivables.length} ordens com valor definido`)}${statCard('DESPESAS PAGAS', brl.format(data.expenses), '↘', `${data.paidPayables.length} pagamentos no período`)}</div>
    <div class="reports-grid"><section class="card report-chart"><header class="card-header"><div><p class="eyebrow">EVOLUÇÃO</p><h2>Faturamento diário</h2></div><strong class="money">${brl.format(buckets.reduce((total, bucket) => total + bucket.total, 0))}</strong></header><div class="chart-bars">${buckets.map(bucket => `<div class="chart-bar" title="${formatDate(bucket.date)}: ${brl.format(bucket.total)}"><span class="chart-bar-value">${bucket.total ? brl.format(bucket.total) : ''}</span><div class="chart-bar-track"><i class="chart-bar-fill" style="height:${bucket.total ? Math.max(Math.round(bucket.total / maxBucket * 100), 5) : 2}%"></i></div><small>${String(bucket.date).slice(8)}</small></div>`).join('')}</div><div class="chart-caption">Vendas de produtos e ordens entregues nos últimos ${chartDays} dias.</div></section>
    <section class="card report-summary"><header class="card-header"><div><p class="eyebrow">RESULTADO</p><h2>Composição financeira</h2></div></header><div class="report-breakdown"><div class="breakdown-row"><span>Vendas de produtos</span><strong>${brl.format(data.salesRevenue)}</strong></div><div class="breakdown-row"><span>Serviços entregues</span><strong>${brl.format(data.serviceRevenue)}</strong></div><div class="breakdown-row is-negative"><span>Custo dos produtos vendidos</span><strong>− ${brl.format(data.costOfSales)}</strong></div><div class="breakdown-row is-negative"><span>Custo dos serviços</span><strong>− ${brl.format(data.serviceCosts)}</strong></div><div class="breakdown-row"><span>Lucro total</span><strong>${brl.format(data.totalProfit)}</strong></div><div class="breakdown-row is-negative"><span>Despesas pagas</span><strong>− ${brl.format(data.expenses)}</strong></div><div class="breakdown-row is-total"><span>Resultado líquido</span><strong>${brl.format(data.grossProfit)}</strong></div></div></section>
    <section class="card report-section"><header class="card-header"><div><p class="eyebrow">PAGAMENTOS</p><h2>Como seus clientes pagam</h2></div></header>${renderBreakdown(paymentTotals, data.revenue, 'Nenhuma venda no período', 'As formas de pagamento aparecerão após as primeiras vendas.')}</section>
    <section class="card report-section"><header class="card-header"><div><p class="eyebrow">ASSISTÊNCIA</p><h2>Serviços mais procurados</h2></div></header>${renderBreakdown(services.map(service => ({ label: service.name, amount: service.value, count: service.count })), Math.max(...services.map(service => service.value), 1), 'Nenhuma ordem no período', 'As ordens de serviço alimentarão este ranking.')}</section>
    <section class="card report-section"><header class="card-header"><div><p class="eyebrow">PRODUTOS</p><h2>Categorias mais vendidas</h2></div></header>${renderBreakdown(categories, Math.max(...categories.map(category => category.amount), 1), 'Nenhum produto vendido', 'As vendas do caixa alimentarão este indicador.')}</section>
    <section class="card report-section"><header class="card-header"><div><p class="eyebrow">DESPESAS</p><h2>Para onde vai o dinheiro</h2></div></header>${renderBreakdown(expenseCategories, data.expenses, 'Nenhuma despesa paga', 'Marque contas como pagas para acompanhar os custos.')}</section></div>`;
}

function renderBreakdown(entries, max, title, description) {
  if (!entries.length) return emptyState(title, description);
  return `<div class="report-breakdown">${entries.map(entry => `<div class="breakdown-item"><div class="breakdown-row"><span>${esc(entry.label)} <small>· ${entry.count}</small></span><strong>${brl.format(entry.amount)}</strong></div><div class="breakdown-bar progress-bar"><i style="width:${Math.min(Math.round(entry.amount / Math.max(max, 1) * 100), 100)}%"></i></div></div>`).join('')}</div>`;
}

function settingsPanelAttributes(id) {
  return `role="tabpanel" aria-labelledby="settings-tab-${id}" tabindex="0"${activeSettingsTab === id ? '' : ' hidden'}`;
}

function activateSettingsTab(tab, { focus = false } = {}) {
  if (!SETTINGS_TABS.some(item => item.id === tab)) return false;
  activeSettingsTab = tab;
  SETTINGS_TABS.forEach(item => {
    const button = document.querySelector(`#settings-tab-${item.id}`);
    const panel = document.querySelector(`#${item.id}`);
    const selected = item.id === activeSettingsTab;
    if (button) {
      button.setAttribute('aria-selected', String(selected));
      button.setAttribute('tabindex', selected ? '0' : '-1');
      button.classList.toggle('active', selected);
    }
    if (panel) panel.hidden = !selected;
  });
  if (focus) document.querySelector(`#settings-tab-${activeSettingsTab}`)?.focus();
  return true;
}

function settingsIcon(name) {
  const paths = {
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-5h6v5M8 7h1m6 0h1M8 11h1m6 0h1"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7 1.5 1.5 0 0 1 1-2.8h2a4 4 0 0 0 4-4C21 6.4 17 3 12 3Z"/><path d="M7 10h.01M10 7h.01M15 7h.01"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    sliders: '<path d="M4 7h4m4 0h8M4 17h8m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="14" cy="17" r="2"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4"/>',
    shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.sliders}</svg>`;
}

function renderSettings() {
  const settings = state.settings;
  const branding = globalThis.CellfBranding?.normalize(settings.branding) || seed.settings.branding;
  const storageAvailable = companyDocumentStorageAvailable();
  if (!SETTINGS_TABS.some(tab => tab.id === activeSettingsTab)) activeSettingsTab = 'empresa';
  content.innerHTML = `${pageHeading('DO SEU JEITO', 'Configurações', 'A identidade da sua empresa e os detalhes que fazem a loja funcionar.')}
    <div class="settings-layout settings-tabs-layout settings-upgraded">
      <nav class="settings-tabs" role="tablist" aria-label="Seções de configurações">
        ${SETTINGS_TABS.map(tab => `<button id="settings-tab-${tab.id}" class="settings-tab ${activeSettingsTab === tab.id ? 'active' : ''}" type="button" role="tab" aria-selected="${activeSettingsTab === tab.id}" aria-controls="${tab.id}" tabindex="${activeSettingsTab === tab.id ? '0' : '-1'}" data-action="settings-tab" data-tab="${tab.id}"><span class="settings-tab-icon">${settingsIcon(tab.icon)}</span><span>${tab.label}</span></button>`).join('')}
      </nav>
      <form id="settings-form" class="settings-content settings-tab-content">
        <section id="empresa" class="card settings-section" ${settingsPanelAttributes('empresa')}>
          <header class="card-header"><span class="settings-section-icon">${settingsIcon('building')}</span><div><h2>Dados da empresa</h2><p>Informações cadastrais, contatos e responsável pela loja.</p></div></header>
          <div class="settings-grid form-grid">
            <div class="settings-field-heading full"><h3>Cadastro</h3><p>Dados usados nos recibos e documentos emitidos pela loja.</p></div>
            <div class="field"><label>RAZÃO SOCIAL</label><input name="legalName" value="${esc(settings.legalName)}" placeholder="Nome empresarial completo"></div>
            <div class="field"><label>CNPJ</label><input id="company-cnpj" name="document" inputmode="numeric" maxlength="18" autocomplete="off" value="${esc(formatCnpj(settings.document))}" placeholder="00.000.000/0000-00" aria-describedby="company-cnpj-help"><small id="company-cnpj-help" class="field-help">Informe os 14 dígitos do cadastro da empresa.</small></div>
            <div class="settings-field-heading full"><h3>Contato e endereço</h3><p>Os canais e a localização da empresa.</p></div>
            <div class="field"><label>TELEFONE / WHATSAPP</label><input name="phone" autocomplete="tel" value="${esc(settings.phone)}" placeholder="(11) 99999-9999"></div>
            <div class="field"><label>E-MAIL DE CONTATO</label><input name="email" type="email" autocomplete="email" value="${esc(settings.email)}" placeholder="contato@cellf.com.br"></div>
            <div class="field full"><label>ENDEREÇO COMPLETO</label><input name="address" autocomplete="street-address" value="${esc(settings.address)}" placeholder="Rua, número, bairro e complemento"></div>
            <div class="field"><label>CIDADE / ESTADO</label><input name="city" autocomplete="address-level2" value="${esc(settings.city)}" placeholder="São Paulo / SP"></div>
            <div class="field"><label>CEP</label><input name="postalCode" autocomplete="postal-code" value="${esc(settings.postalCode)}" placeholder="00000-000"></div>
            <div class="settings-field-heading full"><h3>Administrador</h3><p>Responsável exibido no perfil da empresa.</p></div>
            <div class="field"><label>NOME DO ADMINISTRADOR *</label><input name="managerName" autocomplete="name" required value="${esc(settings.managerName)}"></div>
            <div class="field"><label>FUNÇÃO</label><input name="managerRole" value="${esc(settings.managerRole)}" placeholder="Administrador"></div>
          </div>
        </section>
        <section id="branding" class="card settings-section" ${settingsPanelAttributes('branding')}>
          <header class="card-header"><span class="settings-section-icon">${settingsIcon('palette')}</span><div><h2>Uma marca com a sua cara</h2><p>Personalize a identidade do sistema, da apresentação e dos documentos.</p></div></header>
          <div class="branding-layout">
            <div class="branding-fields">
              <div class="settings-field-heading"><h3>Identidade</h3><p>Como sua empresa aparece para a equipe e os clientes.</p></div>
              <div class="field"><label for="brand-company-name">NOME DA EMPRESA *</label><input id="brand-company-name" name="companyName" maxlength="100" autocomplete="organization" required value="${esc(settings.companyName)}" placeholder="Ex.: Cellf"></div>
              <div class="field"><label for="brand-slogan">SLOGAN</label><input id="brand-slogan" name="slogan" maxlength="100" value="${esc(settings.slogan)}" placeholder="Uma frase que representa a sua empresa"></div>
              <div class="settings-field-heading"><h3>Logo</h3><p>A imagem é ajustada sem cortes e com a transparência preservada.</p></div>
              <div class="branding-upload"><div class="branding-logo-tile"><img id="branding-logo-thumbnail" src="/cellf-logo-brand.svg" alt="Prévia da logo"></div><div class="branding-upload-actions"><label class="ghost-button branding-file-label" for="branding-logo-file">Enviar logo<input id="branding-logo-file" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" aria-describedby="branding-file-status branding-file-help"></label><button class="text-button" id="branding-restore-logo" type="button">Usar logo padrão</button></div></div>
              <small id="branding-file-help" class="field-help">PNG, JPG, WebP ou SVG · até 3 MB. A logo salva fica visível ao público.</small>
              <p id="branding-file-status" class="branding-file-status" role="status">${esc(branding.logo?.fileName || 'Logo original da CELLF em uso.')}</p>
              <div class="settings-field-heading branding-colors-heading"><div><h3>Cores da marca</h3><p>Aplique sua paleta aos destaques e elementos da interface.</p></div><button class="text-button" id="branding-reset-colors" type="button">Restaurar cores</button></div>
              <div class="branding-colors">
                <div class="field"><label for="brand-primary-color">COR PRINCIPAL</label><div class="branding-color-input"><input type="color" value="${branding.primaryColor}" data-color-for="primaryColor" aria-label="Escolher cor principal"><input id="brand-primary-color" name="primaryColor" value="${branding.primaryColor}" maxlength="7" pattern="#[0-9a-fA-F]{6}" required spellcheck="false" autocomplete="off" aria-label="Código da cor principal"></div><small class="field-help">Seleções e superfícies em destaque.</small></div>
                <div class="field"><label for="brand-secondary-color">COR SECUNDÁRIA</label><div class="branding-color-input"><input type="color" value="${branding.secondaryColor}" data-color-for="secondaryColor" aria-label="Escolher cor secundária"><input id="brand-secondary-color" name="secondaryColor" value="${branding.secondaryColor}" maxlength="7" pattern="#[0-9a-fA-F]{6}" required spellcheck="false" autocomplete="off" aria-label="Código da cor secundária"></div><small class="field-help">Links, detalhes e indicadores.</small></div>
              </div>
            </div>
            <aside class="branding-preview-column" aria-label="Prévia da identidade visual"><div class="branding-preview-caption"><span>PRÉVIA AO VIVO</span><small>Veja antes de salvar</small></div><div class="branding-preview" id="branding-preview"><div class="branding-preview-logo"><img src="/cellf-logo-brand.svg" alt="Logo da empresa"></div><div class="branding-preview-body"><span class="branding-preview-eyebrow">SUA EMPRESA</span><h3 data-preview-name></h3><p data-preview-slogan></p><div class="branding-preview-nav">${settingsIcon('building')}<span>Visão geral</span><span aria-hidden="true">↗</span></div><div class="branding-preview-card"><span class="branding-preview-dot"></span><div><strong>Pronta para atender</strong><small>Uma identidade em cada detalhe.</small></div></div></div></div><p class="branding-preview-help">A prévia acompanha suas edições. A marca só muda para todos depois de salvar.</p></aside>
          </div>
        </section>
        <section id="documentos" class="card settings-section company-document-panel" ${settingsPanelAttributes('documentos')}>
          <header class="card-header"><span class="settings-section-icon">${settingsIcon('file')}</span><div><h2>Documentos</h2><p>Contratos, comprovantes e arquivos da empresa em um só lugar.</p></div><span id="company-document-count" class="document-badge">${state.companyDocuments.length} ${state.companyDocuments.length === 1 ? 'arquivo' : 'arquivos'}</span></header>
          <div class="settings-grid company-document-content">
            <div class="document-upload">
              <div class="field document-upload-field"><label for="company-document-name">NOME DO DOCUMENTO</label><input id="company-document-name" name="companyDocumentName" maxlength="120" placeholder="Ex.: Contrato social, CNPJ ou alvará"></div>
              <label class="document-upload-zone" for="company-document-file" id="company-document-dropzone"><span class="document-upload-icon" aria-hidden="true">↑</span><span><strong>Escolha um arquivo para anexar</strong><small>PDF, imagens, Word, Excel, TXT ou CSV · até 10 MB</small></span><input id="company-document-file" name="companyDocumentFile" class="document-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.txt,.csv" ${storageAvailable ? '' : 'disabled'} aria-describedby="company-document-status"></label>
              <div id="company-document-status" class="document-file-status" role="status" aria-live="polite">${storageAvailable ? 'Nenhum arquivo selecionado.' : 'Conecte-se ao Supabase para enviar documentos.'}</div>
              <button type="button" class="primary-button document-upload-button" id="company-document-upload-button" data-action="upload-company-document" ${storageAvailable ? '' : 'disabled'}>＋ Anexar documento</button>
            </div>
            <div id="company-document-list" class="document-list" aria-label="Documentos anexados"></div>
            <div class="company-privacy-note"><span aria-hidden="true">ⓘ</span><p>Arquivos privados, disponíveis somente para usuários autorizados da empresa.</p></div>
          </div>
        </section>
        <section id="operacao" class="card settings-section" ${settingsPanelAttributes('operacao')}><header class="card-header"><div><p class="eyebrow">ASSISTÊNCIA TÉCNICA</p><h2>Operação e prazos</h2></div></header><div class="settings-grid form-grid"><div class="field"><label>ABERTURA</label><input name="openingTime" type="time" value="${esc(settings.openingTime)}"></div><div class="field"><label>FECHAMENTO</label><input name="closingTime" type="time" value="${esc(settings.closingTime)}"></div><div class="field"><label>GARANTIA PADRÃO (DIAS)</label><input name="warrantyDays" type="number" min="0" max="3650" value="${Number(settings.warrantyDays || 0)}"></div><div class="field"><label>PRAZO PADRÃO DE ENTREGA (DIAS)</label><input name="defaultDeadlineDays" type="number" min="0" max="365" value="${Number(settings.defaultDeadlineDays || 0)}"></div><div class="field"><label>META DIÁRIA DE FATURAMENTO (R$)</label><input name="dailyRevenueGoal" type="number" min="0" step="0.01" value="${Number(settings.dailyRevenueGoal || 0)}"></div><div class="field"><label>LINK DE AVALIAÇÃO DO GOOGLE</label><input name="googleReviewUrl" type="url" value="${esc(settings.googleReviewUrl || '')}" placeholder="https://g.page/r/.../review"><small class="field-help">Usado na mensagem de pós-venda enviada pelo WhatsApp.</small></div><div class="field full"><label>OBSERVAÇÕES PADRÃO DA ORDEM</label><textarea name="orderNotes">${esc(settings.orderNotes)}</textarea></div></div></section>
        <section id="loja" class="card settings-section shop-owner-settings" ${settingsPanelAttributes('loja')}>
          <header class="card-header"><span class="settings-section-icon">${settingsIcon('building')}</span><div><h2>Loja online e entregas</h2><p>Publique produtos no estoque, organize horários de entrega e acompanhe as solicitações.</p></div></header>
          ${currentAccess.admin ? `<div class="settings-grid form-grid">
            <div class="field full"><h3>Frete da loja online</h3><p>Entrega em qualquer endereço de Americana/SP por R$ 6,00. O CEP é conferido no checkout; retirada na loja é grátis.</p></div>
            <div class="field full"><h3>Horários disponíveis para entrega</h3><p>Escolha data, início, fim e quantos pedidos cabem no horário. Salve as configurações após adicionar ou remover.</p><div id="shop-delivery-slot-list" class="shop-owner-slot-list"></div></div>
            <div class="shop-owner-slot-form full"><div class="field"><label>DATA</label><input id="shop-slot-date" type="date"></div><div class="field"><label>INÍCIO</label><input id="shop-slot-start" type="time"></div><div class="field"><label>FIM</label><input id="shop-slot-end" type="time"></div><div class="field"><label>VAGAS</label><input id="shop-slot-capacity" type="number" min="1" max="50" value="1"></div><button type="button" class="ghost-button" id="shop-slot-add">Adicionar horário</button></div>
            <input type="hidden" id="shop-delivery-slots-json" name="deliverySlotsJson" value="${esc(JSON.stringify(settings.deliverySlots || []))}">
            <div class="field full"><h3>Vinculação de histórico por CPF</h3><p>Confirme a identidade da pessoa fora do site antes de liberar ordens e compras anteriores.</p><div id="shop-owner-accounts" class="shop-owner-list" role="status">Carregando contas…</div></div>
            <div class="field full"><h3>Solicitações de orçamento</h3><p>Fotos da frente e de trás são privadas e ficam disponíveis apenas para a equipe autorizada.</p><div id="shop-owner-quotes" class="shop-owner-list" role="status">Carregando solicitações…</div></div>
          </div>` : '<div class="shop-approval-note"><strong>Acesso do proprietário</strong><p>Configuração de entregas e aprovação de histórico são exclusivas do proprietário.</p></div>'}
        </section>
        <section id="avisos" class="card settings-section" ${settingsPanelAttributes('avisos')}><header class="card-header"><div><p class="eyebrow">ATENÇÃO</p><h2>Avisos e lembretes</h2></div></header><div class="settings-grid settings-toggles"><label class="settings-toggle"><span><strong>Estoque baixo</strong><small>Destacar produtos abaixo da quantidade mínima.</small></span><input name="lowStockAlert" type="checkbox" ${settings.lowStockAlert ? 'checked' : ''}></label><label class="settings-toggle"><span><strong>Prazos de entrega</strong><small>Avisar sobre ordens vencidas e próximas do prazo.</small></span><input name="dueDateAlert" type="checkbox" ${settings.dueDateAlert ? 'checked' : ''}></label><label class="settings-toggle"><span><strong>Compromissos da agenda</strong><small>Exibir compromissos e lembretes na central.</small></span><input name="appointmentAlert" type="checkbox" ${settings.appointmentAlert ? 'checked' : ''}></label></div></section>
        <section id="dados" class="card settings-section" ${settingsPanelAttributes('dados')}><header class="card-header"><span class="settings-section-icon">${settingsIcon('shield')}</span><div><h2>Dados e privacidade</h2><p>Saiba como suas informações são usadas e mantenha uma cópia dos registros.</p></div></header><div class="settings-grid"><div class="settings-privacy-grid"><article><h3>Informações da empresa</h3><p>Cadastros e configurações ficam salvos na nuvem, disponíveis para a equipe conforme as permissões de cada usuário.</p></article><article><h3>Arquivos privados</h3><p>Documentos empresariais exigem acesso autorizado. A logo, o nome, o slogan e as cores da marca aparecem na apresentação pública.</p></article></div><div class="settings-export-row"><div><strong>Uma cópia dos seus registros</strong><p>Exporte os dados do sistema em JSON. Os arquivos anexados são baixados individualmente em Documentos.</p></div><button type="button" class="ghost-button" data-action="export-backup">Exportar dados</button></div></div></section>
        <div class="settings-actions company-savebar"><p id="settings-save-status" role="status">Suas configurações estão atualizadas</p><div><button class="ghost-button" id="settings-discard" type="button" hidden>Descartar alterações</button><button class="primary-button" type="submit">Salvar configurações</button></div></div>
      </form>
    </div>`;

  renderCompanyDocuments();
  const cnpjField = document.querySelector('#company-cnpj');
  cnpjField?.addEventListener('input', event => {
    event.target.value = formatCnpj(event.target.value);
    event.target.setCustomValidity('');
    event.target.removeAttribute('aria-invalid');
  });
  cnpjField?.addEventListener('blur', event => {
    const value = event.target.value.trim();
    if (value && !isValidCnpj(value)) event.target.setAttribute('aria-invalid', 'true');
    else event.target.removeAttribute('aria-invalid');
  });
  document.querySelector('#company-document-file')?.addEventListener('change', event => {
    const file = event.target.files?.[0];
    const status = document.querySelector('#company-document-status');
    if (!file) { if (status) status.textContent = 'Nenhum arquivo selecionado.'; return; }
    const validation = validateCompanyDocument(file);
    if (status) status.textContent = validation.valid ? `${file.name} · ${formatFileSize(file.size)}` : validation.error;
    event.target.setAttribute('aria-invalid', String(!validation.valid));
    const name = document.querySelector('#company-document-name');
    if (validation.valid && name && !name.value.trim()) name.value = String(file.name).replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
  });

  const settingsForm = document.querySelector('#settings-form');
  const brandingEditor = globalThis.CellfBranding?.bind(settingsForm, settings, apiRequest);
  document.querySelector('#settings-discard')?.addEventListener('click', () => renderSettings());
  settingsForm?.addEventListener('invalid', event => {
    const panel = event.target?.closest?.('[role="tabpanel"]');
    if (panel && panel.hidden) activateSettingsTab(panel.id);
  }, true);
  settingsForm?.addEventListener('submit', async event => {
    event.preventDefault();
    if (settingsForm.dataset.saving === 'true' || brandingEditor?.busy) return;
    const form = new FormData(event.target);
    const documentValue = String(form.get('document') || '').trim();
    if (documentValue && !isValidCnpj(documentValue)) {
      activateSettingsTab('empresa');
      const input = document.querySelector('#company-cnpj');
      input?.setCustomValidity('Informe um CNPJ válido com 14 dígitos.');
      input?.setAttribute('aria-invalid', 'true');
      input?.reportValidity();
      input?.focus();
      toast('Confira o CNPJ informado antes de salvar.', 'error');
      return;
    }
    const nextSettings = {
      ...state.settings,
      companyName: String(form.get('companyName') || '').trim(),
      slogan: String(form.get('slogan') || '').trim(),
      legalName: String(form.get('legalName') || '').trim(),
      document: formatCnpj(documentValue),
      phone: String(form.get('phone') || '').trim(),
      email: String(form.get('email') || '').trim(),
      address: String(form.get('address') || '').trim(),
      city: String(form.get('city') || '').trim(),
      postalCode: String(form.get('postalCode') || '').trim(),
      managerName: String(form.get('managerName') || '').trim(),
      managerRole: String(form.get('managerRole') || '').trim(),
      openingTime: String(form.get('openingTime') || '09:00'),
      closingTime: String(form.get('closingTime') || '18:00'),
      warrantyDays: Number(form.get('warrantyDays') || 0),
      ...(currentAccess.admin ? {
        deliverySlots: JSON.parse(String(form.get('deliverySlotsJson') || '[]'))
      } : {}),
      defaultDeadlineDays: Number(form.get('defaultDeadlineDays') || 0),
      dailyRevenueGoal: Number(form.get('dailyRevenueGoal') || 0),
      googleReviewUrl: String(form.get('googleReviewUrl') || '').trim(),
      orderNotes: String(form.get('orderNotes') || '').trim(),
      lowStockAlert: form.has('lowStockAlert'),
      dueDateAlert: form.has('dueDateAlert'),
      appointmentAlert: form.has('appointmentAlert')
    };
    const previousSettings = state.settings;
    const previousActivity = state.activity.slice();
    const status = document.querySelector('#settings-save-status');
    const controls = [...settingsForm.querySelectorAll('input, textarea, select, button')].map(element => ({ element, disabled: element.disabled }));
    settingsForm.dataset.saving = 'true';
    controls.forEach(({ element }) => { element.disabled = true; });
    if (status) status.textContent = 'Salvando configurações…';
    let staged = false;
    try {
      await flushStateSave();
      nextSettings.branding = brandingEditor ? await brandingEditor.upload() : branding;
      state.settings = nextSettings;
      recordActivity('settings', 'Configurações da empresa atualizadas');
      staged = true;
      if (!saveState()) throw new Error('Entre novamente para salvar as configurações.');
      await flushStateSave();
      document.title = [state.settings.companyName || 'Cellf', state.settings.slogan].filter(Boolean).join(' — ');
      renderSettings();
      toast('Configurações salvas com sucesso.');
    } catch (error) {
      if (staged) {
        state.settings = previousSettings;
        state.activity = previousActivity;
        pendingStateRevision = persistedStateRevision;
        syncShell();
      }
      if (status?.isConnected) status.textContent = error.message || 'Não foi possível salvar. Tente novamente.';
      toast(error.message || 'Não foi possível salvar as configurações.', 'error');
    } finally {
      settingsForm.dataset.saving = 'false';
      controls.forEach(({ element, disabled }) => { element.disabled = disabled; });
    }
  });
  associateFormLabels(settingsForm);
  if (currentAccess.admin) bindShopOwnerSettings();
}

function bindShopOwnerSettings() {
  const field = document.querySelector('#shop-delivery-slots-json');
  const list = document.querySelector('#shop-delivery-slot-list');
  if (!field || !list) return;
  let slots = Array.isArray(state.settings.deliverySlots) ? structuredClone(state.settings.deliverySlots) : [];
  const draw = () => {
    field.value = JSON.stringify(slots);
    list.innerHTML = slots.length ? slots.slice().sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`)).map(slot => `<div class="shop-owner-row"><span><strong>${formatDate(slot.date)} · ${esc(slot.start)}–${esc(slot.end)}</strong><small>${Number(slot.capacity || 1)} ${Number(slot.capacity || 1) === 1 ? 'vaga' : 'vagas'}</small></span><button type="button" class="text-button" data-remove-slot="${esc(slot.id)}" aria-label="Remover horário de ${formatDate(slot.date)}">Remover</button></div>`).join('') : '<p class="field-help">Ainda não há horários. Entregas online só são oferecidas com um horário disponível.</p>';
  };
  draw();
  document.querySelector('#shop-slot-add')?.addEventListener('click', () => {
    const date = document.querySelector('#shop-slot-date')?.value || '';
    const start = document.querySelector('#shop-slot-start')?.value || '';
    const end = document.querySelector('#shop-slot-end')?.value || '';
    const capacity = Number(document.querySelector('#shop-slot-capacity')?.value);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(start) || !/^\d{2}:\d{2}$/.test(end) || start >= end || !Number.isSafeInteger(capacity) || capacity < 1 || capacity > 50) return toast('Confira a data, o intervalo e o número de vagas.', 'error');
    if (new Date(`${date}T${end}:00-03:00`).getTime() <= Date.now()) return toast('Escolha um horário futuro.', 'error');
    if (slots.some(slot => slot.date === date && slot.start === start && slot.end === end)) return toast('Este horário já foi adicionado.', 'error');
    slots.push({ id: uid('slot'), date, start, end, capacity });
    draw(); document.querySelector('#settings-form').dataset.dirty = 'true';
  });
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-slot]');
    if (!button) return;
    slots = slots.filter(slot => slot.id !== button.dataset.removeSlot);
    draw(); document.querySelector('#settings-form').dataset.dirty = 'true';
  });
  const accounts = document.querySelector('#shop-owner-accounts');
  apiRequest('/api/shop?operation=owner-accounts').then(data => {
    if (!accounts?.isConnected) return;
    accounts.innerHTML = data.accounts?.length ? data.accounts.map(account => `<div class="shop-owner-row"><span><strong>${esc(account.name)}</strong><small>CPF ${esc(account.cpf.slice(0, 3))}.***.***-${esc(account.cpf.slice(-2))} · ${account.approved ? 'Histórico aprovado' : 'Aguardando confirmação'}</small></span><button type="button" class="ghost-button" data-shop-approve="${esc(account.id)}" data-cpf="${esc(account.cpf)}" data-approved="${account.approved ? 'false' : 'true'}">${account.approved ? 'Revogar' : 'Aprovar histórico'}</button></div>`).join('') : '<p class="field-help">Nenhuma conta de cliente criada ainda.</p>';
  }).catch(error => { if (accounts?.isConnected) accounts.textContent = error.message; });
  accounts?.addEventListener('click', async event => {
    const button = event.target.closest('[data-shop-approve]');
    if (!button) return;
    const approved = button.dataset.approved === 'true';
    if (approved && !confirm('Você confirmou a identidade desta pessoa fora do site? Aprovar libera compras e ordens antigas vinculadas a este CPF.')) return;
    button.disabled = true;
    try {
      await apiRequest('/api/shop?operation=owner-approve', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: button.dataset.shopApprove, cpf: button.dataset.cpf, approved }) });
      toast(approved ? 'Histórico aprovado para esta conta.' : 'Aprovação revogada.');
      const fresh = await apiRequest('/api/shop?operation=owner-accounts');
      const account = fresh.accounts.find(item => item.id === button.dataset.shopApprove);
      if (account) { button.dataset.approved = account.approved ? 'false' : 'true'; button.textContent = account.approved ? 'Revogar' : 'Aprovar histórico'; button.parentElement.querySelector('small').textContent = `CPF ${account.cpf.slice(0, 3)}.***.***-${account.cpf.slice(-2)} · ${account.approved ? 'Histórico aprovado' : 'Aguardando confirmação'}`; }
    } catch (error) { toast(error.message, 'error'); }
    finally { button.disabled = false; }
  });
  const quotes = document.querySelector('#shop-owner-quotes');
  apiRequest('/api/shop?operation=owner-quotes').then(data => {
    if (!quotes?.isConnected) return;
    quotes.innerHTML = data.quotes?.length ? data.quotes.map(quote => `<div class="shop-owner-quote"><div><strong>${esc(quote.model)} · ${esc(quote.name)}</strong><small>${formatDateTime(quote.createdAt)} · ${esc(quote.phone)}</small><p>${esc(quote.details)}</p></div><div class="shop-owner-quote-actions"><button type="button" class="ghost-button" data-shop-quote-photo="${esc(quote.id)}" data-side="front">Foto da frente</button><button type="button" class="ghost-button" data-shop-quote-photo="${esc(quote.id)}" data-side="back">Foto de trás</button></div></div>`).join('') : '<p class="field-help">Nenhuma solicitação de orçamento recebida.</p>';
  }).catch(error => { if (quotes?.isConnected) quotes.textContent = error.message; });
  quotes?.addEventListener('click', async event => {
    const button = event.target.closest('[data-shop-quote-photo]');
    if (!button) return;
    try {
      const result = await apiRequest(`/api/shop?operation=quote-photo&id=${encodeURIComponent(button.dataset.shopQuotePhoto)}&side=${encodeURIComponent(button.dataset.side)}`);
      window.open(result.url, '_blank', 'noopener,noreferrer');
    } catch (error) { toast(error.message, 'error'); }
  });
}

function renderCompanyDocuments() {
  const container = document.querySelector('#company-document-list');
  const count = document.querySelector('#company-document-count');
  if (count) count.textContent = `${state.companyDocuments.length} ${state.companyDocuments.length === 1 ? 'arquivo' : 'arquivos'}`;
  if (!container) return;
  if (!state.companyDocuments.length) {
    container.innerHTML = emptyState('Nenhum documento anexado', 'Adicione CNPJ, contrato social, alvarás ou outros documentos da empresa.');
    return;
  }

  container.innerHTML = state.companyDocuments.map(item => {
    const extension = String(item.filename || '').split('.').at(-1).toLowerCase();
    const badge = extension === 'pdf' ? 'pdf' : ['jpg', 'jpeg', 'png', 'webp'].includes(extension) ? 'image' : 'doc';
    return `<article class="document-item"><span class="document-icon document-badge-${badge}" aria-hidden="true">${extension === 'pdf' ? 'PDF' : ['jpg', 'jpeg', 'png', 'webp'].includes(extension) ? 'IMG' : 'DOC'}</span><div class="document-copy"><strong>${esc(item.name)}</strong><span class="document-meta">${esc(item.filename)} · ${formatFileSize(item.size)} · ${formatDate(item.createdAt)}</span></div><div class="document-actions"><button type="button" class="icon-button" data-action="download-company-document" data-id="${esc(item.id)}" aria-label="Baixar ${esc(item.name)}" title="Baixar documento">↓</button><button type="button" class="icon-button document-remove" data-action="remove-company-document" data-id="${esc(item.id)}" aria-label="Remover ${esc(item.name)}" title="Remover documento">×</button></div></article>`;
  }).join('');
}

async function handleCompanyDocumentUpload() {
  if (companyDocumentUploadInFlight) return;
  const nameInput = document.querySelector('#company-document-name');
  const fileInput = document.querySelector('#company-document-file');
  const button = document.querySelector('#company-document-upload-button');
  const status = document.querySelector('#company-document-status');
  const name = nameInput?.value.trim() || '';
  const file = fileInput?.files?.[0];
  if (!name) { nameInput?.focus(); toast('Informe um nome para identificar o documento.', 'error'); return; }
  const validation = validateCompanyDocument(file);
  if (!validation.valid) { if (status) status.textContent = validation.error; toast(validation.error, 'error'); return; }
  if (!companyDocumentStorageAvailable()) { toast('Conecte-se ao Supabase para enviar o documento com segurança.', 'error'); return; }

  const metadata = { id: uid('doc'), name, filename: file.name, size: Number(file.size), mimeType: file.type || 'application/octet-stream', createdAt: new Date().toISOString() };
  const previousDocuments = state.companyDocuments;
  const previousActivity = state.activity.slice();
  let uploaded = false;
  let committed = false;
  companyDocumentUploadInFlight = true;
  if (button) { button.disabled = true; button.textContent = 'Enviando para a nuvem…'; }
  if (status) status.textContent = 'Preparando o envio protegido para o Supabase…';
  document.querySelector('#company-document-dropzone')?.classList.add('is-uploading');

  try {
    const upload = await saveCompanyDocument(metadata.id, file);
    uploaded = true;
    metadata.storagePath = upload.path;
    if (status) status.textContent = 'Arquivo enviado. Confirmando os dados na nuvem…';
    state.companyDocuments = [metadata, ...state.companyDocuments];
    recordActivity('document', `Documento adicionado: ${metadata.name}`);
    if (!saveState()) {
      throw new Error('Não foi possível registrar o documento no Supabase.');
    }
    await flushStateSave();
    committed = true;
    if (nameInput) nameInput.value = '';
    if (fileInput) { fileInput.value = ''; fileInput.removeAttribute('aria-invalid'); }
    if (status) status.textContent = 'Documento salvo com segurança no Supabase.';
    renderCompanyDocuments();
    toast(`Documento “${metadata.name}” anexado e salvo na nuvem.`);
  } catch (error) {
    if (!committed) {
      state.companyDocuments = previousDocuments;
      state.activity = previousActivity;
      if (uploaded) await deleteCompanyDocument(metadata.id).catch(() => {});
      renderCompanyDocuments();
    }
    if (error?.status === 401 || error?.status === 503) handleCloudError(error);
    const message = error?.message || 'Não foi possível salvar o documento no Supabase.';
    if (status) status.textContent = message;
    toast(message, 'error');
  } finally {
    companyDocumentUploadInFlight = false;
    if (button?.isConnected) { button.disabled = false; button.textContent = '＋ Anexar documento'; }
    document.querySelector('#company-document-dropzone')?.classList.remove('is-uploading');
  }
}

async function downloadCompanyDocument(id) {
  const metadata = state.companyDocuments.find(item => item.id === id);
  if (!metadata) return toast('Documento não encontrado.', 'error');
  try {
    const url = await readCompanyDocument(id);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = metadata.filename;
    anchor.rel = 'noopener noreferrer';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    toast(`Download de “${metadata.name}” iniciado.`);
  } catch (error) {
    if (error?.status === 401 || error?.status === 503) handleCloudError(error);
    toast(error?.message || 'Não foi possível baixar o documento.', 'error');
  }
}

async function removeCompanyDocument(id) {
  const metadata = state.companyDocuments.find(item => item.id === id);
  if (!metadata) return;
  if (!window.confirm(`Remover o documento “${metadata.name}”? O arquivo será apagado do armazenamento protegido no Supabase.`)) return;
  const previousDocuments = state.companyDocuments;
  const previousActivity = state.activity.slice();
  let metadataRemoved = false;
  try {
    state.companyDocuments = state.companyDocuments.filter(item => item.id !== id);
    recordActivity('document', `Documento removido: ${metadata.name}`);
    if (!saveState()) throw new Error('Não foi possível sincronizar a remoção do documento.');
    await flushStateSave();
    metadataRemoved = true;
    await deleteCompanyDocument(id);
    renderCompanyDocuments();
    toast('Documento removido do Supabase com sucesso.');
  } catch (error) {
    state.companyDocuments = previousDocuments;
    state.activity = previousActivity;
    if (metadataRemoved && cloudConnection.authenticated) {
      if (saveState()) await flushStateSave().catch(() => {});
    }
    renderCompanyDocuments();
    if (error?.status === 401 || error?.status === 503) handleCloudError(error);
    toast(error?.message || 'Não foi possível remover o documento.', 'error');
  }
}

function closeMenu() {
  const sidebar = document.querySelector('#sidebar');
  const backdrop = document.querySelector('#sidebar-backdrop');
  const menuButton = document.querySelector('#menu-button');
  sidebar?.classList.remove('open');
  if (backdrop) backdrop.hidden = true;
  menuButton?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

function toggleMenu() {
  const sidebar = document.querySelector('#sidebar');
  const backdrop = document.querySelector('#sidebar-backdrop');
  const menuButton = document.querySelector('#menu-button');
  if (!sidebar) return;
  const open = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', open);
  if (backdrop) backdrop.hidden = !open;
  menuButton?.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
  if (open) document.querySelector('#sidebar-close')?.focus();
}

function navigate(view) {
  const settingsForm = document.querySelector('#settings-form');
  if (settingsForm?.dataset.saving === 'true') return toast('Aguarde o salvamento das configurações.');
  if (settingsForm?.dataset.dirty === 'true' && !window.confirm('Há alterações não salvas nas configurações. Deseja sair e descartá-las?')) return;
  globalThis.CellfBranding?.dispose();
  const renderers = { dashboard: renderDashboard, orders: renderOrders, customers: renderCustomers, products: renderProducts, services: renderServices, sales: renderSales, payables: renderPayables, reports: renderReports, settings: renderSettings, agenda: renderAgenda, deliveries: renderDeliveries, ...(typeof cellfExtraViews === 'object' ? cellfExtraViews : {}) };
  if (!canAccess(view)) view = Object.keys(renderers).find(key => canAccess(key));
  if (!view) { content.innerHTML = emptyState('Acesso sem módulos liberados', 'Peça ao administrador para habilitar os módulos do seu usuário.'); return; }
  currentView = renderers[view] ? view : 'dashboard';
  const labels = { dashboard: 'Visão geral', orders: 'Ordens de serviço', customers: 'Clientes', products: 'Produtos e estoque', services: 'Serviços e reparos', sales: 'Vendas e caixa', payables: 'Contas a pagar', reports: 'Relatórios e resultados', settings: 'Configurações', agenda: 'Agenda', deliveries: 'Entregas e busca e leva' };
  document.querySelectorAll('.nav-item').forEach(button => {
    button.hidden = !canAccess(button.dataset.view);
    const active = button.dataset.view === currentView;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  const label = document.querySelector('#current-view-label');
  if (label) label.textContent = labels[currentView];
  const context = document.querySelector('#topbar-context');
  if (context) context.textContent = labels[currentView];
  closeMenu();
  renderers[currentView]();
  document.body.classList.toggle('restricted-financial', !currentAccess.financial);
  associateFormLabels(content);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  cellfExtensions?.onRender(currentView);
}

function openModal(title, eyebrow, body) {
  lastFocusedElement = document.activeElement;
  document.querySelector('#modal-title').textContent = title;
  document.querySelector('#modal-eyebrow').textContent = eyebrow;
  document.querySelector('#modal-body').innerHTML = body;
  associateFormLabels(document.querySelector('#modal-body'));
  document.querySelector('#modal-backdrop').hidden = false;
  document.body.classList.add('modal-open');
  cellfExtensions?.onModal(title, eyebrow);
  setTimeout(() => document.querySelector('#modal-body input:not([type="hidden"]), #modal-body select, #modal-body button')?.focus(), 30);
}
function closeModal() {
  const modal = document.querySelector('#modal-backdrop');
  if (modal) modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
  lastFocusedElement = null;
}
function formActions(label='Salvar cadastro') { return `<div class="form-actions"><button type="button" class="ghost-button" data-action="close-modal">Cancelar</button><button class="primary-button" type="submit">${label}</button></div>`; }

function customerModal(customer = {}) {
  openModal(customer.id ? 'Editar cliente' : 'Novo cliente', 'RELACIONAMENTO', `<form id="customer-form" class="form-grid"><div class="field full"><label>NOME COMPLETO *</label><input name="name" required value="${esc(customer.name)}" placeholder="Nome completo do cliente"></div><div class="field"><label>TELEFONE / WHATSAPP *</label><input name="phone" required value="${esc(customer.phone)}" placeholder="(11) 99999-9999"></div><div class="field"><label>CPF / CNPJ</label><input id="customer-document" name="document" inputmode="numeric" maxlength="18" value="${esc(formatCpfCnpj(customer.document))}" placeholder="000.000.000-00"><small class="field-help">Necessário para comprovantes, recibos e garantias nominais.</small></div><div class="field full"><label>E-MAIL</label><input name="email" type="email" value="${esc(customer.email)}" placeholder="cliente@email.com"></div><div class="field full"><label>OBSERVAÇÕES</label><textarea name="notes" placeholder="Preferências, orientações ou informações importantes...">${esc(customer.notes)}</textarea></div>${customer.id ? `<label class="field full checkbox-field"><span><input name="active" type="checkbox" ${customer.active !== false ? 'checked' : ''}> Cliente ativo para novos atendimentos</span></label>` : ''}${formActions(customer.id ? 'Salvar alterações' : 'Cadastrar cliente')}</form>`);
  document.querySelector('#customer-document').addEventListener('input', event => {
    event.target.value = formatCpfCnpj(event.target.value);
    event.target.removeAttribute('aria-invalid');
    event.target.setCustomValidity('');
  });
  document.querySelector('#customer-form .form-actions').insertAdjacentHTML('beforebegin', `<label class="field"><span>Data de nascimento (opcional)</span><input name="birthday" type="date" max="${isoToday()}" value="${esc(customer.birthday || '')}"></label><label class="checkbox-field full"><input name="marketingConsent" type="checkbox" ${customer.marketingConsent?'checked':''}> Cliente autorizou contato promocional por WhatsApp</label>`);
  document.querySelector('#customer-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.target);
    const data = Object.fromEntries(form);
    const digits = data.phone.replace(/\D/g, '');
    const duplicate = state.customers.find(entry => entry.id !== customer.id && digits && String(entry.phone || '').replace(/\D/g, '') === digits);
    if (duplicate) return toast(`Já existe um cliente com este telefone: ${duplicate.name}.`, 'error');
    const customerDocument = formatCpfCnpj(data.document);
    const documentInput = document.querySelector('#customer-document');
    if (customerDocument && !isValidCpfCnpj(customerDocument)) {
      documentInput.setAttribute('aria-invalid', 'true');
      documentInput.setCustomValidity('Informe um CPF ou CNPJ válido.');
      documentInput.reportValidity();
      return toast('O CPF ou CNPJ informado não é válido.', 'error');
    }
    const duplicateDocument = customerDocument && state.customers.find(entry => entry.id !== customer.id && String(entry.document || '').replace(/\D/g, '') === customerDocument.replace(/\D/g, ''));
    if (duplicateDocument) return toast(`Este CPF/CNPJ já pertence a ${duplicateDocument.name}.`, 'error');
    const record = { id: customer.id || uid('c'), name: data.name.trim(), phone: data.phone.trim(), document: customerDocument, email: data.email.trim(), notes: data.notes.trim(), birthday: data.birthday || '', marketingConsent: form.has('marketingConsent'), active: customer.id ? form.has('active') : true, createdAt: customer.createdAt || isoToday() };
    if (customer.id) {
      state.customers = state.customers.map(entry => entry.id === customer.id ? record : entry);
      state.orders.filter(order => order.customerId === customer.id).forEach(order => { order.customer = record.name; order.phone = record.phone; });
      state.sales.filter(sale => sale.customerId === customer.id).forEach(sale => { sale.customer = record.name; });
      state.appointments.filter(appointment => appointment.customerId === customer.id).forEach(appointment => { appointment.customer = record.name; });
      state.deliveries.filter(delivery => delivery.customerId === customer.id).forEach(delivery => { delivery.customer = record.name; delivery.phone = record.phone; });
    } else state.customers.unshift(record);
    recordActivity('customer', `${customer.id ? 'Atualizado' : 'Cadastrado'}: ${record.name}`);
    saveState();
    closeModal();
    navigate('customers');
    toast(customer.id ? 'Cliente atualizado.' : 'Cliente cadastrado.');
  });
}

function viewCustomer(customer) {
  if (!customer) return;
  const orders = customerOrders(customer);
  const sales = customerSales(customer);
  const total = sum(orders.filter(order => order.status !== 'cancelled'), 'value') + productSalesRevenue(sales.filter(sale => sale.status === 'paid'));
  const digits = String(customer.phone || '').replace(/\D/g, '');
  openModal(customer.name, 'FICHA DO CLIENTE', `<div class="customer-detail"><div class="customer-profile"><span class="customer-avatar avatar">${esc(initials(customer.name))}</span><div><strong>${esc(customer.name)}</strong><small>Cliente desde ${formatDate(customer.createdAt)}</small></div>${customer.active === false ? '<span class="status waiting">Inativo</span>' : '<span class="status ready">Ativo</span>'}</div><div class="detail-grid"><div class="field"><label>TELEFONE</label><strong>${esc(customer.phone || 'Não informado')}</strong></div><div class="field"><label>E-MAIL</label><strong>${esc(customer.email || 'Não informado')}</strong></div><div class="field"><label>CPF / CNPJ</label><strong>${esc(customer.document || 'Não informado')}</strong></div><div class="field"><label>TOTAL MOVIMENTADO</label><strong>${brl.format(total)}</strong></div></div>${customer.notes ? `<div class="detail-section"><h3>Observações</h3><p>${esc(customer.notes)}</p></div>` : ''}<div class="detail-section"><h3>Últimos atendimentos</h3>${orders.length ? `<div class="activity-list">${orders.map(order => `<button class="activity-item" data-action="view-order" data-id="${esc(order.id)}"><span><strong>${esc(order.device)}</strong><small>${esc(order.id)} · ${esc(ATTENDANCE_LABELS[order.attendanceType] || ATTENDANCE_LABELS.in_store_service)}</small></span><span class="status ${statusMap[order.status]?.[1] || 'waiting'}">${esc(statusLabel(order.status))}</span></button>`).join('')}</div>` : '<p>Este cliente ainda não possui ordens de serviço.</p>'}</div><div class="form-actions">${digits ? `<a class="ghost-button" href="https://wa.me/55${esc(digits)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : ''}<button class="primary-button" data-action="edit-customer" data-id="${esc(customer.id)}">Editar cliente</button></div></div>`);
  cellfExtensions?.decorateCustomer(customer);
}

function productModal(product = {}) {
  openModal(product.id?'Editar produto':'Novo produto','INVENTÁRIO',`<form id="product-form" class="form-grid">
    <div class="field full"><label>NOME DO PRODUTO *</label><input name="name" required value="${esc(product.name)}" placeholder="Ex.: Capa Armor iPhone 15"></div>
    <div class="field"><label>SKU / CÓDIGO *</label><input name="sku" required value="${esc(product.sku)}" placeholder="CAP-IP15-TR"></div>
    <div class="field"><label>CATEGORIA *</label><input name="category" required value="${esc(product.category)}" placeholder="Capas"></div>
    <div class="field"><label>CUSTO (R$)</label><input name="cost" type="number" min="0" step="0.01" value="${product.cost??''}"></div>
    <div class="field"><label>PREÇO DE VENDA (R$) *</label><input name="price" type="number" min="0" step="0.01" required value="${product.price??''}"></div>
    <div class="field"><label>ESTOQUE ATUAL *</label><input name="stock" type="number" min="0" required value="${product.stock??0}"></div>
    <div class="field"><label>ESTOQUE MÍNIMO *</label><input name="minimum" type="number" min="0" required value="${product.minimum??0}"></div>
    <div class="field full"><label>DESCRIÇÃO NA LOJA ONLINE</label><textarea name="description" maxlength="500" placeholder="Detalhes que ajudam o cliente a escolher">${esc(product.description || '')}</textarea></div>
    <label class="checkbox-field full"><input name="online" type="checkbox" ${product.online ? 'checked' : ''}> Publicar este produto na loja online quando houver estoque</label>
    ${formActions(product.id?'Salvar alterações':'Cadastrar produto')}</form>`);
  document.querySelector('#product-form').addEventListener('submit', e=>{
    e.preventDefault(); const form = new FormData(e.target); const data=Object.fromEntries(form);
    const record={ id:product.id||uid('p'), name:data.name.trim(), sku:data.sku.trim().toUpperCase(), category:data.category.trim(), cost:Number(data.cost||0), price:Number(data.price), stock:Number(data.stock), minimum:Number(data.minimum), description:String(data.description || '').trim(), online:form.has('online') };
    if (state.products.some(item => item.id !== record.id && normalize(item.sku) === normalize(record.sku))) return toast('Já existe um produto cadastrado com este SKU.', 'error');
    if(product.id) state.products=state.products.map(x=>x.id===product.id?record:x); else state.products.unshift(record);
    recordActivity('product', `${product.id ? 'Atualizado' : 'Cadastrado'}: ${record.name}`);
    saveState(); closeModal(); navigate('products'); toast(product.id?'Produto atualizado.':'Produto cadastrado.','success');
  });
}
function deviceModelModal() {
  openModal('Novo modelo', 'CATÁLOGO DE SERVIÇOS', `<form id="device-model-form" class="form-grid"><div class="field full"><label>MARCA E MODELO DO APARELHO *</label><input name="model" required maxlength="100" placeholder="Ex.: iPhone 14 Pro, Galaxy A55"></div>${formActions('Cadastrar modelo')}</form>`);
  document.querySelector('#device-model-form').addEventListener('submit', event => {
    event.preventDefault();
    const model = String(new FormData(event.target).get('model') || '').trim();
    if (!model) return;
    if (state.deviceModels.some(item => normalize(item) === normalize(model))) return toast('Este modelo já está cadastrado.', 'error');
    state.deviceModels.push(model);
    selectedServiceModel = model;
    saveState(); closeModal(); navigate('services');
  });
}
function deleteDeviceModelModal(model) {
  if (!currentAccess.admin) return toast('Somente o proprietário pode excluir modelos.', 'error');
  if (!state.deviceModels.includes(model)) return toast('Modelo não encontrado. Atualize a página.', 'error');
  const services = servicesForModel(model);
  const linkedIds = new Set(services.map(service => service.id));
  const linkedOrders = state.orders.filter(order => linkedIds.has(order.serviceId));
  const photos = services.flatMap(service => service.photos || []).filter(photo => photo.storageId);
  openModal(`Excluir ${model}`, 'CONFIRMAÇÃO DE EXCLUSÃO', `<form id="delete-device-model-form" class="form-grid"><div class="field full model-delete-summary"><p>Serão excluídos <strong>${esc(model)}</strong> e ${services.length} ${services.length === 1 ? 'serviço cadastrado' : 'serviços cadastrados'}. ${photos.length ? `${photos.length} ${photos.length === 1 ? 'foto também será excluída' : 'fotos também serão excluídas'}.` : 'Não há fotos anexadas.'}</p><p>${linkedOrders.length ? `${linkedOrders.length} ${linkedOrders.length === 1 ? 'ordem antiga permanecerá' : 'ordens antigas permanecerão'} no histórico com o nome do serviço.` : 'Nenhuma ordem antiga será afetada.'}</p></div><div class="field full"><label>Digite <strong>${esc(model)}</strong> para confirmar *</label><input name="confirmation" required autocomplete="off" spellcheck="false" aria-describedby="delete-model-help"><small class="field-help" id="delete-model-help">A exclusão não poderá ser desfeita pelo aplicativo.</small></div><div class="form-actions"><button class="ghost-button" type="button" data-action="close-modal">Cancelar</button><button class="primary-button model-delete-submit" type="submit">Excluir modelo e serviços</button></div></form>`);
  document.querySelector('#delete-device-model-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target;
    if (String(new FormData(form).get('confirmation') || '').trim() !== model) return toast('Digite o nome do modelo exatamente como exibido.', 'error');
    if (!cloudConnection.authenticated) return toast('Entre novamente antes de excluir.', 'error');
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    const previous = { deviceModels: state.deviceModels, services: state.services, orders: state.orders, activity: state.activity };
    state.orders = state.orders.map(order => linkedIds.has(order.serviceId)
      ? { ...order, serviceName: order.serviceName || serviceName(order.serviceId, order) }
      : order);
    state.services = state.services.filter(service => service.model !== model);
    state.deviceModels = state.deviceModels.filter(item => item !== model);
    recordActivity('service', `Modelo excluído: ${model} (${services.length} serviços)`);
    pendingStateRevision += 1;
    try {
      await flushStateSave();
    } catch (error) {
      state.deviceModels = previous.deviceModels;
      state.services = previous.services;
      state.orders = previous.orders;
      state.activity = previous.activity;
      pendingStateRevision = persistedStateRevision;
      await loadRemoteState().catch(() => {});
      if (state.deviceModels.includes(model)) {
        button.disabled = false;
        return toast(error.message || 'Não foi possível excluir o modelo no Supabase.', 'error');
      }
    }
    const cleanup = await Promise.allSettled(photos.map(photo => deleteCompanyDocument(photo.storageId, 'services')));
    const failures = cleanup.filter(result => result.status === 'rejected').length;
    selectedServiceModel = '';
    closeModal(); navigate('services');
    toast(failures ? `Modelo excluído. ${failures} foto(s) não puderam ser removidas do armazenamento.` : 'Modelo e serviços excluídos.', failures ? 'error' : 'success');
  });
}
function validServiceVideoUrl(value) {
  if (!value) return '';
  try { const url = new URL(value); return url.protocol === 'https:' ? url.toString() : ''; } catch { return ''; }
}
function servicePhotoMarkup(photos = []) {
  return photos.length ? `<div class="service-photo-list">${photos.map(photo => `<button type="button" class="ghost-button" data-action="view-service-photo" data-id="${esc(photo.storageId)}">↗ ${esc(photo.filename)}</button>`).join('')}</div>` : '<small class="field-help">Nenhuma foto anexada.</small>';
}
async function attachServicePhotos(record, files) {
  const uploaded = [];
  try {
    for (const file of files) {
      const validation = validateCompanyDocument(file);
      if (!validation.valid || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Envie fotos JPG, PNG ou WebP de até 10 MB.');
      const storageId = uid('service-photo-');
      await saveCompanyDocument(storageId, file, 'services');
      uploaded.push({ storageId, filename: file.name, createdAt: new Date().toISOString() });
    }
    record.photos = [...(record.photos || []), ...uploaded];
  } catch (error) {
    await Promise.all(uploaded.map(photo => deleteCompanyDocument(photo.storageId, 'services').catch(() => {})));
    throw error;
  }
  return uploaded;
}
function serviceModal(service = {}, model = selectedServiceModel) {
  const chosenModel = service.model || model;
  if (!chosenModel) return deviceModelModal();
  openModal(service.id ? 'Ficha do serviço' : 'Novo serviço', chosenModel.toUpperCase(), `<form id="service-form" class="form-grid">
    <div class="field full"><label>MODELO</label><input value="${esc(chosenModel)}" readonly></div>
    <div class="field"><label>CATEGORIA *</label><select name="category" required>${serviceCategoryOptions(service.category)}</select></div>
    <div class="field"><label>NOME DO SERVIÇO *</label><input name="name" required maxlength="120" value="${esc(service.name)}" placeholder="Ex.: Tela OLED premium"></div>
    <div class="field"><label>VALOR (R$) *</label><input name="price" type="number" min="0" step="0.01" required value="${service.price ?? ''}"></div>
    <div class="field"><label>CUSTO (R$) *</label><input name="cost" type="number" min="0" step="0.01" required value="${service.cost ?? ''}"></div>
    <div class="field full"><label>PRAZO *</label><input name="deadline" required maxlength="80" value="${esc(service.deadline || '')}" placeholder="Ex.: 2 dias úteis ou 60 minutos"></div>
    <div class="field full"><label>OBSERVAÇÕES TÉCNICAS</label><textarea name="notes" maxlength="2000" placeholder="Qualidade da peça, cuidados e instruções para este modelo">${esc(service.notes || service.description || '')}</textarea></div>
    <div class="field full"><label>VÍDEO DE INSTRUÇÃO (LINK HTTPS)</label><input name="videoUrl" type="url" inputmode="url" value="${esc(service.videoUrl || '')}" placeholder="https://...">${validServiceVideoUrl(service.videoUrl) ? `<a class="text-button" href="${esc(validServiceVideoUrl(service.videoUrl))}" target="_blank" rel="noopener noreferrer">Assistir ao vídeo ↗</a>` : ''}</div>
    <div class="field full"><label>FOTOS DO SERVIÇO</label>${servicePhotoMarkup(service.photos)}<input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple><small class="field-help">Fotos privadas, acessíveis apenas à equipe autorizada. Até 10 MB por imagem.</small></div>
    ${formActions(service.id ? 'Salvar ficha' : 'Cadastrar serviço')}</form>`);
  document.querySelector('#service-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target, button = form.querySelector('[type="submit"]');
    const data = Object.fromEntries(new FormData(form));
    const videoUrl = validServiceVideoUrl(String(data.videoUrl || '').trim());
    if (data.videoUrl && !videoUrl) return toast('O vídeo deve usar um link HTTPS válido.', 'error');
    const files = [...form.elements.photos.files];
    if ((service.photos?.length || 0) + files.length > 8) return toast('Limite de 8 fotos por serviço.', 'error');
    button.disabled = true;
    const record = { ...service, id: service.id || uid('s'), model: chosenModel, name: String(data.name).trim(), category: data.category, pricing: 'fixed', price: Number(data.price), cost: Number(data.cost), deadline: String(data.deadline).trim(), notes: String(data.notes || '').trim(), description: String(data.notes || '').trim(), videoUrl, photos: [...(service.photos || [])], active: service.active !== false, warrantyDays: Number(service.warrantyDays ?? state.settings.warrantyDays ?? 0) };
    try {
      await attachServicePhotos(record, files);
      if (service.id) state.services = state.services.map(item => item.id === service.id ? record : item);
      else state.services.unshift(record);
      recordActivity('service', `${service.id ? 'Atualizado' : 'Cadastrado'}: ${record.name} · ${chosenModel}`);
      saveState(); await flushStateSave();
      closeModal(); navigate('services'); toast('Ficha salva no Supabase.');
    } catch (error) { toast(error.message || 'Não foi possível salvar a ficha.', 'error'); button.disabled = false; }
  });
}
function bulkServiceModal() {
  const models = (state.deviceModels || []).slice().sort((a, b) => a.localeCompare(b, 'pt-BR'));
  if (!models.length) return toast('Cadastre ao menos um modelo antes de usar o cadastro em massa.', 'error');
  openModal('Cadastro em massa', 'SERVIÇOS POR MODELO', `<div class="bulk-service-flow"><div class="bulk-service-steps" aria-label="Etapas"><span class="is-current">1 · Seleção</span><span>2 · Fichas</span><span>3 · Panorama</span></div><section id="bulk-step-1"><div class="form-grid"><div class="field"><label>CATEGORIA *</label><select id="bulk-category">${serviceCategoryOptions('Tela')}</select></div><div class="field"><label>NOME DO SERVIÇO *</label><input id="bulk-name" required maxlength="120" placeholder="Ex.: Tela OLED premium"></div><div class="field"><label>PRAZO PADRÃO *</label><input id="bulk-deadline" required maxlength="80" placeholder="Ex.: 2 dias úteis"></div><div class="field"><label>VALOR PADRÃO (R$) *</label><input id="bulk-price" type="number" min="0" step="0.01" required placeholder="0,00"></div><fieldset class="field full service-model-picker"><legend>MODELOS QUE RECEBERÃO O SERVIÇO *</legend>${models.map((model, index) => `<label><input type="checkbox" value="${esc(index)}"><span>${esc(model)}</span></label>`).join('')}</fieldset></div><div class="form-actions"><button type="button" class="ghost-button" data-action="close-modal">Cancelar</button><button type="button" class="primary-button" id="bulk-next">Continuar</button></div></section><section id="bulk-step-2" hidden></section><section id="bulk-step-3" hidden></section></div>`);
  const steps = [...document.querySelectorAll('.bulk-service-steps span')];
  const show = index => {
    for (let i = 1; i <= 3; i++) document.querySelector(`#bulk-step-${i}`).hidden = i !== index;
    steps.forEach((step, i) => step.classList.toggle('is-current', i === index - 1));
  };
  let selected = [];
  document.querySelector('#bulk-next').addEventListener('click', () => {
    const name = document.querySelector('#bulk-name'), deadline = document.querySelector('#bulk-deadline'), price = document.querySelector('#bulk-price');
    for (const field of [name, deadline, price]) if (!field.reportValidity()) return;
    selected = [...document.querySelectorAll('.service-model-picker input:checked')].map(input => models[Number(input.value)]);
    if (!selected.length) return toast('Selecione ao menos um modelo.', 'error');
    const target = document.querySelector('#bulk-step-2');
    target.innerHTML = `<p class="field-help">Ajuste os dados de cada modelo. Os valores abaixo são sugestões preenchidas a partir da etapa anterior.</p><div class="bulk-service-models">${selected.map((model, index) => `<fieldset class="bulk-service-card" data-model-index="${index}"><legend>${esc(model)}</legend><div class="form-grid"><div class="field"><label>VALOR (R$) *</label><input name="price" type="number" min="0" step="0.01" required value="${esc(price.value)}"></div><div class="field"><label>CUSTO (R$) *</label><input name="cost" type="number" min="0" step="0.01" required placeholder="0,00"></div><div class="field full"><label>PRAZO *</label><input name="deadline" required maxlength="80" value="${esc(deadline.value)}"></div><div class="field full"><label>OBSERVAÇÕES TÉCNICAS</label><textarea name="notes" maxlength="2000" placeholder="Orientações específicas para ${esc(model)}"></textarea></div><div class="field full"><label>VÍDEO DE INSTRUÇÃO (LINK HTTPS)</label><input name="videoUrl" type="url" placeholder="https://..."></div><div class="field full"><label>FOTOS</label><input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple></div></div></fieldset>`).join('')}</div><div class="form-actions"><button type="button" class="ghost-button" id="bulk-back-1">Voltar</button><button type="button" class="primary-button" id="bulk-preview">Ver panorama</button></div>`;
    associateFormLabels(target);
    target.querySelector('#bulk-back-1').addEventListener('click', () => show(1));
    target.querySelector('#bulk-preview').addEventListener('click', () => {
      const cards = [...target.querySelectorAll('.bulk-service-card')];
      for (const card of cards) for (const input of card.querySelectorAll('[required], [type="url"]')) if (!input.reportValidity()) return;
      const invalidVideo = cards.some(card => card.querySelector('[name="videoUrl"]').value && !validServiceVideoUrl(card.querySelector('[name="videoUrl"]').value));
      if (invalidVideo) return toast('Use somente links HTTPS para os vídeos.', 'error');
      const tooMany = cards.some(card => card.querySelector('[name="photos"]').files.length > 8);
      if (tooMany) return toast('Limite de 8 fotos por serviço.', 'error');
      const preview = document.querySelector('#bulk-step-3');
      preview.innerHTML = `<p class="field-help">Confira cada ficha antes de confirmar. Nenhum serviço foi gravado ainda.</p><div class="bulk-service-models">${cards.map((card, index) => `<article class="bulk-service-card"><h3>${esc(selected[index])}</h3><p><strong>${esc(name.value.trim())}</strong> · ${esc(document.querySelector('#bulk-category').value)}</p><p>Valor ${brl.format(Number(card.querySelector('[name="price"]').value))} · Custo ${brl.format(Number(card.querySelector('[name="cost"]').value))}</p><p>Prazo: ${esc(card.querySelector('[name="deadline"]').value)}</p><p>${esc(card.querySelector('[name="notes"]').value || 'Sem observações técnicas')}</p><small>${card.querySelector('[name="photos"]').files.length} foto(s) · ${card.querySelector('[name="videoUrl"]').value ? 'vídeo informado' : 'sem vídeo'}</small></article>`).join('')}</div><div class="form-actions"><button type="button" class="ghost-button" id="bulk-back-2">Ajustar fichas</button><button type="button" class="primary-button" id="bulk-confirm">Confirmar cadastro (${cards.length})</button></div>`;
      preview.querySelector('#bulk-back-2').addEventListener('click', () => show(2));
      preview.querySelector('#bulk-confirm').addEventListener('click', async event => {
        const button = event.currentTarget;
        button.disabled = true;
        const records = [], uploaded = [];
        try {
          for (const [index, card] of cards.entries()) {
            const fileInput = card.querySelector('[name="photos"]');
            const record = { id: uid('s'), model: selected[index], category: document.querySelector('#bulk-category').value, name: name.value.trim(), pricing: 'fixed', price: Number(card.querySelector('[name="price"]').value), cost: Number(card.querySelector('[name="cost"]').value), deadline: card.querySelector('[name="deadline"]').value.trim(), notes: card.querySelector('[name="notes"]').value.trim(), description: card.querySelector('[name="notes"]').value.trim(), videoUrl: validServiceVideoUrl(card.querySelector('[name="videoUrl"]').value.trim()), photos: [], active: true, warrantyDays: Number(state.settings.warrantyDays || 0) };
            uploaded.push(...await attachServicePhotos(record, [...fileInput.files]));
            records.push(record);
          }
          state.services.unshift(...records);
          recordActivity('service', `Cadastro em massa: ${name.value.trim()} em ${records.length} modelos`);
          saveState(); await flushStateSave();
          closeModal(); selectedServiceModel = ''; navigate('services'); toast(`${records.length} fichas cadastradas no Supabase.`);
        } catch (error) {
          if (!records.some(record => state.services.includes(record))) await Promise.all(uploaded.map(photo => deleteCompanyDocument(photo.storageId, 'services').catch(() => {})));
          button.disabled = false; toast(error.message || 'Não foi possível confirmar o cadastro.', 'error');
        }
      });
      show(3);
    });
    show(2);
  });
}
function orderModal(order = {}) {
  const next = Math.max(1000, ...state.orders.map(item => Number(item.id.replace(/\D/g, '')) || 0)) + 1;
  const defaultDue = offsetDate(Number(state.settings.defaultDeadlineDays || 2));
  const customers = state.customers.filter(customer => customer.active !== false);
  const selectedAddress = order.deliveryAddress || {};
  const pickupReturn = order.attendanceType === 'pickup_return';
  const anonymousOrder = normalize(order.customer) === normalize(ANONYMOUS_CUSTOMER);
  const checklist = order.checklist && typeof order.checklist === 'object' ? order.checklist : {};
  const checklistMarkup = DEVICE_CHECKLIST.map(([key, label]) => `<label class="checklist-item"><span>${esc(label)}</span><select name="checklist-${key}">${[['untested','Não testado'],['ok','OK'],['attention','Atenção']].map(([value,text]) => `<option value="${value}" ${checklistStatus(checklist[key]) === text ? 'selected' : ''}>${text}</option>`).join('')}</select></label>`).join('');
  const existingParts = orderParts(order);
  const partsMarkup = state.products.map(product => {
    const selected = existingParts.find(part => part.productId === product.id);
    const available = Number(product.stock || 0) + (order.partsReserved ? Number(selected?.quantity || 0) : 0);
    return `<div class="order-part-item"><label><input type="checkbox" name="part-${esc(product.id)}" data-order-part="${esc(product.id)}" ${selected ? 'checked' : ''} ${!selected && available <= 0 ? 'disabled' : ''}><span><strong>${esc(product.name)}</strong><small>${esc(product.sku)} · ${available} disponível</small></span></label><input type="number" name="partQty-${esc(product.id)}" data-order-part-quantity="${esc(product.id)}" min="1" max="${available}" value="${Number(selected?.quantity || 1)}" ${selected ? '' : 'disabled'} aria-label="Quantidade de ${esc(product.name)}"></div>`;
  }).join('');
  openModal(order.id ? `Editar ${order.id}` : 'Nova ordem de serviço', 'ASSISTÊNCIA TÉCNICA', `<form id="order-form" class="form-grid"><div class="field full"><label>CLIENTE CADASTRADO</label><select name="customerId" id="order-customer"><option value="">Cadastrar a partir dos dados abaixo</option>${customers.map(customer => `<option value="${esc(customer.id)}" data-name="${esc(customer.name)}" data-phone="${esc(customer.phone)}" ${order.customerId === customer.id ? 'selected' : ''}>${esc(customer.name)} · ${esc(customer.phone || 'sem telefone')}</option>`).join('')}</select></div><div class="field"><label>NOME DO CLIENTE *</label><input name="customer" id="order-customer-name" required value="${esc(order.customer)}" placeholder="Nome completo"></div><div class="field"><label>TELEFONE${anonymousOrder ? '' : ' *'}</label><input name="phone" id="order-customer-phone" ${anonymousOrder ? '' : 'required'} value="${esc(order.phone)}" placeholder="(11) 99999-9999"></div><div class="field full"><label>TIPO DE ATENDIMENTO *</label><select name="attendanceType" id="order-attendance-type"><option value="in_store_service" ${!pickupReturn ? 'selected' : ''}>${ATTENDANCE_LABELS.in_store_service}</option><option value="pickup_return" ${pickupReturn ? 'selected' : ''}>${ATTENDANCE_LABELS.pickup_return}</option></select></div><section class="field full fulfillment-address-fields" id="order-address-section" ${pickupReturn ? '' : 'hidden'}><div class="form-section address-form-heading"><h3>Endereço desta ordem de serviço</h3><p>A busca e a devolução usarão o endereço informado apenas nesta ordem.</p></div><div class="form-grid">${addressFieldsMarkup(selectedAddress)}</div></section><div class="field"><label>APARELHO *</label><input name="device" required value="${esc(order.device)}" placeholder="Ex.: iPhone 13 Pro"></div><div class="field"><label>IMEI</label><input name="imei" inputmode="numeric" maxlength="15" value="${esc(order.imei)}" placeholder="15 dígitos"></div><div class="field full"><label>DEFEITO RELATADO *</label><textarea name="issue" required placeholder="Descreva o problema informado pelo cliente...">${esc(order.issue)}</textarea></div><div class="field"><label>ESTADO DO APARELHO NA ENTRADA</label><textarea name="deviceCondition" placeholder="Ex.: riscos na lateral, tela trincada...">${esc(order.deviceCondition || '')}</textarea></div><div class="field"><label>ACESSÓRIOS RECEBIDOS</label><textarea name="accessories" placeholder="Ex.: capa, chip e carregador">${esc(order.accessories || '')}</textarea></div><section class="field full device-checklist"><div class="form-section"><h3>Checklist de entrada</h3><p>Marque somente o que foi testado e está funcionando.</p></div><div class="checklist-grid">${checklistMarkup}</div></section><div class="form-section"><h3>Serviço, orçamento e prazo</h3></div><div class="field full"><label>SERVIÇO *</label><select name="serviceId" id="order-service" required><option value="">Selecione...</option>${state.services.filter(service => service.active || service.id === order.serviceId).map(service => `<option value="${esc(service.id)}" data-price="${service.price ?? ''}" data-description="${esc(service.description || '')}" data-warranty="${Number(service.warrantyDays ?? state.settings.warrantyDays ?? 0)}" ${order.serviceId === service.id ? 'selected' : ''}>${esc(service.name)} — ${service.pricing === 'fixed' ? brl.format(service.price) : 'A consultar'}</option>`).join('')}</select></div><div class="field full"><label>DESCRIÇÃO TÉCNICA</label><textarea name="technicalDescription" id="order-technical-description" placeholder="Diagnóstico, peças e serviço a executar...">${esc(order.technicalDescription || '')}</textarea></div><section class="field full order-parts"><div class="form-section"><h3>Peças e produtos utilizados</h3><p>O estoque é reservado quando o orçamento é aprovado.</p></div><div class="order-parts-list">${partsMarkup || '<p class="field-help">Cadastre produtos e peças para vinculá-los à ordem.</p>'}</div></section><div class="field"><label>VALOR DO ORÇAMENTO (R$)</label><input name="value" id="order-value" type="number" min="0" step="0.01" value="${order.value ?? ''}" placeholder="Deixe vazio se a consultar"></div><div class="field"><label>APROVAÇÃO DO ORÇAMENTO</label><select name="quoteStatus">${Object.entries(QUOTE_STATUS_LABELS).map(([value, label]) => `<option value="${value}" ${(order.quoteStatus || 'pending') === value ? 'selected' : ''}>${label}</option>`).join('')}</select></div><div class="field"><label>FORMA DE PAGAMENTO</label><select name="payment"><option value="">A definir</option>${Object.entries(PAYMENT_LABELS).map(([value, label]) => `<option value="${value}" ${order.payment === value ? 'selected' : ''}>${label}</option>`).join('')}</select></div><div class="field"><label>GARANTIA (DIAS)</label><input name="warrantyDays" id="order-warranty-days" type="number" min="0" max="3650" value="${Number(order.warrantyDays ?? state.settings.warrantyDays ?? 0)}"></div><div class="field"><label>PREVISÃO DE ENTREGA *</label><input name="dueAt" type="date" required value="${esc(order.dueAt || defaultDue)}"></div>${order.id ? `<div class="field"><label>STATUS DA ORDEM</label><select name="status">${Object.entries(statusMap).map(([value, [label]]) => `<option value="${value}" ${order.status === value ? 'selected' : ''}>${label}</option>`).join('')}</select></div>` : ''}<div class="form-section"><h3>Lembrete opcional</h3></div><div class="field full"><label>LEMBRETE</label><input name="reminder" value="${esc(order.reminder)}" placeholder="Ex.: Avisar o cliente quando a peça chegar"></div><div class="field full"><label>DATA E HORA DO LEMBRETE</label><input name="reminderAt" type="datetime-local" value="${esc(order.reminderAt)}"></div>${formActions(order.id ? 'Salvar alterações' : 'Criar ordem')}</form>`);
  const form = document.querySelector('#order-form');
  if (order.serviceId && !state.services.some(service => service.id === order.serviceId)) {
    const option = new Option(`${serviceName(order.serviceId, order)} · serviço anterior`, order.serviceId, true, true);
    form.querySelector('#order-service').add(option);
  }
  for (const option of form.querySelector('#order-service').options) {
    const service = state.services.find(item => item.id === option.value);
    if (service?.model) option.textContent = `${service.model} · ${option.textContent}`;
  }
  form.querySelector('.device-checklist p').textContent = 'Registre o resultado de cada teste na presença do cliente.';
  const attendanceSelect = document.querySelector('#order-attendance-type');
  const toggleAddress = () => {
    const required = attendanceSelect.value === 'pickup_return';
    document.querySelector('#order-address-section').hidden = !required;
    for (const name of ['postalCode', 'street', 'number', 'neighborhood', 'city', 'region']) {
      const input = form.querySelector(`[name="${name}"]`);
      if (input) input.required = required;
    }
  };
  attendanceSelect.addEventListener('change', toggleAddress);
  toggleAddress();
  document.querySelector('#order-customer').addEventListener('change', event => {
    const option = event.target.selectedOptions[0];
    if (option?.value) {
      document.querySelector('#order-customer-name').value = option.dataset.name || '';
      document.querySelector('#order-customer-phone').value = option.dataset.phone || '';
    }
  });
  document.querySelector('#order-service').addEventListener('change', event => {
    const selected = event.target.selectedOptions[0];
    const price = selected?.dataset.price;
    if (price && !document.querySelector('#order-value').value) document.querySelector('#order-value').value = price;
    const description = document.querySelector('#order-technical-description');
    if (description && !description.value.trim() && selected?.dataset.description) description.value = selected.dataset.description;
    const warranty = document.querySelector('#order-warranty-days');
    if (warranty && selected?.dataset.warranty) warranty.value = selected.dataset.warranty;
  });
  form.querySelectorAll('[data-order-part]').forEach(checkbox => checkbox.addEventListener('change', () => {
    const quantity = form.querySelector(`[data-order-part-quantity="${checkbox.dataset.orderPart}"]`);
    if (quantity) quantity.disabled = !checkbox.checked;
  }));
  document.querySelector('#order-form').addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    const imei = data.imei.replace(/\D/g, '');
    if (imei && imei.length !== 15) return toast('O IMEI deve conter exatamente 15 dígitos.', 'error');
    let customer = state.customers.find(entry => entry.id === data.customerId);
    if (!customer) {
      const digits = data.phone.replace(/\D/g, '');
      customer = state.customers.find(entry => String(entry.phone || '').replace(/\D/g, '') === digits);
    }
    const needsAddress = data.attendanceType === 'pickup_return';
    const address = needsAddress ? addressFromForm(data, order.deliveryAddress || {}) : null;
    if (address && validateAddress(address)) return toast(validateAddress(address), 'error');
    const parts = state.products.filter(product => formData.has(`part-${product.id}`)).map(product => ({
      productId: product.id,
      name: product.name,
      sku: product.sku,
      quantity: Math.max(1, Number(formData.get(`partQty-${product.id}`) || 1)),
      cost: Number(product.cost || 0)
    }));
    const quoteStatus = Object.hasOwn(QUOTE_STATUS_LABELS, data.quoteStatus) ? data.quoteStatus : 'pending';
    const shouldReserveParts = quoteStatus === 'approved' && !['cancelled'].includes(order.id ? data.status : 'analysis');
    const reservationError = updateOrderPartReservation(order, parts, shouldReserveParts, order.id || `OS-${next}`);
    if (reservationError) return toast(reservationError, 'error');
    const anonymousCustomer = normalize(data.customer) === normalize(ANONYMOUS_CUSTOMER);
    if (!customer && !anonymousCustomer) {
      customer = { id: uid('c'), name: data.customer.trim(), phone: data.phone.trim(), email: '', document: '', notes: '', active: true, createdAt: isoToday() };
      state.customers.unshift(customer);
    }
    const status = order.id ? data.status : 'analysis';
    const selectedService = state.services.find(service => service.id === data.serviceId);
    const serviceBaseCost = selectedService?.cost == null ? null : Number(selectedService.cost);
    const serviceCost = serviceBaseCost == null && !parts.length ? null : Number(serviceBaseCost || 0) + orderPartsCost(parts);
    const checklistValues = Object.fromEntries(DEVICE_CHECKLIST.map(([key]) => [key, ['ok','attention'].includes(formData.get(`checklist-${key}`)) ? formData.get(`checklist-${key}`) : 'untested']));
    const record = { id: order.id || `OS-${next}`, customerId: customer?.id || '', customer: data.customer.trim(), customerDocument: formatCpfCnpj(order.customerDocument || customer?.document || ''), phone: data.phone.trim(), attendanceType: needsAddress ? 'pickup_return' : 'in_store_service', deliveryAddress: address ? { ...address } : null, device: data.device.trim(), imei, issue: data.issue.trim(), deviceCondition: String(data.deviceCondition || '').trim(), accessories: String(data.accessories || '').trim(), checklist: checklistValues, photos: Array.isArray(order.photos) ? order.photos : [], parts, partsReserved: shouldReserveParts, serviceId: data.serviceId, serviceBaseCost, serviceCost, technicalDescription: String(data.technicalDescription || '').trim(), value: data.value === '' ? null : Number(data.value), quoteStatus, quoteDecidedAt: quoteStatus === 'pending' ? '' : order.quoteStatus === quoteStatus && order.quoteDecidedAt ? order.quoteDecidedAt : new Date().toISOString(), payment: data.payment || '', paymentDetails: data.payment ? PAYMENT_LABELS[data.payment] : '', status, createdAt: order.createdAt || isoToday(), dueAt: data.dueAt, reminderAt: data.reminderAt, reminder: data.reminder.trim(), deliveredAt: status === 'delivered' ? order.deliveredAt || new Date().toISOString() : '', warrantyDays: Number(data.warrantyDays || 0), warrantyNotes: order.warrantyNotes || state.settings.orderNotes || '' };
    record.signature = order.signature || null;
    record.receiptsTracked = order.receiptsTracked ?? (order.id ? false : true);
    if (order.id) state.orders = state.orders.map(item => item.id === order.id ? record : item);
    else state.orders.unshift(record);
    syncRepairDeliveries(record, customer || { id: '', name: record.customer, phone: record.phone }, address);
    if (record.status === 'delivered') completeOrderDeliveries(record);
    recordActivity('order', `${order.id ? 'Atualizada' : 'Criada'} ${record.id} · ${record.customer}`);
    saveState(); closeModal(); navigate('orders'); toast(order.id ? `${record.id} atualizada.` : `${record.id} criada.`);
  });
}

function payableModal(payable = {}) {
  openModal(payable.id ? 'Editar conta a pagar' : 'Nova conta a pagar', 'FINANCEIRO', `<form id="payable-form" class="form-grid"><div class="field full"><label>DESCRIÇÃO *</label><input name="description" required value="${esc(payable.description)}" placeholder="Ex.: Compra de peças"></div><div class="field"><label>FORNECEDOR *</label><input name="supplier" required value="${esc(payable.supplier)}" placeholder="Nome do fornecedor"></div><div class="field"><label>CATEGORIA *</label><input name="category" required value="${esc(payable.category)}" placeholder="Peças, fixo, insumos..."></div><div class="field"><label>VALOR (R$) *</label><input name="amount" type="number" min="0.01" step="0.01" required value="${payable.amount ?? ''}"></div><div class="field"><label>VENCIMENTO *</label><input name="dueAt" type="date" required value="${esc(payable.dueAt || isoToday())}"></div>${formActions(payable.id ? 'Salvar alterações' : 'Cadastrar conta')}</form>`);
  document.querySelector('#payable-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const record = { id: payable.id || uid('a'), description: data.description.trim(), supplier: data.supplier.trim(), category: data.category.trim(), amount: Number(data.amount), dueAt: data.dueAt, paid: Boolean(payable.paid), paidAt: payable.paidAt || '' };
    if (payable.id) state.payables = state.payables.map(item => item.id === payable.id ? record : item);
    else state.payables.unshift(record);
    recordActivity('payable', `${payable.id ? 'Atualizada' : 'Cadastrada'} conta: ${record.description}`);
    saveState(); closeModal(); navigate('payables'); toast(payable.id ? 'Conta atualizada.' : 'Conta cadastrada.');
  });
}

function stockModal() {
  openModal('Movimentar estoque', 'INVENTÁRIO', `<form id="stock-form" class="form-grid"><div class="field full"><label>PRODUTO *</label><select name="productId" required><option value="">Selecione...</option>${state.products.map(product => `<option value="${esc(product.id)}">${esc(product.name)} — atual: ${product.stock}</option>`).join('')}</select></div><div class="field"><label>TIPO *</label><select name="type"><option value="in">Entrada</option><option value="out">Saída</option><option value="adjust">Definir saldo</option></select></div><div class="field"><label>QUANTIDADE *</label><input name="quantity" type="number" min="0" required></div><div class="field full"><label>MOTIVO / OBSERVAÇÃO *</label><input name="reason" required placeholder="Ex.: Compra do fornecedor ou ajuste de inventário"></div>${formActions('Confirmar movimento')}</form>`);
  document.querySelector('#stock-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const product = state.products.find(item => item.id === data.productId);
    const quantity = Number(data.quantity);
    if (!product) return toast('Selecione um produto válido.', 'error');
    if (data.type === 'out' && quantity > product.stock) return toast(`Saída maior que o estoque disponível (${product.stock}).`, 'error');
    if (data.type === 'in') product.stock += quantity;
    if (data.type === 'out') product.stock -= quantity;
    if (data.type === 'adjust') product.stock = quantity;
    state.stockMovements.unshift({ id: uid('mov'), productId: product.id, productName: product.name, type: data.type, quantity, reason: data.reason.trim(), createdAt: new Date().toISOString() });
    state.stockMovements = state.stockMovements.slice(0, 200);
    recordActivity('stock', `${product.name}: ${data.type === 'in' ? '+' : data.type === 'out' ? '−' : '='}${quantity}`);
    saveState(); closeModal(); navigate('products'); toast('Estoque atualizado.');
  });
}

function orderWhatsappMessage(order, kind) {
  const name = order.customer || 'cliente';
  const value = order.value == null ? 'a confirmar' : brl.format(order.value);
  const messages = {
    quote: `Olá, ${name}! Preparamos o orçamento da ordem ${order.id} para o ${order.device}, no valor de ${value}. Podemos prosseguir com o serviço?`,
    status: `Olá, ${name}! A ordem ${order.id} do seu ${order.device} está com o status: ${statusLabel(order.status)}.`,
    ready: `Olá, ${name}! Seu ${order.device} da ordem ${order.id} está pronto. Entre em contato para combinarmos a retirada ou devolução.`,
    review: `Olá, ${name}! Esperamos que esteja tudo certo com o serviço da ordem ${order.id}. Sua avaliação ajuda muito a Cellf.${state.settings.googleReviewUrl ? ` Avalie aqui: ${state.settings.googleReviewUrl}` : ''}`
  };
  return messages[kind] || messages.status;
}

function orderWhatsappUrl(order, kind) {
  const digits = String(order.phone || '').replace(/\D/g, '');
  return digits ? `https://wa.me/55${digits}?text=${encodeURIComponent(orderWhatsappMessage(order, kind))}` : '';
}

function viewOrder(order) {
  if (!order) return;
  const service = serviceName(order.serviceId, order);
  const customer = transactionCustomer(order);
  const checked = DEVICE_CHECKLIST.map(([key,label]) => `${label}: ${checklistStatus(order.checklist?.[key])}`);
  const photos = Array.isArray(order.photos) ? order.photos : [];
  const parts = orderParts(order);
  const whatsappActions = orderWhatsappUrl(order, 'status') ? `<section class="detail-section whatsapp-center"><h3>Mensagens rápidas</h3><div class="whatsapp-actions"><a class="ghost-button" href="${esc(orderWhatsappUrl(order, 'quote'))}" target="_blank" rel="noopener noreferrer">Enviar orçamento ↗</a><a class="ghost-button" href="${esc(orderWhatsappUrl(order, 'status'))}" target="_blank" rel="noopener noreferrer">Atualizar status ↗</a><a class="ghost-button" href="${esc(orderWhatsappUrl(order, 'ready'))}" target="_blank" rel="noopener noreferrer">Avisar que está pronto ↗</a>${order.status === 'delivered' ? `<a class="ghost-button" href="${esc(orderWhatsappUrl(order, 'review'))}" target="_blank" rel="noopener noreferrer">Pós-venda e avaliação ↗</a>` : ''}</div></section>` : '';
  openModal(order.id, 'DETALHES DA ORDEM', `<div class="order-detail"><div class="order-detail-header"><div><div class="order-detail-badges"><span class="status ${statusMap[order.status]?.[1] || 'waiting'}">${esc(statusLabel(order.status))}</span><span class="quote-pill quote-${esc(order.quoteStatus || 'pending')}">${esc(QUOTE_STATUS_LABELS[order.quoteStatus] || QUOTE_STATUS_LABELS.pending)}</span></div><h3>${esc(order.device)}</h3><p>${esc(order.issue)}</p></div><strong class="order-detail-value">${order.value == null ? 'A consultar' : brl.format(order.value)}</strong></div><div class="detail-grid"><div class="field"><label>CLIENTE</label><strong>${esc(order.customer)}</strong><span class="field-help">${esc(order.phone || 'Sem telefone')}</span></div><div class="field"><label>CPF / CNPJ</label><strong>${esc(customer.document || 'Não informado')}</strong></div><div class="field"><label>ATENDIMENTO</label><strong>${esc(ATTENDANCE_LABELS[order.attendanceType] || ATTENDANCE_LABELS.in_store_service)}</strong></div><div class="field"><label>PAGAMENTO</label><strong>${esc(order.paymentDetails || PAYMENT_LABELS[order.payment] || 'Não informado')}</strong></div><div class="field"><label>IMEI</label><strong>${esc(order.imei || 'Não informado')}</strong></div><div class="field"><label>SERVIÇO</label><strong>${esc(service)}</strong></div><div class="field"><label>PREVISÃO DE ENTREGA</label><strong>${formatDate(order.dueAt)}</strong></div><div class="field"><label>ENTRADA</label><strong>${formatDate(order.createdAt)}</strong></div><div class="field"><label>GARANTIA</label><strong>${Number(order.warrantyDays ?? state.settings.warrantyDays ?? 0)} dias</strong></div></div>${order.technicalDescription || order.deviceCondition || order.accessories || checked.length ? `<section class="detail-section inspection-summary"><h3>Diagnóstico e checklist</h3>${order.technicalDescription ? `<p><strong>Descrição técnica:</strong> ${esc(order.technicalDescription)}</p>` : ''}${order.deviceCondition ? `<p><strong>Estado na entrada:</strong> ${esc(order.deviceCondition)}</p>` : ''}${order.accessories ? `<p><strong>Acessórios:</strong> ${esc(order.accessories)}</p>` : ''}${checked.length ? `<div class="checklist-readonly">${checked.map(label => `<span>${esc(label)}</span>`).join('')}</div>` : ''}</section>` : ''}${parts.length ? `<section class="detail-section order-parts-summary"><h3>Peças e produtos</h3>${parts.map(part => `<div><span>${Number(part.quantity || 0)} × ${esc(part.name)}</span><strong>${brl.format(Number(part.cost || 0) * Number(part.quantity || 0))}</strong></div>`).join('')}<div class="parts-cost-total"><span>Custo total das peças</span><strong>${brl.format(orderPartsCost(parts))}</strong></div></section>` : ''}${order.deliveryAddress ? `<div class="detail-section address-detail-section"><h3>Endereço de busca e devolução</h3><p>${esc(formatAddress(order.deliveryAddress))}</p>${order.deliveryAddress.reference ? `<small>Referência: ${esc(order.deliveryAddress.reference)}</small>` : ''}</div>` : ''}<section class="detail-section order-photos"><div class="section-heading-inline"><h3>Fotos e evidências</h3><button class="text-button" data-action="add-order-photo" data-id="${esc(order.id)}">＋ Adicionar foto</button></div>${photos.length ? `<div class="photo-evidence-list">${photos.map(photo => `<article><span aria-hidden="true">▧</span><div><strong>${esc(photo.caption || photo.filename)}</strong><small>${esc(photo.filename)} · ${formatDate(photo.createdAt)}</small></div><button class="icon-button" data-action="open-order-photo" data-id="${esc(order.id)}" data-photo-id="${esc(photo.id)}" aria-label="Abrir foto">↗</button><button class="icon-button document-remove" data-action="remove-order-photo" data-id="${esc(order.id)}" data-photo-id="${esc(photo.id)}" aria-label="Remover foto">×</button></article>`).join('')}</div>` : '<p class="field-help">Adicione fotos da entrada, do diagnóstico e da entrega para documentar o estado do aparelho.</p>'}</section>${whatsappActions}${order.reminder ? `<div class="detail-section reminder-callout"><h3>Lembrete</h3><p>${esc(order.reminder)}</p><small>${formatDateTime(order.reminderAt)}</small></div>` : ''}${state.settings.orderNotes ? `<div class="detail-section"><h3>Condições e observações</h3><p>${esc(state.settings.orderNotes)}</p></div>` : ''}<section class="detail-section document-center"><h3>Documentos e impressão</h3><div class="document-action-grid"><button class="ghost-button" data-action="print-order-quote" data-id="${esc(order.id)}">Orçamento / PDF</button><button class="ghost-button" data-action="print-service-order" data-id="${esc(order.id)}">Ordem de serviço</button><button class="ghost-button" data-action="print-order-thermal" data-id="${esc(order.id)}">Comprovante 80 mm</button><button class="ghost-button" data-action="print-order-label" data-id="${esc(order.id)}">Etiqueta 58 mm</button>${order.value != null ? `<button class="ghost-button" data-action="print-order-receipt" data-id="${esc(order.id)}">Recibo</button>` : ''}<button class="ghost-button" data-action="print-order-warranty" data-id="${esc(order.id)}">Garantia</button></div></section><div class="form-actions"><button class="ghost-button" data-action="edit-order" data-id="${esc(order.id)}">Editar</button>${order.status !== 'delivered' && order.status !== 'cancelled' ? `<button class="primary-button" data-action="deliver-order" data-id="${esc(order.id)}">✓ Marcar como entregue</button>` : ''}</div></div>`);
}

function orderPhotoModal(order) {
  if (!order) return;
  openModal('Adicionar foto', order.id, `<form id="order-photo-form" class="form-grid"><div class="field full"><label>DESCRIÇÃO DA FOTO</label><input name="caption" maxlength="120" placeholder="Ex.: Estado da tela na entrada"></div><div class="field full"><label>ARQUIVO DE IMAGEM *</label><input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required><small class="field-help">JPG, PNG ou WebP, com até 10 MB. O arquivo será salvo no armazenamento privado do Supabase.</small></div>${formActions('Enviar foto')}</form>`);
  document.querySelector('#order-photo-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target;
    const file = form.elements.photo?.files?.[0];
    const validation = validateCompanyDocument(file);
    if (!validation.valid || !['jpg', 'jpeg', 'png', 'webp'].includes(validation.extension)) return toast(validation.valid ? 'Envie uma imagem JPG, PNG ou WebP.' : validation.error, 'error');
    const photo = { id: uid('photo'), storageId: uid('order-photo'), caption: String(form.elements.caption?.value || '').trim(), filename: file.name, size: Number(file.size), mimeType: file.type, createdAt: new Date().toISOString() };
    const submit = form.querySelector('[type="submit"]');
    if (submit) { submit.disabled = true; submit.textContent = 'Enviando para a nuvem…'; }
    let uploaded = false;
    try {
      const upload = await saveCompanyDocument(photo.storageId, file, 'orders');
      uploaded = true;
      photo.storagePath = upload.path;
      order.photos = [photo, ...(Array.isArray(order.photos) ? order.photos : [])];
      recordActivity('order', `Foto adicionada à ${order.id}`);
      saveState();
      await flushStateSave();
      viewOrder(order);
      toast('Foto salva no Supabase.');
    } catch (error) {
      order.photos = (order.photos || []).filter(item => item.id !== photo.id);
      if (uploaded) await deleteCompanyDocument(photo.storageId, 'orders').catch(() => {});
      if (error?.status === 401 || error?.status === 503) handleCloudError(error);
      toast(error?.message || 'Não foi possível salvar a foto.', 'error');
      if (submit?.isConnected) { submit.disabled = false; submit.textContent = 'Enviar foto'; }
    }
  });
}

async function openOrderPhoto(orderId, photoId) {
  const order = state.orders.find(item => item.id === orderId);
  const photo = order?.photos?.find(item => item.id === photoId);
  if (!photo) return toast('Foto não encontrada.', 'error');
  try {
    const url = await readCompanyDocument(photo.storageId, 'orders');
    window.open(url, '_blank', 'noopener,noreferrer');
  } catch (error) { toast(error?.message || 'Não foi possível abrir a foto.', 'error'); }
}

async function removeOrderPhoto(orderId, photoId) {
  const order = state.orders.find(item => item.id === orderId);
  const photo = order?.photos?.find(item => item.id === photoId);
  if (!photo || !window.confirm(`Remover a foto “${photo.caption || photo.filename}”?`)) return;
  try {
    await deleteCompanyDocument(photo.storageId, 'orders');
    order.photos = order.photos.filter(item => item.id !== photoId);
    recordActivity('order', `Foto removida da ${order.id}`);
    saveState();
    await flushStateSave();
    viewOrder(order);
    toast('Foto removida.');
  } catch (error) { toast(error?.message || 'Não foi possível remover a foto.', 'error'); }
}

function viewDelivery(delivery) {
  if (!delivery) return;
  const address = formatAddress(delivery.address);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const digits = String(delivery.phone || '').replace(/\D/g, '');
  openModal(DELIVERY_KIND_LABELS[delivery.kind] || 'Movimentação', 'LOGÍSTICA E ENDEREÇO', `<div class="delivery-detail"><div class="delivery-detail-heading"><div><strong>${esc(delivery.customer)}</strong><p>${esc(String(delivery.sourceId || '').toUpperCase())}</p></div><span class="status ${deliveryStatusClass(delivery.status)}">${esc(DELIVERY_STATUS_LABELS[delivery.status] || delivery.status)}</span></div><div class="detail-grid"><div class="field"><label>TIPO DE MOVIMENTAÇÃO</label><strong>${esc(DELIVERY_KIND_LABELS[delivery.kind] || 'Entrega')}</strong></div><div class="field"><label>DATA PREVISTA</label><strong>${formatDate(delivery.scheduledDate)}</strong></div><div class="field"><label>TELEFONE / WHATSAPP</label><strong>${esc(delivery.phone || 'Não informado')}</strong></div><div class="field"><label>ORIGEM</label><strong>${delivery.sourceType === 'order' ? 'Ordem de serviço' : 'Venda de produtos'}</strong></div></div><div class="detail-section address-detail-section"><h3>${esc(delivery.address?.label || 'Endereço')}</h3><p>${esc(address)}</p>${delivery.address?.reference ? `<small>Referência: ${esc(delivery.address.reference)}</small>` : ''}</div><div class="form-actions">${digits ? `<a class="ghost-button" href="https://wa.me/55${esc(digits)}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>` : ''}<a class="ghost-button" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">Abrir rota ↗</a>${!['completed', 'cancelled'].includes(delivery.status) ? `<button class="primary-button" data-action="advance-delivery" data-id="${esc(delivery.id)}">${delivery.status === 'scheduled' ? 'Iniciar deslocamento' : '✓ Concluir movimentação'}</button>` : ''}</div></div>`);
}

async function consultImei(event) {
  event.preventDefault();
  const input = document.querySelector('#imei-input');
  const result = document.querySelector('#imei-result');
  const button = event.target.querySelector('button');
  const imei = input.value.replace(/\D/g, '');
  result.className = 'imei-result';
  if (imei.length !== 15) {
    result.innerHTML = '<strong>IMEI incompleto</strong><br>Informe exatamente 15 dígitos para consultar.';
    input.focus();
    return;
  }

  result.textContent = 'Consultando a base da Anatel…';
  button.disabled = true;
  try {
    const response = await fetch('/api/imei', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ imei }) });
    const payload = await response.json();
    if (!response.ok) throw payload;
    const data = payload.data?.[0] || payload.data || payload;
    result.innerHTML = `<strong>Consulta concluída</strong><br>${esc(data.resultado || data.result || 'Resposta recebida da Infosimples.')}<br><small>IMEI ${esc(imei)}</small>`;
  } catch (error) {
    result.innerHTML = `<strong>${error.code === 'IMEI_API_NOT_CONFIGURED' ? 'Integração aguardando configuração' : 'Não foi possível consultar'}</strong><br>${esc(error.message || 'Revise o IMEI e tente novamente.')}`;
  } finally {
    button.disabled = false;
  }
}

function openNotifications() {
  const notifications = [];
  if (state.settings.appointmentAlert) {
    state.orders.filter(order => order.reminder && order.reminderAt).forEach(order => notifications.push({ title: `${order.customer} · ${order.id}`, message: order.reminder, date: order.reminderAt, view: 'orders' }));
    state.appointments.filter(appointment => appointment.status === 'scheduled' && appointment.date >= isoToday()).slice(0, 8).forEach(appointment => notifications.push({ title: appointment.title, message: appointment.customer || APPOINTMENT_LABELS[appointment.type], date: `${appointment.date}T${appointment.time}`, view: 'agenda' }));
  }
  if (state.settings.dueDateAlert) {
    state.orders.filter(order => !['delivered', 'cancelled'].includes(order.status) && order.dueAt < isoToday()).slice(0, 5).forEach(order => notifications.push({ title: `Prazo vencido · ${order.id}`, message: `${order.customer} · ${order.device}`, date: `${order.dueAt}T${state.settings.closingTime || '18:00'}`, view: 'orders' }));
  }
  if (state.settings.lowStockAlert) {
    state.products.filter(product => product.stock <= product.minimum).slice(0, 5).forEach(product => notifications.push({ title: 'Estoque baixo', message: `${product.name} · ${product.stock} unidades restantes`, date: '', view: 'products' }));
  }
  notifications.sort((a, b) => String(a.date || '9999').localeCompare(String(b.date || '9999')));
  document.querySelector('#notification-list').innerHTML = notifications.length ? notifications.map(item => `<button class="drawer-item" data-view="${esc(item.view)}"><strong>${esc(item.title)}</strong><p>${esc(item.message)}</p>${item.date ? `<time>${formatDateTime(item.date)}</time>` : '<time>Atenção necessária</time>'}</button>`).join('') : emptyState('Tudo em dia', 'Nenhum aviso ou lembrete pendente.');
  const drawer = document.querySelector('#notification-drawer');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeNotifications() {
  const drawer = document.querySelector('#notification-drawer');
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

function openCommand() {
  const backdrop = document.querySelector('#command-backdrop');
  const input = document.querySelector('#command-query');
  if (!backdrop || !input) return;
  backdrop.hidden = false;
  input.value = '';
  commandSearch('');
  setTimeout(() => input.focus(), 20);
}

function closeCommand() {
  const backdrop = document.querySelector('#command-backdrop');
  if (backdrop) backdrop.hidden = true;
}

function commandSearch(query) {
  const q = normalize(query.trim());
  const shortcuts = [
    { kind: 'Tela', title: 'Visão geral', sub: 'Indicadores e ações rápidas', view: 'dashboard' },
    { kind: 'Tela', title: 'Clientes', sub: 'Cadastros e histórico de atendimento', view: 'customers' },
    { kind: 'Tela', title: 'Vendas e caixa', sub: 'Ponto de venda e produtos', view: 'sales' },
    { kind: 'Tela', title: 'Agenda', sub: 'Compromissos e entregas', view: 'agenda' },
    { kind: 'Tela', title: 'Entregas e busca e leva', sub: 'Endereços, coletas e entregas de compras', view: 'deliveries' },
    { kind: 'Tela', title: 'Relatórios', sub: 'Faturamento, resultado e despesas', view: 'reports' },
    { kind: 'Tela', title: 'Configurações', sub: 'Empresa, CNPJ, documentos, slogan e preferências', view: 'settings' }
  ];
  let items = [...shortcuts, ...state.orders.map(order => ({ kind: 'Ordem', title: `${order.id} · ${order.customer}`, sub: `${order.device} · ${order.imei || order.phone}`, view: 'orders', id: order.id })), ...state.customers.map(customer => ({ kind: 'Cliente', title: customer.name, sub: `${customer.phone || 'Sem telefone'} · ${customer.email || 'Sem e-mail'}`, view: 'customers', id: customer.id })), ...state.products.map(product => ({ kind: 'Produto', title: product.name, sub: `${product.sku} · ${product.stock} em estoque`, view: 'products', id: product.id })), ...state.services.map(service => ({ kind: 'Serviço', title: service.name, sub: service.category, view: 'services', id: service.id }))];
  if (q) items = items.filter(item => normalize(`${item.title} ${item.sub} ${item.kind}`).includes(q));
  items = items.slice(0, 10);
  document.querySelector('#command-results').innerHTML = items.length ? items.map(item => `<button class="command-result" data-command-view="${esc(item.view)}" data-command-id="${esc(item.id || '')}" data-command-kind="${esc(item.kind)}"><span><strong>${esc(item.title)}</strong><small>${esc(item.sub)}</small></span><span class="command-kind">${esc(item.kind)}</span></button>`).join('') : '<div class="table-empty">Nenhum resultado encontrado.</div>';
}

function toast(message, type = 'success') {
  const region = document.querySelector('#toast-region');
  if (!region) return;
  const element = document.createElement('div');
  element.className = `toast ${type === 'error' ? 'error' : 'success'}`;
  element.setAttribute('role', type === 'error' ? 'alert' : 'status');
  element.textContent = message;
  region.append(element);
  setTimeout(() => element.remove(), 3600);
}

function refreshBadges() {
  const active = state.orders.filter(order => !['ready', 'delivered', 'cancelled'].includes(order.status)).length;
  const count = document.querySelector('#nav-orders-count');
  if (count) count.textContent = active;
  const deliveryCount = document.querySelector('#nav-deliveries-count');
  if (deliveryCount) deliveryCount.textContent = state.deliveries.filter(delivery => !['completed', 'cancelled'].includes(delivery.status)).length;
  const reminders = state.orders.filter(order => order.reminder && order.reminderAt).length;
  const appointments = state.appointments.filter(appointment => appointment.date === isoToday() && appointment.status === 'scheduled').length;
  const low = state.settings.lowStockAlert ? state.products.filter(product => product.stock <= product.minimum).length : 0;
  const dot = document.querySelector('#notification-dot');
  if (dot) dot.style.display = reminders + appointments + low ? 'block' : 'none';
}

function downloadFile(name, value, type) {
  const blob = new Blob([value], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportCsv(name, headings, rows) {
  const cell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const csv = `\uFEFF${[headings, ...rows].map(row => row.map(cell).join(';')).join('\r\n')}`;
  downloadFile(name, csv, 'text/csv;charset=utf-8');
}

function exportSales() {
  exportCsv(`cellf-vendas-${isoToday()}.csv`, ['Código', 'Data', 'Cliente', 'Itens', 'Pagamento', 'Subtotal', 'Desconto', 'Total'], state.sales.filter(sale => sale.status === 'paid').map(sale => [sale.id.toUpperCase(), formatDateTime(sale.createdAt), sale.customer, sale.items.map(item => `${item.quantity}x ${item.name}`).join(' | '), paymentLabel(sale), sale.subtotal, sale.discount, sale.total]));
  toast('Histórico de vendas exportado.');
}

async function cancelStripeSale(sale) {
  if (!sale || sale.payment !== 'stripe' || !['pending_payment', 'payment_failed'].includes(sale.status)) return;
  try {
    await apiRequest(`/api/stripe?sale_id=${encodeURIComponent(sale.id)}`, { method: 'DELETE' });
    await loadRemoteState();
    closeModal();
    navigate('sales');
    toast('Cobrança da Stripe cancelada. O estoque foi liberado.');
  } catch (error) {
    toast(error?.message || 'Não foi possível cancelar a cobrança.', 'error');
  }
}

async function handleStripeReturn() {
  const params = new URLSearchParams(window.location.search);
  const action = params.get('stripe');
  if (!['success', 'cancel'].includes(action)) return '';

  try {
    if (action === 'success') {
      const sessionId = params.get('session_id') || '';
      const result = await apiRequest(`/api/stripe?session_id=${encodeURIComponent(sessionId)}`);
      await loadRemoteState();
      return result.paid ? 'Pagamento confirmado pela Stripe e venda concluída.' : 'A Stripe ainda está processando o pagamento.';
    }

    const saleId = params.get('sale_id') || '';
    await apiRequest(`/api/stripe?sale_id=${encodeURIComponent(saleId)}`, { method: 'DELETE' });
    await loadRemoteState();
    return 'Pagamento cancelado. Nenhuma venda foi confirmada.';
  } catch (error) {
    return error?.message || 'Não foi possível confirmar o retorno da Stripe.';
  } finally {
    window.history.replaceState({}, '', `${window.location.pathname}#sales`);
  }
}

function exportReport() {
  const data = reportData();
  const rows = [['Período', reportPeriod ? `Últimos ${reportPeriod} dias` : 'Todo o histórico'], ['Faturamento total', data.revenue], ['Vendas de produtos', data.salesRevenue], ['Serviços entregues', data.serviceRevenue], ['Custo dos produtos vendidos', data.costOfSales], ['Despesas pagas', data.expenses], ['Resultado líquido', data.grossProfit], ['Quantidade de vendas', data.sales.length], ['Ordens entregues', data.delivered.length]];
  exportCsv(`cellf-relatorio-${isoToday()}.csv`, ['Indicador', 'Valor'], rows);
  toast('Relatório exportado com sucesso.');
}

function setShellAccess(enabled) {
  const accessible = Boolean(enabled);
  document.body.classList.toggle('cloud-auth-mode', !accessible);
  document.querySelectorAll('.nav-item, .topbar button, .user-card, .cloud-logout-button').forEach(button => {
    button.disabled = !accessible;
  });
  if (!accessible) closeMenu();
}

function renderCloudAccess(mode = 'login', message = '') {
  const storePage = globalThis.location?.pathname === '/loja';
  const keepLoginOpen = Boolean(document.querySelector('#cellf-login-dialog')?.open);
  const login = mode === 'login';
  const loading = mode === 'loading';
  const configuration = mode === 'configuration';
  const title = loading ? 'Conectando sua empresa' : login ? 'Acesse sua conta' : configuration ? 'Configuração necessária' : 'Não foi possível conectar';
  const description = loading
    ? 'Estamos verificando sua sessão e buscando seus dados protegidos na nuvem.'
    : login
      ? ''
      : configuration
        ? 'A conexão com o Supabase e o acesso administrativo precisam ser configurados no servidor.'
        : 'Não conseguimos acessar o Supabase neste momento. Confira sua conexão e tente novamente.';
  const feedback = message && !(login && /UNAUTHENTICATED|sessão|autentic/i.test(message)) ? String(message) : '';

  setShellAccess(false);
  if (storePage) document.title = 'Cellf — Loja online';
  content.innerHTML = `<div class="cellf-public-page">
    <div class="cellf-public-header-stack">
      <header class="cellf-public-header">
        <div class="cellf-public-glass-transition" aria-hidden="true">
          <div class="cellf-distorted-glass"><span></span><img class="cellf-glass-texture" src="/cellf-distorted-glass.svg?v=2" alt="" width="1200" height="120"></div>
          <svg class="cellf-glass-filter" focusable="false">
            <defs>
              <filter id="cellf-glass-distortion" x="-20%" y="-50%" width="140%" height="200%" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.12 0.12" numOctaves="1" result="glass-noise"></feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="glass-noise" scale="30" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
              </filter>
            </defs>
          </svg>
        </div>
        <a class="cellf-public-brand" href="/" aria-label="CELLF — início"><img src="/cellf-logo-brand.svg" alt="CELLF" width="1135" height="343"></a>
        <nav aria-label="Navegação pública"><a href="/" ${storePage ? '' : 'aria-current="page"'}>Início</a><a href="/loja" ${storePage ? 'aria-current="page"' : ''}>Loja</a><button type="button" id="shop-account-button" class="shop-account-button">Minha conta ↗</button><button class="cellf-login-trigger" id="open-cellf-login" type="button" aria-haspopup="dialog" aria-controls="cellf-login-dialog">Login <span aria-hidden="true">↗</span></button></nav>
      </header>
    </div>
    <nav class="cellf-public-mobile-nav" aria-label="Navegação pública no celular"><a href="/" ${storePage ? '' : 'aria-current="page"'}>Início</a><a href="/loja" ${storePage ? 'aria-current="page"' : ''}>Loja</a></nav>
    ${storePage ? '' : `
    <section class="cellf-public-hero" aria-labelledby="cellf-presentation-title">
      <div class="cellf-hero-copy"><p class="cellf-public-eyebrow"><span data-brand-name>CELLF</span> · <span data-brand-slogan>REPARO E COMÉRCIO</span></p><h1 id="cellf-presentation-title">Seu celular.<br>Seu dia.<br><span>Tudo conectado.</span></h1><p class="cellf-hero-description" data-brand-description>Reparo, compras e cuidado com o que conecta você. Na loja ou com entrega, a CELLF acompanha a sua rotina.</p><a class="cellf-public-cta" href="#cellf-services">Conheça nossos serviços <span aria-hidden="true">↓</span></a></div>
      <div class="cellf-hero-art" aria-label="CELLF: tecnologia e cuidado"><span class="cellf-art-label">TECNOLOGIA COM CUIDADO</span><img src="/cellf-mark.png" alt="Símbolo F da CELLF com reflexo em ciano claro" width="1024" height="1024"><div class="cellf-art-caption"><span>Da nossa loja<br>até você.</span><span aria-hidden="true">↗</span></div></div>
    </section>
    <section class="cellf-public-services" id="cellf-services" aria-labelledby="cellf-services-title"><div class="cellf-services-heading"><p class="cellf-public-eyebrow">DO SEU JEITO</p><h2 id="cellf-services-title">Quatro formas de estar perto.</h2><p>Escolha como prefere comprar ou cuidar do seu aparelho.</p></div><div class="cellf-service-grid">
      <article><span class="cellf-service-number">01 /</span><h3>Entrega</h3><p>Faça sua compra e receba no endereço informado no pedido.</p><span class="cellf-service-tag">Sua compra até você</span></article>
      <article><span class="cellf-service-number">02 /</span><h3>Busca e leva</h3><p>Coleta e devolução do aparelho para você cuidar do reparo sem sair de casa.</p><span class="cellf-service-tag">Reparo com comodidade</span></article>
      <article><span class="cellf-service-number">03 /</span><h3>Venda balcão</h3><p>Visite a loja, conheça os produtos e faça sua compra com atendimento presencial.</p><span class="cellf-service-tag">Escolha de perto</span></article>
      <article><span class="cellf-service-number">04 /</span><h3>Serviço em loja</h3><p>Traga seu aparelho para avaliação e acompanhe as orientações para o reparo.</p><span class="cellf-service-tag">Cuidado com seu aparelho</span></article>
    </div></section>`}
    <section class="cellf-public-next" aria-label="Solicite um orçamento"><div><p class="cellf-public-eyebrow">ASSISTÊNCIA TÉCNICA</p><h2>Seu aparelho precisa de cuidado?</h2><p>Conte o que aconteceu e envie fotos para nossa equipe avaliar.</p></div><div class="cellf-public-next-actions"><button type="button" data-open-shop-quote>Solicitar orçamento <span aria-hidden="true">↗</span></button></div></section>
    <footer class="cellf-public-footer"><a href="#app-content">Voltar ao topo ↑</a></footer>
    <dialog class="cellf-login-dialog" id="cellf-login-dialog" aria-labelledby="cloud-access-title"><button class="cellf-login-close" id="close-cellf-login" type="button" aria-label="Fechar login">×</button><section class="cloud-access-screen" aria-labelledby="cloud-access-title">
    <div class="cloud-access-card">
      <div class="cloud-brand"><img src="/cellf-logo-brand.svg" alt="Cellf — Reparo e Comércio" width="1135" height="343"></div>
      <div class="cloud-access-body">
        <div class="cloud-access-heading"><span class="cloud-access-kicker">ACESSO SEGURO</span><h1 id="cloud-access-title">${esc(title)}</h1>${description ? `<p>${esc(description)}</p>` : ''}</div>
        ${login ? `<form id="cloud-login-form" class="cloud-login-form" method="post" autocomplete="on">
          <div class="cloud-account"><span class="cloud-account-avatar" aria-hidden="true">C</span><span><strong>Administrador <span data-brand-name>Cellf</span></strong><small>Ambiente empresarial protegido</small></span><span class="cloud-account-check" aria-hidden="true">✓</span></div>
          <div class="field"><label for="cloud-email">E-MAIL</label><input id="cloud-email" name="email" type="email" autocomplete="username" inputmode="email" placeholder="nome@empresa.com.br" aria-describedby="cloud-login-status" required></div>
          <div class="field cloud-password-field"><label for="cloud-password">SENHA DE ACESSO</label><div class="cloud-password-control"><input id="cloud-password" name="password" type="password" autocomplete="current-password" placeholder="Digite sua senha" aria-describedby="cloud-login-status" required><button type="button" class="cloud-password-toggle" data-action="toggle-cloud-password" aria-label="Mostrar senha" aria-pressed="false">◉</button></div></div>
          <section class="cloud-privacy" aria-label="Privacidade e cookies">
            <details class="cloud-privacy-details"><summary><span>Privacidade e cookies</span><span class="cloud-privacy-hint">Ver informações</span></summary>
              <div id="cloud-privacy-information" class="cloud-privacy-information">
                <p><strong>Dados da empresa.</strong> Cadastros e documentos ficam protegidos na nuvem e são acessados somente após sua autenticação.</p>
                <p><strong>Cookie necessário.</strong> Utilizamos apenas um cookie essencial de sessão, protegido contra acesso por scripts, para manter sua entrada segura.</p>
                <p><strong>Sem rastreamento.</strong> Não usamos cookies de publicidade ou monitoramento e não armazenamos seus dados no dispositivo.</p>
              </div>
            </details>
            <label class="cloud-privacy-consent" for="cloud-privacy-accept"><input id="cloud-privacy-accept" name="privacy_consent" type="checkbox" aria-describedby="cloud-login-status" required><span>Li e concordo com as informações de privacidade e cookies.</span></label>
          </section>
          <p id="cloud-login-status" class="cloud-login-status${feedback ? ' is-error' : ''}" role="${feedback ? 'alert' : 'status'}" aria-live="polite">${esc(feedback)}</p>
          <button id="cloud-login-submit" class="primary-button cloud-login-submit" type="submit"><span>Entrar no sistema</span><span aria-hidden="true">→</span></button>
        </form>` : `<div class="cloud-access-details${loading ? ' is-loading' : ''}">${loading ? '<span class="cloud-loading-spinner" aria-hidden="true"></span><span>Verificando conexão segura…</span>' : `<span aria-hidden="true">${configuration ? '⚙' : '↻'}</span><p>${esc(feedback || (configuration ? 'Configure as credenciais do Supabase, o e-mail administrativo, a senha protegida e o segredo da sessão nas variáveis de ambiente do servidor.' : 'Seus dados permanecem protegidos no Supabase e serão exibidos assim que a conexão for restabelecida.'))}</p><button type="button" class="primary-button cloud-login-submit" data-action="retry-cloud">Tentar novamente</button>`}</div>`}
        <div class="cloud-access-security"><span><span aria-hidden="true">◈</span> Sessão protegida</span></div>
      </div>
    </div>
    <p class="cloud-access-footer"><span data-brand-name>Cellf</span> · Gestão de assistência técnica</p>
  </section></dialog></div>`;

  const loginDialog = document.querySelector('#cellf-login-dialog');
  const loginTrigger = document.querySelector('#open-cellf-login');
  if (keepLoginOpen) loginDialog?.showModal();
  globalThis.CellfBranding?.apply();
  globalThis.CellfShop?.mount();
  loginTrigger?.addEventListener('click', () => {
    loginDialog.showModal();
    document.querySelector('#cloud-email')?.focus();
  });
  document.querySelector('#close-cellf-login')?.addEventListener('click', () => loginDialog.close());
  loginDialog?.addEventListener('click', event => {
    if (event.target === loginDialog) {
      const bounds = loginDialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) loginDialog.close();
    }
  });

  const form = document.querySelector('#cloud-login-form');
  const privacyConsent = document.querySelector('#cloud-privacy-accept');
  const reportMissingPrivacyConsent = () => {
    const status = document.querySelector('#cloud-login-status');

    if (status) {
      status.textContent = 'Confirme as informações de privacidade e cookies para continuar.';
      status.classList.add('is-error');
      status.setAttribute('role', 'alert');
    }

    privacyConsent?.setAttribute('aria-invalid', 'true');
  };

  privacyConsent?.addEventListener('invalid', reportMissingPrivacyConsent);
  privacyConsent?.addEventListener('change', () => {
    if (!privacyConsent.checked) return;

    const status = document.querySelector('#cloud-login-status');
    privacyConsent.removeAttribute('aria-invalid');

    if (status?.textContent.includes('privacidade e cookies')) {
      status.textContent = '';
      status.classList.remove('is-error');
      status.setAttribute('role', 'status');
    }
  });

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    const emailInput = document.querySelector('#cloud-email');
    const input = document.querySelector('#cloud-password');
    const button = document.querySelector('#cloud-login-submit');
    const status = document.querySelector('#cloud-login-status');
    const email = String(emailInput?.value || '').trim().toLowerCase();
    const password = input?.value || '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      if (status) { status.textContent = 'Informe um e-mail válido para continuar.'; status.classList.add('is-error'); }
      emailInput?.setAttribute('aria-invalid', 'true');
      emailInput?.focus();
      return;
    }
    if (!password) {
      if (status) { status.textContent = 'Informe sua senha para continuar.'; status.classList.add('is-error'); }
      input?.focus();
      return;
    }

    if (!privacyConsent?.checked) {
      reportMissingPrivacyConsent();
      privacyConsent?.focus();
      return;
    }

    if (button) { button.disabled = true; button.innerHTML = '<span>Verificando acesso…</span>'; }
    if (status) { status.textContent = 'Validando sua sessão protegida…'; status.classList.remove('is-error'); }
    emailInput?.removeAttribute('aria-invalid');
    input?.removeAttribute('aria-invalid');
    try {
      await authenticate(email, password);
      if (input) input.value = '';
      if (storePage) { window.location.assign('/'); return; }
      await bootstrapApplication();
    } catch (error) {
      if (error?.status === 503) {
        handleCloudError(error);
        return;
      }
      if (status?.isConnected) {
        status.textContent = error?.status === 401 ? 'E-mail ou senha incorretos. Confira e tente novamente.' : error?.message || 'Não foi possível validar seu acesso.';
        status.classList.add('is-error');
        status.setAttribute('role', 'alert');
      }
      if (input?.isConnected) { input.value = ''; input.setAttribute('aria-invalid', 'true'); input.focus(); }
      if (button?.isConnected) { button.disabled = false; button.innerHTML = '<span>Entrar no sistema</span><span aria-hidden="true">→</span>'; }
    }
  });
}

async function authenticate(email, password) {
  const result = await apiRequest('/api/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: String(email || '').trim().toLowerCase(),
      password: String(password || '')
    })
  });
  setCloudStatus('connected');
  return result;
}

async function loadRemoteState() {
  const preservePendingChanges = applicationReady && pendingStateRevision > persistedStateRevision;
  const payload = await apiRequest('/api/state');
  currentAccess = payload.access || { admin: true, modules: [], financial: true };
  setCloudStatus('connected');

  if (preservePendingChanges) {
    await flushStateSave();
    return state;
  }

  pendingStateRevision = 0;
  persistedStateRevision = 0;
  if (payload.state && typeof payload.state === 'object' && !Array.isArray(payload.state)) {
    const requiresOperationalImport = payload.state.operationalDataVersion !== OPERATIONAL_DATA_VERSION;
    state = loadState(payload.state, { applyOperationalImport: currentAccess.admin });
    cloudConnection.updatedAt = payload.updatedAt || null;
    if (requiresOperationalImport && currentAccess.admin) {
      pendingStateRevision += 1;
      await flushStateSave();
    }
    return state;
  }

  state = loadState();
  if (!currentAccess.admin) throw new Error('O administrador precisa inicializar os dados da empresa antes do primeiro acesso da equipe.');
  pendingStateRevision += 1;
  await flushStateSave();
  return state;
}

async function bootstrapApplication() {
  if (applicationBootstrapPromise) return applicationBootstrapPromise;
  applicationBootstrapPromise = (async () => {
    setCloudStatus('connecting');
    renderCloudAccess('loading');
    try {
      await loadRemoteState();
      applicationReady = true;
      setShellAccess(true);
      syncShell();
      refreshBadges();
      const stripeMessage = await handleStripeReturn();
      if (stripeMessage) currentView = 'sales';
      navigate(currentView);
      if (stripeMessage) toast(stripeMessage, /confirmad|concluíd/i.test(stripeMessage) ? 'success' : 'error');
      return true;
    } catch (error) {
      handleCloudError(error);
      return false;
    }
  })();

  try { return await applicationBootstrapPromise; }
  finally { applicationBootstrapPromise = null; }
}

async function logout() {
  try {
    if (pendingStateRevision > persistedStateRevision) await flushStateSave();
    await apiRequest('/api/session', { method: 'DELETE' });
    if (stateSaveTimer) { clearTimeout(stateSaveTimer); stateSaveTimer = null; }
    pendingStateRevision = 0;
    persistedStateRevision = 0;
    applicationReady = false;
    state = loadState();
    cart = { items: [], customerId: '', payment: 'pix', discount: 0, attendanceType: 'counter_sale', deliveryAddress: null };
    currentView = 'dashboard';
    setCloudStatus('locked');
    renderCloudAccess('login');
    toast('Sessão encerrada com segurança.');
  } catch (error) {
    if (error?.status === 401) {
      setCloudStatus('locked');
      renderCloudAccess('login');
      return;
    }
    toast(error?.message || 'Não foi possível encerrar a sessão. Tente novamente.', 'error');
  }
}

document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const view = event.target.closest('[data-view]')?.dataset.view;
  if (view) { closeNotifications(); navigate(view); return; }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;

  switch (action) {
    case 'close-modal': closeModal(); break;
    case 'close-menu': closeMenu(); break;
    case 'retry-cloud': bootstrapApplication(); break;
    case 'logout': logout(); break;
    case 'toggle-cloud-password': {
      const password = document.querySelector('#cloud-password');
      if (!password) break;
      const visible = password.type === 'password';
      password.type = visible ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(visible));
      button.setAttribute('aria-label', visible ? 'Ocultar senha' : 'Mostrar senha');
      password.focus();
      break;
    }
    case 'profile': navigate('settings'); break;
    case 'settings-tab': activateSettingsTab(button.dataset.tab); break;
    case 'new-product': productModal(); break;
    case 'edit-product': productModal(state.products.find(item => item.id === id)); break;
    case 'new-device-model': deviceModelModal(); break;
    case 'open-service-model': selectedServiceModel = button.dataset.model || ''; renderServices(); break;
    case 'delete-device-model': deleteDeviceModelModal(button.dataset.model || ''); break;
    case 'back-service-models': selectedServiceModel = ''; renderServices(); break;
    case 'bulk-service': bulkServiceModal(); break;
    case 'new-service': serviceModal({}, button.dataset.model || selectedServiceModel); break;
    case 'edit-service': { const service = state.services.find(item => item.id === id); if (service) serviceModal(service); break; }
    case 'view-service-photo': readCompanyDocument(id, 'services').then(url => window.open(url, '_blank', 'noopener,noreferrer')).catch(error => toast(error.message, 'error')); break;
    case 'new-customer': customerModal(); break;
    case 'edit-customer': customerModal(state.customers.find(item => item.id === id)); break;
    case 'view-customer': viewCustomer(state.customers.find(item => item.id === id)); break;
    case 'new-order': orderModal(); break;
    case 'edit-order': orderModal(state.orders.find(item => item.id === id)); break;
    case 'view-order': viewOrder(state.orders.find(item => item.id === id)); break;
    case 'new-payable': payableModal(); break;
    case 'edit-payable': payableModal(state.payables.find(item => item.id === id)); break;
    case 'stock-movement': stockModal(); break;
    case 'new-appointment': appointmentModal(); break;
    case 'edit-appointment': appointmentModal(state.appointments.find(item => item.id === id)); break;
    case 'view-sale': viewSale(state.sales.find(item => item.id === id)); break;
    case 'retry-stripe-sale': closeModal(); startStripeCheckout(state.sales.find(item => item.id === id)); break;
    case 'cancel-stripe-sale': cancelStripeSale(state.sales.find(item => item.id === id)); break;
    case 'print-sale-proof': printSaleDocument(state.sales.find(item => item.id === id), 'comprovante'); break;
    case 'print-sale-receipt': printSaleDocument(state.sales.find(item => item.id === id), 'recibo'); break;
    case 'print-sale-warranty': printSaleDocument(state.sales.find(item => item.id === id), 'garantia'); break;
    case 'print-order-receipt': printOrderDocument(state.orders.find(item => item.id === id), 'recibo'); break;
    case 'print-order-warranty': printOrderDocument(state.orders.find(item => item.id === id), 'garantia'); break;
    case 'print-order-quote': printOrderDocument(state.orders.find(item => item.id === id), 'orcamento'); break;
    case 'print-service-order': printOrderDocument(state.orders.find(item => item.id === id), 'ordem'); break;
    case 'print-order-thermal': printOrderDocument(state.orders.find(item => item.id === id), 'ordem', 'thermal80'); break;
    case 'print-order-label': printOrderDocument(state.orders.find(item => item.id === id), 'etiqueta', 'thermal58'); break;
    case 'add-order-photo': orderPhotoModal(state.orders.find(item => item.id === id)); break;
    case 'open-order-photo': openOrderPhoto(id, button.dataset.photoId); break;
    case 'remove-order-photo': removeOrderPhoto(id, button.dataset.photoId); break;
    case 'view-delivery': viewDelivery(state.deliveries.find(item => item.id === id)); break;
    case 'add-cart-product': addCartProduct(id); break;
    case 'cart-increase': addCartProduct(id); break;
    case 'cart-decrease': addCartProduct(id, -1); break;
    case 'clear-cart': cart = { items: [], customerId: '', payment: 'pix', discount: 0, attendanceType: 'counter_sale', deliveryAddress: null }; renderSales(); break;
    case 'complete-sale': completeSale(); break;
    case 'calendar-select': selectedAgendaDate = button.dataset.date; calendarMonth = new Date(`${selectedAgendaDate.slice(0, 7)}-01T12:00:00`); renderAgenda(); break;
    case 'calendar-prev': calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1); selectedAgendaDate = localDate(calendarMonth); renderAgenda(); break;
    case 'calendar-next': calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1); selectedAgendaDate = localDate(calendarMonth); renderAgenda(); break;
    case 'calendar-today': calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1); selectedAgendaDate = isoToday(); renderAgenda(); break;
    case 'report-period': reportPeriod = Number(button.dataset.days); renderReports(); break;
    case 'export-sales': exportSales(); break;
    case 'export-report': exportReport(); break;
    case 'export-backup': downloadFile(`cellf-backup-${isoToday()}.json`, JSON.stringify(state, null, 2), 'application/json;charset=utf-8'); toast('Backup baixado com sucesso.'); break;
    case 'upload-company-document': handleCompanyDocumentUpload(); break;
    case 'download-company-document': downloadCompanyDocument(id); break;
    case 'remove-company-document': removeCompanyDocument(id); break;
    case 'close-notifications': closeNotifications(); break;
    case 'toggle-payable': {
      const payable = state.payables.find(item => item.id === id);
      if (!payable) break;
      payable.paid = !payable.paid;
      payable.paidAt = payable.paid ? new Date().toISOString() : '';
      recordActivity('payable', `${payable.paid ? 'Paga' : 'Reaberta'}: ${payable.description}`);
      saveState(); navigate('payables'); toast(payable.paid ? 'Conta marcada como paga.' : 'Conta reaberta.');
      break;
    }
    case 'deliver-order': {
      const order = state.orders.find(item => item.id === id);
      if (!order) break;
      const reservationError = updateOrderPartReservation(order, orderParts(order), true);
      if (reservationError) { toast(reservationError, 'error'); break; }
      order.partsReserved = true;
      order.status = 'delivered';
      if (order.quoteStatus === 'pending') order.quoteStatus = 'approved';
      order.deliveredAt = new Date().toISOString();
      completeOrderDeliveries(order);
      recordActivity('order', `${order.id} entregue a ${order.customer}`);
      saveState(); closeModal(); navigate('orders'); toast(`${order.id} marcada como entregue.`);
      break;
    }
    case 'advance-delivery': {
      const delivery = state.deliveries.find(item => item.id === id);
      if (!delivery || ['completed', 'cancelled'].includes(delivery.status)) break;
      delivery.status = delivery.status === 'scheduled' ? 'in_transit' : 'completed';
      delivery.completedAt = delivery.status === 'completed' ? new Date().toISOString() : '';
      recordActivity('delivery', `${DELIVERY_KIND_LABELS[delivery.kind]}: ${DELIVERY_STATUS_LABELS[delivery.status]} · ${delivery.customer}`);
      saveState(); closeModal(); navigate('deliveries'); toast(delivery.status === 'completed' ? 'Movimentação concluída.' : 'Deslocamento iniciado.');
      break;
    }
    case 'complete-appointment': {
      const appointment = state.appointments.find(item => item.id === id);
      if (!appointment) break;
      appointment.status = 'done';
      recordActivity('appointment', `Concluído: ${appointment.title}`);
      saveState(); renderAgenda(); toast('Compromisso concluído.');
      break;
    }
    default: break;
  }
});

document.addEventListener('change', event => {
  if (!(event.target instanceof Element)) return;
  if (event.target.matches('[data-action="order-status"]')) {
    const order = state.orders.find(item => item.id === event.target.dataset.id);
    if (!order) return;
    const nextStatus = event.target.value;
    const advancesWork = ['approved', 'progress', 'ready', 'delivered'].includes(nextStatus);
    const shouldReserveParts = nextStatus !== 'cancelled' && (order.quoteStatus === 'approved' || advancesWork);
    const reservationError = updateOrderPartReservation(order, orderParts(order), shouldReserveParts);
    if (reservationError) { toast(reservationError, 'error'); navigate('orders'); return; }
    order.partsReserved = shouldReserveParts;
    order.status = nextStatus;
    if (advancesWork && order.quoteStatus === 'pending') {
      order.quoteStatus = 'approved';
      order.quoteDecidedAt ||= new Date().toISOString();
    }
    if (order.status === 'cancelled' && order.quoteStatus === 'pending') order.quoteStatus = 'rejected';
    order.deliveredAt = order.status === 'delivered' ? order.deliveredAt || new Date().toISOString() : '';
    if (order.status === 'delivered') completeOrderDeliveries(order);
    if (order.status === 'cancelled') syncRepairDeliveries(order, state.customers.find(customer => customer.id === order.customerId), order.deliveryAddress);
    recordActivity('order', `${order.id}: ${statusLabel(order.status)}`);
    saveState(); navigate('orders'); toast('Status da ordem atualizado.');
  }
  if (event.target.matches('[data-action="sale-attendance-type"]')) { cart.attendanceType = event.target.value === 'delivery' ? 'delivery' : 'counter_sale'; renderSales(); }
  if (event.target.matches('[data-action="sale-customer"]')) {
    cart.customerId = event.target.value;
    cart.sourceOrderId = '';
    cart.includeService = false;
    renderSales();
    if (cart.attendanceType === 'delivery') renderSales();
  }
  if (event.target.matches('[data-action="sale-payment"]')) { cart.payment = event.target.value; renderSales(); }
  if (event.target.matches('[data-action="sale-discount"]')) { cart.discount = Math.max(0, Number(event.target.value || 0)); updateCartSummary(); }
  if (event.target.matches('[data-action="delivery-status"]')) {
    const delivery = state.deliveries.find(item => item.id === event.target.dataset.id);
    if (!delivery || !Object.hasOwn(DELIVERY_STATUS_LABELS, event.target.value)) return;
    delivery.status = event.target.value;
    delivery.completedAt = delivery.status === 'completed' ? delivery.completedAt || new Date().toISOString() : '';
    recordActivity('delivery', `${DELIVERY_KIND_LABELS[delivery.kind]}: ${DELIVERY_STATUS_LABELS[delivery.status]} · ${delivery.customer}`);
    saveState(); navigate('deliveries'); toast('Status da movimentação atualizado.');
  }
});

document.addEventListener('input', event => {
  if (!(event.target instanceof Element)) return;
  if (event.target.matches('[data-action="sale-discount"]')) {
    cart.discount = Math.max(0, Number(event.target.value || 0));
    updateCartSummary();
  }
  if (event.target.matches('input[name="postalCode"]')) event.target.value = formatPostalCode(event.target.value);
  if (event.target.matches('input[name="region"]')) event.target.value = event.target.value.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase();
  if (event.target.matches('[data-action="sale-address-field"]')) cart.deliveryAddress = { ...(cart.deliveryAddress || {}), [event.target.name]: event.target.value };
});

document.querySelector('#menu-button')?.addEventListener('click', toggleMenu);
document.querySelector('#global-search')?.addEventListener('click', openCommand);
document.querySelector('#notifications-button')?.addEventListener('click', openNotifications);
document.querySelector('#command-query')?.addEventListener('input', event => commandSearch(event.target.value));
document.querySelector('#command-results')?.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const item = event.target.closest('[data-command-view]');
  if (!item) return;
  closeCommand(); navigate(item.dataset.commandView);
  if (item.dataset.commandKind === 'Ordem') viewOrder(state.orders.find(order => order.id === item.dataset.commandId));
  if (item.dataset.commandKind === 'Cliente') viewCustomer(state.customers.find(customer => customer.id === item.dataset.commandId));
});
document.querySelector('#modal-backdrop')?.addEventListener('click', event => { if (event.target.id === 'modal-backdrop') closeModal(); });
document.querySelector('#command-backdrop')?.addEventListener('click', event => { if (event.target.id === 'command-backdrop') closeCommand(); });
document.addEventListener('keydown', event => {
  const settingsTab = event.target instanceof Element ? event.target.closest('[role="tab"][data-action="settings-tab"]') : null;
  if (settingsTab && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    const currentIndex = SETTINGS_TABS.findIndex(tab => tab.id === settingsTab.dataset.tab);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % SETTINGS_TABS.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + SETTINGS_TABS.length) % SETTINGS_TABS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = SETTINGS_TABS.length - 1;
    activateSettingsTab(SETTINGS_TABS[nextIndex].id, { focus: true });
    return;
  }
  if (typeof cloudConnection !== 'undefined' && !cloudConnection.authenticated) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openCommand(); }
  if (event.key === 'Escape') { closeModal(); closeCommand(); closeNotifications(); closeMenu(); }
  if (event.key === 'Enter' && event.target.id === 'command-query') document.querySelector('#command-results .command-result')?.click();
  if (event.key === 'Enter' && event.target.id === 'company-document-name') { event.preventDefault(); handleCompanyDocumentUpload(); }
  if (event.key === 'Tab' && !document.querySelector('#modal-backdrop')?.hidden) {
    const focusable = [...document.querySelectorAll('#modal-backdrop button:not([disabled]), #modal-backdrop input:not([disabled]), #modal-backdrop select:not([disabled]), #modal-backdrop textarea:not([disabled]), #modal-backdrop a[href]')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden' || pendingStateRevision <= persistedStateRevision || !cloudConnection.authenticated) return;
  flushStateSave().catch(error => handleCloudError(error, { showAccessScreen: false }));
});

window.addEventListener?.('beforeunload', event => {
  if (document.querySelector('#settings-form')?.dataset.dirty !== 'true' && (!cloudConnection.authenticated || pendingStateRevision <= persistedStateRevision)) return;
  event.preventDefault();
  event.returnValue = '';
});

globalThis.CellfBranding?.loadPublic();
import('./operations.js').then(({ installOperations }) => {
  cellfExtensions = installOperations({
    get state() { return state; }, get access() { return currentAccess; },
    get content() { return content; },
    esc, brl, uid, isoToday, formatDate, formatDateTime, pageHeading, emptyState, statCard,
    openModal, closeModal, formActions, associateFormLabels, apiRequest, saveState, flushStateSave,
    recordActivity, navigate, viewOrder, saveCompanyDocument, readCompanyDocument,
    validateCompanyDocument, exportCsv, downloadFile, toast,
    setPublic() { setShellAccess(false); },
    refresh() { return loadRemoteState(); },
    renderSales, cartServicePayment
  });
  cellfExtraViews = cellfExtensions.views;
  if (location.pathname === '/vitrine') return cellfExtensions.renderShowcase();
  if (location.pathname === '/loja') return renderCloudAccess('login');
  return bootstrapApplication();
}).catch(error => {
  console.error('Falha ao iniciar os módulos CELLF', error);
  bootstrapApplication();
});
