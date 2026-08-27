// SinaniNet Billing & Management System Type Definitions

export type UserRole = 
  | 'SUPER_ADMIN' 
  | 'HOTSPOT_ADMIN' 
  | 'HOTSPOT_MANAGER' 
  | 'OPERATOR' 
  | 'POS_CASHIER' 
  | 'TECHNICIAN' 
  | 'FIELD_TECHNICIAN' 
  | 'ACCOUNTANT' 
  | 'RESELLER_AGENT' 
  | 'CUSTOMER'
  | 'CLIENT'
  | 'VIEWER' 
  | 'READ_ONLY_AUDITOR';

export type RolePermission = UserRole;

export interface RoleDefinition {
  role: UserRole;
  name: string;
  description: string;
  permissions: string[];
}

export interface User {
  id: string;
  name?: string;
  full_name?: string;
  email: string;
  username: string;
  phone: string;
  role: UserRole;
  hotspot_id?: string;
  assigned_hotspots?: string[]; // 'all' or list of hotspot IDs
  status: 'ACTIVE' | 'INACTIVE';
  last_login?: string;
  created_at: string;
  avatar?: string;
}

export type UserAccount = User;

export interface Permission {
  id: string;
  module: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'execute';
  description: string;
}

export interface Hotspot {
  id: string;
  name: string;
  code?: string;
  location?: string;
  district: string;
  trading_centre?: string;
  location_area?: string;
  address: string;
  gps_coordinates?: string;
  contact_person?: string;
  contact_phone: string;
  contact_email?: string;
  status: 'ACTIVE' | 'MAINTENANCE' | 'OFFLINE' | 'ONLINE';
  coverage_radius_meters?: number;
  description: string;
  logo_url?: string;
  currency: string; // 'UGX'
  timezone?: string; // 'Africa/Kampala'
  router_id?: string;
  is_public?: boolean;
  welcome_message?: string;
  portal_theme?: 'cyan' | 'blue' | 'indigo' | 'emerald' | 'amber';
  booster_notice?: boolean;
  notes?: string;
  created_at: string;
}

export interface MikroTikRouter {
  id: string;
  hotspot_id: string;
  name: string;
  model: string;
  ip_address: string;
  api_port: number; // e.g. 8728
  winbox_port?: number;
  username: string;
  api_username?: string;
  api_password?: string;
  ros_version: string;
  routeros_version?: string;
  hotspot_interface?: string;
  hotspot_server_name?: string;
  dns_name?: string;
  status: 'ONLINE' | 'OFFLINE' | 'WARNING';
  uptime: string;
  cpu_usage_percent: number;
  memory_usage_percent: number;
  temperature_c?: number;
  total_active_sessions: number;
  rx_rate_mbps: number;
  tx_rate_mbps: number;
  total_interfaces: number;
  last_ping: string;
  ssl_enabled: boolean;
}

export type ValidityUnit = 'MINUTES' | 'HOURS' | 'DAYS' | 'WEEKS' | 'MONTHS';
export type QuotaUnit = 'MB' | 'GB' | 'UNLIMITED';

export interface InternetPackage {
  id: string;
  hotspot_id: string; // 'all' or specific hotspot ID
  name: string;
  description: string;
  price: number; // UGX
  currency: string;
  validity_value: number;
  validity_unit: ValidityUnit;
  download_speed_mbps: number;
  upload_speed_mbps: number;
  data_quota_mb: number; // 0 for unlimited
  quota_type: QuotaUnit;
  shared_users: number;
  shared_users_limit?: number;
  device_limit: number;
  burst_download_mbps?: number;
  burst_upload_mbps?: number;
  status: 'ACTIVE' | 'INACTIVE';
  is_public: boolean; // Shown on public website
  mikrotik_profile_name?: string;
  category: 'HOTSPOT_VOUCHER' | 'HOME_FIBER' | 'HOME_BROADBAND' | 'BUSINESS_DEDICATED';
  created_at: string;
}

