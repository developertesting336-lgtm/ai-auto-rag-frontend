import { BACKEND_URL } from '../config';

export const API_BASE = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  BACKEND_URL ||
  process.env.BACKEND_URL ||
  'https://ai-auto-rag-backend.vercel.app'
).replace(/\/+$/, '');

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  accountType?: 'user' | 'company_user';
  company_id?: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: User;
  error?: string;
}

export interface ApiKeyItem {
  id: string;
  provider: string;
  name: string;
  key_hint: string;
  is_active: boolean;
  created_at: string;
}

export interface Company {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  industry?: string;
  website?: string;
  api_key?: string;
  myRole?: 'owner' | 'admin' | 'employee';
  created_at: string;
  updated_at: string;
}

export interface CompanyMemberTeamRef {
  id: string;
  name: string;
  role_in_team?: string;
  assigned_at?: string;
}

export interface CompanyMemberItem {
  id: string;
  company_id: string;
  user_id?: string | null;
  name?: string | null;
  email: string;
  role: 'owner' | 'admin' | 'employee';
  custom_role_id?: string | null;
  custom_role_name?: string | null;
  custom_role_color?: string | null;
  status: 'active' | 'invited' | 'disabled';
  teams?: CompanyMemberTeamRef[];
  created_at: string;
  updated_at?: string;
}

export interface TeamMemberAssignment {
  id: string;
  name?: string | null;
  email: string;
  role: 'owner' | 'admin' | 'employee';
  custom_role_id?: string | null;
  custom_role_name?: string | null;
  custom_role_color?: string | null;
  status: 'active' | 'invited' | 'disabled';
  role_in_team?: string;
  assigned_at?: string;
}

export interface TeamConnectedEmailRef {
  id: string;
  label?: string | null;
  email_address: string;
  unipile_account_id?: string;
}

export interface TeamItem {
  id: string;
  company_id: string;
  name: string;
  description?: string | null;
  reply_goal_minutes?: number | null;
  created_by?: string | null;
  members: TeamMemberAssignment[];
  connected_emails?: TeamConnectedEmailRef[];
  created_at: string;
  updated_at: string;
}

export interface EmailNoteItem {
  id: string;
  company_id: string;
  mail_id: string;
  author_id: string;
  author_name?: string | null;
  author_email?: string | null;
  author_role: string;
  note_type: 'note' | 'comment';
  content: string;
  created_at: string;
}

export interface EmailAttachmentItem {
  id: string;
  name: string;
  content_type?: string;
  size?: number;
}

export interface CompanyMailItem {
  id: string;
  source: 'campaign' | 'inbound';
  campaign_id?: string | null;
  campaign_name?: string | null;
  team_id?: string | null;
  team_ids?: string[];
  team_name?: string | null;
  team_names?: string[];
  team_reply_goal_minutes?: number | null;
  notes_count?: number;
  is_read?: boolean;
  thread_key?: string;
  in_reply_to?: string | null;
  attachments?: EmailAttachmentItem[];
  attachments_count?: number;
  message_id?: string | null;
  channel?: 'email' | 'whatsapp' | 'linkedin' | string;
  external_chat_id?: string | null;
  account_id?: string | null;
  from_email: string;
  from_name?: string;
  to_email?: string;
  subject: string;
  snippet?: string;
  body: string;
  tag?: string | null;
  assigned_to?: string | null;
  assigned_to_name?: string | null;
  assigned_to_email?: string | null;
  inbox_state?: 'open' | 'waiting' | 'resolved';
  reply_status: string;
  ai_generated_reply?: string | null;
  ai_model_used?: string | null;
  created_at: string;
}

export interface CompanyPolicy {
  id: string;
  company_id: string;
  title: string;
  file_name: string;
  file_size?: string;
  r2_url?: string;
  r2_key?: string;
  chunk_count?: number;
  pinecone_file_id?: string;
  status: string;
  content?: string;
  created_at: string;
}

export interface ChatbotApiKeyItem {
  id: string;
  company_id: string;
  name: string;
  api_key: string;
  key_hint: string;
  is_active: boolean;
  last_used_at?: string;
  created_at: string;
  updated_at: string;
}

