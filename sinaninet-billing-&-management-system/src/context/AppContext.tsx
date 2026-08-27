import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  UserRole,
  Hotspot, 
  MikroTikRouter, 
  InternetPackage, 
  Voucher, 
  VoucherBatch, 
  Customer, 
  Subscription, 
  ActiveSession, 
  Payment, 
  Expense, 
  AppNotification, 
  AuditLog, 
  WebsiteSettings, 
  WebsiteService, 
  WebsiteProject, 
  WebsiteTestimonial, 
  WebsiteFAQ, 
  ContactMessage, 
  SystemSettings,
  PaymentMethod
} from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_HOTSPOTS, 
  INITIAL_ROUTERS, 
  INITIAL_PACKAGES, 
  INITIAL_BATCHES, 
  INITIAL_VOUCHERS, 
  INITIAL_CUSTOMERS, 
  INITIAL_SUBSCRIPTIONS, 
  INITIAL_SESSIONS, 
  INITIAL_PAYMENTS, 
  INITIAL_EXPENSES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_WEBSITE_SETTINGS, 
  INITIAL_WEBSITE_SERVICES, 
  INITIAL_WEBSITE_PROJECTS, 
  INITIAL_WEBSITE_TESTIMONIALS, 
  INITIAL_WEBSITE_FAQS, 
  INITIAL_MESSAGES, 
  INITIAL_SYSTEM_SETTINGS 
} from '../data/initialData';

export type AdminViewType = 
  | 'dashboard' 
  | 'hotspots' 
  | 'routers' 
  | 'packages' 
  | 'vouchers' 
  | 'customers' 
  | 'subscriptions' 
  | 'sessions' 
  | 'payments' 
  | 'expenses' 
  | 'reports' 
  | 'website_cms' 
  | 'users_roles' 
  | 'notifications' 
  | 'audit_logs' 
  | 'settings' 
  | 'backup_restore' 
  | 'source_code';

export type PublicViewType = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'packages' 
  | 'hotspots' 
  | 'coverage'
  | 'projects' 
  | 'faq' 
  | 'contact'
  | 'portal';

interface AppContextType {
  // App Navigation
  appMode: 'public' | 'admin' | 'portal';
  setAppMode: (mode: 'public' | 'admin' | 'portal') => void;
  adminView: AdminViewType;
  setAdminView: (view: AdminViewType) => void;
  publicView: PublicViewType;
  setPublicView: (view: PublicViewType) => void;
  selectedHotspotForPortal: string;
  setSelectedHotspotForPortal: (hotspotId: string) => void;

  // Get Started / Registration Modal
  isGetStartedOpen: boolean;
  getStartedInitialTab: 'register' | 'login' | 'demo';
  getStartedPrefillRole?: UserRole;
  openGetStarted: (tab?: 'register' | 'login' | 'demo', prefillRole?: UserRole) => void;
  closeGetStarted: () => void;

  // Authentication & RBAC
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  loginAsUser: (userId: string) => void;
  logout: () => void;
  hasPermission: (module: string, action: string) => boolean;
  registerClientAccount: (data: {
    name: string;
    username?: string;
    phone: string;
    email?: string;
    password?: string;
    role: UserRole;
    hotspot_id?: string;
    package_id?: string;
    customer_type?: 'INDIVIDUAL' | 'BUSINESS' | 'HOTSPOT_USER';
    address?: string;
  }) => { success: boolean; user: User; message: string };

  // Hotspot Scoping (Crucial Multi-tenant context)
  currentHotspotId: string; // 'all' or hotspot.id
  setCurrentHotspotId: (id: string) => void;
  currentHotspot: Hotspot | null;

  // Data Collections
  hotspots: Hotspot[];
  routers: MikroTikRouter[];
  packages: InternetPackage[];
  vouchers: Voucher[];
  batches: VoucherBatch[];
  customers: Customer[];
  subscriptions: Subscription[];
  sessions: ActiveSession[];
  payments: Payment[];
  expenses: Expense[];
  notifications: AppNotification[];
  auditLogs: AuditLog[];
  websiteSettings: WebsiteSettings;
  websiteServices: WebsiteService[];
  websiteProjects: WebsiteProject[];
  websiteTestimonials: WebsiteTestimonial[];
  websiteFaqs: WebsiteFAQ[];
  messages: ContactMessage[];
  systemSettings: SystemSettings;

  // Scoped Data Accessors (Multi-Tenant Isolation Helpers)
  scopedHotspots: Hotspot[];
  scopedPackages: InternetPackage[];
  scopedVouchers: Voucher[];
  scopedBatches: VoucherBatch[];
  scopedCustomers: Customer[];
  scopedSubscriptions: Subscription[];
  scopedSessions: ActiveSession[];
  scopedPayments: Payment[];
  scopedExpenses: Expense[];
  scopedRouters: MikroTikRouter[];