export type VoucherStatus = 'UNUSED' | 'ACTIVE' | 'USED' | 'EXPIRED' | 'DISABLED';

export interface Voucher {
  id: string;
  batch_id?: string;
  hotspot_id: string;
  package_id: string;
  package_name?: string;
  code: string;
  pin?: string;
  price: number;
  validity_value?: number;
  validity_unit?: string;
  status: VoucherStatus;
  created_by?: string;
  customer_name?: string;
  sold_by?: string;
  activated_at?: string;
  expires_at?: string;
  last_used_at?: string;
  used_by_device?: string;
  mac_address?: string;
  ip_address?: string;
  data_used_mb: number;
  created_at: string;
}

export interface VoucherBatch {
  id: string;
  hotspot_id: string;
  package_id: string;
  batch_name: string;
  quantity: number;
  prefix: string;
  code_length: number;
  created_by: string;
  created_at: string;
  total_price: number;
  used_count: number;
  unused_count: number;
}

export type CustomerType = 'HOTSPOT_CUSTOMER' | 'HOTSPOT_VOUCHER' | 'HOTSPOT_USER' | 'HOME_CUSTOMER' | 'HOME_BROADBAND' | 'BUSINESS_CUSTOMER' | 'BUSINESS_DEDICATED' | 'BUSINESS' | 'INDIVIDUAL' | 'RESELLER' | 'RESELLER_AGENT' | 'STAFF';

export interface Customer {
  id: string;
  hotspot_id: string;
  full_name: string;
  phone: string;
  email: string;
  address: string;
  username?: string;
  account_type?: 'HOTSPOT_VOUCHER' | 'HOME_BROADBAND' | 'BUSINESS_DEDICATED' | 'RESELLER_AGENT' | 'STAFF' | string;
  customer_type?: CustomerType;
  service_type?: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
  current_package_id?: string;
  current_package_name?: string;
  monthly_charge_ugx?: number;
  billing_type?: 'PREPAID' | 'POSTPAID';
  balance?: number;
  balance_ugx?: number;
  registration_date?: string;
  location_address?: string;
  notes?: string;
  mac_address?: string;
}

export interface Subscription {
  id: string;
  customer_id: string;
  customer_name?: string;
  hotspot_id: string;
  package_id: string;
  package_name?: string;
  price?: number;
  start_date: string;
  expiry_date: string;
  status: 'ACTIVE' | 'EXPIRED' | 'SUSPENDED' | 'CANCELLED' | 'PENDING';
  auto_renew: boolean;
  router_username?: string;
  device_limit?: number;
  amount_paid?: number;
  payment_status?: 'PAID' | 'PENDING' | 'OVERDUE';
}

export interface ActiveSession {
  id: string;
  hotspot_id: string;
  router_id?: string;
  username: string;
  voucher_code?: string;
  customer_name?: string;
  mac_address: string;
  ip_address: string;
  download_mb: number;
  upload_mb: number;
  uptime_seconds: number;
  connected_at?: string;
  rx_rate_kbps?: number;
  tx_rate_kbps?: number;
  device_info: string;
  signal_strength_dbm?: number;
}

export type PaymentMethod = 'MTN_MOMO' | 'AIRTEL_MONEY' | 'CASH' | 'BANK' | 'BANK_TRANSFER' | 'CARD' | 'MANUAL';
export type PaymentStatus = 'PAID' | 'PENDING' | 'FAILED' | 'REFUNDED' | 'CANCELLED';

export interface Payment {
  id: string;
  transaction_id: string;
  customer_id?: string;
  customer_name?: string;
  voucher_id?: string;
  package_id?: string;
  package_name: string;
  hotspot_id: string;
  amount: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  paid_by_phone?: string;
  reference_number: string;
  date: string;
  served_by: string;
  notes?: string;
}