export interface AiModelItem {
  id: string;
  user_id: string;
  name: string;
  provider: string;
  model_name: string;
  key_hint: string;
  base_url?: string;
  temperature?: string | number;
  max_tokens?: number;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface UnipileAccountItem {
  id: string;
  company_id: string;
  user_id?: string | null;
  account_name: string;
  unipile_account_id: string;
  unipile_dsn: string;
  api_key_hint: string;
  status: string;
  created_at: string;
  updated_at?: string;
}

export interface ConnectedEmailItem {
  id: string;
  company_id: string;
  user_id?: string | null;
  unipile_account_ref_id?: string | null;
  team_id?: string | null;
  team_ids?: string[];
  label?: string | null;
  email_address: string;
  provider: string;
  unipile_account_id: string;
  unipile_key_hint: string;
  unipile_dsn?: string | null;
  status: string;
  created_at: string;
  updated_at?: string;
}

export interface EmailCampaignItem {
  id: string;
  user_id: string;
  company_id?: string | null;
  team_id?: string | null;
  connected_email_id?: string | null;
  connected_email_address?: string | null;
  name: string;
  description?: string;
  webhook_token: string;
  webhook_url: string;
  unipile_key_hint?: string;
  unipile_account_id?: string;
  unipile_dsn?: string;
  ai_model_id?: string;
  ai_model_name?: string;
  ai_provider?: string;
  ai_prompt: string;
  status: string; // 'active', 'paused'
  total_received: number;
  total_replied: number;
  created_at: string;
  updated_at: string;
  logs?: CampaignEmailLogItem[];
}

export interface CampaignEmailLogItem {
  id: string;
  campaign_id: string;
  user_id?: string;
  message_id?: string;
  account_id?: string;
  from_email?: string;
  from_name?: string;
  to_email?: string;
  subject?: string;
  snippet?: string;
  body?: string;
  reply_status: string;
  ai_generated_reply?: string;
  ai_model_used?: string;
  error_message?: string;
  created_at: string;
}

export interface UnipileSettings {
  id?: string;
  provider: string;
  api_key_masked?: string;
  webhook_token?: string;
  webhook_url?: string;
  account_id?: string;
  ai_prompt?: string;
  is_active: boolean;
  updated_at?: string;
}

export interface InboundEmailItem {
  id: string;
  user_id: string;
  account_id?: string;
  message_id?: string;
  from_email: string;
  from_name?: string;
  to_email?: string;
  subject: string;
  snippet?: string;
  body?: string;
  reply_status: string;
  reply_text?: string;
  raw_payload?: any;
  created_at: string;
}

export interface BillingPlanItem {
  id: string;
  name: string;
  price: number;
  amount: number;
  currency: string;
  interval: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface UserSubscription {
  id: string;
  user_id: string;
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  plan_id: string;
  plan_name: string;
  amount: number;
  currency: string;
  interval: string;
  status: 'active' | 'past_due' | 'canceled' | 'inactive' | 'trialing' | 'unpaid';
  current_period_start?: string;
  current_period_end?: string;
  cancel_at_period_end?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PaymentItem {
  id: string;
  user_id: string;
  stripe_payment_intent_id?: string;
  stripe_invoice_id?: string;
  amount: number; // in cents
  currency: string;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  plan_id?: string;
  plan_name?: string;
  receipt_url?: string;
  invoice_pdf?: string;
  failure_reason?: string;
  paid_at?: string;
  created_at: string;
}

export interface BillingStatusResponse {
  success: boolean;
  hasActiveSubscription: boolean;
  isTrialActive?: boolean;
  isTrialExpired?: boolean;
  isPaid?: boolean;
  trialDaysRemaining?: number;
  trialEndsAt?: string | null;
  status: string;
  subscription?: UserSubscription | null;
  paymentDue?: string | null;
  isPastDue: boolean;
  plans: BillingPlanItem[];
  error?: string;
}

/**
 * Register a new user account
 */
export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) {
      return { success: false, error: result.error || 'Failed to register' };
    }
    return result;
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Cannot connect to backend server. Make sure it is running on port 8000.',
    };
  }
}

/**
 * Log in an existing user
 */
export async function loginUser(data: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) {
      return { success: false, error: result.error || 'Invalid email or password' };
    }
    return result;
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Cannot connect to backend server. Make sure it is running on port 8000.',
    };
  }
}

let refreshInFlight: Promise<{ token: string; user: User } | null> | null = null;

/**
 * Exchange the 3-day HttpOnly refresh cookie for a fresh 15-minute access token.
 * Single-flight locked per tab with an 8s timeout so page hydration never hangs.
 */
export async function refreshAccessToken(): Promise<{ token: string; user: User } | null> {
  if (refreshInFlight) {
    return refreshInFlight;
  }

  refreshInFlight = (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(`${API_BASE}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });
      if (!res.ok) {
        return null;
      }
      const result = await res.json();
      if (result.success && result.token && result.user) {
        if (typeof BroadcastChannel !== 'undefined') {
          try {
            const ch = new BroadcastChannel('af_auth_sync');
            ch.postMessage({ type: 'TOKEN_REFRESHED', token: result.token, user: result.user });
            ch.close();
          } catch {}
        }
        return { token: result.token, user: result.user };
      }
      return null;
    } catch {
      return null;
    } finally {
      clearTimeout(timeoutId);
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

/**
 * Revoke the refresh token on the backend and clear the HttpOnly cookie.
 */
export async function logoutUserApi(): Promise<void> {
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const ch = new BroadcastChannel('af_auth_sync');
      ch.postMessage({ type: 'LOGOUT' });
      ch.close();
    } catch {}
  }
  try {
    await fetch(`${API_BASE}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
    // Ignore network errors on logout
  }
}

/**
 * Fetch authenticated user profile
 */
export async function getProfile(token: string): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await res.json();
    if (!res.ok) {
      return { success: false, error: result.error || 'Unauthorized' };
    }
    return result;
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Check backend and database health
 */
export async function checkBackendHealth(): Promise<{ status: string; database?: any }> {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    return await res.json();
  } catch {
    return { status: 'offline' };
  }
}

/**
 * Fetch all saved API keys
 */