  // Mutators & Operations
  addHotspot: (hotspot: Omit<Hotspot, 'id' | 'created_at'>) => Hotspot;
  updateHotspot: (id: string, hotspot: Partial<Hotspot>) => void;
  deleteHotspot: (id: string) => void;

  addRouter: (router: Omit<MikroTikRouter, 'id' | 'ros_version' | 'status' | 'uptime' | 'cpu_usage_percent' | 'memory_usage_percent' | 'total_active_sessions' | 'rx_rate_mbps' | 'tx_rate_mbps' | 'last_ping'>) => MikroTikRouter;
  updateRouter: (id: string, router: Partial<MikroTikRouter>) => void;
  deleteRouter: (id: string) => void;
  testRouterConnection: (id: string) => Promise<{ success: boolean; message: string; data?: any }>;

  addPackage: (pkg: Omit<InternetPackage, 'id' | 'created_at'>) => InternetPackage;
  updatePackage: (id: string, pkg: Partial<InternetPackage>) => void;
  deletePackage: (id: string) => void;

  generateVouchers: (batchData: {
    hotspot_id: string;
    package_id: string;
    batch_name: string;
    quantity: number;
    prefix: string;
    code_length: number;
  }) => VoucherBatch;
  generateSingleVoucher: (hotspot_id: string, package_id: string, customCode?: string) => Voucher;
  updateVoucherStatus: (id: string, status: Voucher['status']) => void;
  deleteVoucher: (id: string) => void;

  addCustomer: (customer: Omit<Customer, 'id' | 'registration_date' | 'balance_ugx'>) => Customer;
  updateCustomer: (id: string, customer: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  addPayment: (payment: Omit<Payment, 'id' | 'transaction_id' | 'date'>) => Payment;
  addExpense: (expense: Omit<Expense, 'id'>) => Expense;
  deleteExpense: (id: string) => void;

  disconnectSession: (sessionId: string) => void;
  blockSession: (sessionId: string) => void;

  updateWebsiteSettings: (settings: Partial<WebsiteSettings>) => void;
  updateSystemSettings: (settings: Partial<SystemSettings>) => void;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'status' | 'created_at'>) => void;
  updateMessageStatus: (id: string, status: ContactMessage['status']) => void;

  addUser: (user: Omit<User, 'id' | 'created_at'>) => User;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;

  logAudit: (action: string, module: string, details: string, hotspotId?: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Hotspot Portal Authentication Simulation
  authenticatePortalVoucher: (hotspotId: string, voucherCode: string, deviceInfo?: string) => {
    success: boolean;
    message: string;
    voucher?: Voucher;
    package?: InternetPackage;
    session?: ActiveSession;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [appMode, setAppMode] = useState<'public' | 'admin' | 'portal'>('public');
  const [adminView, setAdminView] = useState<AdminViewType>('dashboard');
  const [publicView, setPublicView] = useState<PublicViewType>('home');
  const [selectedHotspotForPortal, setSelectedHotspotForPortal] = useState<string>('hs_namwiwa');

  // Get Started / Auth Modal state
  const [isGetStartedOpen, setIsGetStartedOpen] = useState<boolean>(false);
  const [getStartedInitialTab, setGetStartedInitialTab] = useState<'register' | 'login' | 'demo'>('register');
  const [getStartedPrefillRole, setGetStartedPrefillRole] = useState<UserRole | undefined>(undefined);

  const openGetStarted = (tab: 'register' | 'login' | 'demo' = 'register', prefillRole?: UserRole) => {
    setGetStartedInitialTab(tab);
    setGetStartedPrefillRole(prefillRole);
    setIsGetStartedOpen(true);
  };

  const closeGetStarted = () => {
    setIsGetStartedOpen(false);
  };

  // Auth
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]); // Default Super Admin (Ryan Sinani)

  // Hotspot Scoping
  const [currentHotspotId, setCurrentHotspotId] = useState<string>('all');