export type PaymentRecord = Payment;

export interface Expense {
  id: string;
  hotspot_id: string; // 'all' or specific hotspot
  title?: string;
  category: 'Bandwidth' | 'Electricity' | 'Rent' | 'Transport' | 'Maintenance' | 'Equipment' | 'Staff' | 'Fuel' | 'Advertising' | 'Other' | 'BANDWIDTH_UPSTREAM' | 'ELECTRICITY_UMEME' | 'TOWER_RENT' | 'GENERATOR_FUEL' | 'HARDWARE_EQUIPMENT' | 'SALARIES_COMMISSION' | 'MARKETING' | 'MISCELLANEOUS' | string;
  description: string;
  amount: number;
  date: string;
  vendor?: string;
  receipt_ref?: string;
  recorded_by?: string;
  paid_by?: string;
  receipt_number?: string;
  notes?: string;
}

export type ExpenseRecord = Expense;

export interface AppNotification {
  id: string;
  hotspot_id?: string;
  type: 'ROUTER_OFFLINE' | 'PACKAGE_EXPIRY' | 'VOUCHER_BATCH' | 'PAYMENT_RECEIVED' | 'SYSTEM_ALERT' | 'NEW_CUSTOMER';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_name?: string;
  username?: string;
  user_role?: UserRole;
  action: string;
  module?: string;
  hotspot_id?: string;
  hotspot_name?: string;
  details: string;
  ip_address: string;
  timestamp?: string;
  created_at?: string;
}

export interface WebsiteSettings {
  company_name?: string;
  slogan?: string;
  primary_phone?: string;
  whatsapp_phone?: string;
  contact_email?: string;
  address?: string;
  hero_title: string;
  hero_subtitle: string;
  booster_promo_text?: string;
  services?: Array<{
    id: string;
    title: string;
    tagline: string;
    description: string;
    icon: string;
  }>;
  faqs?: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
  testimonials?: Array<{
    id: string;
    name: string;
    location: string;
    comment: string;
    rating: number;
  }>;
  about_title?: string;
  about_text?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  working_hours?: string;
  facebook_url?: string;
  twitter_url?: string;
  linkedin_url?: string;
  youtube_url?: string;
  seo_meta_title?: string;
  seo_meta_description?: string;
}

export interface WebsiteService {
  id: string;
  title: string;
  slug?: string;
  tagline?: string;
  description: string;
  icon_name?: string;
  icon?: string;
  image_url?: string;
  features?: string[];
  is_active?: boolean;
}

export interface WebsiteProject {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  image_url: string;
  date: string;
}

export interface WebsiteTestimonial {
  id: string;
  name: string;
  role?: string;
  location: string;
  comment: string;
  rating: number;
  avatar_url?: string;
}

export interface WebsiteFAQ {
  id: string;
  question: string;
  answer: string;
  category?: 'Hotspot' | 'Installation' | 'Billing' | 'CCTV' | 'General';
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  service_interest: string;
  hotspot_location?: string;
  message: string;
  status: 'NEW' | 'CONTACTED' | 'RESOLVED';
  created_at: string;
}

export interface SystemSettings {
  company_name?: string;
  tagline?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  currency: string;
  currency_symbol?: string;
  tax_percentage?: number;
  timezone?: string;
  invoice_prefix?: string;
  voucher_prefix?: string;
  default_hotspot_id?: string;
  session_timeout_minutes?: number;
  mtn_momo_enabled: boolean;
  mtn_api_key?: string;
  mtn_merchant_code?: string;
  airtel_money_enabled?: boolean;
  airtel_momo_enabled?: boolean;
  airtel_client_secret?: string;
  airtel_merchant_code?: string;
  sms_sender_id?: string;
  sms_gateway_key?: string;
  sms_gateway_url?: string;
  sms_api_key?: string;
  mikrotik_default_port?: number;
  mikrotik_timeout_seconds?: number;
}