export async function fetchApiKeys(
  token: string
): Promise<{ success: boolean; data?: ApiKeyItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/api-keys`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Save an API Key
 */
export async function saveApiKey(
  data: { provider: string; name: string; api_key: string },
  token: string
): Promise<{ success: boolean; data?: ApiKeyItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/api-keys`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Delete an API key
 */
export async function deleteApiKey(
  id: string,
  token: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/api-keys/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Update an existing API key (name and/or api_key)
 */
export async function updateApiKey(
  id: string,
  data: { name?: string; api_key?: string; provider?: string },
  token: string
): Promise<{ success: boolean; data?: ApiKeyItem; error?: string; message?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/api-keys/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Update user profile
 */
export async function updateProfile(
  data: { name?: string; avatar_url?: string },
  token: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Change user password
 */
export async function changePassword(
  data: { currentPassword: string; newPassword: string },
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/change-password`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Test AI Generation
 */
export async function generateAI(
  data: { prompt: string; provider?: string; model?: string },
  token: string
): Promise<{
  success: boolean;
  response?: string;
  provider?: string;
  model?: string;
  tokens?: number;
  durationMs?: number;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/ai/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// ==========================================
// Company & Policies API
// ==========================================

export async function getMyCompany(token: string): Promise<{
  success: boolean;
  company?: Company | null;
  companies?: Company[];
  pineconeConfigured?: boolean;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/my`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteCompany(
  id: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function createCompany(
  data: { name: string; description?: string; industry?: string; website?: string },
  token: string
): Promise<{ success: boolean; company?: Company; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateCompany(
  id: string,
  data: { name?: string; description?: string; industry?: string; website?: string },
  token: string
): Promise<{ success: boolean; company?: Company; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// ==========================================
// Company Members (RBAC) & Teams API
// ==========================================

export async function fetchCompanyMembers(
  companyId: string,
  token: string
): Promise<{ success: boolean; members?: CompanyMemberItem[]; currentRole?: 'owner' | 'admin' | 'employee'; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/members`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function addCompanyMember(
  companyId: string,
  data: { name?: string; email: string; password: string; role: 'admin' | 'employee'; custom_role_id?: string | null },
  token: string
): Promise<{ success: boolean; member?: CompanyMemberItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/members`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateCompanyMember(
  companyId: string,
  memberId: string,
  data: { name?: string; email?: string; password?: string; role?: 'admin' | 'employee'; custom_role_id?: string | null; status?: 'active' | 'disabled' | 'invited' },
  token: string
): Promise<{ success: boolean; member?: CompanyMemberItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/members/${memberId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteCompanyMember(
  companyId: string,
  memberId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/members/${memberId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchCompanyTeams(
  companyId: string,
  token: string
): Promise<{ success: boolean; teams?: TeamItem[]; currentRole?: 'owner' | 'admin' | 'employee'; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchCompanyEmails(
  companyId: string,
  token: string,
  teamId?: string
): Promise<{ success: boolean; emails?: CompanyMailItem[]; error?: string }> {
  try {
    const q = teamId && teamId !== 'all' ? `?teamId=${encodeURIComponent(teamId)}` : '';
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails${q}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchCompanyEmailById(
  companyId: string,
  mailId: string,
  token: string,
  forceRefresh = false
): Promise<{
  success: boolean;
  email?: CompanyMailItem;
  notes?: EmailNoteItem[];
  source?: 'unipile_live' | 'redis_cache' | 'database';
  unipileLive?: any;
  unipileNote?: string;
  error?: string;
}> {
  try {
    const q = forceRefresh ? '?refresh=true' : '';
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}${q}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function addCompanyEmailNote(
  companyId: string,
  mailId: string,
  data: { content: string; note_type?: 'note' | 'comment' },
  token: string
): Promise<{ success: boolean; note?: EmailNoteItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function assignCompanyEmail(
  companyId: string,
  mailId: string,
  data: { assigned_to?: string | null; inbox_state?: 'open' | 'waiting' | 'resolved' },
  token: string
): Promise<{
  success: boolean;
  assigned_to?: string | null;
  assigned_to_name?: string | null;
  assigned_to_email?: string | null;
  inbox_state?: 'open' | 'waiting' | 'resolved';
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/assign`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function syncCompanyEmailsFromUnipile(
  companyId: string,
  token: string
): Promise<{ success: boolean; syncedCount?: number; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/sync`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function createCompanyTeam(
  companyId: string,
  data: { name: string; description?: string; reply_goal_minutes?: number | null },
  token: string
): Promise<{ success: boolean; team?: TeamItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateCompanyTeam(
  companyId: string,
  teamId: string,
  data: { name?: string; description?: string; reply_goal_minutes?: number | null },
  token: string
): Promise<{ success: boolean; team?: TeamItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams/${teamId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteCompanyTeam(
  companyId: string,
  teamId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams/${teamId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function assignTeamMembers(
  companyId: string,
  teamId: string,
  data: { company_user_ids: string[]; role_in_team?: string },
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams/${teamId}/members`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function removeTeamMember(
  companyId: string,
  teamId: string,
  companyUserId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams/${teamId}/members/${companyUserId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function assignTeamEmails(
  companyId: string,
  teamId: string,
  data: { connected_email_ids: string[] },
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams/${teamId}/emails`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function removeTeamEmail(
  companyId: string,
  teamId: string,
  connectedEmailId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/teams/${teamId}/emails/${connectedEmailId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// ==========================================
// Connected Emails API (Per-Company)
// ==========================================

export async function fetchConnectedEmails(
  companyId: string,
  token: string
): Promise<{ success: boolean; connectedEmails?: ConnectedEmailItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/connected-emails`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function addConnectedEmail(
  companyId: string,
  data: {
    label?: string;
    email_address: string;
    unipile_account_ref_id?: string;
    unipile_account_id?: string;
    unipile_api_key?: string;
    unipile_dsn?: string;
    team_id?: string | null;
    team_ids?: string[];
  },
  token: string
): Promise<{ success: boolean; connectedEmail?: ConnectedEmailItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/connected-emails`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateConnectedEmail(
  companyId: string,
  emailId: string,
  data: {
    label?: string;
    email_address?: string;
    unipile_account_ref_id?: string;
    unipile_account_id?: string;
    team_id?: string | null;
    team_ids?: string[];
    status?: 'active' | 'disabled';
  },
  token: string
): Promise<{ success: boolean; connectedEmail?: ConnectedEmailItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/connected-emails/${emailId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteConnectedEmail(
  companyId: string,
  emailId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/connected-emails/${emailId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// ==========================================
// Unipile Accounts API (Per-Company)
// ==========================================

export async function fetchUnipileAccounts(
  companyId: string,
  token: string
): Promise<{ success: boolean; unipileAccounts?: UnipileAccountItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/unipile-accounts`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function addUnipileAccount(
  companyId: string,
  data: {
    account_name: string;
    unipile_account_id?: string;
    unipile_dsn: string;
    unipile_api_key: string;
  },
  token: string
): Promise<{ success: boolean; unipileAccount?: UnipileAccountItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/unipile-accounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateUnipileAccount(
  companyId: string,
  accountId: string,
  data: {
    account_name?: string;
    unipile_account_id?: string;
    unipile_dsn?: string;
    unipile_api_key?: string;
    status?: 'active' | 'disabled';
  },
  token: string
): Promise<{ success: boolean; unipileAccount?: UnipileAccountItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/unipile-accounts/${accountId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function testUnipileAccount(
  companyId: string,
  accountId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/unipile-accounts/${accountId}/test`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteUnipileAccount(
  companyId: string,
  accountId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/unipile-accounts/${accountId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function uploadCompanyPolicy(
  data: {
    company_id: string;
    title: string;
    file_name: string;
    file_size?: string;
    file?: File | null;
    file_base64?: string;
  },
  token: string
): Promise<{ success: boolean; policy?: CompanyPolicy; message?: string; error?: string; pineconeConfigured?: boolean }> {
  try {
    let res: Response;
    if (data.file) {
      const formData = new FormData();
      formData.append('file', data.file);
      formData.append('company_id', data.company_id);
      formData.append('title', data.title);
      formData.append('file_name', data.file_name);
      if (data.file_size) formData.append('file_size', data.file_size);

      res = await fetch(`${API_BASE}/api/companies/policies`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
    } else {
      res = await fetch(`${API_BASE}/api/companies/policies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
    }
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function regenerateCompanyApiKey(token: string, companyId?: string): Promise<{
  success: boolean;
  api_key?: string;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/chatbot/regenerate-key`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ company_id: companyId }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchChatbotKeys(token: string, companyId?: string): Promise<{
  success: boolean;
  primaryKey?: string;
  keys?: ChatbotApiKeyItem[];
  companyId?: string;
  companyName?: string;
  error?: string;
}> {
  try {
    const query = companyId ? `?company_id=${encodeURIComponent(companyId)}` : '';
    const res = await fetch(`${API_BASE}/api/chatbot/keys${query}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function createChatbotKey(
  data: { name: string; company_id?: string },
  token: string
): Promise<{
  success: boolean;
  message?: string;
  key?: ChatbotApiKeyItem;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/chatbot/keys`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteChatbotKey(
  id: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/chatbot/keys/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function queryChatbot(params: {
  message: string;
  apiKey: string;
  policyId?: string;
}): Promise<{
  success: boolean;
  response?: string;
  company?: string;
  policy?: string;
  policy_id?: string;
  sources?: Array<{ title?: string; file_name?: string; score?: number }>;
  needsHandoff?: boolean;
  durationMs?: number;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/chatbot/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': params.apiKey,
      },
      body: JSON.stringify({
        message: params.message,
        policy_id: params.policyId,
      }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function getCompanyPolicies(
  companyId: string,
  token: string
): Promise<{ success: boolean; policies?: CompanyPolicy[]; pineconeConfigured?: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/policies`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function getCompanyPolicyContent(
  policyId: string,
  token: string
): Promise<{ success: boolean; policy?: CompanyPolicy; content?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/policies/${policyId}/content`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteCompanyPolicy(
  id: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/policies/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// ==========================================
// Email & Unipile Settings API
// ==========================================

export async function getUnipileSettings(token: string): Promise<{
  success: boolean;
  settings?: UnipileSettings | null;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/email/settings`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function saveUnipileSettings(
  data: { api_key?: string; webhook_url?: string; account_id?: string; ai_prompt?: string },
  token: string
): Promise<{ success: boolean; settings?: UnipileSettings; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/email/settings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function saveEmailPrompt(
  prompt: string,
  token: string
): Promise<{ success: boolean; ai_prompt?: string; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/email/prompt`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ prompt }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchInboundEmails(token: string): Promise<{
  success: boolean;
  emails?: InboundEmailItem[];
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/email/inbound`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchInboundEmailById(
  id: string,
  token: string
): Promise<{
  success: boolean;
  email?: InboundEmailItem;
  unipileLive?: any;
  unipileNote?: string;
  source?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/email/inbound/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function simulateInboundEmail(
  data: { from_name?: string; from_email?: string; subject?: string; body?: string },
  token: string
): Promise<{ success: boolean; email?: InboundEmailItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/email/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Fetch subscription status and available plans
 */
export async function fetchBillingStatus(token: string): Promise<BillingStatusResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/status`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return {
      success: false,
      hasActiveSubscription: false,
      status: 'unpaid',
      isPastDue: false,
      plans: [],
      error: err.message || 'Connection error',
    };
  }
}

/**
 * Fetch past payments and invoices history
 */
export async function fetchPaymentHistory(
  token: string
): Promise<{ success: boolean; payments?: PaymentItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/history`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Create Stripe Checkout Session
 */
export async function createCheckoutSession(
  planId: string,
  token: string
): Promise<{ success: boolean; url?: string; sessionId?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/create-checkout-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ planId }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Create Stripe Customer Portal Session
 */
export async function createCustomerPortal(
  token: string
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/create-portal-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Simulate or Test Payment Success directly (Instant Sandbox Activation)
 */
export async function simulatePaymentSuccess(
  planId: string,
  token: string
): Promise<{ success: boolean; subscription?: UserSubscription; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/simulate-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ planId }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Developer helper: adjust trial between Active 7-day trial and Expired trial
 */
export async function adjustTrialPeriod(
  action: 'reset' | 'expire',
  token: string
): Promise<{ success: boolean; message?: string; error?: string; [key: string]: any }> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/adjust-trial`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ action }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

/**
 * Permanently empty payments history table
 */
export async function clearPaymentHistory(
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/billing/clear-payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// =========================================================================
// AI MODELS API CLIENT
// =========================================================================

export async function fetchAiModels(
  token: string
): Promise<{ success: boolean; models?: AiModelItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/ai-models`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function createAiModel(
  token: string,
  payload: {
    name: string;
    provider: string;
    model_name?: string;
    api_key: string;
    base_url?: string;
    temperature?: number;
    max_tokens?: number;
  }
): Promise<{ success: boolean; message?: string; model?: AiModelItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/ai-models`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateAiModel(
  token: string,
  id: string,
  payload: Partial<AiModelItem> & { api_key?: string }
): Promise<{ success: boolean; message?: string; model?: AiModelItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/ai-models/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteAiModel(
  token: string,
  id: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/ai-models/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function testAiModel(
  token: string,
  id: string,
  prompt?: string
): Promise<{ success: boolean; message?: string; reply?: string; durationMs?: number; tokens?: number; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/ai-models/${id}/test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ prompt }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// =========================================================================
// EMAIL CAMPAIGNS API CLIENT (UNIPILE WEBHOOK & PROMPT AUTOMATION)
// =========================================================================

export async function fetchCampaigns(
  token: string
): Promise<{ success: boolean; campaigns?: EmailCampaignItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function createCampaign(
  token: string,
  payload: {
    name: string;
    description?: string;
    company_id?: string;
    team_id?: string;
    connected_email_id?: string;
    unipile_api_key?: string;
    unipile_account_id?: string;
    unipile_dsn?: string;
    ai_model_id?: string;
    ai_prompt: string;
    status?: string;
  }
): Promise<{ success: boolean; message?: string; campaign?: EmailCampaignItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchCampaignById(
  token: string,
  id: string
): Promise<{ success: boolean; campaign?: EmailCampaignItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateCampaign(
  token: string,
  id: string,
  payload: Partial<EmailCampaignItem> & { unipile_api_key?: string }
): Promise<{ success: boolean; message?: string; campaign?: EmailCampaignItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteCampaign(
  token: string,
  id: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function simulateCampaignTrigger(
  token: string,
  id: string,
  payload: {
    from_email?: string;
    from_name?: string;
    subject?: string;
    body?: string;
  }
): Promise<{
  success: boolean;
  message?: string;
  reply?: string;
  durationMs?: number;
  modelUsed?: string;
  log?: CampaignEmailLogItem;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns/${id}/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchCampaignLogs(
  token: string,
  id: string
): Promise<{ success: boolean; logs?: CampaignEmailLogItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/campaigns/${id}/logs`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

// In-memory session helper (tokens are NEVER stored in localStorage)
let inMemoryAccessToken: string | null = null;
let inMemoryUser: User | null = null;

export const AuthStorage = {
  getToken(): string | null {
    return inMemoryAccessToken;
  },
  setToken(token: string) {
    inMemoryAccessToken = token;
  },
  getUser(): User | null {
    return inMemoryUser;
  },
  setUser(user: User) {
    inMemoryUser = user;
  },
  clear() {
    inMemoryAccessToken = null;
    inMemoryUser = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
    }
  },
};

// ============================================================================
// HEALTH & PUSH NOTIFICATIONS API
// ============================================================================

export interface ModelHealthItem {
  id: string;
  name: string;
  provider: string;
  model_name?: string;
  key_hint: string;
  temperature?: string | number;
  is_active: boolean;
  created_at: string;
  health: {
    status: 'healthy' | 'error' | 'untested';
    latency_ms: number | null;
    error_message: string | null;
    check_type: string | null;
    last_checked: string | null;
  };
}

export interface HealthLogItem {
  id: string;
  model_id: string;
  status: 'healthy' | 'error';
  latency_ms: number;
  error_message: string | null;
  check_type: string;
  created_at: string;
}

export interface UserNotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  severity: 'info' | 'warning' | 'critical';
  data?: any;
  is_read: boolean;
  created_at: string;
}

export interface HealthOverviewData {
  overall_status: 'operational' | 'degraded';
  total_models: number;
  healthy_count: number;
  failing_count: number;
  untested_count: number;
  last_check_time: string | null;
  interval_hours: number;
  models: ModelHealthItem[];
  recent_logs: HealthLogItem[];
  unread_alerts_count: number;
}

export async function fetchHealthOverview(
  token: string
): Promise<{ success: boolean; data?: HealthOverviewData; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/health/overview`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to fetch health telemetry' };
  }
}

export async function runHealthCheckNow(
  token: string
): Promise<{ success: boolean; message?: string; outcome?: any; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/health/run-check`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to run health check' };
  }
}

export async function checkSingleModelHealth(
  modelId: string,
  token: string
): Promise<{ success: boolean; outcome?: any; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/health/check/${modelId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to test model health' };
  }
}

export async function fetchUserNotifications(
  token: string
): Promise<{ success: boolean; notifications?: UserNotificationItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/health/notifications`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to fetch notifications' };
  }
}

export async function markNotificationsAsRead(
  token: string,
  id?: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/health/notifications/mark-read`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to mark read' };
  }
}

export async function sendTestNotificationApi(
  token: string
): Promise<{ success: boolean; message?: string; notification?: UserNotificationItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/health/notifications/test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to send test notification' };
  }
}

// =========================================================================
// OWNER AI CRON JOBS & SCHEDULER API CLIENT
// =========================================================================

export interface CronJobItem {
  id: string;
  company_id: string;
  user_id: string;
  name: string;
  description?: string | null;
  schedule_type: 'cron' | 'interval' | 'once';
  cron_expression?: string | null;
  interval_minutes?: number | null;
  run_at?: string | null;
  timezone: string;
  action_type: 'email_report' | 'email_message' | 'user_notification';
  target_type: 'owner' | 'member' | 'custom_email';
  target_user_id?: string | null;
  target_email?: string | null;
  target_name?: string | null;
  connected_email_id?: string | null;
  subject?: string | null;
  message_template?: string | null;
  data_scope: 'all' | 'inbox' | 'campaigns' | 'teams' | 'none';
  ai_enabled: boolean;
  ai_model_id?: string | null;
  ai_model_name?: string | null;
  ai_provider?: string | null;
  ai_prompt?: string | null;
  status: 'active' | 'paused' | 'completed' | 'error';
  last_run_at?: string | null;
  next_run_at?: string | null;
  last_status?: string | null;
  last_error?: string | null;
  run_count: number;
  created_at: string;
  updated_at: string;
}

export interface CronJobLogItem {
  id: string;
  cron_job_id: string;
  company_id: string;
  status: 'success' | 'failed';
  action_type: string;
  ai_used: boolean;
  ai_model_used?: string | null;
  recipient?: string | null;
  output_preview?: string | null;
  error_message?: string | null;
  duration_ms?: number | null;
  executed_at: string;
}

export async function fetchCronJobs(
  companyId: string,
  token: string
): Promise<{ success: boolean; jobs?: CronJobItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/cron-jobs`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function createCronJob(
  companyId: string,
  token: string,
  payload: Partial<CronJobItem>
): Promise<{ success: boolean; message?: string; job?: CronJobItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/cron-jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function updateCronJob(
  companyId: string,
  jobId: string,
  token: string,
  payload: Partial<CronJobItem>
): Promise<{ success: boolean; message?: string; job?: CronJobItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/cron-jobs/${jobId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function deleteCronJob(
  companyId: string,
  jobId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/cron-jobs/${jobId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function runCronJobNow(
  companyId: string,
  jobId: string,
  token: string
): Promise<{
  success: boolean;
  recipient?: string;
  aiUsed?: boolean;
  aiModelUsed?: string;
  outputPreview?: string;
  durationMs?: number;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/cron-jobs/${jobId}/run`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function fetchCronJobLogs(
  companyId: string,
  jobId: string,
  token: string
): Promise<{ success: boolean; logs?: CronJobLogItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/cron-jobs/${jobId}/logs`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Connection error' };
  }
}

export async function replyCompanyEmail(
  companyId: string,
  mailId: string,
  token: string,
  payload: {
    to_email?: string;
    cc?: string;
    subject: string;
    body: string;
    files?: File[];
  }
): Promise<{
  success: boolean;
  message?: string;
  reply_status?: string;
  inbox_state?: string;
  reply_text?: string;
  attachments_count?: number;
  error?: string;
}> {
  try {
    const formData = new FormData();
    if (payload.to_email) formData.append('to_email', payload.to_email);
    if (payload.cc) formData.append('cc', payload.cc);
    formData.append('subject', payload.subject);
    formData.append('body', payload.body);
    if (payload.files && payload.files.length > 0) {
      payload.files.forEach((file) => {
        formData.append('attachments', file);
      });
    }

    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/reply`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to send reply' };
  }
}

export async function toggleCompanyEmailReadStatus(
  companyId: string,
  mailId: string,
  isRead: boolean,
  token: string
): Promise<{ success: boolean; mail_id?: string; is_read?: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/read`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ is_read: isRead }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update read status' };
  }
}

export async function summarizeCompanyEmail(
  companyId: string,
  mailId: string,
  token: string
): Promise<{ success: boolean; summary?: string; modelUsed?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/summarize`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to summarize email' };
  }
}

export async function draftCompanyEmailReply(
  companyId: string,
  mailId: string,
  token: string,
  payload: {
    tone?: 'professional' | 'friendly' | 'concise' | 'apologetic';
    currentDraft?: string;
  } = {}
): Promise<{
  success: boolean;
  draft?: string;
  tone?: string;
  modelUsed?: string;
  policySources?: string[];
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/draft-reply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to generate AI reply draft' };
  }
}

export interface InboxPresenceViewer {
  userId: string;
  name: string;
  email: string;
  action: 'viewing' | 'replying';
  updatedAt: number;
}

export async function updateEmailPresence(
  companyId: string,
  mailId: string,
  action: 'viewing' | 'replying' | 'leave',
  token: string
): Promise<{ success: boolean; mailId?: string; viewers?: InboxPresenceViewer[] }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/presence`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ action }),
    });
    return await res.json();
  } catch {
    return { success: false };
  }
}

export async function fetchCompanyEmailAttachmentBlob(
  companyId: string,
  mailId: string,
  attachmentId: string,
  token: string,
  download = false
): Promise<{ ok: boolean; blob?: Blob; contentType?: string; error?: string }> {
  try {
    const url = `${API_BASE}/api/companies/${companyId}/emails/${mailId}/attachments/${encodeURIComponent(attachmentId)}${download ? '?download=1' : ''}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      return { ok: false, error: errJson.error || `Failed (${res.status})` };
    }
    const blob = await res.blob();
    return { ok: true, blob, contentType: res.headers.get('content-type') || blob.type };
  } catch (err: any) {
    return { ok: false, error: err.message || 'Failed to load attachment' };
  }
}

export interface CompanyAnalyticsData {
  summary: {
    totalEmails: number;
    resolvedCount: number;
    openCount: number;
    avgFirstResponseMinutes: number;
    overallSlaComplianceRate: number;
    aiHandledCount: number;
    humanHandledCount: number;
    totalBreached: number;
  };
  teamSla: Array<{
    teamId: string;
    teamName: string;
    goalMinutes: number;
    total: number;
    compliant: number;
    atRisk: number;
    breached: number;
    complianceRate: number;
  }>;
  memberResolution: Array<{
    memberId: string;
    name: string;
    email: string;
    role: string;
    assignedTotal: number;
    resolvedCount: number;
    openCount: number;
    resolutionRate: number;
  }>;
  busiestHours: Array<{
    hour: number;
    label: string;
    count: number;
  }>;
}

export async function fetchCompanyAnalytics(
  companyId: string,
  token: string
): Promise<{ success: boolean; analytics?: CompanyAnalyticsData; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/analytics`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load analytics' };
  }
}

export interface AuditLogItem {
  id: string;
  company_id?: string | null;
  user_id?: string | null;
  category: 'webhook' | 'ai_execution' | 'team_action';
  action: string;
  status: 'success' | 'failed' | 'ignored';
  actor_name?: string | null;
  actor_email?: string | null;
  actor_role?: string | null;
  target_id?: string | null;
  summary: string;
  payload?: any;
  error_message?: string | null;
  retryable: boolean;
  retry_count: number;
  last_retried_at?: string | null;
  created_at: string;
}

export async function fetchCompanyAuditLogs(
  companyId: string,
  token: string,
  filters: { category?: string; status?: string; search?: string } = {}
): Promise<{ success: boolean; logs?: AuditLogItem[]; error?: string }> {
  try {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') params.set('category', filters.category);
    if (filters.status && filters.status !== 'all') params.set('status', filters.status);
    if (filters.search?.trim()) params.set('search', filters.search.trim());
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/audit-logs${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load audit logs' };
  }
}

export async function retryCompanyAuditLog(
  companyId: string,
  logId: string,
  token: string
): Promise<{ success: boolean; message?: string; log?: AuditLogItem; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/audit-logs/${logId}/retry`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to retry event' };
  }
}

export async function escalateChatbotHandoff(
  apiKey: string,
  payload: {
    visitor_name: string;
    visitor_email: string;
    subject?: string;
    transcript: Array<{ role: 'user' | 'assistant'; text: string }>;
    reason?: 'visitor_requested' | 'ai_unanswered';
    team_id?: string | null;
    policy_title?: string | null;
  }
): Promise<{
  success: boolean;
  ticketId?: string;
  teamId?: string | null;
  teamName?: string | null;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/chatbot/handoff`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to escalate chat to team inbox' };
  }
}

// ==========================================
// Quick-Reply Templates & One-Click Macros
// ==========================================

export interface ReplyTemplateItem {
  id: string;
  company_id: string;
  created_by?: string | null;
  title: string;
  shortcut?: string | null;
  body: string;
  is_macro: boolean;
  macro_tag?: string | null;
  macro_assign_to?: string | null;
  macro_assign_to_name?: string | null;
  macro_resolve: boolean;
  created_at: string;
  updated_at: string;
}

export async function fetchReplyTemplates(
  companyId: string,
  token: string
): Promise<{ success: boolean; templates?: ReplyTemplateItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/templates`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load templates' };
  }
}

export async function createReplyTemplate(
  companyId: string,
  data: {
    title: string;
    shortcut?: string;
    body: string;
    is_macro?: boolean;
    macro_tag?: string;
    macro_assign_to?: string | null;
    macro_resolve?: boolean;
  },
  token: string
): Promise<{ success: boolean; template?: ReplyTemplateItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/templates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to create template' };
  }
}

export async function updateReplyTemplate(
  companyId: string,
  templateId: string,
  data: {
    title?: string;
    shortcut?: string;
    body?: string;
    is_macro?: boolean;
    macro_tag?: string;
    macro_assign_to?: string | null;
    macro_resolve?: boolean;
  },
  token: string
): Promise<{ success: boolean; template?: ReplyTemplateItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/templates/${templateId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update template' };
  }
}

export async function deleteReplyTemplate(
  companyId: string,
  templateId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/templates/${templateId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete template' };
  }
}

export async function applyEmailMacro(
  companyId: string,
  mailId: string,
  templateId: string,
  token: string
): Promise<{
  success: boolean;
  rendered_body?: string;
  template_title?: string;
  is_macro?: boolean;
  tag?: string | null;
  applied_tag?: string | null;
  assigned_to?: string | null;
  assigned_to_name?: string | null;
  assigned_to_email?: string | null;
  inbox_state?: string;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/emails/${mailId}/apply-macro`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ template_id: templateId }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to apply macro' };
  }
}

// ==========================================
// Visual If-Then Workflow Automation Rules
// ==========================================

export type WorkflowTriggerType = 'email_received' | 'sla_at_risk' | 'sla_breached';

export interface WorkflowCondition {
  field:
    | 'subject'
    | 'body'
    | 'subject_or_body'
    | 'from_email'
    | 'sender_domain'
    | 'to_email'
    | 'tag'
    | 'assigned_status';
  operator: 'contains' | 'not_contains' | 'equals' | 'ends_with' | 'starts_with' | 'is_unassigned';
  value: string;
}

export interface WorkflowAction {
  type: 'route_team' | 'assign_member' | 'apply_tag' | 'set_state';
  value: string;
}

export interface WorkflowRuleItem {
  id: string;
  company_id: string;
  name: string;
  description?: string | null;
  trigger_type: WorkflowTriggerType;
  match_mode: 'all' | 'any';
  conditions: WorkflowCondition[];
  actions: WorkflowAction[];
  is_active: boolean;
  priority: number;
  executions_count: number;
  last_triggered_at?: string | null;
  created_at: string;
  updated_at: string;
}

export async function fetchWorkflowRules(
  companyId: string,
  token: string
): Promise<{ success: boolean; rules?: WorkflowRuleItem[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/rules`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load workflow rules' };
  }
}

export async function createWorkflowRule(
  companyId: string,
  data: {
    name: string;
    description?: string;
    trigger_type: WorkflowTriggerType;
    match_mode: 'all' | 'any';
    conditions: WorkflowCondition[];
    actions: WorkflowAction[];
    is_active?: boolean;
    priority?: number;
  },
  token: string
): Promise<{ success: boolean; rule?: WorkflowRuleItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/rules`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to create workflow rule' };
  }
}

export async function updateWorkflowRule(
  companyId: string,
  ruleId: string,
  data: Partial<{
    name: string;
    description: string;
    trigger_type: WorkflowTriggerType;
    match_mode: 'all' | 'any';
    conditions: WorkflowCondition[];
    actions: WorkflowAction[];
    is_active: boolean;
    priority: number;
  }>,
  token: string
): Promise<{ success: boolean; rule?: WorkflowRuleItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/rules/${ruleId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update workflow rule' };
  }
}

export async function deleteWorkflowRule(
  companyId: string,
  ruleId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/rules/${ruleId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete workflow rule' };
  }
}

export async function runSlaWorkflowRules(
  companyId: string,
  token: string
): Promise<{ success: boolean; checked?: number; escalated?: number; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/rules/run-sla`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to run SLA rules' };
  }
}

export async function testWorkflowRules(
  companyId: string,
  sample: {
    from_email: string;
    subject: string;
    body: string;
    assigned_to?: string | null;
    trigger_type?: WorkflowTriggerType;
  },
  token: string
): Promise<{
  success: boolean;
  matchedCount?: number;
  matchedRules?: Array<{ id: string; name: string; trigger_type: WorkflowTriggerType; actions: WorkflowAction[] }>;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/rules/test`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(sample),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to test workflow rules' };
  }
}

// ==========================================
// Custom Roles & Granular Permissions
// ==========================================

export interface PermissionModuleDef {
  key: string;
  label: string;
  group: string;
  description: string;
}

export interface CustomRoleItem {
  id: string;
  company_id: string;
  name: string;
  slug: string;
  description?: string | null;
  color: string;
  permissions: Record<string, boolean>;
  created_at: string;
  updated_at: string;
}

export interface RolePresetItem {
  name: string;
  color: string;
  description: string;
  permissions: Record<string, boolean>;
}

export async function fetchCustomRoles(
  companyId: string,
  token: string
): Promise<{
  success: boolean;
  roles?: CustomRoleItem[];
  modules?: PermissionModuleDef[];
  presets?: RolePresetItem[];
  defaults?: Record<string, Record<string, boolean>>;
  myPermissions?: Record<string, boolean>;
  myCustomRole?: { id: string; name: string; slug: string; color: string } | null;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/roles`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load custom roles' };
  }
}

export async function createCustomRole(
  companyId: string,
  data: {
    name: string;
    description?: string;
    color?: string;
    permissions: Record<string, boolean>;
  },
  token: string
): Promise<{ success: boolean; role?: CustomRoleItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/roles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to create custom role' };
  }
}

export async function updateCustomRole(
  companyId: string,
  roleId: string,
  data: {
    name?: string;
    description?: string;
    color?: string;
    permissions?: Record<string, boolean>;
  },
  token: string
): Promise<{ success: boolean; role?: CustomRoleItem; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/roles/${roleId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to update custom role' };
  }
}

export async function deleteCustomRole(
  companyId: string,
  roleId: string,
  token: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/roles/${roleId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete custom role' };
  }
}

// ==========================================
// Customer CRM Profile & Interaction Timeline
// ==========================================

export interface CustomerCrmTimelineItem {
  type: 'interaction' | 'note';
  id: string;
  channel: string;
  title: string;
  preview: string;
  tag?: string | null;
  status?: string | null;
  created_at: string;
}

export interface CustomerCrmProfile {
  name: string;
  email: string;
  totalInteractions: number;
  totalNotes: number;
  channels: string[];
  tags: string[];
  firstSeen?: string | null;
  lastSeen?: string | null;
  timeline: CustomerCrmTimelineItem[];
}

export interface RemoteUnipileAccountItem {
  id: string;
  name: string;
  email: string;
  provider: string;
  status: string;
}

export async function fetchRemoteUnipileAccounts(
  companyId: string,
  unipileAccountId: string,
  token: string
): Promise<{ success: boolean; apiVersion?: string; accounts?: RemoteUnipileAccountItem[]; error?: string }> {
  try {
    const res = await fetch(
      `${API_BASE}/api/companies/${companyId}/unipile-accounts/${unipileAccountId}/remote-accounts`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to fetch accounts from Unipile' };
  }
}

export async function fetchCustomerCrmProfile(
  companyId: string,
  params: { email?: string; name?: string },
  token: string
): Promise<{ success: boolean; profile?: CustomerCrmProfile; error?: string }> {
  try {
    const qs = new URLSearchParams();
    if (params.email) qs.set('email', params.email);
    if (params.name) qs.set('name', params.name);
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/customers/profile?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load customer CRM profile' };
  }
}

export interface TeamChatMember {
  id: string;
  name: string;
  email: string;
  role: string;
  online: boolean;
}

export interface TeamChatMessage {
  id: string;
  company_id: string;
  channel_id: string;
  sender_id: string;
  sender_name?: string | null;
  sender_email?: string | null;
  sender_role: string;
  content: string;
  created_at: string;
}

export interface TeamChatChannel {
  id: string;
  company_id: string;
  name: string;
  display_name?: string;
  slug: string;
  type: 'general' | 'team' | 'custom' | 'dm';
  team_id?: string | null;
  dm_user_a?: string | null;
  dm_user_b?: string | null;
  peer?: { id: string; name: string; email?: string; online?: boolean } | null;
  last_message?: { content: string; sender_name?: string | null; created_at: string } | null;
  created_at: string;
}

export async function fetchTeamChatChannels(
  companyId: string,
  token: string
): Promise<{
  success: boolean;
  channels?: TeamChatChannel[];
  members?: TeamChatMember[];
  onlineUserIds?: string[];
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/chat/channels`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load team chat channels' };
  }
}

export async function createTeamChatChannel(
  companyId: string,
  payload: { type?: 'custom' | 'dm'; name?: string; targetUserId?: string; targetName?: string },
  token: string
): Promise<{ success: boolean; channel?: TeamChatChannel; existing?: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/chat/channels`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to create channel' };
  }
}

export async function fetchTeamChatMessages(
  companyId: string,
  channelId: string,
  token: string,
  limit = 100
): Promise<{ success: boolean; messages?: TeamChatMessage[]; channel?: TeamChatChannel; error?: string }> {
  try {
    const res = await fetch(
      `${API_BASE}/api/companies/${companyId}/chat/channels/${channelId}/messages?limit=${limit}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to load messages' };
  }
}

export async function sendTeamChatMessage(
  companyId: string,
  channelId: string,
  content: string,
  token: string
): Promise<{ success: boolean; message?: TeamChatMessage; error?: string }> {
  try {
    const res = await fetch(
      `${API_BASE}/api/companies/${companyId}/chat/channels/${channelId}/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      }
    );
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to send message' };
  }
}

export async function sendTeamChatTyping(
  companyId: string,
  channelId: string,
  token: string
): Promise<void> {
  try {
    await fetch(`${API_BASE}/api/companies/${companyId}/chat/channels/${channelId}/typing`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Non-critical typing indicator
  }
}

export async function deleteTeamChatChannel(
  companyId: string,
  channelId: string,
  token: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/companies/${companyId}/chat/channels/${channelId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message || 'Failed to delete channel' };
  }
}