  // Core Data
  const [hotspots, setHotspots] = useState<Hotspot[]>(INITIAL_HOTSPOTS);
  const [routers, setRouters] = useState<MikroTikRouter[]>(INITIAL_ROUTERS);
  const [packages, setPackages] = useState<InternetPackage[]>(INITIAL_PACKAGES);
  const [vouchers, setVouchers] = useState<Voucher[]>(INITIAL_VOUCHERS);
  const [batches, setBatches] = useState<VoucherBatch[]>(INITIAL_BATCHES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(INITIAL_SUBSCRIPTIONS);
  const [sessions, setSessions] = useState<ActiveSession[]>(INITIAL_SESSIONS);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Website & System Settings
  const [websiteSettings, setWebsiteSettings] = useState<WebsiteSettings>(INITIAL_WEBSITE_SETTINGS);
  const [websiteServices, setWebsiteServices] = useState<WebsiteService[]>(INITIAL_WEBSITE_SERVICES);
  const [websiteProjects, setWebsiteProjects] = useState<WebsiteProject[]>(INITIAL_WEBSITE_PROJECTS);
  const [websiteTestimonials, setWebsiteTestimonials] = useState<WebsiteTestimonial[]>(INITIAL_WEBSITE_TESTIMONIALS);
  const [websiteFaqs, setWebsiteFaqs] = useState<WebsiteFAQ[]>(INITIAL_WEBSITE_FAQS);
  const [messages, setMessages] = useState<ContactMessage[]>(INITIAL_MESSAGES);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(INITIAL_SYSTEM_SETTINGS);

  // Live Router and Session Telemetry Simulators
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live network fluctuations on MikroTik routers
      setRouters(prev => prev.map(r => {
        if (r.status === 'OFFLINE') return r;
        const deltaCpu = (Math.random() * 6 - 3);
        const newCpu = Math.max(5, Math.min(95, Math.round(r.cpu_usage_percent + deltaCpu)));
        const newRx = Math.max(1, +(r.rx_rate_mbps + (Math.random() * 4 - 2)).toFixed(1));
        const newTx = Math.max(2, +(r.tx_rate_mbps + (Math.random() * 8 - 4)).toFixed(1));
        return {
          ...r,
          cpu_usage_percent: newCpu,
          rx_rate_mbps: newRx,
          tx_rate_mbps: newTx,
          last_ping: 'Just now'
        };
      }));

      // Simulate session bandwidth consumption
      setSessions(prev => prev.map(s => {
        const addRx = +(Math.random() * 0.8 + 0.1).toFixed(1);
        const addTx = +(Math.random() * 0.2 + 0.05).toFixed(1);
        return {
          ...s,
          download_mb: +(s.download_mb + addRx).toFixed(1),
          upload_mb: +(s.upload_mb + addTx).toFixed(1),
          uptime_seconds: s.uptime_seconds + 5,
          rx_rate_kbps: Math.round(Math.random() * 2500 + 500),
          tx_rate_kbps: Math.round(Math.random() * 800 + 100)
        };
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // RBAC Permission Engine
  const hasPermission = (module: string, action: string): boolean => {
    if (currentUser.role === 'SUPER_ADMIN') return true;

    switch (currentUser.role) {
      case 'HOTSPOT_ADMIN':
      case 'HOTSPOT_MANAGER':
        if (module === 'users_roles' || module === 'backup_restore' || module === 'website_cms') return false;
        return true;
      case 'OPERATOR':
      case 'POS_CASHIER':
        if (['vouchers', 'customers', 'payments', 'packages'].includes(module)) {
          return ['read', 'create'].includes(action);
        }
        if (module === 'sessions' || module === 'dashboard') return action === 'read';
        return false;
      case 'RESELLER_AGENT':
        if (['vouchers', 'packages', 'payments', 'dashboard', 'reports'].includes(module)) return true;
        if (module === 'customers') return ['read', 'create'].includes(action);
        return false;
      case 'CUSTOMER':
      case 'CLIENT':
        if (['dashboard', 'packages', 'vouchers', 'subscriptions', 'payments', 'reports'].includes(module)) return true;
        return false;
      case 'TECHNICIAN':
      case 'FIELD_TECHNICIAN':
        if (['routers', 'sessions', 'hotspots'].includes(module)) return true;
        if (['dashboard', 'reports'].includes(module)) return action === 'read';
        return false;
      case 'ACCOUNTANT':
        if (['payments', 'expenses', 'reports', 'dashboard'].includes(module)) return true;
        if (['customers', 'vouchers'].includes(module)) return action === 'read';
        return false;
      case 'VIEWER':
      case 'READ_ONLY_AUDITOR':
        return action === 'read';
      default:
        return false;
    }
  };

  const loginAsUser = (userId: string) => {
    const found = users.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
      // Auto-restrict hotspot if user only has specific assignments
      if (found.assigned_hotspots.length > 0 && !found.assigned_hotspots.includes('all')) {
        setCurrentHotspotId(found.assigned_hotspots[0]);
      } else {
        setCurrentHotspotId('all');
      }
      logAudit('LOGIN', 'Authentication', `User ${found.name} logged into SinaniNet SaaS`, found.assigned_hotspots[0] || 'all');
    }
  };

  const logout = () => {
    logAudit('LOGOUT', 'Authentication', `User ${currentUser.name} logged out`);
    setAppMode('public');
    setPublicView('home');
  };

  const logAudit = (action: string, module: string, details: string, hotspotId: string = currentHotspotId) => {
    const hs = hotspots.find(h => h.id === hotspotId);
    const newLog: AuditLog = {
      id: `log_${Date.now()}`,
      user_name: currentUser.name,
      user_role: currentUser.role,
      action,
      module,
      hotspot_id: hotspotId,
      hotspot_name: hs ? hs.name : (hotspotId === 'all' ? 'All Hotspots' : 'System Wide'),
      details,
      ip_address: '102.89.44.' + Math.floor(Math.random() * 200 + 10),
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Filter Data Strictly according to Selected Hotspot
  const isAll = currentHotspotId === 'all';
  const currentHotspot = hotspots.find(h => h.id === currentHotspotId) || null;

  const scopedHotspots = isAll 
    ? hotspots 
    : hotspots.filter(h => h.id === currentHotspotId);

  const scopedPackages = isAll 
    ? packages 
    : packages.filter(p => p.hotspot_id === 'all' || p.hotspot_id === currentHotspotId);

  const scopedVouchers = isAll 
    ? vouchers 
    : vouchers.filter(v => v.hotspot_id === currentHotspotId);

  const scopedBatches = isAll 
    ? batches 
    : batches.filter(b => b.hotspot_id === currentHotspotId);

  const scopedCustomers = isAll 
    ? customers 
    : customers.filter(c => c.hotspot_id === currentHotspotId);

  const scopedSubscriptions = isAll 
    ? subscriptions 
    : subscriptions.filter(s => s.hotspot_id === currentHotspotId);

  const scopedSessions = isAll 
    ? sessions 
    : sessions.filter(s => s.hotspot_id === currentHotspotId);

  const scopedPayments = isAll 
    ? payments 
    : payments.filter(p => p.hotspot_id === currentHotspotId);

  const scopedExpenses = isAll 
    ? expenses 
    : expenses.filter(e => e.hotspot_id === 'all' || e.hotspot_id === currentHotspotId);

  const scopedRouters = isAll 
    ? routers 
    : routers.filter(r => r.hotspot_id === currentHotspotId);

  // CRUD Operations
  const addHotspot = (hotspotData: Omit<Hotspot, 'id' | 'created_at'>): Hotspot => {
    const id = `hs_${Date.now()}`;
    const newHotspot: Hotspot = {
      ...hotspotData,
      id,
      created_at: new Date().toISOString().split('T')[0]
    };
    setHotspots(prev => [...prev, newHotspot]);
    logAudit('CREATE_HOTSPOT', 'Hotspots', `Created new hotspot "${newHotspot.name}" in ${newHotspot.location}`, id);
    return newHotspot;
  };

  const updateHotspot = (id: string, hotspotData: Partial<Hotspot>) => {
    setHotspots(prev => prev.map(h => h.id === id ? { ...h, ...hotspotData } : h));
    logAudit('UPDATE_HOTSPOT', 'Hotspots', `Updated hotspot details for ID ${id}`, id);
  };

  const deleteHotspot = (id: string) => {
    const hs = hotspots.find(h => h.id === id);
    setHotspots(prev => prev.filter(h => h.id !== id));
    logAudit('DELETE_HOTSPOT', 'Hotspots', `Deleted hotspot "${hs?.name || id}"`, id);
    if (currentHotspotId === id) setCurrentHotspotId('all');
  };

  const addRouter = (routerData: Omit<MikroTikRouter, 'id' | 'ros_version' | 'status' | 'uptime' | 'cpu_usage_percent' | 'memory_usage_percent' | 'total_active_sessions' | 'rx_rate_mbps' | 'tx_rate_mbps' | 'last_ping'>): MikroTikRouter => {
    const id = `rtr_${Date.now()}`;
    const newRouter: MikroTikRouter = {
      ...routerData,
      id,
      ros_version: 'RouterOS v7.14',
      status: 'ONLINE',
      uptime: '0 days, 00:05:00',
      cpu_usage_percent: 12,
      memory_usage_percent: 22,
      total_active_sessions: 0,
      rx_rate_mbps: 0,
      tx_rate_mbps: 0,
      last_ping: 'Just now'
    };
    setRouters(prev => [...prev, newRouter]);
    logAudit('ADD_ROUTER', 'Routers', `Added router "${newRouter.name}" (${newRouter.ip_address})`, newRouter.hotspot_id);
    return newRouter;
  };

  const updateRouter = (id: string, routerData: Partial<MikroTikRouter>) => {
    setRouters(prev => prev.map(r => r.id === id ? { ...r, ...routerData } : r));
    logAudit('UPDATE_ROUTER', 'Routers', `Updated router configurations for ID ${id}`);
  };

  const deleteRouter = (id: string) => {
    setRouters(prev => prev.filter(r => r.id !== id));
    logAudit('DELETE_ROUTER', 'Routers', `Deleted router ID ${id}`);
  };

  const testRouterConnection = async (id: string): Promise<{ success: boolean; message: string; data?: any }> => {
    const router = routers.find(r => r.id === id);
    if (!router) return { success: false, message: 'Router not found' };

    // Simulate MikroTik RouterOS API /rest handshake
    await new Promise(r => setTimeout(r, 600));
    return {
      success: true,
      message: `Connected successfully to ${router.name} at ${router.ip_address}:${router.api_port} (RouterOS ${router.ros_version})`,
      data: {
        identity: router.name,
        uptime: router.uptime,
        cpu_load: `${router.cpu_usage_percent}%`,
        free_memory: `${100 - router.memory_usage_percent}%`,
        board_name: router.model
      }
    };
  };

  const addPackage = (pkgData: Omit<InternetPackage, 'id' | 'created_at'>): InternetPackage => {
    const id = `pkg_${Date.now()}`;
    const newPkg: InternetPackage = {
      ...pkgData,
      id,
      created_at: new Date().toISOString().split('T')[0]
    };
    setPackages(prev => [...prev, newPkg]);
    logAudit('CREATE_PACKAGE', 'Packages', `Created package "${newPkg.name}" (${newPkg.price.toLocaleString()} UGX)`, newPkg.hotspot_id);
    return newPkg;
  };

  const updatePackage = (id: string, pkgData: Partial<InternetPackage>) => {
    setPackages(prev => prev.map(p => p.id === id ? { ...p, ...pkgData } : p));
    logAudit('UPDATE_PACKAGE', 'Packages', `Updated package ID ${id}`);
  };

  const deletePackage = (id: string) => {
    setPackages(prev => prev.filter(p => p.id !== id));
    logAudit('DELETE_PACKAGE', 'Packages', `Deleted package ID ${id}`);
  };

  // Robust Voucher Generator
  const generateVouchers = (batchData: {
    hotspot_id: string;
    package_id: string;
    batch_name: string;
    quantity: number;
    prefix: string;
    code_length: number;
  }): VoucherBatch => {
    const batchId = `batch_${Date.now()}`;
    const targetPkg = packages.find(p => p.id === batchData.package_id);
    const unitPrice = targetPkg ? targetPkg.price : 1000;
    const cleanPrefix = (batchData.prefix || 'SIN').toUpperCase().trim();
    const length = Math.max(4, Math.min(10, batchData.code_length || 6));

    const newVouchers: Voucher[] = [];
    for (let i = 0; i < batchData.quantity; i++) {
      // Generate random unique alphanumeric code
      const randomNum = Math.floor(Math.random() * Math.pow(10, length)).toString().padStart(length, '0');
      const code = `${cleanPrefix}${randomNum}`;
      const pin = Math.floor(1000 + Math.random() * 9000).toString();

      newVouchers.push({
        id: `v_${Date.now()}_${i}`,
        batch_id: batchId,
        hotspot_id: batchData.hotspot_id,
        package_id: batchData.package_id,
        code,
        pin,
        price: unitPrice,
        status: 'UNUSED',
        created_by: currentUser.name,
        data_used_mb: 0,
        created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
      });
    }

    const newBatch: VoucherBatch = {
      id: batchId,
      hotspot_id: batchData.hotspot_id,
      package_id: batchData.package_id,
      batch_name: batchData.batch_name || `${cleanPrefix} Batch (${batchData.quantity} pcs)`,
      quantity: batchData.quantity,
      prefix: cleanPrefix,
      code_length: length,
      created_by: currentUser.name,
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      total_price: unitPrice * batchData.quantity,
      used_count: 0,
      unused_count: batchData.quantity
    };

    setBatches(prev => [newBatch, ...prev]);
    setVouchers(prev => [...newVouchers, ...prev]);

    logAudit('GENERATE_VOUCHER_BATCH', 'Vouchers', `Generated batch of ${batchData.quantity} vouchers for package "${targetPkg?.name}"`, batchData.hotspot_id);
    
    // Add Notification
    setNotifications(prev => [{
      id: `notif_${Date.now()}`,
      hotspot_id: batchData.hotspot_id,
      type: 'VOUCHER_BATCH',
      title: 'New Voucher Batch Generated',
      message: `${currentUser.name} generated ${batchData.quantity} vouchers (${cleanPrefix}).`,
      read: false,
      link: '/admin/vouchers',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    }, ...prev]);

    return newBatch;
  };

  const generateSingleVoucher = (hotspot_id: string, package_id: string, customCode?: string): Voucher => {
    const targetPkg = packages.find(p => p.id === package_id);
    const code = customCode || `SIN${Math.floor(100000 + Math.random() * 900000)}`;
    const newVoucher: Voucher = {
      id: `v_${Date.now()}`,
      hotspot_id,
      package_id,
      code,
      pin: Math.floor(1000 + Math.random() * 9000).toString(),
      price: targetPkg?.price || 1000,
      status: 'UNUSED',
      created_by: currentUser.name,
      data_used_mb: 0,
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    setVouchers(prev => [newVoucher, ...prev]);
    logAudit('GENERATE_SINGLE_VOUCHER', 'Vouchers', `Generated single voucher ${code}`, hotspot_id);
    return newVoucher;
  };

  const updateVoucherStatus = (id: string, status: Voucher['status']) => {
    setVouchers(prev => prev.map(v => v.id === id ? { ...v, status } : v));
    logAudit('UPDATE_VOUCHER_STATUS', 'Vouchers', `Changed status of voucher ID ${id} to ${status}`);
  };

  const deleteVoucher = (id: string) => {
    setVouchers(prev => prev.filter(v => v.id !== id));
    logAudit('DELETE_VOUCHER', 'Vouchers', `Deleted voucher ID ${id}`);
  };

  const addCustomer = (customerData: Omit<Customer, 'id' | 'registration_date' | 'balance_ugx'>): Customer => {
    const id = `cust_${Date.now()}`;
    const newCustomer: Customer = {
      ...customerData,
      id,
      balance_ugx: 0,
      registration_date: new Date().toISOString().split('T')[0]
    };
    setCustomers(prev => [...prev, newCustomer]);
    logAudit('CREATE_CUSTOMER', 'Customers', `Registered customer "${newCustomer.full_name}" (${newCustomer.phone})`, newCustomer.hotspot_id);
    return newCustomer;
  };

  const updateCustomer = (id: string, customerData: Partial<Customer>) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...customerData } : c));
    logAudit('UPDATE_CUSTOMER', 'Customers', `Updated customer ID ${id}`);
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    logAudit('DELETE_CUSTOMER', 'Customers', `Deleted customer ID ${id}`);
  };

  const addPayment = (paymentData: Omit<Payment, 'id' | 'transaction_id' | 'date'>): Payment => {
    const id = `pay_${Date.now()}`;
    const transaction_id = `TXN-UG-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment: Payment = {
      ...paymentData,
      id,
      transaction_id,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setPayments(prev => [newPayment, ...prev]);

    logAudit('RECORD_PAYMENT', 'Payments', `Recorded payment of ${newPayment.amount.toLocaleString()} UGX via ${newPayment.payment_method} (${transaction_id})`, newPayment.hotspot_id);

    // Notification
    setNotifications(prev => [{
      id: `notif_${Date.now()}`,
      hotspot_id: newPayment.hotspot_id,
      type: 'PAYMENT_RECEIVED',
      title: 'Payment Received',
      message: `UGX ${newPayment.amount.toLocaleString()} received via ${newPayment.payment_method}.`,
      read: false,
      link: '/admin/payments',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    }, ...prev]);

    return newPayment;
  };

  const addExpense = (expenseData: Omit<Expense, 'id'>): Expense => {
    const id = `exp_${Date.now()}`;
    const newExpense: Expense = {
      ...expenseData,
      id
    };
    setExpenses(prev => [newExpense, ...prev]);
    logAudit('RECORD_EXPENSE', 'Expenses', `Added expense "${newExpense.description}" (${newExpense.amount.toLocaleString()} UGX)`, newExpense.hotspot_id);
    return newExpense;
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    logAudit('DELETE_EXPENSE', 'Expenses', `Deleted expense ID ${id}`);
  };

  const disconnectSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    logAudit('DISCONNECT_USER', 'Sessions', `Kicked active user ${session?.username || sessionId} (${session?.mac_address})`, session?.hotspot_id);
  };

  const blockSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      logAudit('BLOCK_MAC', 'Sessions', `Blocked MAC address ${session.mac_address} on MikroTik firewall`, session.hotspot_id);
    }
  };

  const updateWebsiteSettings = (newSettings: Partial<WebsiteSettings>) => {
    setWebsiteSettings(prev => ({ ...prev, ...newSettings }));
    logAudit('UPDATE_WEBSITE_CMS', 'Website CMS', 'Updated public website settings');
  };

  const updateSystemSettings = (newSettings: Partial<SystemSettings>) => {
    setSystemSettings(prev => ({ ...prev, ...newSettings }));
    logAudit('UPDATE_SYSTEM_SETTINGS', 'Settings', 'Updated core system configuration');
  };

  const addContactMessage = (msgData: Omit<ContactMessage, 'id' | 'status' | 'created_at'>) => {
    const newMsg: ContactMessage = {
      ...msgData,
      id: `msg_${Date.now()}`,
      status: 'NEW',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setMessages(prev => [newMsg, ...prev]);
    setNotifications(prev => [{
      id: `notif_${Date.now()}`,
      type: 'NEW_CUSTOMER',
      title: 'New Customer Inquiry',
      message: `${newMsg.name} requested info about ${newMsg.service_interest}.`,
      read: false,
      link: '/admin/website/messages',
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    }, ...prev]);
  };

  const updateMessageStatus = (id: string, status: ContactMessage['status']) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  const addUser = (userData: Omit<User, 'id' | 'created_at'>): User => {
    const id = `usr_${Date.now()}`;
    const newUser: User = {
      ...userData,
      id,
      created_at: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setUsers(prev => [...prev, newUser]);
    logAudit('CREATE_USER', 'Users & Roles', `Created staff account for ${newUser.name} (Role: ${newUser.role})`);
    return newUser;
  };

  const updateUser = (id: string, userData: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...userData } : u));
    logAudit('UPDATE_USER', 'Users & Roles', `Updated staff user ID ${id}`);
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    logAudit('DELETE_USER', 'Users & Roles', `Deleted staff user ID ${id}`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Hotspot Captive Portal Authentication Handshake
  const authenticatePortalVoucher = (hotspotId: string, voucherCode: string, deviceInfo: string = 'Mobile Device') => {
    const cleanCode = voucherCode.trim().toUpperCase();
    const v = vouchers.find(item => item.code.toUpperCase() === cleanCode);

    if (!v) {
      return { success: false, message: 'Invalid Voucher Code. Please check the code or purchase a new one.' };
    }

    if (v.status === 'EXPIRED') {
      return { success: false, message: 'This voucher has expired. Please buy a new WiFi voucher.' };
    }

    if (v.status === 'DISABLED') {
      return { success: false, message: 'This voucher has been disabled by the administrator.' };
    }

    if (v.hotspot_id !== 'all' && v.hotspot_id !== hotspotId) {
      const vHs = hotspots.find(h => h.id === v.hotspot_id);
      return { 
        success: false, 
        message: `This voucher is registered specifically for ${vHs ? vHs.name : 'another location'} and cannot be used here.` 
      };
    }

    const pkg = packages.find(p => p.id === v.package_id) || packages[0];
    const router = routers.find(r => r.hotspot_id === hotspotId) || routers[0];

    // Activate voucher if UNUSED
    const now = new Date();
    let expiresAt = v.expires_at;

    if (!expiresAt || v.status === 'UNUSED') {
      const expDate = new Date(now);
      if (pkg.validity_unit === 'HOURS') expDate.setHours(expDate.getHours() + pkg.validity_value);
      else if (pkg.validity_unit === 'DAYS') expDate.setDate(expDate.getDate() + pkg.validity_value);
      else if (pkg.validity_unit === 'WEEKS') expDate.setDate(expDate.getDate() + (pkg.validity_value * 7));
      else if (pkg.validity_unit === 'MONTHS') expDate.setMonth(expDate.getMonth() + pkg.validity_value);
      else expDate.setMinutes(expDate.getMinutes() + pkg.validity_value);
      expiresAt = expDate.toISOString().replace('T', ' ').substring(0, 19);
    }

    const clientMac = `5E:8A:${Math.floor(10 + Math.random() * 89)}:${Math.floor(10 + Math.random() * 89)}:${Math.floor(10 + Math.random() * 89)}:${Math.floor(10 + Math.random() * 89)}`;
    const clientIp = `192.168.88.${Math.floor(50 + Math.random() * 190)}`;

    const updatedVoucher: Voucher = {
      ...v,
      status: 'ACTIVE',
      activated_at: v.activated_at || now.toISOString().replace('T', ' ').substring(0, 19),
      expires_at: expiresAt,
      last_used_at: now.toISOString().replace('T', ' ').substring(0, 19),
      mac_address: clientMac,
      ip_address: clientIp
    };

    setVouchers(prev => prev.map(item => item.id === v.id ? updatedVoucher : item));

    // Create active live session
    const newSession: ActiveSession = {
      id: `sess_${Date.now()}`,
      hotspot_id: hotspotId,
      router_id: router.id,
      username: v.code,
      voucher_code: v.code,
      customer_name: deviceInfo,
      mac_address: clientMac,
      ip_address: clientIp,
      download_mb: 2.4,
      upload_mb: 0.8,
      uptime_seconds: 1,
      connected_at: now.toISOString().replace('T', ' ').substring(0, 19),
      rx_rate_kbps: 1200,
      tx_rate_kbps: 300,
      device_info: deviceInfo,
      signal_strength_dbm: -56
    };

    setSessions(prev => [newSession, ...prev]);

    return {
      success: true,
      message: `Connected successfully! Enjoy ${pkg.name} at ${pkg.download_speed_mbps} Mbps.`,
      voucher: updatedVoucher,
      package: pkg,
      session: newSession
    };
  };

  // User & Client Self-Registration Handler
  const registerClientAccount = (data: {
    name: string;
    username?: string;
    phone: string;
    email?: string;
    password?: string;
    role: UserRole;
    hotspot_id?: string;
    package_id?: string;
    customer_type?: 'INDIVIDUAL' | 'BUSINESS' | 'HOTSPOT_USER';
    address?: string;
  }) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const assignedHotspot = data.hotspot_id || hotspots[0]?.id || 'hs_namwiwa';
    const cleanUsername = (data.username || data.name.toLowerCase().replace(/\s+/g, '_') + Math.floor(100 + Math.random() * 900)).trim();
    
    // 1. Create User Account
    const newUserId = `usr_${Date.now()}`;
    const newUser: User = {
      id: newUserId,
      name: data.name,
      full_name: data.name,
      username: cleanUsername,
      phone: data.phone,
      email: data.email || `${cleanUsername}@sinaninet.ug`,
      role: data.role || 'CUSTOMER',
      hotspot_id: assignedHotspot,
      assigned_hotspots: assignedHotspot === 'all' ? ['all'] : [assignedHotspot],
      status: 'ACTIVE',
      created_at: timestamp
    };

    // 2. Create matching Customer Record in CRM for subscribers
    const newCustId = `cust_${Date.now()}`;
    const targetPkg = packages.find(p => p.id === data.package_id) || packages[0];
    const newCustomer: Customer = {
      id: newCustId,
      full_name: data.name,
      phone: data.phone,
      email: data.email || '',
      address: data.address || `${hotspots.find(h => h.id === assignedHotspot)?.name || 'Central'} Hub Area`,
      hotspot_id: assignedHotspot,
      customer_type: data.customer_type || (data.role === 'RESELLER_AGENT' ? 'BUSINESS' : 'HOTSPOT_USER'),
      service_type: targetPkg?.category === 'HOME_FIBER' ? 'HOME_FIBER' : (targetPkg?.category === 'BUSINESS_DEDICATED' ? 'BUSINESS_DEDICATED' : 'HOTSPOT'),
      current_package_id: data.package_id || packages[0]?.id || 'pkg_1000_3hr',
      current_package_name: targetPkg?.name || 'Standard Access',
      monthly_charge_ugx: targetPkg?.price || 1000,
      balance_ugx: 0,
      status: 'ACTIVE',
      billing_type: 'PREPAID',
      registration_date: timestamp.split(' ')[0],
      location_address: data.address || `${hotspots.find(h => h.id === assignedHotspot)?.name || 'Central'} Hub Area`
    };

    setUsers(prev => [newUser, ...prev]);
    setCustomers(prev => [newCustomer, ...prev]);

    // 3. Log Audit & App Notification
    const hsName = hotspots.find(h => h.id === assignedHotspot)?.name || 'SinaniNet';
    logAudit('CLIENT_REGISTRATION', 'Authentication', `New ${data.role} registered: "${data.name}" (${data.phone}) at ${hsName}`, assignedHotspot);

    setNotifications(prev => [{
      id: `notif_${Date.now()}`,
      hotspot_id: assignedHotspot,
      type: 'NEW_CUSTOMER',
      title: 'New Client Registered',
      message: `${data.name} created a new ${data.role.replace('_', ' ')} account for ${hsName}.`,
      read: false,
      link: '/admin/customers',
      created_at: timestamp
    }, ...prev]);

    // 4. Auto-login as the newly registered user and navigate into admin / dashboard view
    setCurrentUser(newUser);
    setCurrentHotspotId(assignedHotspot);
    setAppMode('admin');
    setAdminView('dashboard');
    setIsGetStartedOpen(false);

    return {
      success: true,
      user: newUser,
      message: `Welcome to SinaniNet, ${data.name}! Your ${data.role.replace('_', ' ')} dashboard is ready.`
    };
  };

  return (
    <AppContext.Provider value={{
      appMode,
      setAppMode,
      adminView,
      setAdminView,
      publicView,
      setPublicView,
      selectedHotspotForPortal,
      setSelectedHotspotForPortal,

      isGetStartedOpen,
      getStartedInitialTab,
      getStartedPrefillRole,
      openGetStarted,
      closeGetStarted,
      registerClientAccount,

      currentUser,
      setCurrentUser,
      users,
      loginAsUser,
      logout,
      hasPermission,

      currentHotspotId,
      setCurrentHotspotId,
      currentHotspot,

      hotspots,
      routers,
      packages,
      vouchers,
      batches,
      customers,
      subscriptions,
      sessions,
      payments,
      expenses,
      notifications,
      auditLogs,
      websiteSettings,
      websiteServices,
      websiteProjects,
      websiteTestimonials,
      websiteFaqs,
      messages,
      systemSettings,

      scopedHotspots,
      scopedPackages,
      scopedVouchers,
      scopedBatches,
      scopedCustomers,
      scopedSubscriptions,
      scopedSessions,
      scopedPayments,
      scopedExpenses,
      scopedRouters,

      addHotspot,
      updateHotspot,
      deleteHotspot,

      addRouter,
      updateRouter,
      deleteRouter,
      testRouterConnection,

      addPackage,
      updatePackage,
      deletePackage,

      generateVouchers,
      generateSingleVoucher,
      updateVoucherStatus,
      deleteVoucher,

      addCustomer,
      updateCustomer,
      deleteCustomer,

      addPayment,
      addExpense,
      deleteExpense,

      disconnectSession,
      blockSession,

      updateWebsiteSettings,
      updateSystemSettings,
      addContactMessage,
      updateMessageStatus,

      addUser,
      updateUser,
      deleteUser,

      logAudit,
      markNotificationRead,
      markAllNotificationsRead,

      authenticatePortalVoucher
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
