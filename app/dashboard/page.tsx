'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { toast } from '../../components/Toast';
import TeamChatPanel from '../../components/TeamChatPanel';
import { useAppDispatch, useAppSelector, useAppStore } from '../../lib/store/hooks';
import {
  setUser as setReduxUser,
  setToken as setReduxToken,
  logout as reduxLogout,
} from '../../lib/store/slices/authSlice';
import {
  setCompaniesList as setReduxCompaniesList,
  setActiveCompany as setReduxActiveCompany,
  setPolicies as setReduxPolicies,
  setCompanyMembers as setReduxCompanyMembers,
  setCompanyTeams as setReduxCompanyTeams,
  setConnectedEmails as setReduxConnectedEmails,
  setUnipileAccounts as setReduxUnipileAccounts,
  setCompanyMails as setReduxCompanyMails,
  selectCurrentCompanyRole,
  selectCanManageCompany,
  selectMyAssignedTeams,
} from '../../lib/store/slices/companySlice';
import {
  setCampaigns as setReduxCampaigns,
  setAiModels as setReduxAiModels,
} from '../../lib/store/slices/automationSlice';
import {
  AuthStorage,
  logoutUserApi,
  checkBackendHealth,
  getProfile,
  fetchApiKeys,
  saveApiKey,
  updateApiKey,
  deleteApiKey,
  generateAI,
  updateProfile,
  changePassword,
  getMyCompany,
  createCompany,
  updateCompany,
  deleteCompany,
  uploadCompanyPolicy,
  getCompanyPolicies,
  getCompanyPolicyContent,
  deleteCompanyPolicy,
  regenerateCompanyApiKey,
  fetchChatbotKeys,
  createChatbotKey,
  deleteChatbotKey,
  queryChatbot,
  escalateChatbotHandoff,
  getUnipileSettings,
  saveUnipileSettings,
  saveEmailPrompt,
  fetchInboundEmails,
  fetchInboundEmailById,
  simulateInboundEmail,
  fetchBillingStatus,
  fetchPaymentHistory,
  createCheckoutSession,
  createCustomerPortal,
  simulatePaymentSuccess,
  adjustTrialPeriod,
  clearPaymentHistory,
  fetchAiModels,
  createAiModel,
  updateAiModel,
  deleteAiModel,
  testAiModel,
  fetchCampaigns,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  simulateCampaignTrigger,
  fetchCampaignLogs,
  fetchCompanyMembers,
  addCompanyMember,
  updateCompanyMember,
  deleteCompanyMember,
  fetchCompanyTeams,
  fetchCompanyEmails,
  fetchCompanyEmailById,
  syncCompanyEmailsFromUnipile,
  addCompanyEmailNote,
  assignCompanyEmail,
  createCompanyTeam,
  updateCompanyTeam,
  deleteCompanyTeam,
  assignTeamMembers,
  removeTeamMember,
  assignTeamEmails,
  removeTeamEmail,
  fetchConnectedEmails,
  addConnectedEmail,
  updateConnectedEmail,
  deleteConnectedEmail,
  fetchUnipileAccounts,
  addUnipileAccount,
  updateUnipileAccount,
  testUnipileAccount,
  deleteUnipileAccount,
  CompanyMemberItem,
  TeamItem,
  CompanyMailItem,
  EmailNoteItem,
  ConnectedEmailItem,
  UnipileAccountItem,
  AiModelItem,
  EmailCampaignItem,
  CampaignEmailLogItem,
  BillingPlanItem,
  UserSubscription,
  PaymentItem,
  BillingStatusResponse,
  User,
  Company,
  CompanyPolicy,
  ChatbotApiKeyItem,
  UnipileSettings,
  InboundEmailItem,
  ApiKeyItem,
  API_BASE,
  fetchHealthOverview,
  runHealthCheckNow,
  checkSingleModelHealth,
  fetchUserNotifications,
  markNotificationsAsRead,
  sendTestNotificationApi,
  fetchCronJobs,
  createCronJob,
  updateCronJob,
  deleteCronJob,
  runCronJobNow,
  fetchCronJobLogs,
  replyCompanyEmail,
  toggleCompanyEmailReadStatus,
  summarizeCompanyEmail,
  draftCompanyEmailReply,
  updateEmailPresence,
  fetchCompanyEmailAttachmentBlob,
  fetchCompanyAnalytics,
  fetchCompanyAuditLogs,
  retryCompanyAuditLog,
  fetchReplyTemplates,
  createReplyTemplate,
  updateReplyTemplate,
  deleteReplyTemplate,
  applyEmailMacro,
  ReplyTemplateItem,
  fetchWorkflowRules,
  createWorkflowRule,
  updateWorkflowRule,
  deleteWorkflowRule,
  runSlaWorkflowRules,
  testWorkflowRules,
  WorkflowRuleItem,
  WorkflowCondition,
  WorkflowAction,
  WorkflowTriggerType,
  fetchCustomRoles,
  createCustomRole,
  updateCustomRole,
  deleteCustomRole,
  CustomRoleItem,
  PermissionModuleDef,
  RolePresetItem,
  fetchCustomerCrmProfile,
  CustomerCrmProfile,
  fetchRemoteUnipileAccounts,
  RemoteUnipileAccountItem,
  InboxPresenceViewer,
  CompanyAnalyticsData,
  EmailAttachmentItem,
  AuditLogItem,
  HealthOverviewData,
  ModelHealthItem,
  HealthLogItem,
  UserNotificationItem,
  CronJobItem,
  CronJobLogItem,
} from '../../lib/api';

import {
  isNotificationSupported,
  getNotificationPermission,
  requestNotificationPermission,
  showPushNotification,
  NotificationPermissionState,
} from '../../lib/pushNotification';

// ============================================================================
// Fixed-Size SVG Icons (Strict 16x16 / 18x18 - Cannot Stretch)
// ============================================================================

function IconOverview({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  );
}

function IconBuilding({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  );
}

function IconMail({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function IconSparkles({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}

function IconKey({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
  );
}

function IconSettings({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </svg>
  );
}

function IconUploadCloud({ className = '' }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 18, height: 18, minWidth: 18, minHeight: 18 }}
    >
      <path d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
    </svg>
  );
}

function IconFileText({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}

function IconTrash({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  );
}

function IconEdit({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
  );
}

function IconEye({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconEyeOff({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

function IconCopy({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
  );
}

function IconCheck({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

function IconMessageSquare({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IconChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
}

function IconPlus({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function IconSearch({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function IconRefresh({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 21h5v-5" />
    </svg>
  );
}

function IconMailOpen({ className = '' }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 15, height: 15, minWidth: 15, minHeight: 15 }}
    >
      <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
      <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
    </svg>
  );
}

function IconCreditCard({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function IconLock({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function IconExternalLink({ className = '' }: { className?: string }) {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 13, height: 13, minWidth: 13, minHeight: 13 }}
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function IconCode({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 14, height: 14, minWidth: 14, minHeight: 14 }}
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function IconCpu({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2M9 2v2M20 15h2M20 9h2M9 20v2M15 20v2M2 9h2M2 15h2" />
    </svg>
  );
}

function IconActivity({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

function IconBell({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function IconAlertTriangle({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function IconUsers({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconLayers({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      style={{ width: 16, height: 16, minWidth: 16, minHeight: 16 }}
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

type NavSection = 'overview' | 'organization' | 'company' | 'members' | 'teams' | 'connected-emails' | 'inbox' | 'teamchat' | 'chatbot' | 'email' | 'cron-jobs' | 'rules' | 'audit-logs' | 'models' | 'health' | 'apikeys' | 'billing' | 'settings';

const VALID_NAV_SECTIONS: NavSection[] = [
  'overview',
  'organization',
  'company',
  'members',
  'teams',
  'connected-emails',
  'inbox',
  'teamchat',
  'chatbot',
  'email',
  'cron-jobs',
  'rules',
  'audit-logs',
  'models',
  'health',
  'apikeys',
  'billing',
  'settings',
];
const DASHBOARD_ACTIVE_TAB_KEY = 'dashboard_active_tab';
const DASHBOARD_ORG_TAB_KEY = 'dashboard_org_active_tab';
const DASHBOARD_INBOX_TEAM_KEY = 'dashboard_inbox_team_id';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const store = useAppStore();

  // Core Redux state (Single Source of Truth — access token lives in Redux memory only)
  const user = useAppSelector((s) => s.auth.user);
  const token = useAppSelector((s) => s.auth.token);
  const authInitialized = useAppSelector((s) => s.auth.initialized);
  const setUser = (val: React.SetStateAction<User | null>) => {
    const next = typeof val === 'function' ? val(store.getState().auth.user) : val;
    dispatch(setReduxUser(next));
  };
  const setToken = (val: React.SetStateAction<string | null>) => {
    const next = typeof val === 'function' ? val(store.getState().auth.token) : val;
    dispatch(setReduxToken(next));
  };
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('autoflow_theme');
      const initial: 'dark' | 'light' = saved === 'light' ? 'light' : 'dark';
      setTheme(initial);
      document.documentElement.setAttribute('data-theme', initial);
    } catch {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('autoflow_theme', next);
    } catch {
      // ignore storage errors
    }
    document.documentElement.setAttribute('data-theme', next);
  };
  const [currentSection, setCurrentSectionState] = useState<NavSection>('overview');
  const [orgActiveTab, setOrgActiveTabState] = useState<'company' | 'members' | 'teams' | 'roles'>(() => {
    if (typeof window === 'undefined') return 'company';
    try {
      const saved = localStorage.getItem(DASHBOARD_ORG_TAB_KEY);
      if (saved === 'company' || saved === 'members' || saved === 'teams' || saved === 'roles') return saved;
    } catch {
      // ignore storage errors
    }
    return 'company';
  });
  const [connectedEmailsSubTab, setConnectedEmailsSubTabState] = useState<'mailboxes' | 'campaigns'>(() => {
    if (typeof window === 'undefined') return 'mailboxes';
    try {
      const saved = localStorage.getItem('dashboard_connected_emails_tab');
      if (saved === 'mailboxes' || saved === 'campaigns') return saved;
    } catch {
      // ignore storage errors
    }
    return 'mailboxes';
  });
  const setConnectedEmailsSubTab = (tab: 'mailboxes' | 'campaigns') => {
    setConnectedEmailsSubTabState(tab);
    try {
      localStorage.setItem('dashboard_connected_emails_tab', tab);
    } catch {
      // ignore storage errors
    }
  };
  const setOrgActiveTab = (tab: 'company' | 'members' | 'teams' | 'roles') => {
    setOrgActiveTabState(tab);
    try {
      localStorage.setItem(DASHBOARD_ORG_TAB_KEY, tab);
    } catch {
      // ignore storage errors
    }
  };
  const setCurrentSection = (val: React.SetStateAction<NavSection>) => {
    setCurrentSectionState((prev) => {
      const next = typeof val === 'function' ? val(prev) : val;
      try {
        localStorage.setItem(DASHBOARD_ACTIVE_TAB_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [health, setHealth] = useState<{ status: string; database?: any } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Multi-Company Redux state
  const companiesList = useAppSelector((s) => s.company.companiesList);
  const company = useAppSelector((s) => s.company.activeCompany);
  const policies = useAppSelector((s) => s.company.policies);
  const setCompaniesList = (val: React.SetStateAction<Company[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.companiesList) : val;
    dispatch(setReduxCompaniesList(next));
  };
  const setCompany = (val: React.SetStateAction<Company | null>) => {
    const next = typeof val === 'function' ? val(store.getState().company.activeCompany) : val;
    dispatch(setReduxActiveCompany(next));
  };
  const setPolicies = (val: React.SetStateAction<CompanyPolicy[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.policies) : val;
    dispatch(setReduxPolicies(next));
  };
  const [isCreatingNewCompany, setIsCreatingNewCompany] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [switchingCompanyName, setSwitchingCompanyName] = useState<string | null>(null);
  const [chatbotCompanyDropdownOpen, setChatbotCompanyDropdownOpen] = useState(false);
  const [pineconeConfigured, setPineconeConfigured] = useState(false);
  const [companyLoading, setCompanyLoading] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null);
  const [deletingCompany, setDeletingCompany] = useState(false);
  const [companyForm, setCompanyForm] = useState({ name: '', industry: '', website: '', description: '' });
  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [companyFeedback, setCompanyFeedback] = useState<{ text: string; error?: boolean } | null>(null);

  // Members & Teams (RBAC) Redux state
  const companyMembers = useAppSelector((s) => s.company.members);
  const setCompanyMembers = (val: React.SetStateAction<CompanyMemberItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.members) : val;
    dispatch(setReduxCompanyMembers(next));
  };
  const [loadingMembers, setLoadingMembers] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [editingMember, setEditingMember] = useState<CompanyMemberItem | null>(null);
  const [memberForm, setMemberForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'employee' as 'admin' | 'employee',
    custom_role_id: '',
  });
  const [customRoles, setCustomRoles] = useState<CustomRoleItem[]>([]);
  const [permissionModules, setPermissionModules] = useState<PermissionModuleDef[]>([]);
  const [rolePresets, setRolePresets] = useState<RolePresetItem[]>([]);
  const [loadingCustomRoles, setLoadingCustomRoles] = useState(false);
  const [showCustomRoleModal, setShowCustomRoleModal] = useState(false);
  const [editingCustomRole, setEditingCustomRole] = useState<CustomRoleItem | null>(null);
  const [savingCustomRole, setSavingCustomRole] = useState(false);
  const [customRoleForm, setCustomRoleForm] = useState<{
    name: string;
    description: string;
    color: string;
    permissions: Record<string, boolean>;
  }>({
    name: '',
    description: '',
    color: 'indigo',
    permissions: { overview: true, inbox: true },
  });
  const [showMemberPassword, setShowMemberPassword] = useState(false);
  const [savingMember, setSavingMember] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<CompanyMemberItem | null>(null);
  const [deletingMember, setDeletingMember] = useState(false);
  const [updatingMemberId, setUpdatingMemberId] = useState<string | null>(null);

  const companyTeams = useAppSelector((s) => s.company.teams);
  const setCompanyTeams = (val: React.SetStateAction<TeamItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.teams) : val;
    dispatch(setReduxCompanyTeams(next));
  };
  const [loadingTeams, setLoadingTeams] = useState(false);
  const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);
  const [editingTeam, setEditingTeam] = useState<TeamItem | null>(null);
  const [teamForm, setTeamForm] = useState({ name: '', description: '', reply_goal_minutes: '' });
  const [savingTeam, setSavingTeam] = useState(false);
  const [teamToDelete, setTeamToDelete] = useState<TeamItem | null>(null);
  const [deletingTeam, setDeletingTeam] = useState(false);
  const [teamForAssignment, setTeamForAssignment] = useState<TeamItem | null>(null);
  const [selectedMemberIdsForTeam, setSelectedMemberIdsForTeam] = useState<string[]>([]);
  const [assigningMembers, setAssigningMembers] = useState(false);
  const [teamForEmailAssignment, setTeamForEmailAssignment] = useState<TeamItem | null>(null);
  const [selectedEmailIdsForTeam, setSelectedEmailIdsForTeam] = useState<string[]>([]);
  const [assigningTeamEmails, setAssigningTeamEmails] = useState(false);

  // Company Incoming Mails (Unified Team Inbox for all team members)
  const companyMails = useAppSelector((s) => s.company.companyMails);
  const setCompanyMails = (val: React.SetStateAction<CompanyMailItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.companyMails) : val;
    dispatch(setReduxCompanyMails(next));
  };
  const [loadingCompanyMails, setLoadingCompanyMails] = useState(false);
  const [selectedCompanyMail, setSelectedCompanyMail] = useState<CompanyMailItem | null>(null);
  const [loadingCompanyMailDetail, setLoadingCompanyMailDetail] = useState(false);
  const [companyMailSource, setCompanyMailSource] = useState<'unipile_live' | 'redis_cache' | 'database' | null>(null);
  const [selectedInboxTeamId, setSelectedInboxTeamIdState] = useState<string>('all');
  const setSelectedInboxTeamId = (val: React.SetStateAction<string>) => {
    setSelectedInboxTeamIdState((prev) => {
      const next = typeof val === 'function' ? val(prev) : val;
      try {
        localStorage.setItem(DASHBOARD_INBOX_TEAM_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [inboxStatusFilter, setInboxStatusFilter] = useState<'all' | 'unread' | 'needs_reply' | 'at_risk' | 'breached' | 'done'>('all');
  const [inboxChannelFilter, setInboxChannelFilter] = useState<'all' | 'email' | 'whatsapp' | 'linkedin'>('all');
  const [crmSidebarOpen, setCrmSidebarOpen] = useState(true);
  const [crmProfile, setCrmProfile] = useState<CustomerCrmProfile | null>(null);
  const [loadingCrmProfile, setLoadingCrmProfile] = useState(false);
  const [teamChatUnread, setTeamChatUnread] = useState(0);
  const [teamChatEvent, setTeamChatEvent] = useState<{
    seq: number;
    type: 'message' | 'typing' | 'channel_created' | 'channel_deleted';
    payload: any;
  } | null>(null);
  const teamChatSeqRef = useRef(0);
  const currentSectionRef = useRef<NavSection>('overview');
  const currentUserIdRef = useRef<string | undefined>(undefined);
  const [myPermissions, setMyPermissions] = useState<Record<string, boolean> | null>(null);
  const [inboxBucketFilter, setInboxBucketFilter] = useState<'all' | 'unassigned' | 'assigned' | 'waiting' | 'resolved'>('all');
  const [assigningMail, setAssigningMail] = useState(false);
  const [assignDropdownOpen, setAssignDropdownOpen] = useState(false);
  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
  const [selectedMailNotes, setSelectedMailNotes] = useState<EmailNoteItem[]>([]);
  const [noteComposerMode, setNoteComposerMode] = useState<'note' | 'comment' | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [savingMailNote, setSavingMailNote] = useState(false);
  const [replyComposerOpen, setReplyComposerOpen] = useState(false);
  const [replyToInput, setReplyToInput] = useState('');
  const [replyCcInput, setReplyCcInput] = useState('');
  const [replySubjectInput, setReplySubjectInput] = useState('');
  const [replyBodyInput, setReplyBodyInput] = useState('');
  const [replyAttachments, setReplyAttachments] = useState<File[]>([]);
  const [sendingMailReply, setSendingMailReply] = useState(false);
  const replyFileInputRef = useRef<HTMLInputElement | null>(null);
  const [replyTemplates, setReplyTemplates] = useState<ReplyTemplateItem[]>([]);
  const [loadingReplyTemplates, setLoadingReplyTemplates] = useState(false);
  const [templatesDropdownOpen, setTemplatesDropdownOpen] = useState(false);
  const [showTemplatesModal, setShowTemplatesModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<ReplyTemplateItem | null>(null);
  const [templateForm, setTemplateForm] = useState({
    title: '',
    shortcut: '',
    body: '',
    is_macro: false,
    macro_tag: '',
    macro_assign_to: '',
    macro_resolve: true,
  });
  const [savingTemplate, setSavingTemplate] = useState(false);
  const [applyingMacroId, setApplyingMacroId] = useState<string | null>(null);
  const templateBodyRef = useRef<HTMLTextAreaElement | null>(null);

  // Visual If-Then Workflow Rule Builder state (Owner-only)
  const [workflowRules, setWorkflowRules] = useState<WorkflowRuleItem[]>([]);
  const [loadingWorkflowRules, setLoadingWorkflowRules] = useState(false);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [editingRule, setEditingRule] = useState<WorkflowRuleItem | null>(null);
  const [savingRule, setSavingRule] = useState(false);
  const [runningSlaRules, setRunningSlaRules] = useState(false);
  const [ruleForm, setRuleForm] = useState<{
    name: string;
    description: string;
    trigger_type: WorkflowTriggerType;
    match_mode: 'all' | 'any';
    conditions: WorkflowCondition[];
    actions: WorkflowAction[];
    is_active: boolean;
    priority: number;
  }>({
    name: '',
    description: '',
    trigger_type: 'email_received',
    match_mode: 'all',
    conditions: [{ field: 'subject_or_body', operator: 'contains', value: '' }],
    actions: [{ type: 'apply_tag', value: '' }],
    is_active: true,
    priority: 100,
  });
  const [ruleSimForm, setRuleSimForm] = useState({
    from_email: 'ceo@vipclient.com',
    subject: 'Urgent refund request for invoice #1042',
    body: 'Please process a refund for our last invoice as soon as possible.',
    trigger_type: 'email_received' as WorkflowTriggerType,
  });
  const [testingRules, setTestingRules] = useState(false);
  const [ruleSimResult, setRuleSimResult] = useState<{
    matchedCount: number;
    matchedRules: Array<{ id: string; name: string; trigger_type: WorkflowTriggerType; actions: WorkflowAction[] }>;
  } | null>(null);
  const [mailSummaries, setMailSummaries] = useState<Record<string, { text: string; modelUsed?: string }>>({});
  const [hiddenSummaryIds, setHiddenSummaryIds] = useState<Record<string, boolean>>({});
  const [summarizingMailId, setSummarizingMailId] = useState<string | null>(null);
  const [speakingMailId, setSpeakingMailId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [mailDrafts, setMailDrafts] = useState<
    Record<string, { draft: string; tone: string; modelUsed?: string; policySources?: string[] }>
  >({});
  const [hiddenDraftIds, setHiddenDraftIds] = useState<Record<string, boolean>>({});
  const [draftingMailId, setDraftingMailId] = useState<string | null>(null);
  const [draftTone, setDraftTone] = useState<'professional' | 'friendly' | 'concise' | 'apologetic'>('professional');
  const [sseConnected, setSseConnected] = useState(false);
  const [mailPresenceMap, setMailPresenceMap] = useState<Record<string, InboxPresenceViewer[]>>({});
  const selectedCompanyMailIdRef = useRef<string | null>(null);
  const [analyticsData, setAnalyticsData] = useState<CompanyAnalyticsData | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [expandedThreadMsgIds, setExpandedThreadMsgIds] = useState<Record<string, boolean>>({});
  const [attachmentPreview, setAttachmentPreview] = useState<{
    name: string;
    contentType: string;
    url: string;
  } | null>(null);
  const [loadingAttachmentKey, setLoadingAttachmentKey] = useState<string | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [loadingAuditLogs, setLoadingAuditLogs] = useState(false);
  const [auditCategoryFilter, setAuditCategoryFilter] = useState<'all' | 'webhook' | 'ai_execution' | 'team_action'>('all');
  const [auditStatusFilter, setAuditStatusFilter] = useState<'all' | 'success' | 'failed' | 'ignored'>('all');
  const [auditSearchQuery, setAuditSearchQuery] = useState('');
  const [selectedAuditLogPayload, setSelectedAuditLogPayload] = useState<AuditLogItem | null>(null);
  const [retryingAuditLogId, setRetryingAuditLogId] = useState<string | null>(null);
  const [syncingUnipileEmails, setSyncingUnipileEmails] = useState(false);
  const [mailSearchQuery, setMailSearchQuery] = useState('');

  // Policy upload state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [policyTitle, setPolicyTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [policyUploading, setPolicyUploading] = useState(false);
  const [policyFeedback, setPolicyFeedback] = useState<{ text: string; error?: boolean } | null>(null);
  const [policyToDelete, setPolicyToDelete] = useState<CompanyPolicy | null>(null);
  const [deletingPolicy, setDeletingPolicy] = useState(false);

  // Website Chatbot state
  const [copiedCompanyKey, setCopiedCompanyKey] = useState(false);
  const [copiedEmbedScript, setCopiedEmbedScript] = useState(false);
  const [regeneratingKey, setRegeneratingKey] = useState(false);
  const [chatbotKeys, setChatbotKeys] = useState<ChatbotApiKeyItem[]>([]);
  const [newChatbotKeyName, setNewChatbotKeyName] = useState('');
  const [creatingChatbotKey, setCreatingChatbotKey] = useState(false);
  const [chatbotKeyFeedback, setChatbotKeyFeedback] = useState<{ text: string; error?: boolean } | null>(null);
  const [selectedEmbedKey, setSelectedEmbedKey] = useState<string>('');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string; sources?: any[]; needsHandoff?: boolean }>>([
    {
      role: 'assistant',
      text: 'Hello! I am your AI company assistant. I read your uploaded policy documents from Pinecone and answer customer queries based on them. Ask me anything!',
    },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [showChatHandoffModal, setShowChatHandoffModal] = useState(false);
  const [chatHandoffForm, setChatHandoffForm] = useState({
    visitor_name: '',
    visitor_email: '',
    subject: '',
    team_id: '',
  });
  const [chatHandoffReason, setChatHandoffReason] = useState<'visitor_requested' | 'ai_unanswered'>('visitor_requested');
  const [escalatingChat, setEscalatingChat] = useState(false);
  const [chatbotKeyToDelete, setChatbotKeyToDelete] = useState<{ id: string; name: string } | null>(null);
  const [deletingChatbotKey, setDeletingChatbotKey] = useState(false);
  const [showRegenKeyModal, setShowRegenKeyModal] = useState(false);

  // Per-policy Embed and Chatbot states
  const [selectedChatbotPolicyId, setSelectedChatbotPolicyId] = useState<string>('all');
  const [selectedTesterPolicyId, setSelectedTesterPolicyId] = useState<string>('all');
  const [policyContent, setPolicyContent] = useState<string | null>(null);
  const [loadingPolicyContent, setLoadingPolicyContent] = useState(false);
  const [copiedPolicyContent, setCopiedPolicyContent] = useState(false);
  const [policyForEmbedModal, setPolicyForEmbedModal] = useState<CompanyPolicy | null>(null);
  const [copiedPolicyEmbedCode, setCopiedPolicyEmbedCode] = useState(false);
  const [copiedPolicyChatLink, setCopiedPolicyChatLink] = useState(false);
  const [copiedDirectChatLink, setCopiedDirectChatLink] = useState(false);

  // AI Models Redux state (Multi-Provider: Gemini, OpenAI, Claude, Groq, DeepSeek)
  const aiModels = useAppSelector((s) => s.automation.aiModels);
  const setAiModels = (val: React.SetStateAction<AiModelItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().automation.aiModels) : val;
    dispatch(setReduxAiModels(next));
  };
  const [loadingAiModels, setLoadingAiModels] = useState(true);
  const [showAiModelModal, setShowAiModelModal] = useState(false);
  const [editingAiModel, setEditingAiModel] = useState<AiModelItem | null>(null);
  const [aiModelForm, setAiModelForm] = useState({
    name: '',
    provider: 'gemini',
    api_key: '',
    base_url: '',
    temperature: 0.7,
  });
  const [savingAiModel, setSavingAiModel] = useState(false);
  const [testingModelId, setTestingModelId] = useState<string | null>(null);
  const [modelTestResult, setModelTestResult] = useState<{ id: string; reply?: string; durationMs?: number; error?: string } | null>(null);
  const [modelToDelete, setModelToDelete] = useState<{ id: string; name: string } | null>(null);
  const [deletingModel, setDeletingModel] = useState(false);

  // Email Campaigns Redux state (Unipile Webhook & Prompt Automation)
  const campaigns = useAppSelector((s) => s.automation.campaigns);
  const setCampaigns = (val: React.SetStateAction<EmailCampaignItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().automation.campaigns) : val;
    dispatch(setReduxCampaigns(next));
  };
  const [loadingCampaigns, setLoadingCampaigns] = useState(false);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<EmailCampaignItem | null>(null);
  const [campaignToDelete, setCampaignToDelete] = useState<{ id: string; name: string } | null>(null);

  // Health & Push Notification state
  const [healthData, setHealthData] = useState<HealthOverviewData | null>(null);
  const [loadingHealth, setLoadingHealth] = useState(true);
  const [checkingAllModels, setCheckingAllModels] = useState(false);
  const [checkingModelId, setCheckingModelId] = useState<string | null>(null);
  const [notificationsList, setNotificationsList] = useState<UserNotificationItem[]>([]);
  const [pushPermission, setPushPermission] = useState<NotificationPermissionState>('default');
  const [testingPush, setTestingPush] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);
  const seenNotificationIdsRef = useRef<Set<string>>(new Set());
  const [deletingCampaign, setDeletingCampaign] = useState(false);
  const [campaignForm, setCampaignForm] = useState({
    name: '',
    description: '',
    company_id: '',
    team_id: '',
    connected_email_id: '',
    unipile_api_key: '',
    unipile_account_id: '',
    unipile_dsn: '',
    ai_model_id: '',
    ai_prompt: '',
    status: 'active',
  });

  // Connected Emails & Unipile Accounts (Per-Company) Redux state
  const connectedEmails = useAppSelector((s) => s.company.connectedEmails);
  const setConnectedEmails = (val: React.SetStateAction<ConnectedEmailItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.connectedEmails) : val;
    dispatch(setReduxConnectedEmails(next));
  };
  const [loadingConnectedEmails, setLoadingConnectedEmails] = useState(false);
  const [showAddConnectedEmailModal, setShowAddConnectedEmailModal] = useState(false);
  const [editingConnectedEmail, setEditingConnectedEmail] = useState<ConnectedEmailItem | null>(null);
  const [remoteUnipileAccounts, setRemoteUnipileAccounts] = useState<RemoteUnipileAccountItem[]>([]);
  const [loadingRemoteAccounts, setLoadingRemoteAccounts] = useState(false);
  const [remoteAccountsError, setRemoteAccountsError] = useState<string | null>(null);
  const [showImportUnipileModal, setShowImportUnipileModal] = useState(false);
  const [importSourceAccount, setImportSourceAccount] = useState<UnipileAccountItem | null>(null);
  const [importAccountsList, setImportAccountsList] = useState<RemoteUnipileAccountItem[]>([]);
  const [loadingImportAccounts, setLoadingImportAccounts] = useState(false);
  const [importAccountsError, setImportAccountsError] = useState<string | null>(null);
  const [selectedImportAccountIds, setSelectedImportAccountIds] = useState<string[]>([]);
  const [importingAccounts, setImportingAccounts] = useState(false);
  const [connectedEmailForm, setConnectedEmailForm] = useState({
    label: '',
    email_address: '',
    unipile_account_ref_id: '',
    unipile_account_id: '',
    team_ids: [] as string[],
  });
  const [savingConnectedEmail, setSavingConnectedEmail] = useState(false);
  const [connectedEmailToDelete, setConnectedEmailToDelete] = useState<ConnectedEmailItem | null>(null);
  const [deletingConnectedEmail, setDeletingConnectedEmail] = useState(false);

  const unipileAccounts = useAppSelector((s) => s.company.unipileAccounts);
  const setUnipileAccounts = (val: React.SetStateAction<UnipileAccountItem[]>) => {
    const next = typeof val === 'function' ? val(store.getState().company.unipileAccounts) : val;
    dispatch(setReduxUnipileAccounts(next));
  };
  const [loadingUnipileAccounts, setLoadingUnipileAccounts] = useState(false);
  const [showAddUnipileAccountModal, setShowAddUnipileAccountModal] = useState(false);
  const [editingUnipileAccount, setEditingUnipileAccount] = useState<UnipileAccountItem | null>(null);
  const [unipileAccountForm, setUnipileAccountForm] = useState({
    account_name: '',
    unipile_account_id: '',
    unipile_dsn: 'https://api.unipile.com',
    unipile_api_key: '',
  });
  const [showUnipileAccountKey, setShowUnipileAccountKey] = useState(false);
  const [savingUnipileAccount, setSavingUnipileAccount] = useState(false);
  const [testingUnipileAccountId, setTestingUnipileAccountId] = useState<string | null>(null);
  const [unipileAccountToDelete, setUnipileAccountToDelete] = useState<UnipileAccountItem | null>(null);
  const [deleteUnipileConfirmText, setDeleteUnipileConfirmText] = useState('');
  const [deletingUnipileAccount, setDeletingUnipileAccount] = useState(false);
  const [savingCampaign, setSavingCampaign] = useState(false);
  const [copiedCampaignWebhookId, setCopiedCampaignWebhookId] = useState<string | null>(null);
  const [showSimulateModal, setShowSimulateModal] = useState(false);
  const [simulatingCampaignId, setSimulatingCampaignId] = useState<string | null>(null);
  const [simulateForm, setSimulateForm] = useState({
    from_email: 'alex@enterprise-client.com',
    from_name: 'Alex Johnson',
    subject: 'Questions regarding response time and pricing',
    body: 'Hello, We are evaluating your automation solution. Could you share your enterprise pricing and SLA terms?',
  });
  const [simulatingRun, setSimulatingRun] = useState(false);
  const [simulateResult, setSimulateResult] = useState<{ reply: string; durationMs: number; modelUsed: string } | null>(null);
  const [selectedCampaignForLogs, setSelectedCampaignForLogs] = useState<EmailCampaignItem | null>(null);
  const [campaignLogs, setCampaignLogs] = useState<CampaignEmailLogItem[]>([]);
  const [loadingCampaignLogs, setLoadingCampaignLogs] = useState(false);
  const [showLogsModal, setShowLogsModal] = useState(false);

  // Owner AI Cron Jobs & Scheduler state
  const [cronJobs, setCronJobs] = useState<CronJobItem[]>([]);
  const [loadingCronJobs, setLoadingCronJobs] = useState(false);
  const [showCronJobModal, setShowCronJobModal] = useState(false);
  const [editingCronJob, setEditingCronJob] = useState<CronJobItem | null>(null);
  const [savingCronJob, setSavingCronJob] = useState(false);
  const [runningCronJobId, setRunningCronJobId] = useState<string | null>(null);
  const [cronJobToDelete, setCronJobToDelete] = useState<CronJobItem | null>(null);
  const [deletingCronJob, setDeletingCronJob] = useState(false);
  const [selectedCronJobForLogs, setSelectedCronJobForLogs] = useState<CronJobItem | null>(null);
  const [cronJobLogs, setCronJobLogs] = useState<CronJobLogItem[]>([]);
  const [loadingCronJobLogs, setLoadingCronJobLogs] = useState(false);
  const [showCronLogsModal, setShowCronLogsModal] = useState(false);
  const [cronJobForm, setCronJobForm] = useState({
    name: '',
    description: '',
    schedule_type: 'cron' as 'cron' | 'interval' | 'once',
    cron_expression: '0 9 * * *',
    interval_minutes: 60,
    run_at: '',
    timezone: 'UTC',
    action_type: 'email_report' as 'email_report' | 'email_message' | 'user_notification',
    target_type: 'owner' as 'owner' | 'member' | 'custom_email',
    target_user_id: '',
    target_email: '',
    target_name: '',
    connected_email_id: '',
    subject: '',
    message_template: '',
    data_scope: 'all' as 'all' | 'inbox' | 'campaigns' | 'teams' | 'none',
    ai_enabled: true,
    ai_model_id: '',
    ai_prompt: '',
    status: 'active' as 'active' | 'paused',
  });

  // Email / Unipile state
  const [unipileSettings, setUnipileSettings] = useState<UnipileSettings | null>(null);
  const [unipileApiKey, setUnipileApiKey] = useState('');
  const [unipileWebhookUrl, setUnipileWebhookUrl] = useState('');
  const [unipileAccountId, setUnipileAccountId] = useState('');
  const [unipileAiPrompt, setUnipileAiPrompt] = useState('');
  const [unipileSaving, setUnipileSaving] = useState(false);
  const [savingPrompt, setSavingPrompt] = useState(false);
  const [unipileFeedback, setUnipileFeedback] = useState<{ text: string; error?: boolean } | null>(null);
  const [promptFeedback, setPromptFeedback] = useState<{ text: string; error?: boolean } | null>(null);
  const [copiedWebhook, setCopiedWebhook] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [inboundEmails, setInboundEmails] = useState<InboundEmailItem[]>([]);

  // Email Dashboard & Viewer state
  const [emailSubTab, setEmailSubTab] = useState<'inbox' | 'prompt' | 'settings'>('inbox');
  const [selectedEmail, setSelectedEmail] = useState<InboundEmailItem | null>(null);
  const [selectedEmailLive, setSelectedEmailLive] = useState<any | null>(null);
  const [loadingEmailDetail, setLoadingEmailDetail] = useState(false);
  const [simulatingEmail, setSimulatingEmail] = useState(false);
  const [emailSearchQuery, setEmailSearchQuery] = useState('');
  const [emailViewerTab, setEmailViewerTab] = useState<'body' | 'unipile' | 'raw'>('body');
  const [copiedBody, setCopiedBody] = useState(false);
  const [copiedDetailId, setCopiedDetailId] = useState(false);

  // API Keys state
  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>([]);
  const [keyProvider, setKeyProvider] = useState('gemini');
  const [keyName, setKeyName] = useState('');
  const [keyValue, setKeyValue] = useState('');
  const [savingKey, setSavingKey] = useState(false);
  const [editingApiKey, setEditingApiKey] = useState<ApiKeyItem | null>(null);
  const [showKeyPassword, setShowKeyPassword] = useState(false);
  const [showEditKeyModal, setShowEditKeyModal] = useState(false);
  const [editingKeyItem, setEditingKeyItem] = useState<ApiKeyItem | null>(null);
  const [editKeyName, setEditKeyName] = useState('');
  const [editKeyProvider, setEditKeyProvider] = useState('gemini');
  const [editKeyValue, setEditKeyValue] = useState('');
  const [showEditKeyValue, setShowEditKeyValue] = useState(false);
  const [savingEditModal, setSavingEditModal] = useState(false);

  // Billing & Subscription state (initialized instantly from localStorage to eliminate flicker)
  const [billingStatus, setBillingStatus] = useState<BillingStatusResponse | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const cached = localStorage.getItem('auth_billing_status');
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [paymentHistory, setPaymentHistory] = useState<PaymentItem[]>([]);
  const [loadingBilling, setLoadingBilling] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [billingFeedback, setBillingFeedback] = useState<{ text: string; error?: boolean } | null>(null);

  const isBillingLoaded = billingStatus !== null;
  const hasActiveSubscription = Boolean(billingStatus?.hasActiveSubscription);
  const isTrialActive = Boolean(billingStatus?.isTrialActive);
  const isTrialExpired = Boolean(billingStatus?.isTrialExpired);
  const isPaid = Boolean(billingStatus?.isPaid);
  const trialDaysRemaining = billingStatus?.trialDaysRemaining ?? 0;
  const trialEndsAt = billingStatus?.trialEndsAt;
  const isPastDue = Boolean(billingStatus?.isPastDue);

  // 1-second precision live countdown state for 7-day free trial
  const [trialCountdown, setTrialCountdown] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
    formatted: string;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
    formatted: '',
  });

  useEffect(() => {
    if (!trialEndsAt) {
      setTrialCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: false, formatted: '' });
      return;
    }

    const updateTimer = () => {
      const targetTime = new Date(trialEndsAt).getTime();
      const diff = targetTime - Date.now();
      if (diff <= 0) {
        setTrialCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true,
          formatted: '0d 00h 00m 00s',
        });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTrialCountdown({
          days,
          hours,
          minutes,
          seconds,
          isExpired: false,
          formatted: `${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`,
        });
      }
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);
    return () => clearInterval(timerId);
  }, [trialEndsAt]);

  // Derived user API key status (Accepts either AI Models hub or legacy API keys)
  const hasGeminiKey = apiKeys.some((k) => k.provider?.toLowerCase() === 'gemini') || aiModels.some((m) => m.provider?.toLowerCase() === 'gemini');
  const hasUserAiKey = apiKeys.some((k) => k.provider?.toLowerCase() === 'gemini' || k.provider?.toLowerCase() === 'openai') || aiModels.length > 0;
  const isUnipileConnected = Boolean(unipileSettings?.is_active && (unipileSettings?.api_key_masked || unipileSettings?.account_id || inboundEmails.length > 0));
  const filteredInboundEmails = inboundEmails.filter((mail) => {
    if (!emailSearchQuery.trim()) return true;
    const q = emailSearchQuery.toLowerCase();
    return (
      (mail.subject || '').toLowerCase().includes(q) ||
      (mail.from_email || '').toLowerCase().includes(q) ||
      (mail.from_name || '').toLowerCase().includes(q) ||
      (mail.snippet || '').toLowerCase().includes(q) ||
      (mail.body || '').toLowerCase().includes(q) ||
      (mail.message_id || '').toLowerCase().includes(q)
    );
  });

  // Settings state
  const [nameInput, setNameInput] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{ text: string; error?: boolean } | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<{ text: string; error?: boolean } | null>(null);

  // Restore active dashboard tab & inbox team selection from localStorage after mount (avoids SSR hydration mismatch & StrictMode overwrite)
  useEffect(() => {
    try {
      const savedTab = localStorage.getItem(DASHBOARD_ACTIVE_TAB_KEY);
      if (savedTab && VALID_NAV_SECTIONS.includes(savedTab as NavSection)) {
        setCurrentSectionState(savedTab as NavSection);
      }
      const savedInboxTeam = localStorage.getItem(DASHBOARD_INBOX_TEAM_KEY);
      if (savedInboxTeam) {
        setSelectedInboxTeamIdState(savedInboxTeam);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const dashboardLoadedRef = useRef(false);

  useEffect(() => {
    if (!authInitialized) return;

    if (!user || !token) {
      dashboardLoadedRef.current = false;
      router.replace('/login');
      return;
    }

    if (dashboardLoadedRef.current) {
      return;
    }
    dashboardLoadedRef.current = true;

    setNameInput(user.name || '');
    setLoading(false);

    checkBackendHealth().then((res) => setHealth(res));

    loadCompanyData(token);
    loadUnipileData(token);
    loadCampaignsData(token);
    loadAiModelsData(token);
    loadApiKeys(token);
    loadBillingData(token);
    loadHealthData(token, true);
    const currentPerm = getNotificationPermission();
    setPushPermission(currentPerm);

    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const paymentStatus = searchParams.get('payment');
      if (paymentStatus === 'success') {
        setBillingFeedback({
          text: '🎉 Payment Successful! Your subscription is active, and all features (Unipile email automation & custom chatbots) are unlocked.',
        });
        setCurrentSection('billing');
      } else if (paymentStatus === 'cancelled') {
        setBillingFeedback({
          text: 'Checkout was cancelled. No charges were made.',
          error: true,
        });
        setCurrentSection('billing');
      }
    }
  }, [authInitialized, user, token, router]);

  const seenCompanyMailIdsRef = useRef<Set<string>>(new Set());
  const mailWatcherInitializedRef = useRef(false);

  useEffect(() => {
    selectedCompanyMailIdRef.current = selectedCompanyMail?.id || null;
  }, [selectedCompanyMail?.id]);

  useEffect(() => {
    currentSectionRef.current = currentSection;
    if (currentSection === 'teamchat') {
      setTeamChatUnread(0);
    }
  }, [currentSection]);

  useEffect(() => {
    currentUserIdRef.current = user?.id;
  }, [user?.id]);

  // Live Real-Time Server-Sent Events (SSE) for instant emails, assignments, status changes, notes, and collision detection
  useEffect(() => {
    if (!token || !company?.id) return;

    const sseUrl = `${API_BASE}/api/companies/${company.id}/events?token=${encodeURIComponent(token)}`;
    const es = new EventSource(sseUrl);

    es.addEventListener('connected', (ev: MessageEvent) => {
      setSseConnected(true);
      try {
        const data = JSON.parse(ev.data);
        if (data?.presence) {
          setMailPresenceMap(data.presence);
        }
      } catch {
        // ignore parse errors
      }
    });

    es.addEventListener('new_email', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        const incoming: CompanyMailItem | undefined = data?.email;
        if (!incoming) return;
        if (seenCompanyMailIdsRef.current.has(incoming.id)) return;
        seenCompanyMailIdsRef.current.add(incoming.id);

        const sender = incoming.from_name || incoming.from_email || 'Unknown Sender';
        const tagPrefix = incoming.tag ? `[${incoming.tag}] ` : '';
        toast.info(`New mail from ${sender}: ${tagPrefix}${incoming.subject}`);
        if (getNotificationPermission() === 'granted') {
          showPushNotification(`New Email: ${incoming.subject}`, {
            body: `From: ${sender}${incoming.tag ? ` • Tag: ${incoming.tag}` : ''}`,
            tag: `company-mail-${incoming.id}`,
          });
        }

        setCompanyMails((prev) => {
          if (prev.some((m) => m.id === incoming.id)) return prev;
          return [incoming, ...prev];
        });
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('email_updated', (ev: MessageEvent) => {
      try {
        const patch = JSON.parse(ev.data);
        if (!patch?.id) return;
        setCompanyMails((prev) =>
          prev.map((m) => (m.id === patch.id ? { ...m, ...patch } : m))
        );
        setSelectedCompanyMail((prev) =>
          prev && prev.id === patch.id ? { ...prev, ...patch } : prev
        );
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('new_note', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        if (!data?.mailId || !data?.note) return;
        setCompanyMails((prev) =>
          prev.map((m) =>
            m.id === data.mailId
              ? { ...m, notes_count: (m.notes_count || 0) + 1 }
              : m
          )
        );
        if (selectedCompanyMailIdRef.current === data.mailId) {
          setSelectedMailNotes((prev) =>
            prev.some((n) => n.id === data.note.id) ? prev : [...prev, data.note]
          );
        }
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('presence_update', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        if (!data?.mailId) return;
        setMailPresenceMap((prev) => ({
          ...prev,
          [data.mailId]: Array.isArray(data.viewers) ? data.viewers : [],
        }));
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('team_chat_message', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        teamChatSeqRef.current += 1;
        setTeamChatEvent({ seq: teamChatSeqRef.current, type: 'message', payload: data });
        const senderId = data?.message?.sender_id;
        if (currentSectionRef.current !== 'teamchat' && senderId && senderId !== currentUserIdRef.current) {
          setTeamChatUnread((prev) => prev + 1);
          toast.info(`${data?.message?.sender_name || 'Teammate'}: ${String(data?.message?.content || '').slice(0, 60)}`);
        }
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('team_chat_typing', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        teamChatSeqRef.current += 1;
        setTeamChatEvent({ seq: teamChatSeqRef.current, type: 'typing', payload: data });
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('team_chat_channel_created', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        teamChatSeqRef.current += 1;
        setTeamChatEvent({ seq: teamChatSeqRef.current, type: 'channel_created', payload: data });
      } catch {
        // ignore malformed event
      }
    });

    es.addEventListener('team_chat_channel_deleted', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        teamChatSeqRef.current += 1;
        setTeamChatEvent({ seq: teamChatSeqRef.current, type: 'channel_deleted', payload: data });
      } catch {
        // ignore malformed event
      }
    });

    es.onerror = () => {
      setSseConnected(false);
    };

    return () => {
      setSseConnected(false);
      es.close();
    };
  }, [token, company?.id]);

  // Agent Collision Detection: broadcast viewing / replying presence heartbeat
  useEffect(() => {
    if (!token || !company?.id || currentSection !== 'inbox' || !selectedCompanyMail?.id) {
      return;
    }

    const mailId = selectedCompanyMail.id;
    const action = replyComposerOpen ? 'replying' : 'viewing';
    updateEmailPresence(company.id, mailId, action, token);

    const heartbeat = setInterval(() => {
      updateEmailPresence(company.id, mailId, action, token);
    }, 20000);

    return () => {
      clearInterval(heartbeat);
      updateEmailPresence(company.id, mailId, 'leave', token);
    };
  }, [token, company?.id, currentSection, selectedCompanyMail?.id, replyComposerOpen]);

  // Background 60-second polling for real-time alerts and push dispatch
  useEffect(() => {
    if (!token) return;
    const interval = setInterval(async () => {
      try {
        const notifsRes = await fetchUserNotifications(token);
        if (notifsRes.success && notifsRes.notifications) {
          const newAlerts = notifsRes.notifications.filter(
            (n) => !n.is_read && !seenNotificationIdsRef.current.has(n.id)
          );

          if (newAlerts.length > 0) {
            newAlerts.forEach((n) => {
              seenNotificationIdsRef.current.add(n.id);
              if (getNotificationPermission() === 'granted') {
                showPushNotification(n.title, {
                  body: n.message,
                  tag: `alert-${n.id}`,
                });
              }
            });
            setNotificationsList(notifsRes.notifications);
            setHealthData((prev) =>
              prev
                ? {
                    ...prev,
                    unread_alerts_count: prev.unread_alerts_count + newAlerts.length,
                  }
                : prev
            );
          }
        }
      } catch (e) {
        // quiet error
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [token]);

  const loadCompanyData = async (authToken: string, targetCompanyId?: string) => {
    const res = await getMyCompany(authToken);
    if (res.success && res.companies && res.companies.length > 0) {
      setCompaniesList(res.companies);
      const chosen = targetCompanyId
        ? (res.companies.find((c) => c.id === targetCompanyId) || res.companies[0])
        : (res.company || res.companies[0]);

      setCompany(chosen);
      setCompanyForm({
        name: chosen.name,
        industry: chosen.industry || '',
        website: chosen.website || '',
        description: chosen.description || '',
      });
      setPineconeConfigured(Boolean(res.pineconeConfigured));
      setSelectedEmbedKey(chosen.api_key || '');
      loadPolicies(chosen.id, authToken);
      loadChatbotKeys(authToken, chosen.id);
      loadMembersAndTeams(chosen.id, authToken);
      if ((chosen.myRole || 'owner') === 'owner') {
        loadCronJobsData(chosen.id, authToken);
        loadAuditLogsData(chosen.id, authToken);
      } else {
        setCronJobs([]);
        setAuditLogs([]);
      }
    } else {
      setCompaniesList([]);
      setCompany(null);
      setPolicies([]);
      setCompanyMembers([]);
      setCompanyTeams([]);
      setCronJobs([]);
      setAuditLogs([]);
      setPineconeConfigured(Boolean(res.pineconeConfigured));
    }
  };

  const loadMembersAndTeams = async (companyId: string, authToken: string) => {
    setLoadingMembers(true);
    setLoadingTeams(true);
    setLoadingConnectedEmails(true);
    setLoadingUnipileAccounts(true);
    setLoadingCompanyMails(true);
    setLoadingAnalytics(true);
    try {
      const [mRes, tRes, ceRes, uaRes, mailRes, anaRes] = await Promise.all([
        fetchCompanyMembers(companyId, authToken),
        fetchCompanyTeams(companyId, authToken),
        fetchConnectedEmails(companyId, authToken),
        fetchUnipileAccounts(companyId, authToken),
        fetchCompanyEmails(companyId, authToken),
        fetchCompanyAnalytics(companyId, authToken).catch(() => ({ success: false as const })),
      ]);
      if (mRes.success && mRes.members) {
        setCompanyMembers(mRes.members);
      } else {
        setCompanyMembers([]);
      }
      if (tRes.success && tRes.teams) {
        setCompanyTeams(tRes.teams);
      } else {
        setCompanyTeams([]);
      }
      if (ceRes.success && ceRes.connectedEmails) {
        setConnectedEmails(ceRes.connectedEmails);
      } else {
        setConnectedEmails([]);
      }
      if (uaRes.success && uaRes.unipileAccounts) {
        setUnipileAccounts(uaRes.unipileAccounts);
      } else {
        setUnipileAccounts([]);
      }
      if (mailRes.success && mailRes.emails) {
        mailRes.emails.forEach((m) => seenCompanyMailIdsRef.current.add(m.id));
        mailWatcherInitializedRef.current = true;
        setCompanyMails(mailRes.emails);
        setSelectedCompanyMail((prev) =>
          prev ? (mailRes.emails!.find((e) => e.id === prev.id) || mailRes.emails![0] || null) : (mailRes.emails![0] || null)
        );
      } else {
        setCompanyMails([]);
        setSelectedCompanyMail(null);
    setCrmProfile(null);
    setRuleSimResult(null);
      }
      if (anaRes && anaRes.success && 'analytics' in anaRes && anaRes.analytics) {
        setAnalyticsData(anaRes.analytics);
      } else {
        setAnalyticsData(null);
      }
    } finally {
      setLoadingMembers(false);
      setLoadingTeams(false);
      setLoadingConnectedEmails(false);
      setLoadingUnipileAccounts(false);
      setLoadingCompanyMails(false);
      setLoadingAnalytics(false);
    }
  };

  const loadChatbotKeys = async (authToken: string, companyId?: string) => {
    const res = await fetchChatbotKeys(authToken, companyId);
    if (res.success && res.keys) {
      setChatbotKeys(res.keys);
      if (res.keys.length > 0 && !selectedEmbedKey) {
        setSelectedEmbedKey(res.keys[0].api_key);
      }
    } else {
      setChatbotKeys([]);
    }
  };

  const loadPolicies = async (companyId: string, authToken: string) => {
    const res = await getCompanyPolicies(companyId, authToken);
    if (res.success && res.policies) {
      setPolicies(res.policies);
    } else {
      setPolicies([]);
    }
  };

  const handleSelectCompany = async (selectedComp: Company) => {
    setCompanyDropdownOpen(false);
    setChatbotCompanyDropdownOpen(false);
    if (company?.id === selectedComp.id) return;

    setSwitchingCompanyName(selectedComp.name);
    setCompany(selectedComp);
    setCompanyForm({
      name: selectedComp.name,
      industry: selectedComp.industry || '',
      website: selectedComp.website || '',
      description: selectedComp.description || '',
    });
    setIsEditingCompany(false);
    setIsCreatingNewCompany(false);
    setSelectedEmbedKey(selectedComp.api_key || '');
    setSelectedChatbotPolicyId('all');
    setSelectedTesterPolicyId('all');
    setSelectedCompanyMail(null);
    setCrmProfile(null);
    setRuleSimResult(null);
    setChatMessages([
      {
        role: 'assistant',
        text: `Hello! I am the AI company assistant for ${selectedComp.name}. I read your uploaded policy documents from Pinecone and answer customer queries based on them. Ask me anything!`,
      },
    ]);

    try {
      if (token) {
        await Promise.all([
          loadPolicies(selectedComp.id, token),
          loadChatbotKeys(token, selectedComp.id),
          loadMembersAndTeams(selectedComp.id, token),
          loadCustomRoles(selectedComp.id, token),
          loadReplyTemplates(selectedComp.id, token),
          ...(currentCompanyRole === 'owner' ? [loadWorkflowRules(selectedComp.id, token)] : []),
        ]);
      }
    } finally {
      setSwitchingCompanyName(null);
    }
  };

  // Derived company role & RBAC permission helpers via memoized Redux selectors
  const currentCompanyRole = useAppSelector(selectCurrentCompanyRole);
  const canManageCompany = useAppSelector(selectCanManageCompany);
  const myAssignedTeams = useAppSelector(selectMyAssignedTeams);

  const loadCustomRoles = async (companyId: string, authToken: string) => {
    setLoadingCustomRoles(true);
    try {
      const res = await fetchCustomRoles(companyId, authToken);
      if (res.success) {
        setCustomRoles(res.roles || []);
        if (res.modules) setPermissionModules(res.modules);
        if (res.presets) setRolePresets(res.presets);
        if (res.myPermissions) setMyPermissions(res.myPermissions);
      }
    } finally {
      setLoadingCustomRoles(false);
    }
  };

  useEffect(() => {
    if (company?.id && token) {
      loadCustomRoles(company.id, token);
    }
  }, [company?.id, token]);

  useEffect(() => {
    if (!company?.id || !token || !selectedCompanyMail || !crmSidebarOpen) {
      return;
    }
    const email = selectedCompanyMail.from_email || '';
    const name = selectedCompanyMail.from_name || '';
    if (!email && !name) {
      setCrmProfile(null);
      return;
    }
    let cancelled = false;
    setLoadingCrmProfile(true);
    fetchCustomerCrmProfile(company.id, { email, name }, token)
      .then((res) => {
        if (!cancelled) {
          setCrmProfile(res.success && res.profile ? res.profile : null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingCrmProfile(false);
      });
    return () => {
      cancelled = true;
    };
  }, [company?.id, token, selectedCompanyMail?.id, crmSidebarOpen]);

  const hasPermission = (key: string) => {
    if (currentCompanyRole === 'owner') return true;
    if (!myPermissions) return true;
    return Boolean(myPermissions[key]);
  };

  const handleOpenNewCustomRole = () => {
    setEditingCustomRole(null);
    setCustomRoleForm({
      name: '',
      description: '',
      color: 'indigo',
      permissions: { overview: true, inbox: true },
    });
    setShowCustomRoleModal(true);
  };

  const handleApplyRolePreset = (preset: RolePresetItem) => {
    setEditingCustomRole(null);
    setCustomRoleForm({
      name: preset.name,
      description: preset.description,
      color: preset.color,
      permissions: { ...preset.permissions },
    });
    setShowCustomRoleModal(true);
  };

  const handleEditCustomRole = (roleItem: CustomRoleItem) => {
    setEditingCustomRole(roleItem);
    setCustomRoleForm({
      name: roleItem.name,
      description: roleItem.description || '',
      color: roleItem.color || 'indigo',
      permissions: { ...(roleItem.permissions || {}) },
    });
    setShowCustomRoleModal(true);
  };

  const handleSaveCustomRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    if (!customRoleForm.name.trim()) {
      toast.error('Role name is required.');
      return;
    }
    setSavingCustomRole(true);
    try {
      const payload = {
        name: customRoleForm.name.trim(),
        description: customRoleForm.description.trim() || undefined,
        color: customRoleForm.color,
        permissions: customRoleForm.permissions,
      };
      const res = editingCustomRole
        ? await updateCustomRole(company.id, editingCustomRole.id, payload, token)
        : await createCustomRole(company.id, payload, token);

      if (res.success && res.role) {
        if (editingCustomRole) {
          setCustomRoles((prev) => prev.map((r) => (r.id === editingCustomRole.id ? res.role! : r)));
        } else {
          setCustomRoles((prev) => [...prev, res.role!]);
        }
        setShowCustomRoleModal(false);
        setEditingCustomRole(null);
        toast.success(res.message || 'Custom role saved.');
        loadMembersAndTeams(company.id, token);
      } else {
        toast.error(res.error || 'Failed to save custom role.');
      }
    } finally {
      setSavingCustomRole(false);
    }
  };

  const handleDeleteCustomRole = async (roleItem: CustomRoleItem) => {
    if (!token || !company) return;
    const res = await deleteCustomRole(company.id, roleItem.id, token);
    if (res.success) {
      setCustomRoles((prev) => prev.filter((r) => r.id !== roleItem.id));
      toast.success(res.message || 'Custom role deleted.');
      loadMembersAndTeams(company.id, token);
    } else {
      toast.error(res.error || 'Failed to delete custom role.');
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    if (!memberForm.email.trim() || (!editingMember && !memberForm.password.trim())) {
      toast.error('Email and password are required.');
      return;
    }
    if (memberForm.password.trim() && memberForm.password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }

    setSavingMember(true);
    try {
      if (editingMember) {
        const res = await updateCompanyMember(
          company.id,
          editingMember.id,
          {
            name: memberForm.name.trim(),
            email: memberForm.email.trim(),
            role: memberForm.role,
            custom_role_id: memberForm.custom_role_id || null,
            ...(memberForm.password.trim() ? { password: memberForm.password } : {}),
          },
          token
        );
        if (res.success && res.member) {
          toast.success(res.message || 'Member updated successfully.');
          setCompanyMembers((prev) =>
            prev.map((m) => (m.id === editingMember.id ? { ...m, ...res.member! } : m))
          );
          setEditingMember(null);
          setMemberForm({ name: '', email: '', password: '', role: 'employee', custom_role_id: '' });
          setShowAddMemberModal(false);
          await loadMembersAndTeams(company.id, token);
        } else {
          toast.error(res.error || 'Failed to update member.');
        }
      } else {
        const res = await addCompanyMember(
          company.id,
          {
            name: memberForm.name.trim() || undefined,
            email: memberForm.email.trim(),
            password: memberForm.password,
            role: memberForm.role,
            custom_role_id: memberForm.custom_role_id || null,
          },
          token
        );
        if (res.success && res.member) {
          toast.success(res.message || 'Member added successfully.');
          setCompanyMembers((prev) => [res.member!, ...prev]);
          setMemberForm({ name: '', email: '', password: '', role: 'employee', custom_role_id: '' });
          setShowAddMemberModal(false);
        } else {
          toast.error(res.error || 'Failed to add member.');
        }
      }
    } finally {
      setSavingMember(false);
    }
  };

  const handleUpdateMemberRole = async (member: CompanyMemberItem, newRole: 'admin' | 'employee') => {
    if (!token || !company || member.role === newRole) return;
    setUpdatingMemberId(member.id);
    try {
      const res = await updateCompanyMember(company.id, member.id, { role: newRole }, token);
      if (res.success && res.member) {
        toast.success(`Updated ${member.email} to ${newRole}.`);
        setCompanyMembers((prev) =>
          prev.map((m) => (m.id === member.id ? { ...m, role: res.member!.role } : m))
        );
      } else {
        toast.error(res.error || 'Failed to update role.');
      }
    } finally {
      setUpdatingMemberId(null);
    }
  };

  const handleToggleMemberStatus = async (member: CompanyMemberItem) => {
    if (!token || !company) return;
    const nextStatus = member.status === 'disabled' ? 'active' : 'disabled';
    setUpdatingMemberId(member.id);
    try {
      const res = await updateCompanyMember(company.id, member.id, { status: nextStatus }, token);
      if (res.success && res.member) {
        toast.success(`Member ${member.email} is now ${nextStatus}.`);
        setCompanyMembers((prev) =>
          prev.map((m) => (m.id === member.id ? { ...m, status: res.member!.status } : m))
        );
      } else {
        toast.error(res.error || 'Failed to update member status.');
      }
    } finally {
      setUpdatingMemberId(null);
    }
  };

  const handleConfirmDeleteMember = async () => {
    if (!token || !company || !memberToDelete) return;
    setDeletingMember(true);
    try {
      const res = await deleteCompanyMember(company.id, memberToDelete.id, token);
      if (res.success) {
        toast.success(res.message || 'Member removed.');
        setCompanyMembers((prev) => prev.filter((m) => m.id !== memberToDelete.id));
        setCompanyTeams((prev) =>
          prev.map((t) => ({
            ...t,
            members: t.members.filter((m) => m.id !== memberToDelete.id),
          }))
        );
        setMemberToDelete(null);
      } else {
        toast.error(res.error || 'Failed to remove member.');
      }
    } finally {
      setDeletingMember(false);
    }
  };

  const formatReplyGoal = (minutes?: number | null) => {
    if (!minutes || minutes <= 0) return null;
    if (minutes < 60) return `${minutes}m`;
    if (minutes % 1440 === 0) return `${minutes / 1440}d`;
    const hrs = Math.floor(minutes / 60);
    const rem = minutes % 60;
    return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
  };

  const getMailSlaStatus = (mail: CompanyMailItem) => {
    const goalMinutes = mail.team_reply_goal_minutes;
    if (!goalMinutes || goalMinutes <= 0 || mail.reply_status === 'replied') return null;
    const elapsedMinutes = Math.floor((Date.now() - new Date(mail.created_at).getTime()) / 60000);
    const remaining = goalMinutes - elapsedMinutes;
    if (remaining <= 0) {
      return {
        label: `Breached · ${formatReplyGoal(Math.abs(remaining)) || '1m'} over`,
        overdue: true,
        atRisk: false,
      };
    }
    // At-risk when >= 2/3 of the reply goal time has elapsed (e.g. 2h of 3h passed, 1h left)
    const isAtRisk = elapsedMinutes >= goalMinutes * (2 / 3);
    return {
      label: isAtRisk ? `At risk · ${formatReplyGoal(remaining)} left` : `Due in ${formatReplyGoal(remaining)}`,
      overdue: false,
      atRisk: isAtRisk,
    };
  };

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company || !teamForm.name.trim()) return;

    const rawGoal = teamForm.reply_goal_minutes.trim();
    const parsedGoal = rawGoal === '' ? null : Number(rawGoal);
    if (parsedGoal !== null && (!Number.isInteger(parsedGoal) || parsedGoal < 1 || parsedGoal > 43200)) {
      toast.error('Reply goal must be a whole number between 1 and 43200 minutes.');
      return;
    }

    setSavingTeam(true);
    try {
      if (editingTeam) {
        const res = await updateCompanyTeam(
          company.id,
          editingTeam.id,
          {
            name: teamForm.name.trim(),
            description: teamForm.description.trim(),
            reply_goal_minutes: parsedGoal,
          },
          token
        );
        if (res.success && res.team) {
          toast.success(res.message || 'Team updated.');
          setCompanyTeams((prev) => prev.map((t) => (t.id === editingTeam.id ? res.team! : t)));
          setEditingTeam(null);
          setTeamForm({ name: '', description: '', reply_goal_minutes: '' });
          setShowCreateTeamModal(false);
          await loadMembersAndTeams(company.id, token);
        } else {
          toast.error(res.error || 'Failed to update team.');
        }
      } else {
        const res = await createCompanyTeam(
          company.id,
          {
            name: teamForm.name.trim(),
            description: teamForm.description.trim(),
            reply_goal_minutes: parsedGoal,
          },
          token
        );
        if (res.success && res.team) {
          toast.success(res.message || 'Team created.');
          setCompanyTeams((prev) => [res.team!, ...prev]);
          setTeamForm({ name: '', description: '', reply_goal_minutes: '' });
          setShowCreateTeamModal(false);
        } else {
          toast.error(res.error || 'Failed to create team.');
        }
      }
    } finally {
      setSavingTeam(false);
    }
  };

  const handleConfirmDeleteTeam = async () => {
    if (!token || !company || !teamToDelete) return;
    setDeletingTeam(true);
    try {
      const res = await deleteCompanyTeam(company.id, teamToDelete.id, token);
      if (res.success) {
        toast.success(res.message || 'Team deleted.');
        setCompanyTeams((prev) => prev.filter((t) => t.id !== teamToDelete.id));
        await loadMembersAndTeams(company.id, token);
        setTeamToDelete(null);
      } else {
        toast.error(res.error || 'Failed to delete team.');
      }
    } finally {
      setDeletingTeam(false);
    }
  };

  const handleOpenAssignMembersModal = (team: TeamItem) => {
    setTeamForAssignment(team);
    setSelectedMemberIdsForTeam([]);
  };

  const handleOpenAssignEmailsModal = (team: TeamItem) => {
    setTeamForEmailAssignment(team);
    setSelectedEmailIdsForTeam([]);
  };

  const handleSaveTeamEmailAssignments = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company || !teamForEmailAssignment || selectedEmailIdsForTeam.length === 0) return;
    setAssigningTeamEmails(true);
    try {
      const res = await assignTeamEmails(
        company.id,
        teamForEmailAssignment.id,
        { connected_email_ids: selectedEmailIdsForTeam },
        token
      );
      if (res.success) {
        toast.success(res.message || 'Connected emails assigned to team.');
        setTeamForEmailAssignment(null);
        setSelectedEmailIdsForTeam([]);
        await loadMembersAndTeams(company.id, token);
      } else {
        toast.error(res.error || 'Failed to assign connected emails.');
      }
    } finally {
      setAssigningTeamEmails(false);
    }
  };

  const handleRemoveEmailFromTeam = async (teamId: string, connectedEmailId: string) => {
    if (!token || !company) return;
    const res = await removeTeamEmail(company.id, teamId, connectedEmailId, token);
    if (res.success) {
      toast.success('Connected email removed from team.');
      await loadMembersAndTeams(company.id, token);
    } else {
      toast.error(res.error || 'Failed to remove connected email.');
    }
  };

  const handleSaveTeamAssignments = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company || !teamForAssignment || selectedMemberIdsForTeam.length === 0) return;
    setAssigningMembers(true);
    try {
      const res = await assignTeamMembers(
        company.id,
        teamForAssignment.id,
        { company_user_ids: selectedMemberIdsForTeam },
        token
      );
      if (res.success) {
        toast.success(res.message || 'Members assigned to team.');
        setTeamForAssignment(null);
        setSelectedMemberIdsForTeam([]);
        await loadMembersAndTeams(company.id, token);
      } else {
        toast.error(res.error || 'Failed to assign members.');
      }
    } finally {
      setAssigningMembers(false);
    }
  };

  const handleOpenCompanyMail = async (mail: CompanyMailItem, forceRefresh = false) => {
    setSelectedCompanyMail(mail);
    setCompanyMailSource(null);
    setSelectedMailNotes([]);
    setNoteComposerMode(null);
    setNoteInput('');
    setReplyComposerOpen(false);
    setReplyBodyInput('');
    setReplyAttachments([]);
    setAssignDropdownOpen(false);
    setStateDropdownOpen(false);
    if (!token || !company) return;

    stopSpeech();

    // Optimistically mark email as read for the current team member (Gmail-style)
    if (!mail.is_read) {
      setCompanyMails((prev) =>
        prev.map((m) => (m.id === mail.id ? { ...m, is_read: true } : m))
      );
      setSelectedCompanyMail((prev) => (prev && prev.id === mail.id ? { ...prev, is_read: true } : prev));
    }

    setLoadingCompanyMailDetail(true);
    try {
      const res = await fetchCompanyEmailById(company.id, mail.id, token, forceRefresh);
      if (res.success && res.email) {
        setSelectedCompanyMail({ ...res.email, is_read: true });
        setCompanyMailSource(res.source || 'database');
        setSelectedMailNotes(res.notes || []);
      }
    } finally {
      setLoadingCompanyMailDetail(false);
    }
  };

  const handleGenerateAiDraft = async (
    mail: CompanyMailItem,
    tone: 'professional' | 'friendly' | 'concise' | 'apologetic' = draftTone,
    currentDraft = '',
    applyToComposer = false
  ) => {
    if (!token || !company) return;
    setDraftTone(tone);
    setHiddenDraftIds((prev) => ({ ...prev, [mail.id]: false }));
    setDraftingMailId(mail.id);
    try {
      const res = await draftCompanyEmailReply(company.id, mail.id, token, {
        tone,
        currentDraft,
      });
      if (res.success && res.draft) {
        setMailDrafts((prev) => ({
          ...prev,
          [mail.id]: {
            draft: res.draft!,
            tone: res.tone || tone,
            modelUsed: res.modelUsed,
            policySources: res.policySources,
          },
        }));
        if (applyToComposer && selectedCompanyMailIdRef.current === mail.id) {
          setReplyBodyInput(res.draft);
        }
      } else if (applyToComposer) {
        toast.error(res.error || 'Failed to generate AI reply draft.');
      }
    } finally {
      setDraftingMailId((prev) => (prev === mail.id ? null : prev));
    }
  };

  const handleUseSuggestedDraft = (mail: CompanyMailItem, draftText: string) => {
    setNoteComposerMode(null);
    setReplyToInput(mail.from_email || '');
    setReplyCcInput('');
    const subj = mail.subject || '';
    setReplySubjectInput(subj.toLowerCase().startsWith('re:') ? subj : `Re: ${subj}`);
    setReplyBodyInput(draftText);
    setReplyAttachments([]);
    setReplyComposerOpen(true);
  };

  const handlePreviewAttachment = async (mailId: string, att: EmailAttachmentItem) => {
    if (!token || !company) return;
    const key = `${mailId}:${att.id}`;
    setLoadingAttachmentKey(key);
    try {
      const res = await fetchCompanyEmailAttachmentBlob(company.id, mailId, att.id, token, false);
      if (res.ok && res.blob) {
        const blobUrl = URL.createObjectURL(res.blob);
        setAttachmentPreview({
          name: att.name,
          contentType: res.contentType || att.content_type || 'application/octet-stream',
          url: blobUrl,
        });
      } else {
        toast.error(res.error || 'Could not load attachment preview.');
      }
    } finally {
      setLoadingAttachmentKey(null);
    }
  };

  const handleDownloadAttachment = async (mailId: string, att: EmailAttachmentItem) => {
    if (!token || !company) return;
    const key = `dl:${mailId}:${att.id}`;
    setLoadingAttachmentKey(key);
    try {
      const res = await fetchCompanyEmailAttachmentBlob(company.id, mailId, att.id, token, true);
      if (res.ok && res.blob) {
        const blobUrl = URL.createObjectURL(res.blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = att.name || 'attachment';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      } else {
        toast.error(res.error || 'Failed to download attachment.');
      }
    } finally {
      setLoadingAttachmentKey(null);
    }
  };

  const loadAuditLogsData = async (
    companyId?: string,
    authToken?: string,
    overrides?: { category?: string; status?: string; search?: string }
  ) => {
    const cid = companyId || company?.id;
    const tk = authToken || token;
    if (!cid || !tk) return;
    setLoadingAuditLogs(true);
    try {
      const res = await fetchCompanyAuditLogs(cid, tk, {
        category: overrides?.category ?? auditCategoryFilter,
        status: overrides?.status ?? auditStatusFilter,
        search: overrides?.search ?? auditSearchQuery,
      });
      if (res.success && res.logs) {
        setAuditLogs(res.logs);
      }
    } finally {
      setLoadingAuditLogs(false);
    }
  };

  const handleRetryAuditLog = async (log: AuditLogItem) => {
    if (!company || !token) return;
    setRetryingAuditLogId(log.id);
    try {
      const res = await retryCompanyAuditLog(company.id, log.id, token);
      if (res.success) {
        toast.success(res.message || 'Event retried successfully.');
      } else {
        toast.error(res.error || 'Retry failed.');
      }
      await loadAuditLogsData(company.id, token);
    } finally {
      setRetryingAuditLogId(null);
    }
  };

  const handleToggleMailRead = async (mail: CompanyMailItem) => {
    if (!token || !company) return;
    const nextRead = !mail.is_read;
    setCompanyMails((prev) =>
      prev.map((m) => (m.id === mail.id ? { ...m, is_read: nextRead } : m))
    );
    setSelectedCompanyMail((prev) => (prev && prev.id === mail.id ? { ...prev, is_read: nextRead } : prev));
    const res = await toggleCompanyEmailReadStatus(company.id, mail.id, nextRead, token);
    if (!res.success) {
      toast.error(res.error || 'Failed to update read status.');
    } else {
      toast.success(nextRead ? 'Marked as read' : 'Marked as unread');
    }
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMailId(null);
  };

  const speakSummaryText = (mailId: string, text: string, rate = speechRate) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast.error('Text-to-speech is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.onend = () => setSpeakingMailId(null);
    utterance.onerror = () => setSpeakingMailId(null);
    setSpeakingMailId(mailId);
    window.speechSynthesis.speak(utterance);
  };

  const handleSummarizeAndSpeak = async (mail: CompanyMailItem, forceRegenerate = false) => {
    if (!token || !company) return;

    if (speakingMailId === mail.id && !forceRegenerate) {
      stopSpeech();
      return;
    }

    setHiddenSummaryIds((prev) => ({ ...prev, [mail.id]: false }));

    const existing = mailSummaries[mail.id];
    if (existing && !forceRegenerate) {
      speakSummaryText(mail.id, existing.text);
      return;
    }

    setSummarizingMailId(mail.id);
    try {
      const res = await summarizeCompanyEmail(company.id, mail.id, token);
      if (res.success && res.summary) {
        setMailSummaries((prev) => ({
          ...prev,
          [mail.id]: { text: res.summary!, modelUsed: res.modelUsed },
        }));
        speakSummaryText(mail.id, res.summary);
      } else {
        toast.error(res.error || 'Failed to generate AI summary.');
      }
    } finally {
      setSummarizingMailId(null);
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const loadReplyTemplates = async (companyId: string, authToken: string) => {
    setLoadingReplyTemplates(true);
    try {
      const res = await fetchReplyTemplates(companyId, authToken);
      if (res.success && res.templates) {
        setReplyTemplates(res.templates);
      }
    } finally {
      setLoadingReplyTemplates(false);
    }
  };

  useEffect(() => {
    if (company?.id && token) {
      loadReplyTemplates(company.id, token);
    }
  }, [company?.id, token]);

  const loadWorkflowRules = async (companyId: string, authToken: string) => {
    setLoadingWorkflowRules(true);
    try {
      const res = await fetchWorkflowRules(companyId, authToken);
      if (res.success && res.rules) {
        setWorkflowRules(res.rules);
      }
    } finally {
      setLoadingWorkflowRules(false);
    }
  };

  useEffect(() => {
    if (company?.id && token && currentCompanyRole === 'owner') {
      loadWorkflowRules(company.id, token);
    }
  }, [company?.id, token, currentCompanyRole]);

  const handleOpenNewRule = () => {
    setEditingRule(null);
    setRuleForm({
      name: '',
      description: '',
      trigger_type: 'email_received',
      match_mode: 'all',
      conditions: [{ field: 'subject_or_body', operator: 'contains', value: '' }],
      actions: [{ type: 'apply_tag', value: '' }],
      is_active: true,
      priority: 100,
    });
    setShowRuleModal(true);
  };

  const handleApplyStarterRule = (preset: 'finance' | 'sla' | 'vip') => {
    setEditingRule(null);
    const financeTeam = companyTeams.find((t) => /finance|billing|account/i.test(t.name)) || companyTeams[0];
    const adminMember = companyMembers.find((m) => m.role === 'admin') || companyMembers[0];

    if (preset === 'finance') {
      setRuleForm({
        name: 'Route Refunds & Invoices to Finance',
        description: 'Automatically routes emails mentioning refund or invoice to the Finance team and tags them.',
        trigger_type: 'email_received',
        match_mode: 'any',
        conditions: [
          { field: 'subject_or_body', operator: 'contains', value: 'refund, invoice' },
        ],
        actions: [
          { type: 'route_team', value: financeTeam?.id || '' },
          { type: 'apply_tag', value: 'Finance' },
        ],
        is_active: true,
        priority: 10,
      });
    } else if (preset === 'sla') {
      setRuleForm({
        name: 'Escalate Unassigned SLA At-Risk Threads',
        description: 'Assigns unassigned threads approaching SLA breach to an admin and tags Urgent.',
        trigger_type: 'sla_at_risk',
        match_mode: 'all',
        conditions: [
          { field: 'assigned_status', operator: 'is_unassigned', value: '' },
        ],
        actions: [
          { type: 'assign_member', value: adminMember?.id || '' },
          { type: 'apply_tag', value: 'SLA Escalation' },
        ],
        is_active: true,
        priority: 20,
      });
    } else {
      setRuleForm({
        name: 'Auto-Tag VIP Domains',
        description: 'Automatically tags inbound emails from key VIP client domains.',
        trigger_type: 'email_received',
        match_mode: 'any',
        conditions: [
          { field: 'sender_domain', operator: 'contains', value: 'enterprise.com, vipclient.com' },
        ],
        actions: [
          { type: 'apply_tag', value: 'VIP' },
        ],
        is_active: true,
        priority: 5,
      });
    }
    setShowRuleModal(true);
  };

  const handleEditRule = (rule: WorkflowRuleItem) => {
    setEditingRule(rule);
    setRuleForm({
      name: rule.name,
      description: rule.description || '',
      trigger_type: rule.trigger_type,
      match_mode: rule.match_mode,
      conditions: Array.isArray(rule.conditions) && rule.conditions.length > 0
        ? rule.conditions
        : [{ field: 'subject_or_body', operator: 'contains', value: '' }],
      actions: Array.isArray(rule.actions) && rule.actions.length > 0
        ? rule.actions
        : [{ type: 'apply_tag', value: '' }],
      is_active: rule.is_active,
      priority: rule.priority,
    });
    setShowRuleModal(true);
  };

  const handleSaveRule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    if (!ruleForm.name.trim()) {
      toast.error('Rule name is required.');
      return;
    }
    const validActions = ruleForm.actions.filter((a) => a.type && String(a.value || '').trim());
    if (validActions.length === 0) {
      toast.error('Add at least one complete THEN action.');
      return;
    }
    setSavingRule(true);
    try {
      const payload = {
        ...ruleForm,
        name: ruleForm.name.trim(),
        description: ruleForm.description.trim() || undefined,
        actions: validActions,
      };
      const res = editingRule
        ? await updateWorkflowRule(company.id, editingRule.id, payload, token)
        : await createWorkflowRule(company.id, payload, token);

      if (res.success && res.rule) {
        if (editingRule) {
          setWorkflowRules((prev) => prev.map((r) => (r.id === editingRule.id ? res.rule! : r)));
        } else {
          setWorkflowRules((prev) => [...prev, res.rule!]);
        }
        setShowRuleModal(false);
        setEditingRule(null);
        toast.success(res.message || 'Workflow rule saved.');
      } else {
        toast.error(res.error || 'Failed to save workflow rule.');
      }
    } finally {
      setSavingRule(false);
    }
  };

  const handleToggleRuleActive = async (rule: WorkflowRuleItem) => {
    if (!token || !company) return;
    const res = await updateWorkflowRule(
      company.id,
      rule.id,
      { is_active: !rule.is_active },
      token
    );
    if (res.success && res.rule) {
      setWorkflowRules((prev) => prev.map((r) => (r.id === rule.id ? res.rule! : r)));
      toast.success(res.rule.is_active ? `Activated "${rule.name}"` : `Paused "${rule.name}"`);
    } else {
      toast.error(res.error || 'Failed to toggle rule.');
    }
  };

  const handleDeleteRule = async (rule: WorkflowRuleItem) => {
    if (!token || !company) return;
    const res = await deleteWorkflowRule(company.id, rule.id, token);
    if (res.success) {
      setWorkflowRules((prev) => prev.filter((r) => r.id !== rule.id));
      toast.success(res.message || 'Rule deleted.');
    } else {
      toast.error(res.error || 'Failed to delete rule.');
    }
  };

  const handleRunSlaRules = async () => {
    if (!token || !company) return;
    setRunningSlaRules(true);
    try {
      const res = await runSlaWorkflowRules(company.id, token);
      if (res.success) {
        toast.success(res.message || 'SLA check complete.');
        loadWorkflowRules(company.id, token);
        loadMembersAndTeams(company.id, token);
      } else {
        toast.error(res.error || 'Failed to run SLA rules.');
      }
    } finally {
      setRunningSlaRules(false);
    }
  };

  const handleTestRules = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    setTestingRules(true);
    try {
      const res = await testWorkflowRules(
        company.id,
        {
          from_email: ruleSimForm.from_email,
          subject: ruleSimForm.subject,
          body: ruleSimForm.body,
          trigger_type: ruleSimForm.trigger_type,
        },
        token
      );
      if (res.success) {
        setRuleSimResult({
          matchedCount: res.matchedCount || 0,
          matchedRules: res.matchedRules || [],
        });
      } else {
        toast.error(res.error || 'Simulation failed.');
      }
    } finally {
      setTestingRules(false);
    }
  };

  const resolveTemplatePlaceholdersClient = (text: string, mail: CompanyMailItem) => {
    const customerEmail = mail.from_email || '';
    const customerName =
      mail.from_name ||
      (customerEmail ? customerEmail.split('@')[0].replace(/[._-]+/g, ' ') : 'there');
    const vars: Record<string, string> = {
      customer_name: customerName,
      customer_email: customerEmail,
      company_name: company?.name || '',
      agent_name: user?.name || user?.email?.split('@')[0] || 'Support Team',
      subject: mail.subject || '',
      team_name: mail.team_name || '',
    };
    return String(text || '').replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, key) => {
      const k = String(key).toLowerCase();
      return Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : match;
    });
  };

  const handleOpenNewTemplateModal = () => {
    setEditingTemplate(null);
    setTemplateForm({
      title: '',
      shortcut: '',
      body: '',
      is_macro: false,
      macro_tag: '',
      macro_assign_to: '',
      macro_resolve: true,
    });
    setShowTemplatesModal(true);
  };

  const handleEditTemplate = (tpl: ReplyTemplateItem) => {
    setEditingTemplate(tpl);
    setTemplateForm({
      title: tpl.title,
      shortcut: tpl.shortcut || '',
      body: tpl.body,
      is_macro: tpl.is_macro,
      macro_tag: tpl.macro_tag || '',
      macro_assign_to: tpl.macro_assign_to || '',
      macro_resolve: tpl.macro_resolve,
    });
    setShowTemplatesModal(true);
  };

  const handleInsertPlaceholderChip = (placeholder: string) => {
    const el = templateBodyRef.current;
    if (!el) {
      setTemplateForm((f) => ({ ...f, body: `${f.body}${placeholder}` }));
      return;
    }
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const next = el.value.slice(0, start) + placeholder + el.value.slice(end);
    setTemplateForm((f) => ({ ...f, body: next }));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + placeholder.length, start + placeholder.length);
    }, 0);
  };

  const handleSaveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    if (!templateForm.title.trim() || !templateForm.body.trim()) {
      toast.error('Title and reply body are required.');
      return;
    }
    setSavingTemplate(true);
    try {
      const payload = {
        title: templateForm.title.trim(),
        shortcut: templateForm.shortcut.trim() || undefined,
        body: templateForm.body.trim(),
        is_macro: templateForm.is_macro,
        macro_tag: templateForm.is_macro ? templateForm.macro_tag.trim() || undefined : undefined,
        macro_assign_to: templateForm.is_macro ? templateForm.macro_assign_to || null : null,
        macro_resolve: templateForm.is_macro ? templateForm.macro_resolve : false,
      };
      const res = editingTemplate
        ? await updateReplyTemplate(company.id, editingTemplate.id, payload, token)
        : await createReplyTemplate(company.id, payload, token);

      if (res.success && res.template) {
        if (editingTemplate) {
          setReplyTemplates((prev) =>
            prev.map((t) => (t.id === editingTemplate.id ? res.template! : t))
          );
        } else {
          setReplyTemplates((prev) => [res.template!, ...prev]);
        }
        setEditingTemplate(null);
        setTemplateForm({
          title: '',
          shortcut: '',
          body: '',
          is_macro: false,
          macro_tag: '',
          macro_assign_to: '',
          macro_resolve: true,
        });
        toast.success(res.message || 'Saved successfully.');
      } else {
        toast.error(res.error || 'Failed to save template.');
      }
    } finally {
      setSavingTemplate(false);
    }
  };

  const handleDeleteTemplate = async (tpl: ReplyTemplateItem) => {
    if (!token || !company) return;
    const res = await deleteReplyTemplate(company.id, tpl.id, token);
    if (res.success) {
      setReplyTemplates((prev) => prev.filter((t) => t.id !== tpl.id));
      if (editingTemplate?.id === tpl.id) {
        setEditingTemplate(null);
      }
      toast.success(res.message || 'Deleted.');
    } else {
      toast.error(res.error || 'Failed to delete.');
    }
  };

  const handleApplyTemplateOrMacro = async (tpl: ReplyTemplateItem, mail: CompanyMailItem) => {
    setTemplatesDropdownOpen(false);
    if (!tpl.is_macro) {
      const rendered = resolveTemplatePlaceholdersClient(tpl.body, mail);
      setReplyBodyInput((prev) => (prev.trim() ? `${prev}\n\n${rendered}` : rendered));
      setReplyComposerOpen(true);
      toast.success(`Inserted template "${tpl.title}"`);
      return;
    }

    if (!token || !company) return;
    setApplyingMacroId(tpl.id);
    try {
      const res = await applyEmailMacro(company.id, mail.id, tpl.id, token);
      if (res.success) {
        const rendered = res.rendered_body || resolveTemplatePlaceholdersClient(tpl.body, mail);
        setReplyBodyInput(rendered);
        setReplyComposerOpen(true);
        setCompanyMails((prev) =>
          prev.map((m) =>
            m.id === mail.id
              ? {
                  ...m,
                  tag: res.tag !== undefined ? res.tag : m.tag,
                  assigned_to: res.assigned_to !== undefined ? res.assigned_to : m.assigned_to,
                  assigned_to_name:
                    res.assigned_to === null
                      ? null
                      : res.assigned_to_name ?? m.assigned_to_name,
                  assigned_to_email:
                    res.assigned_to === null
                      ? null
                      : res.assigned_to_email ?? m.assigned_to_email,
                  inbox_state: (res.inbox_state as any) ?? m.inbox_state,
                }
              : m
          )
        );
        setSelectedCompanyMail((prev) =>
          prev && prev.id === mail.id
            ? {
                ...prev,
                tag: res.tag !== undefined ? res.tag : prev.tag,
                assigned_to: res.assigned_to !== undefined ? res.assigned_to : prev.assigned_to,
                assigned_to_name:
                  res.assigned_to === null
                    ? null
                    : res.assigned_to_name ?? prev.assigned_to_name,
                assigned_to_email:
                  res.assigned_to === null
                    ? null
                    : res.assigned_to_email ?? prev.assigned_to_email,
                inbox_state: (res.inbox_state as any) ?? prev.inbox_state,
              }
            : prev
        );
        toast.success(res.message || `Macro "${tpl.title}" applied.`);
      } else {
        toast.error(res.error || 'Failed to apply macro.');
      }
    } finally {
      setApplyingMacroId(null);
    }
  };

  const handleAddMailNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company || !selectedCompanyMail || !noteInput.trim()) return;
    setSavingMailNote(true);
    try {
      const mode = noteComposerMode || 'note';
      const res = await addCompanyEmailNote(
        company.id,
        selectedCompanyMail.id,
        { content: noteInput.trim(), note_type: mode },
        token
      );
      if (res.success && res.note) {
        setSelectedMailNotes((prev) => [...prev, res.note!]);
        setCompanyMails((prev) =>
          prev.map((m) =>
            m.id === selectedCompanyMail.id
              ? { ...m, notes_count: (m.notes_count || 0) + 1 }
              : m
          )
        );
        setNoteInput('');
        setNoteComposerMode(null);
        toast.success(mode === 'comment' ? 'Comment added.' : 'Note attached.');
      } else {
        toast.error(res.error || 'Failed to save note.');
      }
    } finally {
      setSavingMailNote(false);
    }
  };

  const handleAssignCompanyMail = async (
    mailId: string,
    payload: { assigned_to?: string | null; inbox_state?: 'open' | 'waiting' | 'resolved' }
  ) => {
    if (!token || !company) return;
    setAssigningMail(true);
    try {
      const res = await assignCompanyEmail(company.id, mailId, payload, token);
      if (res.success) {
        setCompanyMails((prev) =>
          prev.map((m) =>
            m.id === mailId
              ? {
                  ...m,
                  assigned_to: res.assigned_to ?? m.assigned_to,
                  assigned_to_name: res.assigned_to === null ? null : (res.assigned_to_name ?? m.assigned_to_name),
                  assigned_to_email: res.assigned_to === null ? null : (res.assigned_to_email ?? m.assigned_to_email),
                  inbox_state: res.inbox_state ?? m.inbox_state,
                }
              : m
          )
        );
        setSelectedCompanyMail((prev) =>
          prev && prev.id === mailId
            ? {
                ...prev,
                assigned_to: res.assigned_to ?? prev.assigned_to,
                assigned_to_name: res.assigned_to === null ? null : (res.assigned_to_name ?? prev.assigned_to_name),
                assigned_to_email: res.assigned_to === null ? null : (res.assigned_to_email ?? prev.assigned_to_email),
                inbox_state: res.inbox_state ?? prev.inbox_state,
              }
            : prev
        );
        toast.success(
          payload.assigned_to !== undefined
            ? res.assigned_to_name
              ? `Assigned to ${res.assigned_to_name}`
              : 'Email unassigned'
            : `Marked as ${res.inbox_state}`
        );
      } else {
        toast.error(res.error || 'Failed to update email.');
      }
    } finally {
      setAssigningMail(false);
    }
  };

  const handleSyncUnipileEmails = async () => {
    if (!token || !company) return;
    setSyncingUnipileEmails(true);
    try {
      const res = await syncCompanyEmailsFromUnipile(company.id, token);
      if (res.success) {
        toast.success(res.message || 'Synced emails from Unipile.');
        await loadMembersAndTeams(company.id, token);
      } else {
        toast.error(res.error || 'Failed to sync emails from Unipile.');
      }
    } finally {
      setSyncingUnipileEmails(false);
    }
  };

  const handleOpenReplyComposer = () => {
    if (!selectedCompanyMail) return;
    if (replyComposerOpen) {
      setReplyComposerOpen(false);
      return;
    }
    setNoteComposerMode(null);
    setReplyToInput(selectedCompanyMail.from_email || '');
    setReplyCcInput('');
    const subj = selectedCompanyMail.subject || '';
    setReplySubjectInput(subj.toLowerCase().startsWith('re:') ? subj : `Re: ${subj}`);
    setReplyBodyInput('');
    setReplyAttachments([]);
    setReplyComposerOpen(true);
  };

  const handleSendMailReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company || !selectedCompanyMail || !replyBodyInput.trim()) return;
    setSendingMailReply(true);
    try {
      const res = await replyCompanyEmail(company.id, selectedCompanyMail.id, token, {
        to_email: replyToInput.trim() || selectedCompanyMail.from_email,
        cc: replyCcInput.trim() || undefined,
        subject: replySubjectInput.trim() || `Re: ${selectedCompanyMail.subject || ''}`,
        body: replyBodyInput.trim(),
        files: replyAttachments,
      });
      if (res.success) {
        toast.success(res.message || 'Reply sent!');
        const updatedFields = {
          reply_status: res.reply_status || 'replied',
          inbox_state: (res.inbox_state as any) || 'resolved',
          ai_generated_reply: res.reply_text || replyBodyInput.trim(),
          ai_model_used: null,
        };
        setSelectedCompanyMail((prev) => (prev ? { ...prev, ...updatedFields } : prev));
        setCompanyMails((prev) =>
          prev.map((m) => (m.id === selectedCompanyMail.id ? { ...m, ...updatedFields } : m))
        );
        setReplyComposerOpen(false);
        setReplyBodyInput('');
        setReplyCcInput('');
        setReplyAttachments([]);
      } else {
        toast.error(res.error || 'Failed to send reply.');
      }
    } finally {
      setSendingMailReply(false);
    }
  };

  const handleRemoveMemberFromTeam = async (teamId: string, companyUserId: string) => {
    if (!token || !company) return;
    const res = await removeTeamMember(company.id, teamId, companyUserId, token);
    if (res.success) {
      toast.success('Member removed from team.');
      await loadMembersAndTeams(company.id, token);
    } else {
      toast.error(res.error || 'Failed to remove member from team.');
    }
  };

  const handleSaveUnipileAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    if (
      !unipileAccountForm.account_name.trim() ||
      (!editingUnipileAccount && !unipileAccountForm.unipile_api_key.trim())
    ) {
      toast.error('Account name and API Key are required.');
      return;
    }

    const effectiveDsn = 'https://api.unipile.com/v2';

    setSavingUnipileAccount(true);
    try {
      if (editingUnipileAccount) {
        const res = await updateUnipileAccount(
          company.id,
          editingUnipileAccount.id,
          {
            account_name: unipileAccountForm.account_name.trim(),
            unipile_dsn: effectiveDsn,
            ...(unipileAccountForm.unipile_api_key.trim()
              ? { unipile_api_key: unipileAccountForm.unipile_api_key.trim() }
              : {}),
          },
          token
        );
        if (res.success && res.unipileAccount) {
          toast.success(res.message || 'Unipile account updated.');
          setShowAddUnipileAccountModal(false);
          setEditingUnipileAccount(null);
          await loadMembersAndTeams(company.id, token);
        } else {
          toast.error(res.error || 'Failed to update Unipile account.');
        }
      } else {
        const res = await addUnipileAccount(
          company.id,
          {
            account_name: unipileAccountForm.account_name.trim(),
            unipile_dsn: effectiveDsn,
            unipile_api_key: unipileAccountForm.unipile_api_key.trim(),
          },
          token
        );
        if (res.success && res.unipileAccount) {
          toast.success(res.message || 'Unipile account saved.');
          setUnipileAccounts((prev) => [res.unipileAccount!, ...prev]);
          setUnipileAccountForm({
            account_name: '',
            unipile_account_id: '',
            unipile_dsn: 'https://api.unipile.com',
            unipile_api_key: '',
          });
          setShowAddUnipileAccountModal(false);
        } else {
          toast.error(res.error || 'Failed to add Unipile account.');
        }
      }
    } finally {
      setSavingUnipileAccount(false);
    }
  };

  const handleTestUnipileAccount = async (accountId: string) => {
    if (!token || !company) return;
    setTestingUnipileAccountId(accountId);
    try {
      const res = await testUnipileAccount(company.id, accountId, token);
      if (res.success) {
        toast.success(res.message || 'Unipile connection verified!');
      } else {
        toast.error(res.error || 'Unipile connection test failed.');
      }
    } finally {
      setTestingUnipileAccountId(null);
    }
  };

  const loadRemoteAccountsForUnipile = async (unipileAccRefId: string) => {
    if (!token || !company || !unipileAccRefId) {
      setRemoteUnipileAccounts([]);
      return;
    }
    setLoadingRemoteAccounts(true);
    setRemoteAccountsError(null);
    try {
      const res = await fetchRemoteUnipileAccounts(company.id, unipileAccRefId, token);
      if (res.success && Array.isArray(res.accounts)) {
        setRemoteUnipileAccounts(res.accounts);
      } else {
        setRemoteUnipileAccounts([]);
        setRemoteAccountsError(res.error || 'Could not fetch accounts from Unipile API.');
      }
    } finally {
      setLoadingRemoteAccounts(false);
    }
  };

  useEffect(() => {
    if (!showAddConnectedEmailModal) return;
    const refId = connectedEmailForm.unipile_account_ref_id || unipileAccounts[0]?.id || '';
    if (refId && token && company) {
      loadRemoteAccountsForUnipile(refId);
    }
  }, [showAddConnectedEmailModal, connectedEmailForm.unipile_account_ref_id, company?.id, token]);

  const handleOpenImportUnipileAccounts = async (ua: UnipileAccountItem) => {
    if (!token || !company) return;
    setImportSourceAccount(ua);
    setImportAccountsList([]);
    setImportAccountsError(null);
    setSelectedImportAccountIds([]);
    setShowImportUnipileModal(true);
    setLoadingImportAccounts(true);
    try {
      const res = await fetchRemoteUnipileAccounts(company.id, ua.id, token);
      if (res.success && Array.isArray(res.accounts)) {
        setImportAccountsList(res.accounts);
        const existingIds = new Set(connectedEmails.map((ce) => ce.unipile_account_id));
        const newIds = res.accounts.filter((a) => !existingIds.has(a.id)).map((a) => a.id);
        setSelectedImportAccountIds(newIds);
      } else {
        setImportAccountsError(res.error || 'Could not fetch accounts from Unipile v2 API.');
      }
    } finally {
      setLoadingImportAccounts(false);
    }
  };

  const handleImportSelectedUnipileAccounts = async () => {
    if (!token || !company || !importSourceAccount || selectedImportAccountIds.length === 0) return;
    setImportingAccounts(true);
    let importedCount = 0;
    const newlyAdded: ConnectedEmailItem[] = [];
    const errors: string[] = [];

    try {
      for (const accId of selectedImportAccountIds) {
        const acc = importAccountsList.find((a) => a.id === accId);
        if (!acc) continue;
        const safeEmail = acc.email && acc.email.includes('@')
          ? acc.email.trim().toLowerCase()
          : acc.name && acc.name.includes('@')
          ? acc.name.trim().toLowerCase()
          : `${acc.provider || 'unipile'}-${acc.id.replace(/[^a-zA-Z0-9]/g, '').slice(-8)}@unipile.local`;
        const res = await addConnectedEmail(
          company.id,
          {
            label: acc.name || acc.email || acc.provider.toUpperCase(),
            email_address: safeEmail,
            unipile_account_ref_id: importSourceAccount.id,
            unipile_account_id: acc.id,
          },
          token
        );
        if (res.success && res.connectedEmail) {
          importedCount++;
          newlyAdded.push(res.connectedEmail);
        } else if (res.error) {
          errors.push(`${acc.email || acc.id}: ${res.error}`);
        }
      }

      if (newlyAdded.length > 0) {
        setConnectedEmails((prev) => [...newlyAdded, ...prev]);
        toast.success(`Imported ${importedCount} account${importedCount === 1 ? '' : 's'} from Unipile v2.`);
        setShowImportUnipileModal(false);
      }
      if (errors.length > 0) {
        toast.error(errors[0]);
      }
    } finally {
      setImportingAccounts(false);
    }
  };

  const handleConfirmDeleteUnipileAccount = async () => {
    if (!token || !company || !unipileAccountToDelete) return;
    setDeletingUnipileAccount(true);
    try {
      const res = await deleteUnipileAccount(company.id, unipileAccountToDelete.id, token);
      if (res.success) {
        toast.success(res.message || 'Unipile account removed.');
        setUnipileAccounts((prev) => prev.filter((a) => a.id !== unipileAccountToDelete.id));
        setUnipileAccountToDelete(null);
      } else {
        toast.error(res.error || 'Failed to remove Unipile account.');
      }
    } finally {
      setDeletingUnipileAccount(false);
    }
  };

  const handleSaveConnectedEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;
    const resolvedRefId = connectedEmailForm.unipile_account_ref_id || unipileAccounts[0]?.id || '';
    if (!connectedEmailForm.email_address.trim() || !connectedEmailForm.unipile_account_id.trim() || !resolvedRefId) {
      toast.error('Email address, Unipile Account ID (acc_...), and a linked Unipile account are required.');
      return;
    }

    setSavingConnectedEmail(true);
    try {
      if (editingConnectedEmail) {
        const res = await updateConnectedEmail(
          company.id,
          editingConnectedEmail.id,
          {
            label: connectedEmailForm.label.trim(),
            email_address: connectedEmailForm.email_address.trim(),
            unipile_account_ref_id: resolvedRefId,
            unipile_account_id: connectedEmailForm.unipile_account_id.trim(),
            team_ids: connectedEmailForm.team_ids,
          },
          token
        );
        if (res.success && res.connectedEmail) {
          toast.success(res.message || 'Connected email updated.');
          setConnectedEmails((prev) =>
            prev.map((ce) => (ce.id === editingConnectedEmail.id ? res.connectedEmail! : ce))
          );
          setEditingConnectedEmail(null);
          setShowAddConnectedEmailModal(false);
          loadCampaignsData(token);
        } else {
          toast.error(res.error || 'Failed to update connected email.');
        }
      } else {
        const res = await addConnectedEmail(
          company.id,
          {
            label: connectedEmailForm.label.trim() || undefined,
            email_address: connectedEmailForm.email_address.trim(),
            unipile_account_ref_id: resolvedRefId,
            unipile_account_id: connectedEmailForm.unipile_account_id.trim(),
            team_ids: connectedEmailForm.team_ids,
          },
          token
        );
        if (res.success && res.connectedEmail) {
          toast.success(res.message || 'Connected email linked.');
          setConnectedEmails((prev) => [res.connectedEmail!, ...prev]);
          setConnectedEmailForm({ label: '', email_address: '', unipile_account_ref_id: '', unipile_account_id: '', team_ids: [] });
          setShowAddConnectedEmailModal(false);
        } else {
          toast.error(res.error || 'Failed to add connected email.');
        }
      }
    } finally {
      setSavingConnectedEmail(false);
    }
  };

  const handleConfirmDeleteConnectedEmail = async () => {
    if (!token || !company || !connectedEmailToDelete) return;
    setDeletingConnectedEmail(true);
    try {
      const res = await deleteConnectedEmail(company.id, connectedEmailToDelete.id, token);
      if (res.success) {
        toast.success(res.message || 'Connected email removed.');
        setConnectedEmails((prev) => prev.filter((e) => e.id !== connectedEmailToDelete.id));
        setConnectedEmailToDelete(null);
      } else {
        toast.error(res.error || 'Failed to remove connected email.');
      }
    } finally {
      setDeletingConnectedEmail(false);
    }
  };

  const getDirectChatbotUrl = (policyId?: string, policyTitle?: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
    const activeKey = selectedEmbedKey || company?.api_key || '';
    const params = new URLSearchParams();
    if (activeKey) params.set('key', activeKey);
    if (company?.name) params.set('company', company.name);
    if (policyId && policyId !== 'all') {
      params.set('policyId', policyId);
      if (policyTitle) params.set('title', policyTitle);
    }
    return `${origin}/chat?${params.toString()}`;
  };

  const getEmbedScriptCode = (policyId?: string, policyTitle?: string) => {
    const activeKey = selectedEmbedKey || company?.api_key || 'YOUR_API_KEY';
    const compName = company?.name || 'Company';
    if (policyId && policyId !== 'all' && policyTitle) {
      return `<!-- ${compName} - ${policyTitle} AI Chatbot Integration -->\n<script\n  src="${API_BASE}/embed/chatbot.js"\n  data-api-key="${activeKey}"\n  data-company="${compName}"\n  data-policy="${policyTitle}"\n  data-policy-id="${policyId}"\n></script>`;
    }
    return `<!-- ${compName} Master AI Chatbot Integration (All Policies) -->\n<script\n  src="${API_BASE}/embed/chatbot.js"\n  data-api-key="${activeKey}"\n  data-company="${compName}"\n></script>`;
  };

  const handleSwitchTesterPolicy = (policyId: string) => {
    setSelectedTesterPolicyId(policyId);
    if (policyId === 'all') {
      setChatMessages([
        {
          role: 'assistant',
          text: `Hello! I am the AI company assistant for ${company?.name || 'this organization'}. I read all your uploaded policy documents from Pinecone and answer customer queries based on them. Ask me anything!`,
        },
      ]);
    } else {
      const target = policies.find((p) => p.id === policyId);
      setChatMessages([
        {
          role: 'assistant',
          text: `Hello! I am the AI assistant scoped specifically to "${target?.title || 'this policy'}". I will answer your questions strictly using this policy document. Ask me anything!`,
        },
      ]);
    }
  };

  // Fetch policy content when selectedChatbotPolicyId changes
  useEffect(() => {
    if (selectedChatbotPolicyId === 'all') {
      setPolicyContent(null);
      return;
    }

    const currentPol = policies.find((p) => p.id === selectedChatbotPolicyId);
    if (currentPol?.content) {
      setPolicyContent(currentPol.content);
      return;
    }

    if (!token) return;

    setLoadingPolicyContent(true);
    getCompanyPolicyContent(selectedChatbotPolicyId, token)
      .then((res) => {
        if (res.success && res.content) {
          setPolicyContent(res.content);
        } else {
          setPolicyContent(null);
        }
      })
      .catch(() => {
        setPolicyContent(null);
      })
      .finally(() => {
        setLoadingPolicyContent(false);
      });
  }, [selectedChatbotPolicyId, token]);

  const handleStartCreateCompany = () => {
    setIsCreatingNewCompany(true);
    setIsEditingCompany(false);
    setCompanyDropdownOpen(false);
    setCompanyForm({ name: '', industry: '', website: '', description: '' });
    setCurrentSection('company');
  };

  const handleInitiateDeleteCompany = (comp: Company) => {
    setCompanyToDelete(comp);
  };

  const handleDeleteCompany = (companyId: string) => {
    const targetComp = companiesList.find((c) => c.id === companyId);
    if (targetComp) {
      setCompanyToDelete(targetComp);
    }
  };

  const handleConfirmDeleteCompany = async () => {
    if (!token || !companyToDelete) return;
    const targetComp = companyToDelete;
    setDeletingCompany(true);
    try {
      const res = await deleteCompany(targetComp.id, token);
      if (res.success) {
        toast.success(res.message || `Company "${targetComp.name}" deleted successfully.`);
        setCompanyFeedback({ text: res.message || 'Company deleted successfully.' });
        const remaining = companiesList.filter((c) => c.id !== targetComp.id);
        setCompaniesList(remaining);
        if (remaining.length > 0) {
          handleSelectCompany(remaining[0]);
        } else {
          setCompany(null);
          setPolicies([]);
          setChatbotKeys([]);
        }
        setCompanyToDelete(null);
      } else {
        toast.error(res.error || 'Failed to delete company.');
        setCompanyFeedback({ text: res.error || 'Failed to delete company.', error: true });
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete company.');
    } finally {
      setDeletingCompany(false);
    }
  };

  const loadUnipileData = async (authToken: string) => {
    const res = await getUnipileSettings(authToken);
    if (res.success && res.settings) {
      setUnipileSettings(res.settings);
      setUnipileWebhookUrl(res.settings.webhook_url || '');
      setUnipileAccountId(res.settings.account_id || '');
      setUnipileAiPrompt(res.settings.ai_prompt || '');
    }
    const emailsRes = await fetchInboundEmails(authToken);
    if (emailsRes.success && emailsRes.emails) {
      setInboundEmails(emailsRes.emails);
    }
  };

  const loadAiModelsData = async (authToken: string) => {
    setLoadingAiModels(true);
    try {
      const res = await fetchAiModels(authToken);
      if (res.success && res.models) {
        setAiModels(res.models);
      }
    } finally {
      setLoadingAiModels(false);
    }
  };

  const loadCampaignsData = async (authToken: string) => {
    setLoadingCampaigns(true);
    try {
      const res = await fetchCampaigns(authToken);
      if (res.success && res.campaigns) {
        setCampaigns(res.campaigns);
      }
    } finally {
      setLoadingCampaigns(false);
    }
  };

  const handleSaveAiModel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingAiModel(true);
    try {
      if (editingAiModel) {
        const res = await updateAiModel(token, editingAiModel.id, aiModelForm);
        if (res.success) {
          toast.success('AI Model updated successfully.');
          setShowAiModelModal(false);
          setEditingAiModel(null);
          loadAiModelsData(token);
        } else {
          toast.error(res.error || 'Failed to update AI model.');
        }
      } else {
        const res = await createAiModel(token, aiModelForm);
        if (res.success) {
          toast.success('AI Model added successfully.');
          setShowAiModelModal(false);
          setAiModelForm({
            name: '',
            provider: 'gemini',
            api_key: '',
            base_url: '',
            temperature: 0.7,
          });
          loadAiModelsData(token);
        } else {
          toast.error(res.error || 'Failed to add AI model.');
        }
      }
    } finally {
      setSavingAiModel(false);
    }
  };

  const loadHealthData = async (authToken?: string, quiet = false) => {
    const t = authToken || token;
    if (!t) return;
    if (!quiet || !healthData) setLoadingHealth(true);
    try {
      const [overviewRes, notifsRes] = await Promise.all([
        fetchHealthOverview(t),
        fetchUserNotifications(t),
      ]);
      if (overviewRes.success && overviewRes.data) {
        setHealthData(overviewRes.data);
      }
      if (notifsRes.success && notifsRes.notifications) {
        setNotificationsList(notifsRes.notifications);
        notifsRes.notifications.forEach((n) => seenNotificationIdsRef.current.add(n.id));
      }
    } catch (err) {
      console.error('[Health] Failed to load telemetry:', err);
    } finally {
      setLoadingHealth(false);
    }
  };

  const handleRequestPushPermission = async () => {
    if (!isNotificationSupported()) {
      toast.error('Web Notifications are not supported in this browser.');
      return;
    }
    const perm = await requestNotificationPermission();
    setPushPermission(perm);
    if (perm === 'granted') {
      toast.success('Push notifications enabled! You will be alerted on any AI model errors.');
      showPushNotification('AutoFlow Push Notifications Active', {
        body: 'You will receive real-time alerts if any AI model fails the 1-hour health check.',
        tag: 'autoflow-welcome',
      });
    } else if (perm === 'denied') {
      toast.error('Notification permission was blocked in browser settings. Please enable notifications for this site.');
    }
  };

  const handleRunHealthCheckNow = async () => {
    if (!token) return;
    setCheckingAllModels(true);
    try {
      const res = await runHealthCheckNow(token);
      if (res.success) {
        toast.success(res.message || 'Health check completed successfully!');
        await loadHealthData(undefined, true);
      } else {
        toast.error(res.error || 'Health check ping failed.');
      }
    } catch (err: any) {
      toast.error(err.message || 'Error executing health check');
    } finally {
      setCheckingAllModels(false);
    }
  };

  const handleCheckSingleModel = async (modelId: string) => {
    if (!token) return;
    setCheckingModelId(modelId);
    try {
      const res = await checkSingleModelHealth(modelId, token);
      if (res.success && res.outcome) {
        if (res.outcome.status === 'healthy') {
          toast.success(`Ping passed! Latency: ${res.outcome.latency_ms}ms`);
        } else {
          toast.error(`Ping failed: ${res.outcome.error || 'Unknown error'}`);
          if (pushPermission === 'granted') {
            showPushNotification(`AI Model Alert: ${res.outcome.model_name || 'Model'} Error`, {
              body: `Inference failed: ${res.outcome.error}`,
              tag: `model-error-${modelId}`,
            });
          }
        }
        await loadHealthData(undefined, true);
      } else {
        toast.error(res.error || 'Failed to check model health');
      }
    } catch (err: any) {
      toast.error(err.message || 'Error checking model health');
    } finally {
      setCheckingModelId(null);
    }
  };

  const handleMarkAllRead = async () => {
    if (!token) return;
    setMarkingRead(true);
    try {
      const res = await markNotificationsAsRead(token);
      if (res.success) {
        toast.success('All notifications marked as read.');
        setNotificationsList((prev) => prev.map((n) => ({ ...n, is_read: true })));
        if (healthData) {
          setHealthData({ ...healthData, unread_alerts_count: 0 });
        }
      } else {
        toast.error(res.error || 'Failed to mark read');
      }
    } catch (err: any) {
      toast.error(err.message || 'Error marking notifications read');
    } finally {
      setMarkingRead(false);
    }
  };

  const handleSendTestPush = async () => {
    if (!token) return;
    setTestingPush(true);
    try {
      const res = await sendTestNotificationApi(token);
      if (res.success) {
        toast.success('Test alert recorded in notification center!');
        if (isNotificationSupported()) {
          const currentPerm = getNotificationPermission();
          if (currentPerm === 'granted') {
            showPushNotification('AutoFlow AI Model Alert (Test)', {
              body: 'This is a test notification confirming your browser push channel is operational.',
              tag: 'test-push-' + Date.now(),
            });
          } else if (currentPerm === 'default') {
            toast.info('Enable browser push permission below to receive desktop popups.');
          } else {
            toast.warning('Browser notification permission is blocked in your browser settings.');
          }
        }
        await loadHealthData(undefined, true);
      } else {
        toast.error(res.error || 'Failed to trigger test notification');
      }
    } catch (err: any) {
      toast.error(err.message || 'Error sending test notification');
    } finally {
      setTestingPush(false);
    }
  };

  const handleConfirmDeleteAiModel = async () => {
    if (!token || !modelToDelete) return;
    setDeletingModel(true);
    try {
      const res = await deleteAiModel(token, modelToDelete.id);
      if (res.success) {
        toast.success(`AI model "${modelToDelete.name}" deleted.`);
        setAiModels((prev) => prev.filter((m) => m.id !== modelToDelete.id));
        loadHealthData(undefined, true);
        setModelToDelete(null);
      } else {
        toast.error(res.error || 'Failed to delete AI model.');
      }
    } catch (err: any) {
      toast.error('Error deleting AI model.');
    } finally {
      setDeletingModel(false);
    }
  };

  const handleTestAiModel = async (model: AiModelItem) => {
    if (!token) return;
    setTestingModelId(model.id);
    setModelTestResult(null);
    try {
      const res = await testAiModel(token, model.id);
      if (res.success) {
        toast.success(`Connected! Latency: ${res.durationMs}ms`);
        setModelTestResult({ id: model.id, reply: res.reply, durationMs: res.durationMs });
      } else {
        toast.error(res.error || 'Connection test failed.');
        setModelTestResult({ id: model.id, error: res.error });
      }
    } finally {
      setTestingModelId(null);
    }
  };

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const resolvedConnectedEmailId = campaignForm.connected_email_id || connectedEmails[0]?.id || '';
    const payloadToSave = {
      ...campaignForm,
      company_id: campaignForm.company_id || company?.id || '',
      connected_email_id: resolvedConnectedEmailId,
      ai_model_id: campaignForm.ai_model_id || aiModels[0]?.id || '',
    };
    setSavingCampaign(true);
    try {
      if (editingCampaign) {
        const res = await updateCampaign(token, editingCampaign.id, payloadToSave);
        if (res.success) {
          toast.success('Campaign updated successfully.');
          setShowCampaignModal(false);
          setEditingCampaign(null);
          loadCampaignsData(token);
        } else {
          toast.error(res.error || 'Failed to update campaign.');
        }
      } else {
        const res = await createCampaign(token, payloadToSave);
        if (res.success) {
          toast.success('Email Campaign created successfully.');
          setShowCampaignModal(false);
          setCampaignForm({
            name: '',
            description: '',
            company_id: company?.id || '',
            team_id: '',
            connected_email_id: '',
            unipile_api_key: '',
            unipile_account_id: '',
            unipile_dsn: '',
            ai_model_id: '',
            ai_prompt: '',
            status: 'active',
          });
          loadCampaignsData(token);
        } else {
          toast.error(res.error || 'Failed to create campaign.');
        }
      }
    } finally {
      setSavingCampaign(false);
    }
  };

  const handleConfirmDeleteCampaign = async () => {
    if (!token || !campaignToDelete) return;
    setDeletingCampaign(true);
    try {
      const res = await deleteCampaign(token, campaignToDelete.id);
      if (res.success) {
        toast.success(`Campaign "${campaignToDelete.name}" deleted.`);
        setCampaigns((prev) => prev.filter((c) => c.id !== campaignToDelete.id));
        setCampaignToDelete(null);
      } else {
        toast.error(res.error || 'Failed to delete campaign.');
      }
    } catch (err: any) {
      toast.error('Error deleting campaign.');
    } finally {
      setDeletingCampaign(false);
    }
  };

  const handleRunSimulateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !simulatingCampaignId) return;
    setSimulatingRun(true);
    setSimulateResult(null);
    try {
      const res = await simulateCampaignTrigger(token, simulatingCampaignId, simulateForm);
      if (res.success) {
        toast.success(`Simulation successful in ${res.durationMs}ms`);
        setSimulateResult({
          reply: res.reply || '',
          durationMs: res.durationMs || 0,
          modelUsed: res.modelUsed || '',
        });
        loadCampaignsData(token);
      } else {
        toast.error(res.error || 'Simulation failed.');
      }
    } finally {
      setSimulatingRun(false);
    }
  };

  const handleOpenCampaignLogs = async (campaign: EmailCampaignItem) => {
    if (!token) return;
    setSelectedCampaignForLogs(campaign);
    setShowLogsModal(true);
    setLoadingCampaignLogs(true);
    try {
      const res = await fetchCampaignLogs(token, campaign.id);
      if (res.success && res.logs) {
        setCampaignLogs(res.logs);
      }
    } finally {
      setLoadingCampaignLogs(false);
    }
  };

  const handleCopyCampaignWebhook = (campaign: EmailCampaignItem) => {
    navigator.clipboard.writeText(campaign.webhook_url);
    setCopiedCampaignWebhookId(campaign.id);
    toast.success('Webhook URL copied! Paste this in your Unipile dashboard.');
    setTimeout(() => setCopiedCampaignWebhookId(null), 3000);
  };

  // =========================================================================
  // OWNER AI CRON JOBS & SCHEDULER HANDLERS
  // =========================================================================

  const loadCronJobsData = async (companyId?: string, authToken?: string) => {
    const cid = companyId || company?.id;
    const tk = authToken || token;
    if (!cid || !tk) return;
    setLoadingCronJobs(true);
    try {
      const res = await fetchCronJobs(cid, tk);
      if (res.success && res.jobs) {
        setCronJobs(res.jobs);
      }
    } finally {
      setLoadingCronJobs(false);
    }
  };

  const openCreateCronModal = (preset?: 'daily_report' | 'member_message' | 'weekly_summary') => {
    setEditingCronJob(null);
    const defaultConnectedId = connectedEmails[0]?.id || '';
    const defaultAiModelId = aiModels[0]?.id || '';

    if (preset === 'daily_report') {
      setCronJobForm({
        name: 'Daily AI Inbox & Operations Report',
        description: 'Sends an AI-generated summary of open emails, SLAs, and campaign stats to the owner.',
        schedule_type: 'cron',
        cron_expression: '0 9 * * *',
        interval_minutes: 60,
        run_at: '',
        timezone: 'UTC',
        action_type: 'email_report',
        target_type: 'owner',
        target_user_id: '',
        target_email: user?.email || '',
        target_name: user?.name || 'Owner',
        connected_email_id: defaultConnectedId,
        subject: 'Daily AI Workspace Report',
        message_template: '',
        data_scope: 'all',
        ai_enabled: true,
        ai_model_id: defaultAiModelId,
        ai_prompt: 'Summarize today’s Team Inbox activity, highlight urgent unanswered emails or SLA risks, and give 3 quick action items for the owner.',
        status: 'active',
      });
    } else if (preset === 'member_message') {
      const firstMember = companyMembers.find((m) => m.role !== 'owner') || companyMembers[0];
      setCronJobForm({
        name: 'Scheduled Member Check-in Message',
        description: 'Sends an AI-personalized scheduled email/reminder to a specific team member.',
        schedule_type: 'cron',
        cron_expression: '0 10 * * 1-5',
        interval_minutes: 60,
        run_at: '',
        timezone: 'UTC',
        action_type: 'email_message',
        target_type: firstMember ? 'member' : 'custom_email',
        target_user_id: firstMember?.id || '',
        target_email: firstMember?.email || '',
        target_name: firstMember?.name || '',
        connected_email_id: defaultConnectedId,
        subject: 'Daily Check-in & Priorities',
        message_template: 'Please review any open tickets assigned to you and update their status before EOD.',
        data_scope: 'inbox',
        ai_enabled: true,
        ai_model_id: defaultAiModelId,
        ai_prompt: 'Write a friendly, concise morning check-in message referencing current open inbox count and encouraging timely replies.',
        status: 'active',
      });
    } else {
      setCronJobForm({
        name: preset === 'weekly_summary' ? 'Weekly Executive AI Digest' : '',
        description: preset === 'weekly_summary' ? 'Weekly rollup of campaigns, teams, and inbox performance.' : '',
        schedule_type: 'cron',
        cron_expression: preset === 'weekly_summary' ? '0 9 * * 1' : '0 9 * * *',
        interval_minutes: 60,
        run_at: '',
        timezone: 'UTC',
        action_type: 'email_report',
        target_type: 'owner',
        target_user_id: '',
        target_email: user?.email || '',
        target_name: user?.name || 'Owner',
        connected_email_id: defaultConnectedId,
        subject: preset === 'weekly_summary' ? 'Weekly Executive AI Digest' : '',
        message_template: '',
        data_scope: 'all',
        ai_enabled: true,
        ai_model_id: defaultAiModelId,
        ai_prompt: 'Generate an executive summary of the workspace metrics, highlighting campaign performance and team workload.',
        status: 'active',
      });
    }
    setShowCronJobModal(true);
  };

  const openEditCronModal = (job: CronJobItem) => {
    setEditingCronJob(job);
    setCronJobForm({
      name: job.name,
      description: job.description || '',
      schedule_type: job.schedule_type || 'cron',
      cron_expression: job.cron_expression || '0 9 * * *',
      interval_minutes: job.interval_minutes || 60,
      run_at: job.run_at ? new Date(job.run_at).toISOString().slice(0, 16) : '',
      timezone: job.timezone || 'UTC',
      action_type: job.action_type || 'email_report',
      target_type: job.target_type || 'owner',
      target_user_id: job.target_user_id || '',
      target_email: job.target_email || '',
      target_name: job.target_name || '',
      connected_email_id: job.connected_email_id || '',
      subject: job.subject || '',
      message_template: job.message_template || '',
      data_scope: job.data_scope || 'all',
      ai_enabled: Boolean(job.ai_enabled),
      ai_model_id: job.ai_model_id || aiModels[0]?.id || '',
      ai_prompt: job.ai_prompt || '',
      status: job.status === 'paused' ? 'paused' : 'active',
    });
    setShowCronJobModal(true);
  };

  const handleSaveCronJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !token) return;
    setSavingCronJob(true);
    try {
      const payload = {
        ...cronJobForm,
        interval_minutes: cronJobForm.schedule_type === 'interval' ? Number(cronJobForm.interval_minutes) : null,
        run_at: cronJobForm.schedule_type === 'once' && cronJobForm.run_at ? new Date(cronJobForm.run_at).toISOString() : null,
        target_user_id: cronJobForm.target_type === 'member' ? cronJobForm.target_user_id || null : null,
        connected_email_id: cronJobForm.connected_email_id || null,
        ai_model_id: cronJobForm.ai_enabled ? (cronJobForm.ai_model_id || null) : null,
      };
      const res = editingCronJob
        ? await updateCronJob(company.id, editingCronJob.id, token, payload)
        : await createCronJob(company.id, token, payload);
      if (res.success) {
        toast.success(res.message || (editingCronJob ? 'Cron job updated!' : 'Cron job scheduled!'));
        setShowCronJobModal(false);
        await loadCronJobsData(company.id, token);
      } else {
        toast.error(res.error || 'Failed to save cron job.');
      }
    } finally {
      setSavingCronJob(false);
    }
  };

  const handleToggleCronJobStatus = async (job: CronJobItem) => {
    if (!company || !token) return;
    const nextStatus = job.status === 'active' ? 'paused' : 'active';
    const res = await updateCronJob(company.id, job.id, token, { status: nextStatus });
    if (res.success) {
      toast.success(`"${job.name}" ${nextStatus === 'active' ? 'resumed' : 'paused'}.`);
      await loadCronJobsData(company.id, token);
    } else {
      toast.error(res.error || 'Failed to update status.');
    }
  };

  const handleToggleCronJobAi = async (job: CronJobItem) => {
    if (!company || !token) return;
    const nextAi = !job.ai_enabled;
    const res = await updateCronJob(company.id, job.id, token, { ai_enabled: nextAi });
    if (res.success) {
      toast.success(`AI ${nextAi ? 'enabled' : 'disabled'} for "${job.name}".`);
      await loadCronJobsData(company.id, token);
    } else {
      toast.error(res.error || 'Failed to toggle AI.');
    }
  };

  const handleRunCronJobNow = async (job: CronJobItem) => {
    if (!company || !token) return;
    setRunningCronJobId(job.id);
    try {
      const res = await runCronJobNow(company.id, job.id, token);
      if (res.success) {
        toast.success(`Executed "${job.name}" -> ${res.recipient} (${res.durationMs}ms)${res.aiUsed ? ` [${res.aiModelUsed}]` : ''}`);
      } else {
        toast.error(res.error || `Execution failed for "${job.name}".`);
      }
      await loadCronJobsData(company.id, token);
    } finally {
      setRunningCronJobId(null);
    }
  };

  const handleDeleteCronJob = async () => {
    if (!company || !token || !cronJobToDelete) return;
    setDeletingCronJob(true);
    try {
      const res = await deleteCronJob(company.id, cronJobToDelete.id, token);
      if (res.success) {
        toast.success(res.message || 'Cron job deleted.');
        setCronJobToDelete(null);
        await loadCronJobsData(company.id, token);
      } else {
        toast.error(res.error || 'Failed to delete cron job.');
      }
    } finally {
      setDeletingCronJob(false);
    }
  };

  const handleViewCronLogs = async (job: CronJobItem) => {
    if (!company || !token) return;
    setSelectedCronJobForLogs(job);
    setShowCronLogsModal(true);
    setLoadingCronJobLogs(true);
    try {
      const res = await fetchCronJobLogs(company.id, job.id, token);
      if (res.success && res.logs) {
        setCronJobLogs(res.logs);
      } else {
        setCronJobLogs([]);
      }
    } finally {
      setLoadingCronJobLogs(false);
    }
  };

  const loadApiKeys = async (authToken: string) => {
    const res = await fetchApiKeys(authToken);
    if (res.success && res.data) {
      setApiKeys(res.data);
      const hasAi = res.data.some((k: ApiKeyItem) => k.provider?.toLowerCase() === 'gemini' || k.provider?.toLowerCase() === 'openai');
      if (!hasAi) {
        setChatMessages([
          {
            role: 'assistant',
            text: '⚠️ Action Required: Please provide your Google Gemini API key in the "API Keys" tab before testing or embedding your chatbot script.',
          },
        ]);
      }
    }
  };

  const loadBillingData = async (authToken: string) => {
    setLoadingBilling(true);
    try {
      const [bStatus, pHistory] = await Promise.all([
        fetchBillingStatus(authToken),
        fetchPaymentHistory(authToken),
      ]);
      if (bStatus.success) {
        setBillingStatus(bStatus);
        try {
          localStorage.setItem('auth_billing_status', JSON.stringify(bStatus));
        } catch {}
      }
      if (pHistory.success && pHistory.payments) {
        setPaymentHistory(pHistory.payments);
      }
    } finally {
      setLoadingBilling(false);
    }
  };

  const handleSubscribePlan = async (planId: string) => {
    if (!token) return;
    setCheckoutLoading(planId);
    setBillingFeedback(null);
    try {
      const res = await createCheckoutSession(planId, token);
      if (res.success && res.url) {
        window.location.href = res.url;
      } else {
        setBillingFeedback({ text: res.error || 'Failed to start Stripe checkout session.', error: true });
      }
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleClearPayments = async () => {
    if (!token) return;
    try {
      const res = await clearPaymentHistory(token);
      if (res.success) {
        setPaymentHistory([]);
        toast.success('Payments table deleted and emptied.');
        loadBillingData(token);
      } else {
        toast.error(res.error || 'Failed to empty payments table.');
      }
    } catch {
      toast.error('Error emptying payments table.');
    }
  };

  const handleAdjustTrial = async (action: 'reset' | 'expire') => {
    if (!token) return;
    setCheckoutLoading(`trial_${action}`);
    try {
      const res = await adjustTrialPeriod(action, token);
      if (res.success) {
        toast.success(res.message || 'Trial state updated successfully.');
        loadBillingData(token);
      } else {
        toast.error(res.error || 'Failed to adjust trial.');
      }
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleOpenCustomerPortal = async () => {
    if (!token) return;
    setCheckoutLoading('portal');
    try {
      const res = await createCustomerPortal(token);
      if (res.success && res.url) {
        window.location.href = res.url;
      } else {
        setBillingFeedback({ text: res.error || 'No active Stripe customer found.', error: true });
      }
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleLogout = async () => {
    await logoutUserApi();
    dispatch(reduxLogout());
    AuthStorage.clear();
    router.push('/login');
  };

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !companyForm.name.trim()) return;

    setCompanyLoading(true);
    setCompanyFeedback(null);

    try {
      if (company && !isCreatingNewCompany) {
        const res = await updateCompany(company.id, companyForm, token);
        if (res.success && res.company) {
          setCompany(res.company);
          setCompaniesList((prev) => prev.map((c) => (c.id === res.company!.id ? res.company! : c)));
          setIsEditingCompany(false);
          toast.success('Company profile updated successfully.');
          setCompanyFeedback({ text: 'Company profile updated successfully.' });
        } else {
          toast.error(res.error || 'Failed to update company.');
          setCompanyFeedback({ text: res.error || 'Failed to update company.', error: true });
        }
      } else {
        const res = await createCompany(companyForm, token);
        if (res.success && res.company) {
          setCompaniesList((prev) => [res.company!, ...prev]);
          setCompany(res.company);
          setIsCreatingNewCompany(false);
          setIsEditingCompany(false);
          setSelectedEmbedKey(res.company.api_key || '');
          toast.success(`Company "${res.company.name}" created successfully!`);
          setCompanyFeedback({ text: `Company "${res.company.name}" created! You can now upload PDF policies and test its chatbot.` });
          loadPolicies(res.company.id, token);
          loadChatbotKeys(token, res.company.id);
          setChatMessages([
            {
              role: 'assistant',
              text: `Hello! I am the AI company assistant for ${res.company.name}. I read your uploaded policy documents from Pinecone and answer customer queries based on them. Ask me anything!`,
            },
          ]);
        } else {
          toast.error(res.error || 'Failed to create company.');
          setCompanyFeedback({ text: res.error || 'Failed to create company.', error: true });
        }
      }
    } finally {
      setCompanyLoading(false);
    }
  };

  const handleUploadPolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company || !policyTitle.trim() || !selectedFile) return;

    if (!hasActiveSubscription) {
      toast.error('Active subscription required. Please activate a plan in Billing & Plans to upload policy documents.');
      setPolicyFeedback({ text: 'Active subscription required. Please upgrade in Billing & Plans to upload PDF policies.', error: true });
      return;
    }

    if (!selectedFile.name.toLowerCase().endsWith('.pdf')) {
      toast.error('Please select a valid PDF file.');
      setPolicyFeedback({ text: 'Please select a valid PDF file.', error: true });
      return;
    }

    setPolicyUploading(true);
    setPolicyFeedback(null);

    try {
      const fileSizeKB = `${(selectedFile.size / 1024).toFixed(1)} KB`;
      const res = await uploadCompanyPolicy(
        {
          company_id: company.id,
          title: policyTitle.trim(),
          file_name: selectedFile.name,
          file_size: fileSizeKB,
          file: selectedFile,
        },
        token
      );

      if (res.success && res.policy) {
        setPolicies([res.policy, ...policies]);
        setPolicyTitle('');
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        toast.success(res.message || 'Policy document stored in R2 and indexed into Pinecone!');
        setPolicyFeedback({ text: res.message || 'Policy document stored in R2 and indexed into Pinecone.' });
      } else {
        toast.error(res.error || 'Failed to upload policy document.');
        setPolicyFeedback({ text: res.error || 'Failed to upload policy document.', error: true });
      }
    } finally {
      setPolicyUploading(false);
    }
  };

  const handleRegenerateCompanyKey = () => {
    if (!token || !company) return;
    setShowRegenKeyModal(true);
  };

  const handleConfirmRegenerateKey = async () => {
    if (!token || !company) return;
    setRegeneratingKey(true);
    try {
      const res = await regenerateCompanyApiKey(token, company.id);
      if (res.success && res.api_key) {
        const updated = { ...company, api_key: res.api_key };
        setCompany(updated);
        setCompaniesList((prev) => prev.map((c) => (c.id === company.id ? updated : c)));
        setSelectedEmbedKey(res.api_key);
        toast.success(`Primary API key for ${company.name} regenerated!`);
        setShowRegenKeyModal(false);
      } else {
        toast.error(res.error || 'Failed to rotate key.');
      }
    } catch (err: any) {
      toast.error('Error rotating key.');
    } finally {
      setRegeneratingKey(false);
    }
  };

  const handleCreateChatbotKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !company) return;

    setCreatingChatbotKey(true);
    setChatbotKeyFeedback(null);
    try {
      const res = await createChatbotKey(
        { name: newChatbotKeyName.trim() || `${company.name} Website Key`, company_id: company.id },
        token
      );
      if (res.success && res.key) {
        setChatbotKeys((prev) => [res.key!, ...prev]);
        setSelectedEmbedKey(res.key.api_key);
        setNewChatbotKeyName('');
        toast.success(`Chatbot API key "${res.key.name}" generated for ${company.name}!`);
        setChatbotKeyFeedback({ text: `Key "${res.key.name}" generated for ${company.name}! You can copy it below for your website.` });
      } else {
        toast.error(res.error || 'Failed to generate key.');
        setChatbotKeyFeedback({ text: res.error || 'Failed to generate key.', error: true });
      }
    } finally {
      setCreatingChatbotKey(false);
    }
  };

  const handleDeleteChatbotKey = (keyId: string, keyName: string) => {
    setChatbotKeyToDelete({ id: keyId, name: keyName });
  };

  const handleConfirmDeleteChatbotKey = async () => {
    if (!token || !chatbotKeyToDelete) return;
    setDeletingChatbotKey(true);
    try {
      const res = await deleteChatbotKey(chatbotKeyToDelete.id, token);
      if (res.success) {
        setChatbotKeys((prev) => prev.filter((k) => k.id !== chatbotKeyToDelete.id));
        if (selectedEmbedKey === chatbotKeyToDelete.id) {
          setSelectedEmbedKey(company?.api_key || '');
        }
        toast.success(`Chatbot key "${chatbotKeyToDelete.name}" revoked.`);
        setChatbotKeyToDelete(null);
      } else {
        toast.error(res.error || 'Failed to revoke key.');
      }
    } catch (err: any) {
      toast.error('Error revoking chatbot key.');
    } finally {
      setDeletingChatbotKey(false);
    }
  };

  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasActiveSubscription) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: isTrialExpired
            ? '⚠️ 7-Day Free Trial Expired: Your 1-week free trial has ended. Please subscribe to an active plan in Billing & Plans to continue testing or embedding your AI chatbot.'
            : '⚠️ Subscription Required: Please activate an active plan in Billing & Plans to query this AI chatbot.',
        },
      ]);
      return;
    }

    if (!hasUserAiKey) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: '⚠️ AI Model required: Please add an active AI Model (Gemini 3.1 Flash Lite, OpenAI, etc.) in the "AI Models" tab before testing or querying this chatbot.',
        },
      ]);
      return;
    }

    const activeKey = selectedEmbedKey || company?.api_key;
    if (!chatInput.trim() || !activeKey || chatLoading) return;

    const userText = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setChatLoading(true);

    try {
      const activePolicyId = selectedTesterPolicyId !== 'all' ? selectedTesterPolicyId : undefined;
      const res = await queryChatbot({
        message: userText,
        apiKey: activeKey,
        policyId: activePolicyId,
      });
      if (res.success && res.response) {
        setChatMessages((prev) => [
          ...prev,
          { role: 'assistant', text: res.response!, sources: res.sources, needsHandoff: Boolean(res.needsHandoff) },
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          { role: 'assistant', text: res.error || 'Failed to retrieve response from AI.', needsHandoff: true },
        ]);
      }
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Error connecting to chatbot server.', needsHandoff: true },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleOpenChatHandoff = (reason: 'visitor_requested' | 'ai_unanswered' = 'visitor_requested') => {
    setChatHandoffReason(reason);
    setChatHandoffForm({
      visitor_name: user?.name || '',
      visitor_email: user?.email || '',
      subject: '',
      team_id: '',
    });
    setShowChatHandoffModal(true);
  };

  const handleSubmitChatHandoff = async (e: React.FormEvent) => {
    e.preventDefault();
    const activeKey = selectedEmbedKey || company?.api_key;
    if (!activeKey) {
      toast.error('No active chatbot API key selected.');
      return;
    }
    if (!chatHandoffForm.visitor_email.trim()) {
      toast.error('Visitor email is required.');
      return;
    }
    setEscalatingChat(true);
    try {
      const selectedPol = selectedTesterPolicyId !== 'all'
        ? policies.find((p) => p.id === selectedTesterPolicyId)?.title || null
        : null;
      const res = await escalateChatbotHandoff(activeKey, {
        visitor_name: chatHandoffForm.visitor_name.trim() || 'Website Visitor',
        visitor_email: chatHandoffForm.visitor_email.trim(),
        subject: chatHandoffForm.subject.trim() || undefined,
        transcript: chatMessages.map((m) => ({ role: m.role, text: m.text })),
        reason: chatHandoffReason,
        team_id: chatHandoffForm.team_id || null,
        policy_title: selectedPol,
      });
      if (res.success) {
        setShowChatHandoffModal(false);
        setChatMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: `✓ Escalated to ${res.teamName ? `${res.teamName} Team Inbox` : 'Team Inbox'}. A human agent will follow up at ${chatHandoffForm.visitor_email.trim()}.`,
          },
        ]);
        toast.success(res.message || 'Chat transcript converted into a Team Inbox ticket.');
        if (company && token) {
          loadMembersAndTeams(company.id, token);
        }
      } else {
        toast.error(res.error || 'Failed to escalate chat to Team Inbox.');
      }
    } catch {
      toast.error('Network error while escalating chat.');
    } finally {
      setEscalatingChat(false);
    }
  };

  const handleInitiateDeletePolicy = (policy: CompanyPolicy) => {
    setPolicyToDelete(policy);
  };

  const handleDeletePolicy = (policyId: string) => {
    const targetPolicy = policies.find((p) => p.id === policyId);
    if (targetPolicy) {
      setPolicyToDelete(targetPolicy);
    }
  };

  const handleConfirmDeletePolicy = async () => {
    if (!token || !policyToDelete) return;
    const targetPolicy = policyToDelete;
    setDeletingPolicy(true);
    try {
      const res = await deleteCompanyPolicy(targetPolicy.id, token);
      if (res.success) {
        setPolicies((prev) => prev.filter((p) => p.id !== targetPolicy.id));
        toast.success(res.message || `Policy "${targetPolicy.title}" removed from knowledge base.`);
        setPolicyToDelete(null);
      } else {
        toast.error(res.error || 'Failed to delete policy document.');
      }
    } catch (err: any) {
      toast.error('Error deleting policy document.');
    } finally {
      setDeletingPolicy(false);
    }
  };

  const handleSaveUnipile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (!unipileApiKey.trim() && !unipileSettings?.api_key_masked) {
      toast.error('Please enter your Unipile API key.');
      setUnipileFeedback({ text: 'Please enter your Unipile API key.', error: true });
      return;
    }

    setUnipileSaving(true);
    setUnipileFeedback(null);

    try {
      const payload: { api_key?: string; webhook_url?: string; account_id?: string; ai_prompt?: string } = {
        webhook_url: unipileWebhookUrl.trim(),
        account_id: unipileAccountId.trim(),
        ai_prompt: unipileAiPrompt.trim(),
      };
      if (unipileApiKey.trim()) {
        payload.api_key = unipileApiKey.trim();
      }

      const res = await saveUnipileSettings(payload, token);

      if (res.success && res.settings) {
        setUnipileSettings(res.settings);
        setUnipileApiKey('');
        if (res.settings.ai_prompt !== undefined) {
          setUnipileAiPrompt(res.settings.ai_prompt);
        }
        toast.success('Unipile configuration updated successfully.');
        setUnipileFeedback({ text: 'Unipile configuration updated successfully.' });
        setTimeout(() => setUnipileFeedback(null), 3500);
      } else {
        toast.error(res.error || 'Failed to save settings.');
        setUnipileFeedback({ text: res.error || 'Failed to save settings.', error: true });
      }
    } finally {
      setUnipileSaving(false);
    }
  };

  const handleSaveEmailPrompt = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!token) return;

    setSavingPrompt(true);
    setPromptFeedback(null);

    try {
      const res = await saveEmailPrompt(unipileAiPrompt.trim(), token);
      if (res.success) {
        toast.success('AI email rules and instructions saved successfully!');
        setPromptFeedback({ text: 'AI email rules and instructions saved successfully!' });
        setTimeout(() => setPromptFeedback(null), 3500);
      } else {
        toast.error(res.error || 'Failed to save prompt instructions.');
        setPromptFeedback({ text: res.error || 'Failed to save prompt instructions.', error: true });
      }
    } finally {
      setSavingPrompt(false);
    }
  };

  const copyInboundWebhookUrl = () => {
    const url = unipileSettings?.webhook_url || `${API_BASE}/api/email/webhook`;
    navigator.clipboard.writeText(url);
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 2000);
  };

  const handleOpenEmail = async (email: InboundEmailItem) => {
    setSelectedEmail(email);
    setSelectedEmailLive(null);
    setEmailViewerTab('body');
    if (!token) return;

    setLoadingEmailDetail(true);
    try {
      const res = await fetchInboundEmailById(email.id, token);
      if (res.success) {
        if (res.email) setSelectedEmail(res.email);
        if (res.unipileLive) setSelectedEmailLive(res.unipileLive);
      }
    } finally {
      setLoadingEmailDetail(false);
    }
  };

  const handleSimulateEmail = async () => {
    if (!token) return;
    if (!hasActiveSubscription) {
      toast.error(isTrialExpired
        ? '7-Day free trial expired. Please subscribe to an active plan in Billing & Plans to process email automations.'
        : 'Active plan required to simulate email automations.');
      return;
    }
    setSimulatingEmail(true);
    try {
      const res = await simulateInboundEmail(
        {
          from_name: 'Alex Johnson',
          from_email: 'alex.johnson@enterprise-client.com',
          subject: 'Questions regarding SLA response times and data privacy',
          body: `Hello Team,\n\nWe are currently evaluating your platform for our enterprise workflow automation.\n\nCould you please clarify:\n1. What is your guaranteed uptime SLA?\n2. How are policy documents secured in vector storage?\n3. Do you support custom model timeouts and retries?\n\nLooking forward to your response,\nAlex Johnson\nVP of Technology, Enterprise Client Inc.`,
        },
        token
      );
      if (res.success && res.email) {
        setInboundEmails((prev) => [res.email!, ...prev]);
        toast.success('Simulated email arrived and saved to database!');
        setUnipileFeedback({ text: 'Simulated inbound email created and saved to database! Click to inspect below.' });
        setTimeout(() => setUnipileFeedback(null), 4000);
      } else {
        toast.error(res.error || 'Failed to simulate email.');
        setUnipileFeedback({ text: res.error || 'Failed to simulate email.', error: true });
      }
    } finally {
      setSimulatingEmail(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !token) return;

    setProfileSaving(true);
    setProfileMessage(null);
    try {
      const res = await updateProfile({ name: nameInput.trim() }, token);
      if (res.success && res.user) {
        setUser(res.user);
        AuthStorage.setUser(res.user);
        setProfileMessage({ text: 'Profile updated.' });
      } else {
        setProfileMessage({ text: res.error || 'Failed to update profile.', error: true });
      }
    } finally {
      setProfileSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !token) return;

    if (newPassword !== confirmPassword) {
      setPasswordMessage({ text: 'New passwords do not match.', error: true });
      return;
    }

    if (newPassword.length < 6) {
      setPasswordMessage({ text: 'New password must be at least 6 characters.', error: true });
      return;
    }

    setPasswordSaving(true);
    setPasswordMessage(null);
    try {
      const res = await changePassword({ currentPassword, newPassword }, token);
      if (res.success) {
        if ((res as any).token) {
          setToken((res as any).token);
        }
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setPasswordMessage({ text: 'Password changed successfully.' });
        toast.success('Password changed successfully.');
      } else {
        setPasswordMessage({ text: res.error || 'Failed to change password.', error: true });
      }
    } finally {
      setPasswordSaving(false);
    }
  };

  // Keep employees strictly in Inbox Views, Team Inboxes, and Settings
  useEffect(() => {
    if (currentCompanyRole === 'employee') {
      if (currentSection !== 'inbox' && currentSection !== 'settings') {
        setCurrentSection('inbox');
      }
    }
  }, [currentCompanyRole, currentSection]);

  if (loading) {
    return (
      <div suppressHydrationWarning className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-400">
        <div suppressHydrationWarning className="flex items-center gap-3">
          <div suppressHydrationWarning className="w-4 h-4 border-2 border-zinc-600 border-t-zinc-200 rounded-full animate-spin" />
          <span className="text-xs font-mono tracking-tight">initializing workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-zinc-950 text-zinc-100 antialiased font-sans selection:bg-zinc-800 selection:text-white">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* =========================================================================
          MINIMALIST SIDEBAR (COMPACT, PROFESSIONAL 240px)
      ========================================================================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-zinc-900/90 backdrop-blur-xl border-r border-zinc-800/80 flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col flex-1 min-h-0 overflow-hidden">
          {/* Brand header */}
          <div className="h-14 px-4 flex items-center justify-between border-b border-zinc-800/80 shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-6 h-6 rounded-md bg-white text-zinc-950 flex items-center justify-center font-bold text-xs tracking-tighter shrink-0">
                AF
              </div>
              <span className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
                AutoFlow
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                v2.0
              </span>
            </Link>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-zinc-400 hover:text-zinc-200 p-1"
            >
              ✕
            </button>
          </div>

          {/* Workspace label (hidden for employees) */}
          {currentCompanyRole !== 'employee' && (
            <div className="px-4 pt-4 pb-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                Workspace
              </span>
            </div>
          )}

          {/* Navigation Links - Strict compact row heights */}
          <nav className={`flex-1 min-h-0 overflow-y-auto px-2 pb-4 space-y-1 ${currentCompanyRole === 'employee' ? 'pt-2' : ''}`}>
            {currentCompanyRole !== 'employee' && (
              <>
                <button
                  onClick={() => {
                    setCurrentSection('overview');
                    setSidebarOpen(false);
                  }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center gap-2.5 text-xs font-medium transition-colors ${currentSection === 'overview'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                >
                  <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                    <IconOverview className={currentSection === 'overview' ? 'text-zinc-100' : 'text-zinc-400'} />
                  </div>
                  <span className="truncate">Overview</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentSection('organization');
                    setSidebarOpen(false);
                  }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${
                    currentSection === 'organization' ||
                    currentSection === 'company' ||
                    currentSection === 'members' ||
                    currentSection === 'teams'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                      <IconBuilding
                        className={
                          currentSection === 'organization' ||
                          currentSection === 'company' ||
                          currentSection === 'members' ||
                          currentSection === 'teams'
                            ? 'text-zinc-100'
                            : 'text-zinc-400'
                        }
                      />
                    </div>
                    <span className="truncate">Organization</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {(companyMembers.length > 0 || companyTeams.length > 0) && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                        {companyMembers.length}/{companyTeams.length}
                      </span>
                    )}
                    {company && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />}
                  </div>
                </button>
              </>
            )}

            {company && (
              <button
                onClick={() => {
                  setCurrentSection('teamchat');
                  setTeamChatUnread(0);
                  setSidebarOpen(false);
                }}
                className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${
                  currentSection === 'teamchat'
                    ? 'bg-zinc-800 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                    <IconMessageSquare className={currentSection === 'teamchat' ? 'text-zinc-100' : 'text-zinc-400'} />
                  </div>
                  <span className="truncate">Team Chat</span>
                </div>
                {teamChatUnread > 0 ? (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-indigo-600 text-white shrink-0 ml-2">
                    {teamChatUnread}
                  </span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 ml-2" />
                )}
              </button>
            )}

            {hasPermission('connected_emails') && currentCompanyRole === 'owner' && (
              <button
                onClick={() => {
                  setCurrentSection('connected-emails');
                  setSidebarOpen(false);
                }}
                className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${
                  currentSection === 'connected-emails' || currentSection === 'email'
                    ? 'bg-zinc-800 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                    <IconMailOpen className={currentSection === 'connected-emails' ? 'text-zinc-100' : 'text-zinc-400'} />
                  </div>
                  <span className="truncate">Connected Emails</span>
                </div>
                {connectedEmails.length > 0 && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50 shrink-0 ml-2">
                    {connectedEmails.length}
                  </span>
                )}
              </button>
            )}

            {(currentCompanyRole !== 'employee' || hasPermission('campaigns') || hasPermission('chatbot') || hasPermission('ai_models') || hasPermission('billing') || hasPermission('audit_logs') || hasPermission('cron_jobs') || hasPermission('automation_rules')) && (
              <>
                <button
                  onClick={() => {
                    setCurrentSection('email');
                    setSidebarOpen(false);
                  }}
                  style={{ display: 'none' }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'email'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                      <IconMail className={currentSection === 'email' ? 'text-zinc-100' : 'text-zinc-400'} />
                    </div>
                    <span className="truncate">Email Campaigns</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {!hasActiveSubscription && <IconLock className="w-3.5 h-3.5 text-amber-400" />}
                    {hasActiveSubscription && campaigns.length > 0 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/60">
                        {campaigns.length}
                      </span>
                    )}
                    {hasActiveSubscription && campaigns.some((c) => c.status === 'active') && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                  </div>
                </button>

                <button
                  onClick={() => {
                    setCurrentSection('chatbot');
                    setSidebarOpen(false);
                  }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'chatbot'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                      <IconMessageSquare className={currentSection === 'chatbot' ? 'text-zinc-100' : 'text-zinc-400'} />
                    </div>
                    <span className="truncate">Website Chatbot</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {!hasActiveSubscription && <IconLock className="w-3.5 h-3.5 text-amber-400" />}
                    {hasActiveSubscription && company?.api_key && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                  </div>
                </button>

                {(currentCompanyRole === 'owner' || hasPermission('cron_jobs') || hasPermission('automation_rules') || hasPermission('audit_logs')) && (
                  <>
                    <button
                      onClick={() => {
                        setCurrentSection('cron-jobs');
                        setSidebarOpen(false);
                      }}
                      style={hasPermission('cron_jobs') ? undefined : { display: 'none' }}
                      className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'cron-jobs'
                          ? 'bg-zinc-800 text-white shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                          <IconActivity className={currentSection === 'cron-jobs' ? 'text-indigo-400' : 'text-zinc-400'} />
                        </div>
                        <span className="truncate">Cron Jobs & AI</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {cronJobs.length > 0 && (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/60">
                            {cronJobs.length}
                          </span>
                        )}
                        {cronJobs.some((j) => j.status === 'active') && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setCurrentSection('rules');
                        setSidebarOpen(false);
                        if (company && token) loadWorkflowRules(company.id, token);
                      }}
                      className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'rules'
                          ? 'bg-zinc-800 text-white shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                          <IconSparkles className={currentSection === 'rules' ? 'text-amber-400' : 'text-zinc-400'} />
                        </div>
                        <span className="truncate">Automation Rules</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {workflowRules.length > 0 && (
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/60">
                            {workflowRules.length}
                          </span>
                        )}
                        {workflowRules.some((r) => r.is_active) && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setCurrentSection('audit-logs');
                        setSidebarOpen(false);
                        loadAuditLogsData();
                      }}
                      className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'audit-logs'
                          ? 'bg-zinc-800 text-white shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                          <IconCode className={currentSection === 'audit-logs' ? 'text-emerald-400' : 'text-zinc-400'} />
                        </div>
                        <span className="truncate">Webhook & Audit Logs</span>
                      </div>
                      {auditLogs.some((l) => l.status === 'failed') && (
                        <span className="w-2 h-2 rounded-full bg-rose-400 shrink-0 ml-2" title="Failed deliveries detected" />
                      )}
                    </button>
                  </>
                )}

                <div className="pt-3 pb-1 px-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    Developer
                  </span>
                </div>

                {/* AI Models Management (Multi-Provider with KEYS_HASH Encryption) */}
                <button
                  onClick={() => {
                    setCurrentSection('models');
                    setSidebarOpen(false);
                  }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'models'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                      <IconCpu className={currentSection === 'models' ? 'text-zinc-100' : 'text-zinc-400'} />
                    </div>
                    <span className="truncate">AI Models</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50 shrink-0 ml-2">
                    {aiModels.length}
                  </span>
                </button>

                {/* System & AI Models Health */}
                <button
                  onClick={() => {
                    setCurrentSection('health');
                    setSidebarOpen(false);
                  }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'health'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                      <IconActivity className={currentSection === 'health' ? 'text-zinc-100' : 'text-zinc-400'} />
                    </div>
                    <span className="truncate">System Health</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {(healthData?.unread_alerts_count || 0) > 0 ? (
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40">
                        {healthData?.unread_alerts_count}
                      </span>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    )}
                  </div>
                </button>

                <button
                  onClick={() => {
                    setCurrentSection('billing');
                    setSidebarOpen(false);
                  }}
                  className={`w-full h-9 px-2.5 rounded-md flex items-center justify-between text-xs font-medium transition-colors cursor-pointer ${currentSection === 'billing'
                      ? 'bg-zinc-800 text-white shadow-xs'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                    }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                      <IconCreditCard className={currentSection === 'billing' ? 'text-zinc-100' : 'text-zinc-400'} />
                    </div>
                    <span className="truncate">Billing & Plans</span>
                  </div>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded shrink-0 ml-2 ${
                      !isBillingLoaded
                        ? 'bg-zinc-800 text-zinc-400 border border-zinc-700/60'
                        : isPaid
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                        : isTrialActive
                        ? 'bg-indigo-950/60 text-indigo-300 border border-indigo-800/60'
                        : 'bg-rose-950/60 text-rose-400 border border-rose-800/60'
                    }`}
                  >
                    {!isBillingLoaded
                      ? 'TRIAL'
                      : isPaid
                      ? (billingStatus?.subscription?.plan_id?.toUpperCase() || 'PAID')
                      : isTrialActive
                      ? (trialCountdown.days > 0 ? `TRIAL (${trialCountdown.days}D)` : `TRIAL (${trialCountdown.hours}H)`)
                      : 'EXPIRED'}
                  </span>
                </button>
              </>
            )}

            {/* Sidebar Inbox Views & User's Team Inboxes */}
            {company && (
              <div className="pt-3 space-y-3">
                <div className="space-y-0.5">
                  <div className="px-2.5 pb-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                    Inbox Views
                  </div>
                  {[
                    { id: 'all', label: 'All Mails', count: companyMails.length },
                    { id: 'unread', label: 'Unread', count: companyMails.filter((m) => !m.is_read).length },
                    { id: 'needs_reply', label: 'Needs reply', count: companyMails.filter((m) => m.reply_status !== 'replied').length },
                    {
                      id: 'at_risk',
                      label: 'At-risk threads',
                      count: companyMails.filter((m) => getMailSlaStatus(m)?.atRisk).length,
                    },
                    { id: 'breached', label: 'Breached', count: companyMails.filter((m) => getMailSlaStatus(m)?.overdue).length },
                    { id: 'done', label: 'Done', count: companyMails.filter((m) => m.reply_status === 'replied').length },
                  ].map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setInboxStatusFilter(v.id as any);
                        setInboxBucketFilter('all');
                        if (v.id === 'all') setSelectedInboxTeamId('all');
                        setCurrentSection('inbox');
                        setSidebarOpen(false);
                      }}
                      className={`w-full h-8 px-2.5 rounded-md flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        currentSection === 'inbox' && inboxStatusFilter === v.id
                          ? 'bg-zinc-800 text-white font-medium'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                      }`}
                    >
                      <span className={`truncate ${v.id === 'unread' && v.count > 0 ? 'font-semibold text-indigo-300' : ''}`}>
                        {v.label}
                      </span>
                      <span
                        className={`text-[10px] font-mono ${
                          v.id === 'unread' && v.count > 0
                            ? 'px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                            : 'text-zinc-500'
                        }`}
                      >
                        {v.count}
                      </span>
                    </button>
                  ))}
                </div>

                {(canManageCompany ? companyTeams : myAssignedTeams).length > 0 && (
                  <div className="space-y-0.5 pt-2 border-t border-zinc-800/70">
                    <div className="px-2.5 pb-1 text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      Team Inboxes
                    </div>
                    {(canManageCompany ? companyTeams : myAssignedTeams).map((team, idx) => {
                      const dotColors = ['bg-emerald-400', 'bg-indigo-400', 'bg-amber-400', 'bg-sky-400', 'bg-rose-400'];
                      const teamUnreadCount = companyMails.filter(
                        (m) =>
                          (m.team_id === team.id || (Array.isArray(m.team_ids) && m.team_ids.includes(team.id))) &&
                          !m.is_read
                      ).length;
                      return (
                        <button
                          key={team.id}
                          type="button"
                          onClick={() => {
                            setSelectedInboxTeamId(team.id);
                            setCurrentSection('inbox');
                            setSidebarOpen(false);
                          }}
                          className={`w-full h-8 px-2.5 rounded-md flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                            currentSection === 'inbox' && selectedInboxTeamId === team.id
                              ? 'bg-indigo-950/50 text-indigo-300 border border-indigo-800/60 font-medium'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${dotColors[idx % dotColors.length]}`} />
                            <span className={`truncate ${teamUnreadCount > 0 ? 'font-semibold text-zinc-100' : ''}`}>
                              {team.name}
                            </span>
                          </div>
                          {teamUnreadCount > 0 && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shrink-0">
                              {teamUnreadCount}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => {
                setCurrentSection('settings');
                setSidebarOpen(false);
              }}
              className={`w-full h-9 px-2.5 rounded-md flex items-center gap-2.5 text-xs font-medium transition-colors cursor-pointer ${currentSection === 'settings'
                  ? 'bg-zinc-800 text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
            >
              <div className="w-4 h-4 shrink-0 flex items-center justify-center">
                <IconSettings className={currentSection === 'settings' ? 'text-zinc-100' : 'text-zinc-400'} />
              </div>
              <span className="truncate">Settings</span>
            </button>
          </nav>
        </div>

        {/* User profile & session bottom bar */}
        <div className="p-3 border-t border-zinc-800/80 bg-zinc-950/40">
          <div className="flex items-center justify-between px-1.5 py-1">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[11px] font-medium text-zinc-200 shrink-0">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div className="min-w-0 truncate">
                <div className="text-xs font-medium text-zinc-200 truncate">{user?.name}</div>
                <div className="text-[10px] font-mono text-zinc-500 truncate">{user?.email}</div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="text-[11px] font-mono text-zinc-400 hover:text-zinc-200 p-1 hover:bg-zinc-800 rounded transition-colors shrink-0"
              title="Sign out"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* =========================================================================
          MAIN APPLICATION SHELL
      ========================================================================= */}
      <div className={`flex-1 lg:pl-60 flex flex-col ${currentSection === 'inbox' ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
        {/* Sleek Top Bar */}
        <header className="h-14 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Breadcrumb path */}
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-zinc-500">dashboard</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-200 capitalize font-medium">{currentSection}</span>
            </div>
          </div>

          {/* Middle: 7-Day Free Trial Live Countdown Pill (hidden for employees) */}
          {currentCompanyRole !== 'employee' && isTrialActive && !isPaid && (
            <div className="flex items-center gap-2 sm:gap-2.5 px-3 py-1 sm:py-1.5 rounded-full bg-gradient-to-r from-indigo-950/80 via-zinc-900 to-purple-950/80 border border-indigo-500/40 shadow-sm text-xs font-mono">
              <div className="flex items-center gap-1.5 text-indigo-300 font-semibold text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse shrink-0" />
                <span className="hidden sm:inline">7-Day Free Trial:</span>
                <span className="sm:hidden">Trial:</span>
              </div>

              {/* Digital Live Ticking Clock */}
              <div className="flex items-center gap-1 font-bold text-[11px] text-white tracking-wider">
                <span className="bg-zinc-950/90 px-1.5 py-0.5 rounded border border-indigo-500/30 text-indigo-300">
                  {trialCountdown.days}d
                </span>
                <span className="text-zinc-600">:</span>
                <span className="bg-zinc-950/90 px-1.5 py-0.5 rounded border border-indigo-500/30 text-indigo-300">
                  {String(trialCountdown.hours).padStart(2, '0')}h
                </span>
                <span className="text-zinc-600">:</span>
                <span className="bg-zinc-950/90 px-1.5 py-0.5 rounded border border-indigo-500/30 text-indigo-300">
                  {String(trialCountdown.minutes).padStart(2, '0')}m
                </span>
                <span className="text-zinc-600">:</span>
                <span className="bg-zinc-950/90 px-1.5 py-0.5 rounded border border-indigo-500/30 text-indigo-400">
                  {String(trialCountdown.seconds).padStart(2, '0')}s
                </span>
              </div>

              <span className="text-zinc-600 text-[10px] hidden sm:inline">•</span>

              <button
                type="button"
                onClick={() => setCurrentSection('billing')}
                className="text-[10px] font-semibold text-indigo-300 hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                title="View subscription plans"
              >
                Upgrade Plan →
              </button>
            </div>
          )}

          {/* If Trial Expired (hidden for employees) */}
          {currentCompanyRole !== 'employee' && isTrialExpired && !isPaid && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs font-mono shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
              <span className="text-[11px] font-semibold">Trial Expired</span>
              <span className="text-zinc-600">•</span>
              <button
                type="button"
                onClick={() => setCurrentSection('billing')}
                className="text-[10px] font-semibold text-rose-300 hover:text-white underline underline-offset-2 cursor-pointer"
              >
                Upgrade to Unlock →
              </button>
            </div>
          )}

          <div className="flex items-center gap-3">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="h-8 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 text-zinc-200 text-[11px] font-medium flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            {/* Browser Notification Permission Button / Indicator */}
            {isNotificationSupported() && (
              pushPermission === 'granted' ? (
                <span
                  className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-950/40 border border-emerald-800/60 text-emerald-300"
                  title="Desktop email notifications are enabled"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Alerts On</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestPushPermission}
                  className="h-8 px-2.5 rounded-lg bg-amber-950/40 hover:bg-amber-900/50 border border-amber-700/70 text-amber-200 text-[11px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Enable browser desktop notifications for incoming emails"
                >
                  <span>🔔</span>
                  <span className="hidden sm:inline">Enable Alerts</span>
                </button>
              )
            )}

            {/* Multi-Company / Chatbot Switcher Dropdown */}
            <div className="relative">
              <button
                disabled={Boolean(switchingCompanyName)}
                onClick={() => setCompanyDropdownOpen(!companyDropdownOpen)}
                className="h-8 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-200 font-medium flex items-center gap-2 transition-all cursor-pointer disabled:opacity-70"
                title="Switch active company or chatbot"
              >
                {switchingCompanyName ? (
                  <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin shrink-0" />
                ) : (
                  <IconBuilding className="w-3.5 h-3.5 text-zinc-400" />
                )}
                <span className="max-w-[130px] truncate">
                  {switchingCompanyName ? `Switching...` : (company ? company.name : 'Select Company')}
                </span>
                <IconChevronDown className="w-3 h-3 text-zinc-500" />
              </button>

              {switchingCompanyName && (
                <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="px-6 py-5 rounded-2xl bg-zinc-900 border border-zinc-700 shadow-2xl flex items-center gap-4 max-w-sm w-full">
                    <div className="w-9 h-9 rounded-xl bg-indigo-950/60 border border-indigo-700/60 flex items-center justify-center shrink-0">
                      <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-zinc-100 truncate">
                        Switching to {switchingCompanyName}...
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                        Loading members, teams, inbox &amp; policies
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {companyDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setCompanyDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-1.5 w-64 rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl z-50 p-1.5 space-y-1">
                    <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Companies & Chatbots ({companiesList.length})
                    </div>

                    <div className="max-h-56 overflow-y-auto space-y-0.5">
                      {companiesList.map((comp) => (
                        <button
                          key={comp.id}
                          onClick={() => handleSelectCompany(comp)}
                          className={`w-full px-2.5 py-2 rounded-lg text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${company?.id === comp.id
                              ? 'bg-zinc-800 text-white'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                            }`}
                        >
                          <div className="truncate">
                            <div className="font-medium truncate">{comp.name}</div>
                            {comp.industry && (
                              <div className="text-[10px] text-zinc-500 truncate">{comp.industry}</div>
                            )}
                          </div>
                          {company?.id === comp.id && (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 ml-2" />
                          )}
                        </button>
                      ))}
                    </div>

                    {currentCompanyRole !== 'employee' && user?.accountType !== 'company_user' && (
                      <div className="pt-1 border-t border-zinc-800/80">
                        <button
                          onClick={handleStartCreateCompany}
                          className="w-full px-2.5 py-2 rounded-lg text-left text-xs font-medium text-emerald-400 hover:bg-emerald-950/30 flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <IconPlus className="w-3.5 h-3.5" />
                          <span>Create New Company</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* System status pill (hidden for employees) */}
            {currentCompanyRole !== 'employee' && (
              <button
                type="button"
                onClick={() => setCurrentSection('health')}
                className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-mono bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 transition-colors cursor-pointer"
                title="View System & AI Model Health Telemetry"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    healthData?.overall_status === 'degraded'
                      ? 'bg-rose-400 animate-pulse'
                      : 'bg-emerald-400'
                  }`}
                />
                <span>
                  {healthData?.overall_status === 'degraded'
                    ? 'Degraded (Action Needed)'
                    : 'System Operational'}
                </span>
              </button>
            )}
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main
          className={
            currentSection === 'inbox'
              ? 'flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden'
              : 'flex-1 p-6 sm:p-8 max-w-6xl w-full mx-auto space-y-8'
          }
        >
          {/* =========================================================================
              VIEW 1: OVERVIEW (MODERN EXECUTIVE SUMMARY)
          ========================================================================= */}
          {currentSection === 'overview' && (
            <div className="space-y-6">
              {/* Header Title Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-zinc-800">
                <div>
                  <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                    Welcome back, {user?.name?.split(' ')[0]}
                  </h1>
                  <p className="text-xs text-zinc-400 mt-1">
                    Telemetry, email campaign stats, and multi-model AI automation endpoints.
                  </p>
                </div>

                {currentCompanyRole !== 'employee' && (
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setCurrentSection('company')}
                      className="px-3 py-1.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-950 hover:bg-white transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconBuilding className="w-3.5 h-3.5" />
                      <span>{company ? 'Manage Company' : 'Setup Company'}</span>
                    </button>
                    <button
                      onClick={() => setCurrentSection('billing')}
                      className="px-3 py-1.5 rounded-md text-xs font-medium border border-amber-700/80 bg-amber-950/40 text-amber-300 hover:bg-amber-900/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconCreditCard className="w-3.5 h-3.5 text-amber-400" />
                      <span>{hasActiveSubscription ? 'Billing & Plan' : 'Pay Subscription'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Paywall Banner for Inactive Subscription (hidden for employees) */}
              {currentCompanyRole !== 'employee' && !hasActiveSubscription && (
                <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-900/60 border border-amber-700/60 flex items-center justify-center text-amber-300 shrink-0">
                      <IconLock className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-amber-200">
                        {isTrialExpired ? '7-Day Free Trial Ended — Payment Required' : 'Subscription Inactive — Payment Required'}
                      </h3>
                      <p className="text-[11px] text-amber-300/80 mt-0.5">
                        {isTrialExpired
                          ? 'Your 1-week free trial has expired. Unipile email automation and custom chatbot embeddings are paused until payment is made.'
                          : 'Unipile email automation and custom chatbot embeddings are locked until payment is made. Select a plan to activate all features immediately.'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentSection('billing')}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-xs transition-colors shrink-0 cursor-pointer self-start sm:self-auto flex items-center gap-1.5"
                  >
                    <span>Choose Plan & Pay</span>
                    <span>→</span>
                  </button>
                </div>
              )}

              {/* Minimalist Metrics Grid (hidden for employees) */}
              {currentCompanyRole !== 'employee' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Metric 1: Company */}
                <div
                  onClick={() => setCurrentSection('company')}
                  className="group p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-zinc-400 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Company</span>
                    <IconBuilding className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                  </div>
                  <div className="text-base font-semibold truncate text-zinc-100">
                    {company ? company.name : 'Not Created Yet'}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    {company ? (company.industry || 'Active organization') : 'Click to register profile'}
                  </div>
                </div>

                {/* Metric 2: Email Campaigns */}
                <div
                  onClick={() => setCurrentSection('email')}
                  className="group p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-zinc-400 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Email Campaigns</span>
                    <IconMail className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                  </div>
                  <div className="text-2xl font-semibold tracking-tight text-zinc-100">
                    {campaigns.length}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    {campaigns.length === 1 ? '1 active campaign' : `${campaigns.length} campaigns configured`}
                  </div>
                </div>

                {/* Metric 3: Inbound Emails Feed */}
                <div
                  onClick={() => setCurrentSection('email')}
                  className="group p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-zinc-400 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Inbound Feed</span>
                    <IconMailOpen className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`w-2 h-2 rounded-full ${inboundEmails.length > 0 ? 'bg-emerald-400' : 'bg-zinc-600'}`}
                    />
                    <span className="text-sm font-semibold text-zinc-100">
                      {inboundEmails.length} Inbound Mail{inboundEmails.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    Unipile webhook stream
                  </div>
                </div>

                {/* Metric 4: Connected AI Models */}
                <div
                  onClick={() => setCurrentSection('models')}
                  className="group p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-zinc-400 mb-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">AI Models</span>
                    <IconCpu className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 transition-colors" />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-sm font-semibold text-zinc-100">
                      {aiModels.length} Model{aiModels.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-1">
                    {apiKeys.length > 0 ? `${apiKeys.length} integration key${apiKeys.length === 1 ? '' : 's'}` : 'Click to configure'}
                  </div>
                </div>
              </div>
              )}

              {/* Status details split panels (hidden for employees) */}
              {currentCompanyRole !== 'employee' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Panel 1: Connected AI Models Hub */}
                <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                      <IconCpu className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Connected AI Models</span>
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500">{aiModels.length} configured</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Custom LLM models for Unipile email automation and chatbots with authenticated AES-256 encrypted credentials.
                  </p>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/80 font-mono text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-zinc-500">Active Providers</span>
                      <span className="text-indigo-400">
                        {aiModels.length > 0
                          ? Array.from(new Set(aiModels.map((m) => m.provider.toUpperCase()))).join(', ')
                          : 'None yet'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-zinc-500">Integration API Keys</span>
                      <span className="text-zinc-200">{apiKeys.length} saved</span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-zinc-500">Default Model</span>
                      <span className="text-emerald-400">
                        {aiModels[0]?.name || 'Gemini 3.1 Flash Lite'}
                      </span>
                    </div>
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setCurrentSection('models')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <span>Manage AI Models</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                {/* Panel 2: Unipile Email Campaigns */}
                <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                      <IconMail className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Unipile Email Campaigns</span>
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500">{campaigns.length} campaigns</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Webhook-driven automated email responses with custom prompts, Unipile API synchronization, and real-time execution logs.
                  </p>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/80 font-mono text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-zinc-500">Active Campaigns</span>
                      <span className="text-emerald-400">{campaigns.length} active</span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-zinc-500">Inbound Logged</span>
                      <span className="text-zinc-200">{inboundEmails.length} messages</span>
                    </div>
                    <div className="flex items-center justify-between text-zinc-400">
                      <span className="text-zinc-500">Inbound Endpoint</span>
                      <span className="text-zinc-200 truncate max-w-[200px]">/api/campaigns/webhook/:token</span>
                    </div>
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setCurrentSection('email')}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <span>Manage Email Campaigns</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
              )}

              {/* My Teams & Incoming Mails Overview Row (Visible to all team members) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* My Assigned Teams */}
                <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                      <IconLayers className="w-3.5 h-3.5 text-indigo-400" />
                      <span>My Teams</span>
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {myAssignedTeams.length} assigned
                    </span>
                  </div>

                  {myAssignedTeams.length === 0 ? (
                    <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-500 font-mono">
                      You are not assigned to any team yet in {company?.name || 'this company'}.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {myAssignedTeams.map((team) => (
                        <div
                          key={team.id}
                          className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/80 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-zinc-100">{team.name}</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/70">
                              {team.members.length} {team.members.length === 1 ? 'member' : 'members'}
                            </span>
                          </div>
                          {team.description && (
                            <p className="text-[11px] text-zinc-400">{team.description}</p>
                          )}
                          <div className="flex flex-wrap gap-1 pt-1">
                            {team.members.map((tm) => (
                              <span
                                key={tm.id}
                                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                              >
                                {tm.name || tm.email.split('@')[0]}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setCurrentSection('teams')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All Teams</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                {/* Recent Incoming Mails */}
                <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                      <IconMailOpen className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Incoming Mails</span>
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500">
                      {companyMails.length} total
                    </span>
                  </div>

                  {companyMails.length === 0 ? (
                    <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800/80 text-xs text-zinc-500 font-mono">
                      No incoming emails received yet for {company?.name || 'this company'}.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {companyMails.slice(0, 5).map((mail) => (
                        <div
                          key={mail.id}
                          onClick={() => {
                            handleOpenCompanyMail(mail);
                            setCurrentSection('inbox');
                          }}
                          className="p-3 rounded-lg bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 cursor-pointer transition-colors space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-zinc-100 truncate">
                              {mail.from_name || mail.from_email || 'Unknown Sender'}
                            </span>
                            <span
                              className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full shrink-0 ${
                                mail.reply_status === 'replied'
                                  ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/70'
                                  : 'bg-indigo-950/60 text-indigo-300 border border-indigo-800/70'
                              }`}
                            >
                              {mail.reply_status}
                            </span>
                          </div>
                          <div className="text-[11px] font-medium text-zinc-300 truncate">{mail.subject}</div>
                          <div className="text-[10px] font-mono text-zinc-500 truncate">
                            {mail.snippet || mail.body}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setCurrentSection('inbox')}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <span>Open Full Inbox ({companyMails.length})</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Team & SLA Analytics Dashboard (Visible to Owner & Admin) */}
              {currentCompanyRole !== 'employee' && company && (
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-sm font-semibold text-zinc-100">Team &amp; SLA Analytics</h2>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/70">
                          LIVE KPIs
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        First-response speed, team SLA compliance vs. breach rates, member resolution volume, AI vs. human handling, and busiest hours.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (token && company) loadMembersAndTeams(company.id, token);
                        }}
                        disabled={loadingAnalytics}
                        className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <IconRefresh className={`w-3.5 h-3.5 ${loadingAnalytics ? 'animate-spin' : ''}`} />
                        <span>Refresh</span>
                      </button>
                      {currentCompanyRole === 'owner' && (
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentSection('cron-jobs');
                            openCreateCronModal('weekly_summary');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Schedule Weekly KPI Email →</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {!analyticsData ? (
                    <div className="p-8 text-center text-xs font-mono text-zinc-500">
                      {loadingAnalytics ? 'Calculating Team & SLA analytics...' : 'No analytics data available yet.'}
                    </div>
                  ) : (
                    <>
                      {/* Top KPI Summary Cards */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Avg First-Response Time
                          </span>
                          <div className="text-xl font-bold font-mono text-zinc-100">
                            {analyticsData.summary.avgFirstResponseMinutes >= 60
                              ? `${Math.floor(analyticsData.summary.avgFirstResponseMinutes / 60)}h ${analyticsData.summary.avgFirstResponseMinutes % 60}m`
                              : `${analyticsData.summary.avgFirstResponseMinutes}m`}
                          </div>
                          <span className="text-[11px] text-zinc-500">Across resolved threads</span>
                        </div>

                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            SLA Compliance Rate
                          </span>
                          <div
                            className={`text-xl font-bold font-mono ${
                              analyticsData.summary.overallSlaComplianceRate >= 85
                                ? 'text-emerald-400'
                                : analyticsData.summary.overallSlaComplianceRate >= 65
                                ? 'text-amber-400'
                                : 'text-rose-400'
                            }`}
                          >
                            {analyticsData.summary.overallSlaComplianceRate}%
                          </div>
                          <span className="text-[11px] text-zinc-500">
                            {analyticsData.summary.totalBreached} breached
                          </span>
                        </div>

                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            AI vs. Human Resolved
                          </span>
                          <div className="text-xl font-bold font-mono text-indigo-300">
                            {analyticsData.summary.aiHandledCount} / {analyticsData.summary.humanHandledCount}
                          </div>
                          <span className="text-[11px] text-zinc-500">
                            {analyticsData.summary.resolvedCount} total resolved
                          </span>
                        </div>

                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            Total Inbox Volume
                          </span>
                          <div className="text-xl font-bold font-mono text-zinc-100">
                            {analyticsData.summary.totalEmails}
                          </div>
                          <span className="text-[11px] text-zinc-500">
                            {analyticsData.summary.openCount} currently open
                          </span>
                        </div>
                      </div>

                      {/* Middle Row: Team SLA Compliance & Member Resolution Volume */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* SLA Compliance vs Breach per Team */}
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                              SLA Compliance vs. Breach by Team
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-500">
                              {analyticsData.teamSla.length} teams
                            </span>
                          </div>
                          {analyticsData.teamSla.length === 0 ? (
                            <p className="text-xs text-zinc-500 font-mono">No teams configured yet.</p>
                          ) : (
                            <div className="space-y-3">
                              {analyticsData.teamSla.map((t) => {
                                const total = Math.max(1, t.total);
                                const compPct = Math.round(((t.compliant + t.atRisk) / total) * 100);
                                const breachPct = 100 - compPct;
                                return (
                                  <div key={t.teamId} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="font-medium text-zinc-200">{t.teamName}</span>
                                      <span className="text-[11px] font-mono text-zinc-400">
                                        {t.complianceRate}% SLA ({t.compliant + t.atRisk} ok / {t.breached} breached)
                                      </span>
                                    </div>
                                    <div className="h-2.5 w-full rounded-full bg-zinc-900 overflow-hidden flex">
                                      <div
                                        className="h-full bg-emerald-500 transition-all"
                                        style={{ width: `${t.total > 0 ? compPct : 100}%` }}
                                      />
                                      {t.breached > 0 && (
                                        <div
                                          className="h-full bg-rose-500 transition-all"
                                          style={{ width: `${breachPct}%` }}
                                        />
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Resolution Volume per Team Member */}
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                              Resolution Volume per Member
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-500">
                              {analyticsData.memberResolution.length} members
                            </span>
                          </div>
                          {analyticsData.memberResolution.length === 0 ? (
                            <p className="text-xs text-zinc-500 font-mono">No members added yet.</p>
                          ) : (
                            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                              {analyticsData.memberResolution.map((mem) => {
                                const maxAssigned = Math.max(
                                  1,
                                  ...analyticsData.memberResolution.map((x) => x.assignedTotal)
                                );
                                const barPct = Math.round((mem.resolvedCount / maxAssigned) * 100);
                                return (
                                  <div key={mem.memberId} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                      <span className="text-zinc-200 truncate">{mem.name}</span>
                                      <span className="text-[11px] font-mono text-zinc-400 shrink-0">
                                        {mem.resolvedCount} resolved / {mem.assignedTotal} assigned ({mem.resolutionRate}%)
                                      </span>
                                    </div>
                                    <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                                      <div
                                        className="h-full bg-indigo-500 rounded-full transition-all"
                                        style={{ width: `${barPct}%` }}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bottom Row: AI vs Human Ratio + Busiest Hours Bar Chart */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-3">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                            AI-Handled vs. Human-Handled
                          </h3>
                          {(() => {
                            const totalHandled =
                              analyticsData.summary.aiHandledCount + analyticsData.summary.humanHandledCount;
                            const aiPct =
                              totalHandled > 0
                                ? Math.round((analyticsData.summary.aiHandledCount / totalHandled) * 100)
                                : 0;
                            const humanPct = totalHandled > 0 ? 100 - aiPct : 0;
                            return (
                              <div className="space-y-3">
                                <div className="h-4 w-full rounded-full bg-zinc-900 overflow-hidden flex">
                                  <div className="h-full bg-indigo-500" style={{ width: `${aiPct}%` }} />
                                  <div className="h-full bg-emerald-500" style={{ width: `${humanPct}%` }} />
                                </div>
                                <div className="space-y-1.5 text-xs font-mono">
                                  <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-indigo-300">
                                      <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500" /> AI-Handled
                                    </span>
                                    <span className="text-zinc-200">
                                      {analyticsData.summary.aiHandledCount} ({aiPct}%)
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 text-emerald-300">
                                      <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Human-Handled
                                    </span>
                                    <span className="text-zinc-200">
                                      {analyticsData.summary.humanHandledCount} ({humanPct}%)
                                    </span>
                                  </div>
                                </div>
                              </div>
                            );
                          })()}
                        </div>

                        <div className="lg:col-span-2 p-4 rounded-xl bg-zinc-950 border border-zinc-800/80 space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                              Busiest Hours (24h Email Volume)
                            </h3>
                            <span className="text-[10px] font-mono text-zinc-500">
                              Peak:{' '}
                              {(() => {
                                const peak = [...analyticsData.busiestHours].sort((a, b) => b.count - a.count)[0];
                                return peak ? `${peak.label} (${peak.count})` : '—';
                              })()}
                            </span>
                          </div>
                          <div className="h-28 flex items-end gap-1 pt-2">
                            {(() => {
                              const maxHour = Math.max(1, ...analyticsData.busiestHours.map((h) => h.count));
                              return analyticsData.busiestHours.map((h) => {
                                const heightPct = Math.max(h.count > 0 ? 12 : 4, Math.round((h.count / maxHour) * 100));
                                return (
                                  <div
                                    key={h.hour}
                                    title={`${h.label}: ${h.count} email(s)`}
                                    className="flex-1 flex flex-col items-center justify-end gap-1 h-full group"
                                  >
                                    <div
                                      className={`w-full rounded-t transition-all ${
                                        h.count > 0
                                          ? 'bg-indigo-500/80 group-hover:bg-indigo-400'
                                          : 'bg-zinc-800/70'
                                      }`}
                                      style={{ height: `${heightPct}%` }}
                                    />
                                    {h.hour % 4 === 0 && (
                                      <span className="text-[9px] font-mono text-zinc-500">{h.hour}h</span>
                                    )}
                                  </div>
                                );
                              });
                            })()}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              COMBINED VIEW HEADER: ORGANIZATION (COMPANY + MEMBERS + TEAMS)
              Preserves the existing standalone company, members, and teams sections below.
          ========================================================================= */}
          {currentSection === 'organization' && (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200 shrink-0">
                  <IconBuilding className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                      Organization
                    </h1>
                    {company && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/50 text-emerald-300 border border-emerald-800/60 truncate max-w-[200px]">
                        {company.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Segmented Sub-Tab Switcher */}
              <div className="inline-flex items-center p-1 rounded-xl bg-zinc-900 border border-zinc-800 shrink-0 self-start sm:self-auto">
                {(
                  [
                    {
                      id: 'company',
                      label: 'Company',
                      icon: <IconBuilding className="w-3.5 h-3.5" />,
                      badge: company ? '●' : null,
                      badgeClass: 'text-emerald-400 text-[10px]',
                    },
                    {
                      id: 'members',
                      label: 'Members',
                      icon: <IconUsers className="w-3.5 h-3.5" />,
                      badge: companyMembers.length > 0 ? String(companyMembers.length) : null,
                      badgeClass: 'text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-300',
                    },
                    {
                      id: 'teams',
                      label: 'Teams',
                      icon: <IconLayers className="w-3.5 h-3.5" />,
                      badge: companyTeams.length > 0 ? String(companyTeams.length) : null,
                      badgeClass: 'text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-300',
                    },
                    {
                      id: 'roles',
                      label: 'Roles',
                      icon: <IconLock className="w-3.5 h-3.5" />,
                      badge: customRoles.length > 0 ? String(customRoles.length) : null,
                      badgeClass: 'text-[10px] font-mono px-1.5 py-0.2 rounded bg-indigo-950/70 text-indigo-300 border border-indigo-800/60',
                    },
                  ] as const
                ).map((tab) => {
                  const active = orgActiveTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setOrgActiveTab(tab.id)}
                      className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-zinc-800 text-white shadow-xs'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                      {tab.badge && <span className={tab.badgeClass}>{tab.badge}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 2: COMPANY PAGE (REGISTRATION & PDF UPLOAD TO PINECONE)
          ========================================================================= */}
          {(currentSection === 'company' || (currentSection === 'organization' && orgActiveTab === 'company')) && (
            <div className="space-y-6">
              {/* Alert Feedback */}
              {companyFeedback && (
                <div
                  className={`p-3.5 rounded-lg text-xs font-mono flex items-center justify-between ${companyFeedback.error
                      ? 'bg-rose-950/40 border border-rose-900/80 text-rose-300'
                      : 'bg-emerald-950/40 border border-emerald-900/80 text-emerald-300'
                    }`}
                >
                  <span>{companyFeedback.text}</span>
                  <button onClick={() => setCompanyFeedback(null)} className="hover:text-white">✕</button>
                </div>
              )}

              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <h2 className="text-base font-semibold text-zinc-100">
                    Company Profiles & Policy Knowledge Base
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Manage multiple companies. Each organization has its own isolated Pinecone vector knowledge base and chatbot.
                  </p>
                </div>
                <button
                  onClick={handleStartCreateCompany}
                  className="px-3 py-1.5 rounded-md bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-medium transition-colors flex items-center gap-1.5 shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  <IconPlus className="w-3.5 h-3.5" />
                  <span>New Company</span>
                </button>
              </div>

              {/* Company Switcher Tabs */}
              {companiesList.length > 0 && !isCreatingNewCompany && (
                <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-zinc-800/80">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mr-1 shrink-0">
                    Organizations ({companiesList.length}):
                  </span>
                  {companiesList.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleSelectCompany(c)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 flex items-center gap-2 cursor-pointer ${company?.id === c.id
                          ? 'bg-zinc-800 text-white border border-zinc-700 shadow-xs'
                          : 'bg-zinc-950 text-zinc-400 hover:text-zinc-200 border border-zinc-800/80 hover:border-zinc-700'
                        }`}
                    >
                      <IconBuilding className="w-3.5 h-3.5" />
                      <span>{c.name}</span>
                      {company?.id === c.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* State A: Company Not Created Yet OR Editing OR Creating New */}
              {(!company || isEditingCompany || isCreatingNewCompany) && (
                <div className="p-6 rounded-xl bg-zinc-900/70 border border-zinc-800/80 max-w-2xl space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold tracking-tight text-zinc-100">
                        {isCreatingNewCompany
                          ? 'Register New Company'
                          : company
                            ? 'Edit Company Profile'
                            : 'Register First Company'}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {isCreatingNewCompany
                          ? 'Set up a new company with its own independent policy knowledge base and chatbot.'
                          : 'Update organization profile details.'}
                      </p>
                    </div>
                    {(isEditingCompany || (isCreatingNewCompany && companiesList.length > 0)) && (
                      <button
                        onClick={() => {
                          setIsEditingCompany(false);
                          setIsCreatingNewCompany(false);
                        }}
                        className="text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSaveCompany} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Technologies Inc."
                        value={companyForm.name}
                        onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1.5">
                          Industry
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Enterprise Software"
                          value={companyForm.industry}
                          onChange={(e) => setCompanyForm({ ...companyForm, industry: e.target.value })}
                          className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 font-sans"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1.5">
                          Website
                        </label>
                        <input
                          type="url"
                          placeholder="https://acme.com"
                          value={companyForm.website}
                          onChange={(e) => setCompanyForm({ ...companyForm, website: e.target.value })}
                          className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1.5">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Brief synopsis of company operations..."
                        value={companyForm.description}
                        onChange={(e) => setCompanyForm({ ...companyForm, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 resize-none font-sans"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={companyLoading}
                        className="px-4 py-2 rounded-md bg-zinc-100 text-zinc-950 hover:bg-white font-medium text-xs transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                      >
                        {companyLoading ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                            <span>{isCreatingNewCompany ? 'Creating Company...' : 'Saving Changes...'}</span>
                          </>
                        ) : isCreatingNewCompany ? (
                          'Create Company'
                        ) : company ? (
                          'Update Company'
                        ) : (
                          'Save Company Profile'
                        )}
                      </button>
                      {(isEditingCompany || (isCreatingNewCompany && companiesList.length > 0)) && (
                        <button
                          type="button"
                          disabled={companyLoading}
                          onClick={() => {
                            setIsEditingCompany(false);
                            setIsCreatingNewCompany(false);
                          }}
                          className="px-3 py-2 rounded-md text-zinc-400 hover:text-zinc-200 text-xs transition-colors cursor-pointer disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {/* State B: Company Registered & Active -> Profile & Policy Upload to Pinecone */}
              {company && !isEditingCompany && !isCreatingNewCompany && (
                <>
                  {/* Company Profile Bar */}
                  <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-base font-semibold text-zinc-100">{company.name}</h2>
                        {company.industry && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60">
                            {company.industry}
                          </span>
                        )}
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-800/60">
                          Active Organization
                        </span>
                      </div>
                      {company.description && (
                        <p className="text-xs text-zinc-400 mt-1 max-w-xl">{company.description}</p>
                      )}
                      {company.website && (
                        <a
                          href={company.website}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono text-zinc-500 hover:text-zinc-300 mt-1 inline-block"
                        >
                          {company.website} →
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <button
                        onClick={() => setIsEditingCompany(true)}
                        className="px-3 py-1.5 rounded-md border border-zinc-700 hover:bg-zinc-800 text-xs text-zinc-300 font-medium transition-colors cursor-pointer"
                      >
                        Edit Profile
                      </button>
                      <button
                        onClick={() => handleInitiateDeleteCompany(company)}
                        className="px-3 py-1.5 rounded-md border border-rose-950 hover:bg-rose-950/40 text-xs text-rose-400 font-medium transition-colors cursor-pointer flex items-center gap-1.5"
                        title="Delete this company and all its Pinecone vectors"
                      >
                        <IconTrash className="w-3.5 h-3.5 text-rose-400" />
                        <span>Delete Company</span>
                      </button>
                    </div>
                  </div>

                  {/* Policy PDF Upload & Knowledge Base Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* PDF Upload Card */}
                    <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                            Upload Policy Document
                          </h3>
                          <span className="text-[10px] font-mono text-purple-400">PDF to Pinecone</span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1">
                          Upload your policy in PDF format to vectorize into Pinecone DB.
                        </p>
                      </div>

                      {policyFeedback && (
                        <div
                          className={`p-3 rounded-md text-xs font-mono ${policyFeedback.error
                              ? 'bg-rose-950/40 border border-rose-900/80 text-rose-300'
                              : 'bg-emerald-950/40 border border-emerald-900/80 text-emerald-300'
                            }`}
                        >
                          {policyFeedback.text}
                        </div>
                      )}

                      {!hasActiveSubscription && (
                        <div className="p-3.5 rounded-lg bg-amber-950/25 border border-amber-800/60 text-xs text-amber-200 space-y-2">
                          <div className="flex items-start gap-2.5">
                            <IconLock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <div>
                              <div className="font-semibold text-amber-300">Feature Locked: Subscription Required</div>
                              <p className="text-[11px] text-amber-200/80 mt-0.5 leading-relaxed">
                                Uploading PDF documents and vectorizing them into Pinecone DB requires an active paid plan.
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCurrentSection('billing')}
                            className="w-full py-1.5 px-3 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-[11px] font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <IconCreditCard className="w-3.5 h-3.5" />
                            <span>Activate Plan in Billing & Plans →</span>
                          </button>
                        </div>
                      )}

                      {!hasUserAiKey && (
                        <div className="p-3 rounded-md bg-amber-950/30 border border-amber-800/60 text-xs text-amber-200 flex items-center justify-between gap-2">
                          <span>⚠️ Add your Google Gemini API key in &ldquo;API Keys&rdquo; to enable Pinecone vectorization.</span>
                          <button
                            type="button"
                            onClick={() => {
                              setKeyProvider('gemini');
                              setCurrentSection('apikeys');
                            }}
                            className="text-[11px] font-semibold text-amber-300 underline hover:text-amber-100 shrink-0 cursor-pointer"
                          >
                            Add Key →
                          </button>
                        </div>
                      )}

                      <form onSubmit={handleUploadPolicy} className="space-y-3.5 text-xs">
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                            Policy Title *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Employee Security Protocol 2026"
                            value={policyTitle}
                            onChange={(e) => setPolicyTitle(e.target.value)}
                            className="w-full px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 font-sans"
                          />
                        </div>

                        {/* Modern File Dropzone */}
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                            Policy PDF File *
                          </label>
                          <div
                            onClick={() => {
                              if (!hasActiveSubscription) {
                                toast.warning('Active subscription required to upload policy documents. Please upgrade in Billing & Plans.');
                                return;
                              }
                              fileInputRef.current?.click();
                            }}
                            className={`border border-dashed rounded-lg p-5 text-center transition-colors ${
                              !hasActiveSubscription
                                ? 'border-zinc-800/80 bg-zinc-950/30 cursor-not-allowed opacity-75'
                                : 'border-zinc-700/80 hover:border-zinc-500 cursor-pointer bg-zinc-950/40'
                            }`}
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept=".pdf,application/pdf"
                              disabled={!hasActiveSubscription}
                              required
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setSelectedFile(e.target.files[0]);
                                }
                              }}
                            />
                            <div className="w-5 h-5 mx-auto mb-2 flex items-center justify-center text-zinc-500">
                              {!hasActiveSubscription ? (
                                <IconLock className="w-5 h-5 text-amber-400" />
                              ) : (
                                <IconUploadCloud className="w-5 h-5" />
                              )}
                            </div>
                            <div className="text-xs text-zinc-300 font-medium truncate">
                              {!hasActiveSubscription
                                ? 'Upload disabled without active subscription'
                                : selectedFile
                                ? selectedFile.name
                                : 'Choose a PDF file'}
                            </div>
                            <div className="text-[10px] font-mono text-zinc-500 mt-1">
                              {!hasActiveSubscription
                                ? 'Subscription required to vectorize documents'
                                : selectedFile
                                ? `${(selectedFile.size / 1024).toFixed(1)} KB`
                                : 'PDF documents up to 25MB'}
                            </div>
                          </div>
                        </div>

                        {policyUploading && (
                          <div className="p-3 rounded-lg bg-indigo-950/40 border border-indigo-800/80 text-xs text-indigo-300 flex items-start gap-2.5 animate-pulse">
                            <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin shrink-0 mt-0.5" />
                            <div>
                              <div className="font-semibold text-indigo-200">Vectorizing into Pinecone DB...</div>
                              <p className="text-[11px] text-indigo-300/80 mt-0.5 leading-relaxed font-sans">
                                Uploading PDF to Cloudflare R2, generating Gemini embeddings, and indexing into Pinecone namespace. Please wait...
                              </p>
                            </div>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={!hasActiveSubscription || policyUploading || !selectedFile}
                          className={`w-full py-2.5 px-3 rounded-md font-medium text-xs transition-colors flex items-center justify-center gap-2 ${
                            !hasActiveSubscription
                              ? 'bg-zinc-900/90 text-zinc-500 border border-zinc-800/90 cursor-not-allowed opacity-60'
                              : 'bg-zinc-100 text-zinc-950 hover:bg-white disabled:opacity-50 cursor-pointer shadow-sm'
                          }`}
                        >
                          {policyUploading ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin" />
                              <span>Uploading &amp; Vectorizing into Pinecone...</span>
                            </>
                          ) : !hasActiveSubscription ? (
                            <>
                              <IconLock className="w-3.5 h-3.5 text-zinc-500" />
                              <span>Upload Locked (Subscription Inactive)</span>
                            </>
                          ) : (
                            <>
                              <IconUploadCloud className="w-3.5 h-3.5" />
                              <span>Upload to R2 &amp; Pinecone</span>
                            </>
                          )}
                        </button>
                      </form>
                    </div>

                    {/* Policy Documents Table */}
                    <div className="lg:col-span-2 p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                            Knowledge Base Documents ({policies.length})
                          </h3>
                          <p className="text-xs text-zinc-500 mt-0.5">
                            Files stored in Cloudflare R2 & vectorized into Pinecone DB.
                          </p>
                        </div>
                      </div>

                      {policies.length === 0 ? (
                        <div className="p-10 rounded-lg border border-dashed border-zinc-800 text-center text-xs text-zinc-500 font-mono">
                          No company policy documents uploaded yet. Upload a PDF to populate your Pinecone vector store.
                        </div>
                      ) : (
                        <div className="divide-y divide-zinc-800/80">
                          {policies.map((p) => (
                            <div key={p.id} className="py-3 flex items-center justify-between text-xs">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <div className="w-4 h-4 shrink-0 flex items-center justify-center mt-0.5">
                                  <IconFileText className="text-zinc-400" />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-medium text-zinc-100 flex items-center gap-2 truncate">
                                    <span className="truncate">{p.title}</span>
                                    <span
                                      className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded border shrink-0 ${p.status === 'indexed'
                                          ? 'border-emerald-800/60 text-emerald-400 bg-emerald-950/20'
                                          : 'border-zinc-700 text-zinc-400 bg-zinc-800/50'
                                        }`}
                                    >
                                      {p.status}
                                    </span>
                                  </div>
                                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5 flex items-center gap-2 truncate">
                                    <span className="truncate">{p.file_name}</span>
                                    {p.file_size && <span>• {p.file_size}</span>}
                                    {p.chunk_count ? <span>• {p.chunk_count} chunks</span> : null}
                                    <span>• {new Date(p.created_at).toLocaleDateString()}</span>
                                    {p.r2_url && (
                                      <a
                                        href={p.r2_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-indigo-400 hover:text-indigo-300 ml-1 inline-flex items-center gap-0.5 font-sans underline"
                                      >
                                        <span>R2 File</span>
                                        <span className="text-[10px]">↗</span>
                                      </a>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 ml-3">
                                <button
                                  type="button"
                                  onClick={() => setPolicyForEmbedModal(p)}
                                  className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-indigo-300 hover:text-white text-[11px] font-medium transition-colors flex items-center gap-1.5 cursor-pointer border border-zinc-700/60 shadow-xs"
                                  title={`Get Chatbot Link & Embed Code for "${p.title}"`}
                                >
                                  <IconCode className="w-3.5 h-3.5 text-indigo-400" />
                                  <span>Chatbot Link &amp; Embed</span>
                                </button>
                                <button
                                  onClick={() => handleInitiateDeletePolicy(p)}
                                  className="text-zinc-500 hover:text-rose-400 p-1.5 transition-colors shrink-0 cursor-pointer rounded hover:bg-rose-950/30"
                                  title={`Remove "${p.title}" from knowledge base`}
                                >
                                  <IconTrash />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* MODAL: Delete Company Confirmation */}
              {companyToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-sm font-semibold text-zinc-100">
                          Delete Company Profile
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to permanently delete <span className="font-semibold text-zinc-200">&ldquo;{companyToDelete.name}&rdquo;</span>?
                        </p>
                        <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-900/60 text-[11px] text-rose-300 space-y-1">
                          <div className="font-medium flex items-center gap-1.5 text-rose-200">
                            <IconAlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            <span>Permanent Cascade Deletion</span>
                          </div>
                          <p className="text-rose-300/80 leading-relaxed text-[10px]">
                            This will permanently delete this organization, purge all uploaded PDF policies from Cloudflare R2, delete all vector embeddings from Pinecone DB (<code className="font-mono text-[9px] text-rose-200">company-{companyToDelete.id.slice(0, 8)}...</code>), and revoke all website chatbot API keys.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setCompanyToDelete(null)}
                        disabled={deletingCompany}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingCompany}
                        onClick={handleConfirmDeleteCompany}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-lg shadow-rose-950/50"
                      >
                        {deletingCompany ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Deleting Company...</span>
                          </>
                        ) : (
                          <>
                            <IconTrash className="w-3.5 h-3.5" />
                            <span>Delete Company</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODAL: Policy Chatbot Link & Webpage Embed */}
              {policyForEmbedModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150 my-8">
                    <div className="flex items-start justify-between pb-3 border-b border-zinc-800">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                          <IconCode className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                            <span>{policyForEmbedModal.title}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-800/60">
                              Dedicated Chatbot
                            </span>
                          </h3>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            Embed or share a chatbot scoped strictly to this policy document.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setPolicyForEmbedModal(null)}
                        className="text-zinc-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    {/* Section 1: Direct Shareable Chatbot URL */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                          Direct Shareable Chatbot Link:
                        </span>
                        <span className="text-[10px] font-mono text-emerald-400">Standalone Chat</span>
                      </div>
                      <div className="bg-zinc-900/90 border border-zinc-800 p-2.5 rounded-lg text-xs font-mono text-zinc-300 break-all select-all">
                        {getDirectChatbotUrl(policyForEmbedModal.id, policyForEmbedModal.title)}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const url = getDirectChatbotUrl(policyForEmbedModal.id, policyForEmbedModal.title);
                            navigator.clipboard.writeText(url);
                            setCopiedPolicyChatLink(true);
                            setTimeout(() => setCopiedPolicyChatLink(false), 2000);
                            toast.success(`Copied chatbot link for "${policyForEmbedModal.title}"`);
                          }}
                          className="flex-1 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copiedPolicyChatLink ? <IconCheck className="text-emerald-400" /> : <IconCopy />}
                          <span>{copiedPolicyChatLink ? 'Copied Link' : 'Copy Chatbot Link'}</span>
                        </button>
                        <a
                          href={getDirectChatbotUrl(policyForEmbedModal.id, policyForEmbedModal.title)}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <span>Open Chat ↗</span>
                        </a>
                      </div>
                    </div>

                    {/* Section 2: 1-Line HTML Embed Code */}
                    <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                          1-Line HTML Embed Code for This Webpage:
                        </span>
                        <span className="text-[10px] font-mono text-indigo-400">Page Scoped</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        Paste this snippet right before <code className="text-zinc-200 font-mono">&lt;/body&gt;</code> on your website&apos;s <strong className="text-zinc-200">{policyForEmbedModal.title}</strong> page to embed an assistant trained exclusively on this document.
                      </p>
                      <div className="relative bg-zinc-950 p-3 rounded-lg border border-zinc-800 font-mono text-[11px]">
                        <pre className="text-zinc-300 whitespace-pre-wrap break-all selection:bg-zinc-800">
{getEmbedScriptCode(policyForEmbedModal.id, policyForEmbedModal.title)}
                        </pre>
                        <button
                          type="button"
                          onClick={() => {
                            const code = getEmbedScriptCode(policyForEmbedModal.id, policyForEmbedModal.title);
                            navigator.clipboard.writeText(code);
                            setCopiedPolicyEmbedCode(true);
                            setTimeout(() => setCopiedPolicyEmbedCode(false), 2000);
                            toast.success(`Copied embed code for "${policyForEmbedModal.title}"`);
                          }}
                          className="mt-2.5 w-full py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copiedPolicyEmbedCode ? <IconCheck className="text-emerald-400" /> : <IconCopy />}
                          <span>{copiedPolicyEmbedCode ? 'Copied Embed Snippet' : 'Copy HTML Embed Code'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setPolicyForEmbedModal(null)}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {policyToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="text-sm font-semibold text-zinc-100">
                          Delete Policy Document
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to remove <span className="font-semibold text-zinc-200">&ldquo;{policyToDelete.title}&rdquo;</span> from your knowledge base?
                        </p>
                        <div className="p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-400 space-y-1">
                          <div className="text-zinc-200 font-sans font-medium flex items-center gap-1.5">
                            <IconFileText className="w-3.5 h-3.5 text-zinc-400" />
                            <span className="truncate">{policyToDelete.file_name}</span>
                          </div>
                          <div className="text-[10px] text-zinc-500 flex items-center gap-2">
                            {policyToDelete.file_size && <span>Size: {policyToDelete.file_size}</span>}
                            {policyToDelete.chunk_count ? <span>• {policyToDelete.chunk_count} vector chunks</span> : null}
                          </div>
                          <p className="text-amber-400/90 font-sans text-[11px] pt-1 leading-snug">
                            ⚠️ This file will be removed from Cloudflare R2 and all its vector embeddings will be purged from Pinecone DB. The AI chatbot will no longer use this policy to answer questions.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setPolicyToDelete(null)}
                        disabled={deletingPolicy}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingPolicy}
                        onClick={handleConfirmDeletePolicy}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-lg shadow-rose-950/50"
                      >
                        {deletingPolicy ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Deleting Policy...</span>
                          </>
                        ) : (
                          <>
                            <IconTrash className="w-3.5 h-3.5" />
                            <span>Delete Policy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: COMPANY MEMBERS & RBAC
          ========================================================================= */}
          {(currentSection === 'members' || (currentSection === 'organization' && orgActiveTab === 'members')) && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                      Company Members &amp; Roles
                    </h1>
                    {company && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/80 uppercase">
                        Your Role: {currentCompanyRole}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                    Manage users with access to {company ? company.name : 'your company'}. Owners and admins can add members with email &amp; password and assign roles (<code className="text-zinc-300">admin</code> or <code className="text-zinc-300">employee</code>).
                  </p>
                </div>

                {company && (
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => { if (token && company) loadMembersAndTeams(company.id, token); }}
                      className="h-9 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconRefresh className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                    {canManageCompany && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMember(null);
                          setMemberForm({ name: '', email: '', password: '', role: 'employee', custom_role_id: '' });
                          setShowMemberPassword(false);
                          setShowAddMemberModal(true);
                        }}
                        className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors inline-flex items-center gap-1.5 shadow-sm shadow-indigo-600/30 cursor-pointer"
                      >
                        <IconPlus className="w-3.5 h-3.5" />
                        <span>Add Member</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {!company ? (
                <div className="p-8 rounded-xl bg-zinc-900/50 border border-zinc-800/80 text-center space-y-3 max-w-lg mx-auto">
                  <h3 className="text-sm font-semibold text-zinc-200">No Company Selected</h3>
                  <p className="text-xs text-zinc-400">Create or select a company profile first to manage members.</p>
                  <button
                    type="button"
                    onClick={() => setCurrentSection('company')}
                    className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors cursor-pointer"
                  >
                    Go to Company Setup
                  </button>
                </div>
              ) : loadingMembers ? (
                <div className="p-12 text-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading company members...
                </div>
              ) : (
                <div className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-800/80 bg-zinc-950/60 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          <th className="py-3 px-4">Member</th>
                          <th className="py-3 px-4">Role</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Assigned Teams</th>
                          <th className="py-3 px-4">Added</th>
                          {canManageCompany && <th className="py-3 px-4 text-right">Actions</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 text-xs">
                        {companyMembers.length === 0 ? (
                          <tr>
                            <td colSpan={canManageCompany ? 6 : 5} className="py-10 text-center text-zinc-500 font-mono">
                              No members found for this company yet.
                            </td>
                          </tr>
                        ) : (
                          companyMembers.map((m) => (
                            <tr key={m.id} className="hover:bg-zinc-900/80 transition-colors">
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[11px] font-semibold text-zinc-200 shrink-0">
                                    {(m.name || m.email || 'U')[0].toUpperCase()}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-medium text-zinc-100 truncate">
                                      {m.name || m.email.split('@')[0]}
                                    </div>
                                    <div className="text-[11px] font-mono text-zinc-400 truncate">
                                      {m.email}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                {canManageCompany && m.role !== 'owner' && !(m.role === 'admin' && currentCompanyRole !== 'owner') ? (
                                  <select
                                    value={m.role}
                                    disabled={updatingMemberId === m.id}
                                    onChange={(e) => handleUpdateMemberRole(m, e.target.value as 'admin' | 'employee')}
                                    className="px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-200 focus:border-indigo-500 focus:outline-none cursor-pointer"
                                  >
                                    <option value="admin">admin</option>
                                    <option value="employee">employee</option>
                                  </select>
                                ) : (
                                  <span
                                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                                      m.role === 'owner'
                                        ? 'bg-amber-950/60 text-amber-300 border-amber-800/70'
                                        : m.role === 'admin'
                                        ? 'bg-indigo-950/60 text-indigo-300 border-indigo-800/70'
                                        : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                                    }`}
                                  >
                                    {m.role}
                                  </span>
                                )}
                                {m.custom_role_name && (
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-200 border border-indigo-700/70">
                                    {m.custom_role_name}
                                  </span>
                                )}
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                    m.status === 'active'
                                      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/70'
                                      : 'bg-rose-950/60 text-rose-400 border-rose-800/70'
                                  }`}
                                >
                                  {m.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                {m.teams && m.teams.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {m.teams.map((t) => (
                                      <span
                                        key={t.id}
                                        className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300"
                                      >
                                        {t.name}
                                      </span>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="text-[11px] font-mono text-zinc-500">No teams</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-[11px] font-mono text-zinc-500">
                                {new Date(m.created_at).toLocaleDateString()}
                              </td>
                              {canManageCompany && (
                                <td className="py-3.5 px-4 text-right">
                                  {m.role !== 'owner' && !(m.role === 'admin' && currentCompanyRole !== 'owner') ? (
                                    <div className="inline-flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingMember(m);
                                          setMemberForm({
                                            name: m.name || '',
                                            email: m.email,
                                            password: '',
                                            role: (m.role === 'admin' ? 'admin' : 'employee'),
                                            custom_role_id: m.custom_role_id || '',
                                          });
                                          setShowMemberPassword(false);
                                          setShowAddMemberModal(true);
                                        }}
                                        className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-mono transition-colors cursor-pointer"
                                      >
                                        Edit
                                      </button>
                                      <button
                                        type="button"
                                        disabled={updatingMemberId === m.id}
                                        onClick={() => handleToggleMemberStatus(m)}
                                        className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-mono transition-colors cursor-pointer disabled:opacity-50"
                                      >
                                        {m.status === 'disabled' ? 'Enable' : 'Disable'}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setMemberToDelete(m)}
                                        className="p-1.5 rounded hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                        title="Remove member"
                                      >
                                        <IconTrash className="w-4 h-4" />
                                      </button>
                                    </div>
                                  ) : (
                                    <span className="text-[10px] font-mono text-zinc-600">Protected</span>
                                  )}
                                </td>
                              )}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* MODAL: Add / Edit Company Member */}
              {showAddMemberModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingMember ? 'Edit Company Member' : 'Add Company Member'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {editingMember
                            ? `Update member details, role, or password in ${company?.name}.`
                            : `Create login credentials for a team member in ${company?.name}.`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddMemberModal(false);
                          setEditingMember(null);
                        }}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveMember} className="space-y-3.5 text-xs">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Full Name (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Sarah Connor"
                          value={memberForm.name}
                          onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="member@company.com"
                          value={memberForm.email}
                          onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none font-mono"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Password {editingMember ? '(Leave blank to keep current)' : '* (min 6 characters)'}
                        </label>
                        <div className="relative">
                          <input
                            type={showMemberPassword ? 'text' : 'password'}
                            required={!editingMember}
                            minLength={editingMember ? undefined : 6}
                            placeholder={editingMember ? 'Enter new password (optional)' : 'Enter initial password'}
                            value={memberForm.password}
                            onChange={(e) => setMemberForm({ ...memberForm, password: e.target.value })}
                            className="w-full px-3 py-2 pr-9 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => setShowMemberPassword(!showMemberPassword)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                          >
                            {showMemberPassword ? <IconEyeOff /> : <IconEye />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Base Role *
                        </label>
                        <select
                          value={memberForm.role}
                          onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value as 'admin' | 'employee' })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:border-indigo-500 focus:outline-none cursor-pointer"
                        >
                          <option value="employee">Employee (Standard Access)</option>
                          <option value="admin">Admin (Can Manage Members &amp; Teams)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Custom Role Override (Optional)
                        </label>
                        <select
                          value={memberForm.custom_role_id}
                          onChange={(e) => setMemberForm({ ...memberForm, custom_role_id: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:border-indigo-500 focus:outline-none cursor-pointer"
                        >
                          <option value="">None (use base role defaults)</option>
                          {customRoles.map((cr) => (
                            <option key={cr.id} value={cr.id}>
                              {cr.name}
                            </option>
                          ))}
                        </select>
                        <p className="text-[10px] text-zinc-500 mt-1">
                          Assign a custom role (e.g. Billing Manager, Support Lead, Read-Only Auditor) to override module permissions.
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddMemberModal(false);
                            setEditingMember(null);
                          }}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingMember}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          {savingMember ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>{editingMember ? 'Saving...' : 'Creating...'}</span>
                            </>
                          ) : (
                            <span>{editingMember ? 'Save Changes' : 'Create Member'}</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Delete Member Confirmation */}
              {memberToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-zinc-100">Remove Company Member</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to remove <span className="font-semibold text-zinc-200">{memberToDelete.email}</span> from {company?.name}? They will also be removed from all assigned teams.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setMemberToDelete(null)}
                        disabled={deletingMember}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingMember}
                        onClick={handleConfirmDeleteMember}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {deletingMember ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Removing...</span>
                          </>
                        ) : (
                          <span>Remove Member</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: TEAMS & TEAM MEMBER ASSIGNMENT
          ========================================================================= */}
          {(currentSection === 'teams' || (currentSection === 'organization' && orgActiveTab === 'teams')) && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                      Teams &amp; Assignments
                    </h1>
                    {company && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-700">
                        {(currentCompanyRole === 'employee' ? myAssignedTeams : companyTeams).length}{' '}
                        {(currentCompanyRole === 'employee' ? myAssignedTeams : companyTeams).length === 1 ? 'Team' : 'Teams'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                    Organize {company ? `${company.name}'s` : 'company'} members into functional teams such as Support, Sales, or Engineering.
                  </p>
                </div>

                {company && (
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => { if (token && company) loadMembersAndTeams(company.id, token); }}
                      className="h-9 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconRefresh className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                    {canManageCompany && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTeam(null);
                          setTeamForm({ name: '', description: '', reply_goal_minutes: '' });
                          setShowCreateTeamModal(true);
                        }}
                        className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors inline-flex items-center gap-1.5 shadow-sm shadow-indigo-600/30 cursor-pointer"
                      >
                        <IconPlus className="w-3.5 h-3.5" />
                        <span>Create Team</span>
                      </button>
                    )}
                  </div>
                )}
              </div>

              {!company ? (
                <div className="p-8 rounded-xl bg-zinc-900/50 border border-zinc-800/80 text-center space-y-3 max-w-lg mx-auto">
                  <h3 className="text-sm font-semibold text-zinc-200">No Company Selected</h3>
                  <p className="text-xs text-zinc-400">Create or select a company profile first to manage teams.</p>
                  <button
                    type="button"
                    onClick={() => setCurrentSection('company')}
                    className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors cursor-pointer"
                  >
                    Go to Company Setup
                  </button>
                </div>
              ) : loadingTeams ? (
                <div className="p-12 text-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading teams...
                </div>
              ) : (currentCompanyRole === 'employee' ? myAssignedTeams : companyTeams).length === 0 ? (
                <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-4 max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                    <IconLayers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">
                      {currentCompanyRole === 'employee' ? 'No Assigned Teams Yet' : 'No Teams Created Yet'}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                      {currentCompanyRole === 'employee'
                        ? 'You have not been assigned to any team yet. Ask your company owner or admin to assign you.'
                        : 'Create teams to group your company members and manage assignments cleanly.'}
                    </p>
                  </div>
                  {canManageCompany && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTeam(null);
                        setTeamForm({ name: '', description: '', reply_goal_minutes: '' });
                        setShowCreateTeamModal(true);
                      }}
                      className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <IconPlus className="w-3.5 h-3.5" />
                      <span>Create First Team</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(currentCompanyRole === 'employee' ? myAssignedTeams : companyTeams).map((team) => (
                    <div
                      key={team.id}
                      className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-sm font-semibold text-zinc-100 truncate">{team.name}</h3>
                              {team.members.some(
                                (m) =>
                                  m.id === user?.id ||
                                  (user?.email && m.email?.toLowerCase() === user.email.toLowerCase())
                              ) && (
                                <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-indigo-950/70 text-indigo-300 border border-indigo-700/70">
                                  Your Team
                                </span>
                              )}
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400">
                                {team.members.length} {team.members.length === 1 ? 'member' : 'members'}
                              </span>
                              {formatReplyGoal(team.reply_goal_minutes) && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/50 border border-amber-800/70 text-amber-300">
                                  ⏱ Goal: {formatReplyGoal(team.reply_goal_minutes)}
                                </span>
                              )}
                            </div>
                            {team.description && (
                              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{team.description}</p>
                            )}
                          </div>

                          {canManageCompany && (
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingTeam(team);
                                  setTeamForm({
                                    name: team.name,
                                    description: team.description || '',
                                    reply_goal_minutes: team.reply_goal_minutes ? String(team.reply_goal_minutes) : '',
                                  });
                                  setShowCreateTeamModal(true);
                                }}
                                className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-medium transition-colors cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenAssignMembersModal(team)}
                                className="px-2.5 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-[11px] font-medium transition-colors cursor-pointer"
                              >
                                + Assign
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenAssignEmailsModal(team)}
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-[11px] font-medium transition-colors cursor-pointer"
                              >
                                + Email
                              </button>
                              <button
                                type="button"
                                onClick={() => setTeamToDelete(team)}
                                className="p-1.5 rounded-lg hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                title="Delete team"
                              >
                                <IconTrash className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="pt-2 border-t border-zinc-800/70 space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                            Assigned Members
                          </span>
                          {team.members.length === 0 ? (
                            <p className="text-xs font-mono text-zinc-600 py-2">
                              No members assigned to this team yet.
                            </p>
                          ) : (
                            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                              {team.members.map((tm) => (
                                <div
                                  key={tm.id}
                                  className="px-2.5 py-1.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80 flex items-center justify-between gap-2 text-xs"
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="font-medium text-zinc-200 truncate">
                                      {tm.name || tm.email.split('@')[0]}
                                    </span>
                                    <span className="text-[10px] font-mono text-zinc-500 truncate">
                                      {tm.email}
                                    </span>
                                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                                      {tm.role}
                                    </span>
                                  </div>
                                  {canManageCompany && (
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveMemberFromTeam(team.id, tm.id)}
                                      className="text-zinc-500 hover:text-rose-400 text-[11px] font-mono px-1.5 py-0.5 rounded hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                                      title="Remove from team"
                                    >
                                      ✕
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-2 border-t border-zinc-800/70 space-y-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                            Assigned Connected Emails (Auto-Route)
                          </span>
                          {(team.connected_emails || []).length === 0 ? (
                            <p className="text-xs font-mono text-zinc-600 py-1.5">
                              No connected emails routed to this team yet.
                            </p>
                          ) : (
                            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                              {(team.connected_emails || []).map((ce) => (
                                <div
                                  key={ce.id}
                                  className="px-2.5 py-1.5 rounded-lg bg-zinc-950/70 border border-emerald-900/50 flex items-center justify-between gap-2 text-xs"
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                                    <span className="font-mono text-emerald-300 truncate">
                                      {ce.email_address}
                                    </span>
                                    {ce.label && (
                                      <span className="text-[10px] text-zinc-500 truncate">
                                        ({ce.label})
                                      </span>
                                    )}
                                  </div>
                                  {canManageCompany && (
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveEmailFromTeam(team.id, ce.id)}
                                      className="text-zinc-500 hover:text-rose-400 text-[11px] font-mono px-1.5 py-0.5 rounded hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                                      title="Unlink email from team"
                                    >
                                      ✕
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* MODAL: Assign Connected Emails to Team */}
              {teamForEmailAssignment && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Assign Connected Emails to {teamForEmailAssignment.name}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Incoming emails on selected mailboxes will automatically land in this team&apos;s inbox.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTeamForEmailAssignment(null)}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveTeamEmailAssignments} className="space-y-4 text-xs">
                      {(() => {
                        const alreadyIds = new Set((teamForEmailAssignment.connected_emails || []).map((ce) => ce.id));
                        const availableEmails = connectedEmails.filter((ce) => !alreadyIds.has(ce.id));
                        if (availableEmails.length === 0) {
                          return (
                            <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 text-center text-zinc-400 font-mono">
                              All connected emails are already assigned to this team, or no connected emails exist yet.
                            </div>
                          );
                        }
                        return (
                          <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                            {availableEmails.map((ce) => {
                              const checked = selectedEmailIdsForTeam.includes(ce.id);
                              return (
                                <label
                                  key={ce.id}
                                  className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition-colors ${
                                    checked
                                      ? 'bg-emerald-950/30 border-emerald-500/60'
                                      : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setSelectedEmailIdsForTeam((prev) => [...prev, ce.id]);
                                        } else {
                                          setSelectedEmailIdsForTeam((prev) => prev.filter((id) => id !== ce.id));
                                        }
                                      }}
                                      className="rounded border-zinc-700 bg-zinc-950 text-emerald-500"
                                    />
                                    <div className="min-w-0">
                                      <div className="font-mono text-emerald-300 truncate">{ce.email_address}</div>
                                      <div className="text-[10px] text-zinc-500 truncate">
                                        {ce.label || 'Mailbox'} • {ce.unipile_account_id}
                                      </div>
                                    </div>
                                  </div>
                                </label>
                              );
                            })}
                          </div>
                        );
                      })()}

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setTeamForEmailAssignment(null)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={assigningTeamEmails || selectedEmailIdsForTeam.length === 0}
                          className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {assigningTeamEmails ? 'Assigning...' : 'Assign Emails'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Create / Edit Team */}
              {showCreateTeamModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingTeam ? 'Edit Team & Reply Goal' : 'Create New Team'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {editingTeam
                            ? `Update settings and target reply time for ${editingTeam.name}.`
                            : `Add a team under ${company?.name}.`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowCreateTeamModal(false);
                          setEditingTeam(null);
                        }}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleCreateTeam} className="space-y-3.5 text-xs">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Team Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Customer Support, Enterprise Sales"
                          value={teamForm.name}
                          onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Description (Optional)
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Describe this team's responsibilities..."
                          value={teamForm.description}
                          onChange={(e) => setTeamForm({ ...teamForm, description: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block font-mono uppercase text-[10px] text-zinc-400">
                          Goal Time to Reply (Minutes, Optional)
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={43200}
                          placeholder="e.g. 60 for 1 hour (leave blank for no goal)"
                          value={teamForm.reply_goal_minutes}
                          onChange={(e) => setTeamForm({ ...teamForm, reply_goal_minutes: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none font-mono"
                        />
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {[
                            { label: '15m', val: '15' },
                            { label: '30m', val: '30' },
                            { label: '1h', val: '60' },
                            { label: '4h', val: '240' },
                            { label: '24h', val: '1440' },
                            { label: 'No Goal', val: '' },
                          ].map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setTeamForm({ ...teamForm, reply_goal_minutes: preset.val })}
                              className={`px-2 py-0.5 rounded text-[10px] font-mono border transition-colors cursor-pointer ${
                                teamForm.reply_goal_minutes === preset.val
                                  ? 'bg-amber-950/60 text-amber-300 border-amber-700/80'
                                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                              }`}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => {
                            setShowCreateTeamModal(false);
                            setEditingTeam(null);
                          }}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingTeam}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          {savingTeam ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>{editingTeam ? 'Saving...' : 'Creating...'}</span>
                            </>
                          ) : (
                            <span>{editingTeam ? 'Save Team' : 'Create Team'}</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Assign Members to Team */}
              {teamForAssignment && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Assign Members to {teamForAssignment.name}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Select company members to add to this team.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTeamForAssignment(null)}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveTeamAssignments} className="space-y-4 text-xs">
                      {(() => {
                        const alreadyIds = new Set(teamForAssignment.members.map((m) => m.id));
                        const availableMembers = companyMembers.filter((m) => !alreadyIds.has(m.id));
                        if (availableMembers.length === 0) {
                          return (
                            <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 text-center text-zinc-400 font-mono">
                              All company members are already assigned to this team, or no members exist yet.
                            </div>
                          );
                        }
                        return (
                          <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                            {availableMembers.map((m) => {
                              const checked = selectedMemberIdsForTeam.includes(m.id);
                              return (
                                <label
                                  key={m.id}
                                  className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition-colors ${
                                    checked
                                      ? 'bg-indigo-950/30 border-indigo-500/60'
                                      : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setSelectedMemberIdsForTeam((prev) => [...prev, m.id]);
                                        } else {
                                          setSelectedMemberIdsForTeam((prev) => prev.filter((id) => id !== m.id));
                                        }
                                      }}
                                      className="rounded border-zinc-700 bg-zinc-950 text-indigo-500"
                                    />
                                    <div className="min-w-0">
                                      <div className="font-medium text-zinc-200 truncate">
                                        {m.name || m.email.split('@')[0]}
                                      </div>
                                      <div className="text-[11px] font-mono text-zinc-400 truncate">
                                        {m.email}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 shrink-0">
                                    {m.role}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        );
                      })()}

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setTeamForAssignment(null)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={assigningMembers || selectedMemberIdsForTeam.length === 0}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          {assigningMembers ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Assigning...</span>
                            </>
                          ) : (
                            <span>Assign Selected ({selectedMemberIdsForTeam.length})</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Delete Team Confirmation */}
              {teamToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-zinc-100">Delete Team</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to delete <span className="font-semibold text-zinc-200">&ldquo;{teamToDelete.name}&rdquo;</span>? Members will be unassigned from this team but remain in the company.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setTeamToDelete(null)}
                        disabled={deletingTeam}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingTeam}
                        onClick={handleConfirmDeleteTeam}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {deletingTeam ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Deleting...</span>
                          </>
                        ) : (
                          <span>Delete Team</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: CUSTOM ROLES & GRANULAR PERMISSIONS (INSIDE ORGANIZATION PAGE)
          ========================================================================= */}
          {currentSection === 'organization' && orgActiveTab === 'roles' && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <h2 className="text-base font-semibold text-zinc-100">
                    Roles &amp; Granular Permissions
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5 max-w-2xl">
                    Keep built-in Owner, Admin, and Employee roles or create custom roles like Billing Manager, Support Lead, and Read-Only Auditor with toggle-based module access.
                  </p>
                </div>
                {currentCompanyRole === 'owner' && (
                  <button
                    type="button"
                    onClick={handleOpenNewCustomRole}
                    className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>New Custom Role</span>
                  </button>
                )}
              </div>

              {/* Built-in System Roles */}
              <div className="space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  Built-In System Roles (Fixed)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      name: 'Owner',
                      badge: 'Full Access',
                      badgeCls: 'bg-amber-950/60 text-amber-300 border-amber-800/70',
                      desc: 'Unrestricted access to every module, billing, audit logs, automation rules, and custom roles.',
                    },
                    {
                      name: 'Admin',
                      badge: 'Operations',
                      badgeCls: 'bg-indigo-950/60 text-indigo-300 border-indigo-800/70',
                      desc: 'Manages members, teams, inbox, policies, and analytics. Billing, roles, and audit logs reserved for Owner.',
                    },
                    {
                      name: 'Employee',
                      badge: 'Standard',
                      badgeCls: 'bg-zinc-800 text-zinc-300 border-zinc-700',
                      desc: 'Access to Overview and assigned Team Inboxes to read, note, and reply to conversations.',
                    },
                  ].map((sr) => (
                    <div key={sr.name} className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-100">{sr.name}</span>
                        <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border ${sr.badgeCls}`}>
                          {sr.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">{sr.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* One-Click Starter Templates (Owner Only) */}
              {currentCompanyRole === 'owner' && rolePresets.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    One-Click Custom Role Presets
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {rolePresets.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => handleApplyRolePreset(preset)}
                        className="p-4 rounded-xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/80 hover:border-indigo-700/60 text-left space-y-1.5 transition-all cursor-pointer"
                      >
                        <div className="text-[9px] font-mono uppercase tracking-wider text-indigo-400">
                          + Create From Preset
                        </div>
                        <div className="text-xs font-semibold text-zinc-100">{preset.name}</div>
                        <p className="text-[11px] text-zinc-400 leading-relaxed">{preset.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Roles List */}
              <div className="space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  Custom Roles ({customRoles.length})
                </div>
                {loadingCustomRoles ? (
                  <div className="py-8 text-center text-xs font-mono text-zinc-500 animate-pulse">
                    Loading custom roles...
                  </div>
                ) : customRoles.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-2">
                    <h3 className="text-sm font-semibold text-zinc-200">No Custom Roles Created Yet</h3>
                    <p className="text-xs text-zinc-400">
                      Click a preset above or &ldquo;New Custom Role&rdquo; to define granular module permissions.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-zinc-800/80 bg-zinc-950/60 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                            <th className="py-3 px-4">Role</th>
                            <th className="py-3 px-4">Description</th>
                            <th className="py-3 px-4">Modules</th>
                            <th className="py-3 px-4">Permissions</th>
                            {currentCompanyRole === 'owner' && <th className="py-3 px-4 text-right">Actions</th>}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/60 text-xs">
                          {customRoles.map((cr) => {
                            const enabledKeys = Object.entries(cr.permissions || {})
                              .filter(([, val]) => Boolean(val))
                              .map(([k]) => k);
                            return (
                              <tr key={cr.id} className="hover:bg-zinc-900/80 transition-colors">
                                <td className="py-3.5 px-4 font-semibold text-zinc-100 whitespace-nowrap">
                                  {cr.name}
                                </td>
                                <td className="py-3.5 px-4 text-zinc-400 max-w-xs">
                                  {cr.description || <span className="text-zinc-600 font-mono">—</span>}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/70">
                                    {enabledKeys.length} / {permissionModules.length || enabledKeys.length}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="flex flex-wrap gap-1">
                                    {enabledKeys.length === 0 ? (
                                      <span className="text-[11px] font-mono text-zinc-500">None</span>
                                    ) : (
                                      enabledKeys.map((key) => {
                                        const label = permissionModules.find((m) => m.key === key)?.label || key;
                                        return (
                                          <span
                                            key={key}
                                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-emerald-300"
                                          >
                                            ✓ {label}
                                          </span>
                                        );
                                      })
                                    )}
                                  </div>
                                </td>
                                {currentCompanyRole === 'owner' && (
                                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                    <div className="inline-flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => handleEditCustomRole(cr)}
                                        className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-mono cursor-pointer"
                                      >
                                        Edit
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteCustomRole(cr)}
                                        className="px-2.5 py-1 rounded bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-[11px] font-mono cursor-pointer"
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  </td>
                                )}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              {/* MODAL: Create / Edit Custom Role */}
              {showCustomRoleModal && currentCompanyRole === 'owner' && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 my-8">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingCustomRole ? `Edit Role: ${editingCustomRole.name}` : 'Create Custom Role'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Toggle granular module access controls for this role.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowCustomRoleModal(false)}
                        className="text-zinc-400 hover:text-white text-sm cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveCustomRole} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                            Role Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Billing Manager, Support Lead"
                            value={customRoleForm.name}
                            onChange={(e) => setCustomRoleForm((f) => ({ ...f, name: e.target.value }))}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                            Badge Color
                          </label>
                          <select
                            value={customRoleForm.color}
                            onChange={(e) => setCustomRoleForm((f) => ({ ...f, color: e.target.value }))}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none cursor-pointer"
                          >
                            <option value="indigo">Indigo</option>
                            <option value="emerald">Emerald</option>
                            <option value="amber">Amber</option>
                            <option value="sky">Sky</option>
                            <option value="violet">Violet</option>
                            <option value="rose">Rose</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                          Description (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Brief summary of this role's responsibilities"
                          value={customRoleForm.description}
                          onChange={(e) => setCustomRoleForm((f) => ({ ...f, description: e.target.value }))}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                            Module Permissions
                          </span>
                          <div className="flex items-center gap-2 text-[10px] font-mono">
                            <button
                              type="button"
                              onClick={() =>
                                setCustomRoleForm((f) => ({
                                  ...f,
                                  permissions: Object.fromEntries(permissionModules.map((m) => [m.key, true])),
                                }))
                              }
                              className="text-indigo-400 hover:underline cursor-pointer"
                            >
                              Enable All
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setCustomRoleForm((f) => ({
                                  ...f,
                                  permissions: Object.fromEntries(permissionModules.map((m) => [m.key, false])),
                                }))
                              }
                              className="text-zinc-400 hover:underline cursor-pointer"
                            >
                              Clear All
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {permissionModules.map((mod) => {
                            const enabled = Boolean(customRoleForm.permissions[mod.key]);
                            return (
                              <label
                                key={mod.key}
                                className={`p-2.5 rounded-lg border flex items-start justify-between gap-2 cursor-pointer transition-colors ${
                                  enabled
                                    ? 'bg-indigo-950/25 border-indigo-600/60'
                                    : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-medium text-zinc-100 text-xs">{mod.label}</span>
                                    <span className="text-[9px] font-mono text-zinc-500 uppercase">
                                      {mod.group}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-zinc-400 mt-0.5 leading-snug">
                                    {mod.description}
                                  </p>
                                </div>
                                <input
                                  type="checkbox"
                                  checked={enabled}
                                  onChange={(e) =>
                                    setCustomRoleForm((f) => ({
                                      ...f,
                                      permissions: { ...f.permissions, [mod.key]: e.target.checked },
                                    }))
                                  }
                                  className="mt-0.5 accent-indigo-500 shrink-0"
                                />
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setShowCustomRoleModal(false)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingCustomRole}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold disabled:opacity-50 cursor-pointer"
                        >
                          {savingCustomRole
                            ? 'Saving...'
                            : editingCustomRole
                            ? 'Update Role'
                            : 'Create Role'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: CONNECTED EMAILS (PER-COMPANY UNIPILE ACCOUNTS)
          ========================================================================= */}
          {currentSection === 'connected-emails' && (
            <div className="space-y-6 max-w-6xl">
              {currentCompanyRole !== 'owner' ? (
                <div className="p-8 rounded-xl bg-zinc-900/50 border border-zinc-800/80 text-center space-y-3 max-w-lg mx-auto">
                  <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 mx-auto">
                    <IconLock className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-200">Owner Access Only</h3>
                  <p className="text-xs text-zinc-400">
                    Unipile accounts and connected email credentials are strictly private to the company owner.
                  </p>
                </div>
              ) : (
                <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                  Connected Emails
                </h1>

                {company && (
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <div className="inline-flex items-center p-1 rounded-xl bg-zinc-900 border border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setConnectedEmailsSubTab('mailboxes')}
                        className={`h-7 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          connectedEmailsSubTab === 'mailboxes'
                            ? 'bg-zinc-800 text-white shadow-xs'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        Accounts
                      </button>
                      <button
                        type="button"
                        onClick={() => setConnectedEmailsSubTab('campaigns')}
                        className={`h-7 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          connectedEmailsSubTab === 'campaigns'
                            ? 'bg-zinc-800 text-white shadow-xs'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        <span>Campaigns</span>
                        {campaigns.length > 0 && (
                          <span className="text-[10px] font-mono px-1.5 rounded bg-indigo-950/70 text-indigo-300">
                            {campaigns.length}
                          </span>
                        )}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => { if (token && company) loadMembersAndTeams(company.id, token); }}
                      className="h-9 px-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconRefresh className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                  </div>
                )}
              </div>

              {connectedEmailsSubTab === 'mailboxes' && (
                <div className="space-y-5">
              {company && currentCompanyRole === 'owner' && (
                <div className="px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 shrink-0">
                    Webhook URL
                  </span>
                  <div className="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-zinc-200 truncate select-all">
                    {unipileSettings?.webhook_url || 'Generating...'}
                  </div>
                  {unipileSettings?.webhook_url && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(unipileSettings.webhook_url!);
                        setCopiedWebhook(true);
                        toast.success('Webhook URL copied!');
                        setTimeout(() => setCopiedWebhook(false), 2000);
                      }}
                      className="h-8 px-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      {copiedWebhook ? <IconCheck className="w-3.5 h-3.5 text-emerald-400" /> : <IconCopy className="w-3.5 h-3.5" />}
                      <span>{copiedWebhook ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
              )}

              {company && (
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold text-zinc-100">
                      Unipile Accounts ({unipileAccounts.length})
                    </h2>
                    {currentCompanyRole === 'owner' && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingUnipileAccount(null);
                          setUnipileAccountForm({
                            account_name: '',
                            unipile_account_id: '',
                            unipile_dsn: 'https://api.unipile.com',
                            unipile_api_key: '',
                          });
                          setShowUnipileAccountKey(false);
                          setShowAddUnipileAccountModal(true);
                        }}
                        className="h-8 px-3 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-medium text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                      >
                        <IconPlus className="w-3.5 h-3.5" />
                        <span>Add Unipile Account</span>
                      </button>
                    )}
                  </div>

                  {loadingUnipileAccounts ? (
                    <div className="py-6 text-center text-xs font-mono text-zinc-500 animate-pulse">
                      Loading Unipile accounts...
                    </div>
                  ) : unipileAccounts.length === 0 ? (
                    <div className="p-5 rounded-lg bg-zinc-950/60 border border-dashed border-zinc-800 text-center space-y-2">
                      <p className="text-xs text-zinc-400">
                        No Unipile accounts configured for {company.name} yet.
                      </p>
                      {currentCompanyRole === 'owner' && (
                        <button
                          type="button"
                          onClick={() => {
                            setUnipileAccountForm({
                              account_name: '',
                              unipile_account_id: '',
                              unipile_dsn: 'https://api.unipile.com',
                              unipile_api_key: '',
                            });
                            setShowUnipileAccountKey(false);
                            setShowAddUnipileAccountModal(true);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-medium cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <IconPlus className="w-3.5 h-3.5" />
                          <span>Add Unipile Account</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-zinc-800/80 bg-zinc-950 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                              <th className="py-3 px-4">Account Name</th>
                              <th className="py-3 px-4">Status</th>
                              <th className="py-3 px-4">API Version</th>
                              {currentCompanyRole === 'owner' && <th className="py-3 px-4 text-right">Actions</th>}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-800/60 text-xs">
                            {unipileAccounts.map((ua) => (
                              <tr key={ua.id} className="hover:bg-zinc-900/70 transition-colors">
                                <td className="py-3.5 px-4 font-semibold text-zinc-100 whitespace-nowrap">
                                  {ua.account_name}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/70">
                                    ● {ua.status}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 font-mono text-[11px] whitespace-nowrap">
                                  <span className="px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/60 text-indigo-300 text-[10px]">
                                    Unipile v2
                                  </span>
                                </td>
                                {currentCompanyRole === 'owner' && (
                                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                    <div className="inline-flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => handleOpenImportUnipileAccounts(ua)}
                                        className="px-2.5 py-1 rounded bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-semibold transition-colors cursor-pointer"
                                        title="Fetch existing accounts from Unipile v2 and import them"
                                      >
                                        ↓ Fetch &amp; Import
                                      </button>
                                      <button
                                        type="button"
                                        disabled={testingUnipileAccountId === ua.id}
                                        onClick={() => handleTestUnipileAccount(ua.id)}
                                        className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-mono transition-colors cursor-pointer disabled:opacity-50"
                                      >
                                        {testingUnipileAccountId === ua.id ? 'Testing...' : 'Test Ping'}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingUnipileAccount(ua);
                                          setUnipileAccountForm({
                                            account_name: ua.account_name,
                                            unipile_account_id: ua.unipile_account_id,
                                            unipile_dsn: ua.unipile_dsn,
                                            unipile_api_key: '',
                                          });
                                          setShowUnipileAccountKey(false);
                                          setShowAddUnipileAccountModal(true);
                                        }}
                                        className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-mono transition-colors cursor-pointer"
                                      >
                                        Edit
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setDeleteUnipileConfirmText('');
                                          setUnipileAccountToDelete(ua);
                                        }}
                                        className="p-1.5 rounded hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                        title="Remove Unipile account"
                                      >
                                        <IconTrash className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!company ? (
                <div className="p-8 rounded-xl bg-zinc-900/50 border border-zinc-800/80 text-center space-y-3 max-w-lg mx-auto">
                  <h3 className="text-sm font-semibold text-zinc-200">No Company Selected</h3>
                  <p className="text-xs text-zinc-400">Create or select a company profile first to connect emails.</p>
                  <button
                    type="button"
                    onClick={() => setCurrentSection('company')}
                    className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors cursor-pointer"
                  >
                    Go to Company Setup
                  </button>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold text-zinc-100">
                      Mailboxes ({connectedEmails.length})
                    </h2>
                    {currentCompanyRole === 'owner' && unipileAccounts.length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleOpenImportUnipileAccounts(unipileAccounts[0])}
                        className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <span>↓ Import</span>
                      </button>
                    )}
                  </div>

                  {loadingConnectedEmails ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading connected emails...
                </div>
              ) : connectedEmails.length === 0 ? (
                <div className="p-8 rounded-xl bg-zinc-950/60 border border-dashed border-zinc-800 text-center space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                    <IconMailOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">No Imported Accounts Yet</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                      {currentCompanyRole === 'owner'
                        ? `Fetch existing accounts directly from your connected Unipile v2 account.`
                        : `Only the company owner can import accounts for ${company.name}.`}
                    </p>
                  </div>
                  {currentCompanyRole === 'owner' && unipileAccounts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleOpenImportUnipileAccounts(unipileAccounts[0])}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>↓ Fetch &amp; Import from Unipile v2</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-800/80 bg-zinc-950 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          <th className="py-3 px-4">Email</th>
                          <th className="py-3 px-4">Account Name</th>
                          <th className="py-3 px-4">Routed Teams</th>
                          {currentCompanyRole === 'owner' && <th className="py-3 px-4 text-right">Actions</th>}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 text-xs">
                        {connectedEmails.map((ce) => {
                          const activeIds =
                            Array.isArray(ce.team_ids) && ce.team_ids.length > 0
                              ? ce.team_ids
                              : ce.team_id
                              ? [ce.team_id]
                              : [];
                          const displayEmail =
                            ce.email_address.endsWith('@unipile.local') && ce.label && ce.label.includes('@')
                              ? ce.label
                              : ce.email_address;
                          const linkedAccountName =
                            unipileAccounts.find((u) => u.id === ce.unipile_account_ref_id)?.account_name || 'Unipile';
                          return (
                            <tr key={ce.id} className="hover:bg-zinc-900/70 transition-colors">
                              <td className="py-3.5 px-4 font-mono text-xs text-emerald-300 font-medium whitespace-nowrap">
                                {displayEmail}
                              </td>
                              <td
                                className="py-3.5 px-4 font-medium text-zinc-100 whitespace-nowrap"
                                title={ce.unipile_account_id}
                              >
                                {linkedAccountName}
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  {companyTeams.map((t) => {
                                    const isSelected = activeIds.includes(t.id);
                                    return (
                                      <button
                                        key={t.id}
                                        type="button"
                                        disabled={currentCompanyRole !== 'owner'}
                                        onClick={async () => {
                                          if (!token || !company || currentCompanyRole !== 'owner') return;
                                          const nextTeamIds = isSelected
                                            ? activeIds.filter((id) => id !== t.id)
                                            : [...activeIds, t.id];
                                          const res = await updateConnectedEmail(
                                            company.id,
                                            ce.id,
                                            { team_ids: nextTeamIds },
                                            token
                                          );
                                          if (res.success && res.connectedEmail) {
                                            setConnectedEmails((prev) =>
                                              prev.map((item) => (item.id === ce.id ? res.connectedEmail! : item))
                                            );
                                            toast.success(
                                              isSelected
                                                ? `Removed ${t.name} from ${ce.email_address}`
                                                : `Added ${t.name} for ${ce.email_address}`
                                            );
                                          } else {
                                            toast.error(res.error || 'Failed to update team routing.');
                                          }
                                        }}
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium border transition-colors cursor-pointer disabled:cursor-default ${
                                          isSelected
                                            ? 'bg-indigo-600/25 border-indigo-500/60 text-indigo-200'
                                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                                        }`}
                                      >
                                        {isSelected ? '✓ ' : '+ '}{t.name}
                                      </button>
                                    );
                                  })}
                                  {companyTeams.length === 0 && (
                                    <span className="text-[11px] text-zinc-500 font-mono">No teams</span>
                                  )}
                                </div>
                              </td>
                              {currentCompanyRole === 'owner' && (
                                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingConnectedEmail(ce);
                                        setConnectedEmailForm({
                                          label: ce.label || '',
                                          email_address: ce.email_address,
                                          unipile_account_ref_id: ce.unipile_account_ref_id || unipileAccounts[0]?.id || '',
                                          unipile_account_id: ce.unipile_account_id || '',
                                          team_ids: activeIds,
                                        });
                                        setShowAddConnectedEmailModal(true);
                                      }}
                                      className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-mono transition-colors cursor-pointer"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConnectedEmailToDelete(ce)}
                                      className="p-1.5 rounded-lg hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                      title="Disconnect email"
                                    >
                                      <IconTrash className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              )}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
                </div>
              )}
                </div>
              )}

              {/* MODAL: Import Existing Accounts from Unipile v2 */}
              {showImportUnipileModal && importSourceAccount && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Import Accounts from Unipile v2
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Fetched from <span className="text-zinc-200 font-medium">{importSourceAccount.account_name}</span>. Select accounts to import as connected mailboxes.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowImportUnipileModal(false)}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    {loadingImportAccounts ? (
                      <div className="py-10 flex items-center justify-center gap-2 text-xs font-mono text-zinc-400">
                        <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                        <span>Fetching connected accounts from Unipile v2 API...</span>
                      </div>
                    ) : importAccountsError ? (
                      <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-800/60 text-xs font-mono text-rose-300 space-y-2">
                        <div>{importAccountsError}</div>
                        <button
                          type="button"
                          onClick={() => handleOpenImportUnipileAccounts(importSourceAccount)}
                          className="px-3 py-1 rounded bg-zinc-900 border border-zinc-700 text-zinc-200 text-[11px] cursor-pointer"
                        >
                          ↻ Retry
                        </button>
                      </div>
                    ) : importAccountsList.length === 0 ? (
                      <div className="py-10 text-center text-xs text-zinc-400">
                        No connected accounts found in this Unipile v2 workspace yet.
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-zinc-400">
                            Found {importAccountsList.length} account{importAccountsList.length === 1 ? '' : 's'}
                          </span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                const existingIds = new Set(connectedEmails.map((ce) => ce.unipile_account_id));
                                setSelectedImportAccountIds(
                                  importAccountsList.filter((a) => !existingIds.has(a.id)).map((a) => a.id)
                                );
                              }}
                              className="text-indigo-400 hover:underline cursor-pointer"
                            >
                              Select New
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedImportAccountIds([])}
                              className="text-zinc-400 hover:underline cursor-pointer"
                            >
                              Clear
                            </button>
                          </div>
                        </div>

                        <div className="rounded-xl border border-zinc-800 overflow-hidden max-h-72 overflow-y-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-zinc-800 bg-zinc-900/70 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                <th className="py-2.5 px-3 w-8"></th>
                                <th className="py-2.5 px-3">Provider</th>
                                <th className="py-2.5 px-3">Name / Email</th>
                                <th className="py-2.5 px-3">Account ID</th>
                                <th className="py-2.5 px-3 text-right">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800/60 text-xs">
                              {importAccountsList.map((acc) => {
                                const alreadyImported = connectedEmails.some(
                                  (ce) => ce.unipile_account_id === acc.id
                                );
                                const checked = selectedImportAccountIds.includes(acc.id);
                                return (
                                  <tr
                                    key={acc.id}
                                    onClick={() => {
                                      if (alreadyImported) return;
                                      setSelectedImportAccountIds((prev) =>
                                        prev.includes(acc.id)
                                          ? prev.filter((id) => id !== acc.id)
                                          : [...prev, acc.id]
                                      );
                                    }}
                                    className={`transition-colors ${
                                      alreadyImported
                                        ? 'opacity-55'
                                        : 'hover:bg-zinc-900/70 cursor-pointer'
                                    }`}
                                  >
                                    <td className="py-2.5 px-3">
                                      <input
                                        type="checkbox"
                                        disabled={alreadyImported}
                                        checked={alreadyImported || checked}
                                        onChange={() => {}}
                                        className="accent-indigo-500"
                                      />
                                    </td>
                                    <td className="py-2.5 px-3 whitespace-nowrap">
                                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-800/60 text-indigo-300">
                                        {acc.provider}
                                      </span>
                                    </td>
                                    <td className="py-2.5 px-3">
                                      <div className="font-medium text-zinc-100">{acc.name}</div>
                                      {acc.email && (
                                        <div className="text-[11px] font-mono text-zinc-400">{acc.email}</div>
                                      )}
                                    </td>
                                    <td className="py-2.5 px-3 font-mono text-[10px] text-zinc-400 whitespace-nowrap">
                                      {acc.id}
                                    </td>
                                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                                      {alreadyImported ? (
                                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/70 text-emerald-400">
                                          Imported
                                        </span>
                                      ) : (
                                        <span className="text-[10px] font-mono text-zinc-500">
                                          {acc.status}
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setShowImportUnipileModal(false)}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={importingAccounts || selectedImportAccountIds.length === 0}
                        onClick={handleImportSelectedUnipileAccounts}
                        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                      >
                        {importingAccounts
                          ? 'Importing...'
                          : `Import Selected (${selectedImportAccountIds.length})`}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODAL: Delete Connected Email Confirmation */}
              {editingConnectedEmail && showAddConnectedEmailModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <h2 className="text-base font-semibold text-zinc-100">Edit Connected Mailbox</h2>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddConnectedEmailModal(false);
                          setEditingConnectedEmail(null);
                        }}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <form onSubmit={handleSaveConnectedEmail} className="space-y-3.5 text-xs">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={connectedEmailForm.email_address}
                          onChange={(e) => setConnectedEmailForm({ ...connectedEmailForm, email_address: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:border-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1.5">Routed Teams</label>
                        <div className="flex flex-wrap gap-1.5 p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                          {companyTeams.map((t) => {
                            const checked = connectedEmailForm.team_ids.includes(t.id);
                            return (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                  const next = checked
                                    ? connectedEmailForm.team_ids.filter((id) => id !== t.id)
                                    : [...connectedEmailForm.team_ids, t.id];
                                  setConnectedEmailForm({ ...connectedEmailForm, team_ids: next });
                                }}
                                className={`px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                                  checked
                                    ? 'bg-indigo-600/30 border-indigo-500 text-indigo-100'
                                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                                }`}
                              >
                                {checked ? '✓ ' : '+ '}{t.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddConnectedEmailModal(false);
                            setEditingConnectedEmail(null);
                          }}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingConnectedEmail}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer disabled:opacity-50"
                        >
                          {savingConnectedEmail ? 'Saving...' : 'Save Changes'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
              {connectedEmailToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-zinc-100">Disconnect Email</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to remove <span className="font-semibold text-zinc-200">{connectedEmailToDelete.email_address}</span> from {company?.name}?
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setConnectedEmailToDelete(null)}
                        disabled={deletingConnectedEmail}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingConnectedEmail}
                        onClick={handleConfirmDeleteConnectedEmail}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {deletingConnectedEmail ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Removing...</span>
                          </>
                        ) : (
                          <span>Remove Email</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODAL: Add / Edit Unipile Account */}
              {showAddUnipileAccountModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingUnipileAccount ? 'Edit Unipile Account' : 'Add Unipile Account'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {editingUnipileAccount
                            ? `Update Unipile v2 credentials for ${company?.name}.`
                            : `Connect your Unipile v2 API Key for ${company?.name}.`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddUnipileAccountModal(false);
                          setEditingUnipileAccount(null);
                        }}
                        className="text-zinc-400 hover:text-white p-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveUnipileAccount} className="space-y-3.5 text-xs">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Account Label *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Primary Workspace Unipile"
                          value={unipileAccountForm.account_name}
                          onChange={(e) => setUnipileAccountForm({ ...unipileAccountForm, account_name: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div className="px-3 py-2 rounded-lg bg-indigo-950/30 border border-indigo-800/60 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-zinc-400 uppercase text-[10px]">API Version</span>
                        <span className="text-indigo-300 font-semibold">Unipile v2</span>
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Unipile API Key {editingUnipileAccount ? '(Leave blank to keep current)' : '*'}
                        </label>
                        <div className="relative">
                          <input
                            type={showUnipileAccountKey ? 'text' : 'password'}
                            required={!editingUnipileAccount}
                            placeholder={
                              editingUnipileAccount
                                ? 'Leave blank to keep existing key'
                                : 'Paste Unipile API Key'
                            }
                            value={unipileAccountForm.unipile_api_key}
                            onChange={(e) => setUnipileAccountForm({ ...unipileAccountForm, unipile_api_key: e.target.value })}
                            className="w-full px-3 py-2 pr-9 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => setShowUnipileAccountKey(!showUnipileAccountKey)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                          >
                            {showUnipileAccountKey ? <IconEyeOff /> : <IconEye />}
                          </button>
                        </div>
                        <p className="text-[10px] font-mono text-emerald-400/90 mt-1">
                          🔒 Stored AES-256 encrypted (KEYS_HASH) + SHA-256 hashed in PostgreSQL.
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setShowAddUnipileAccountModal(false)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingUnipileAccount}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          {savingUnipileAccount ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Saving...</span>
                            </>
                          ) : (
                            <span>Save Unipile Account</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Delete Unipile Account Confirmation */}
              {unipileAccountToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-zinc-100">Remove Unipile Account</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to remove <span className="font-semibold text-zinc-200">{unipileAccountToDelete.account_name}</span>?
                          Type <code className="px-1.5 py-0.5 rounded bg-rose-950/60 border border-rose-800/60 text-rose-300 font-mono">delete</code> below to confirm.
                        </p>
                      </div>
                    </div>

                    <input
                      type="text"
                      placeholder='Type "delete" to confirm'
                      value={deleteUnipileConfirmText}
                      onChange={(e) => setDeleteUnipileConfirmText(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-100 placeholder:text-zinc-600 focus:border-rose-500 focus:outline-none"
                    />

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => {
                          setUnipileAccountToDelete(null);
                          setDeleteUnipileConfirmText('');
                        }}
                        disabled={deletingUnipileAccount}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={
                          deletingUnipileAccount ||
                          deleteUnipileConfirmText.trim().toLowerCase() !== 'delete'
                        }
                        onClick={handleConfirmDeleteUnipileAccount}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {deletingUnipileAccount ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Removing...</span>
                          </>
                        ) : (
                          <span>Remove Account</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
                </>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: UNIFIED INBOX / ALL INCOMING MAILS (TEAM-WIDE)
          ========================================================================= */}
          {currentSection === 'inbox' && (
            <div className="flex-1 flex flex-col min-h-0 w-full">
              {/* Compact Full-Width Inbox Header */}
              <div className="px-5 py-3 border-b border-zinc-800/80 bg-zinc-950 flex items-center justify-between gap-4 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <h1 className="text-sm font-semibold tracking-tight text-zinc-100 truncate">
                    {selectedInboxTeamId === 'all'
                      ? 'Team Inbox — All Teams'
                      : `Team Inbox — ${(canManageCompany ? companyTeams : myAssignedTeams).find((t) => t.id === selectedInboxTeamId)?.name || 'Team'}`}
                  </h1>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/80 shrink-0">
                    {companyMails.length} {companyMails.length === 1 ? 'Mail' : 'Mails'}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border shrink-0 flex items-center gap-1 ${
                      sseConnected
                        ? 'bg-emerald-950/50 text-emerald-300 border-emerald-800/70'
                        : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                    }`}
                    title={sseConnected ? 'Live SSE stream connected' : 'Reconnecting live stream...'}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${sseConnected ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'}`} />
                    <span>{sseConnected ? 'Live' : 'Connecting'}</span>
                  </span>
                </div>

                {company && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setCrmSidebarOpen((prev) => !prev)}
                      className={`h-8 px-3 rounded-lg border text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                        crmSidebarOpen
                          ? 'bg-indigo-950/60 border-indigo-700/70 text-indigo-200'
                          : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                      }`}
                      title="Toggle Customer CRM Profile Sidebar"
                    >
                      <span>👤 CRM</span>
                    </button>
                    {canManageCompany && (
                      <button
                        type="button"
                        onClick={handleOpenNewTemplateModal}
                        className="h-8 px-3 rounded-lg bg-indigo-950/60 border border-indigo-800/70 hover:bg-indigo-900/70 text-indigo-200 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        title="Create & manage quick-reply templates and one-click macros"
                      >
                        <span>⚡ Templates &amp; Macros</span>
                        {replyTemplates.length > 0 && (
                          <span className="text-[10px] font-mono px-1.5 rounded-full bg-indigo-900/80 text-indigo-200">
                            {replyTemplates.length}
                          </span>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => { if (token && company) loadMembersAndTeams(company.id, token); }}
                      className="h-8 px-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <IconRefresh className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                  </div>
                )}
              </div>

              {loadingCompanyMails ? (
                <div className="flex-1 flex items-center justify-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading incoming emails...
                </div>
              ) : companyMails.length === 0 ? (
                <div className="flex-1 flex items-center justify-center p-6">
                  <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-3 max-w-md w-full">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                      <IconMailOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-200">No Incoming Mails Yet</h3>
                    <p className="text-xs text-zinc-400">
                      Click &ldquo;Sync from Unipile&rdquo; to pull recent emails or route incoming Unipile webhooks to your team inboxes.
                    </p>
                  </div>
                </div>
              ) : (() => {
                const teamScopedMails = companyMails.filter(
                  (m) =>
                    selectedInboxTeamId === 'all' ||
                    m.team_id === selectedInboxTeamId ||
                    (Array.isArray(m.team_ids) && m.team_ids.includes(selectedInboxTeamId))
                );

                const channelScopedMails = teamScopedMails.filter((m) => {
                  const mailChannel = (m.channel || 'email').toLowerCase();
                  return inboxChannelFilter === 'all' || mailChannel === inboxChannelFilter;
                });

                const isMailResolved = (m: CompanyMailItem) =>
                  m.inbox_state === 'resolved' || m.reply_status === 'replied';
                const isMailWaiting = (m: CompanyMailItem) =>
                  !isMailResolved(m) && m.inbox_state === 'waiting';
                const isMailAssigned = (m: CompanyMailItem) =>
                  !isMailResolved(m) && !isMailWaiting(m) && Boolean(m.assigned_to);
                const isMailUnassigned = (m: CompanyMailItem) =>
                  !isMailResolved(m) && !isMailWaiting(m) && !m.assigned_to;

                const unassignedCount = channelScopedMails.filter(isMailUnassigned).length;
                const assignedCount = channelScopedMails.filter(isMailAssigned).length;
                const waitingCount = channelScopedMails.filter(isMailWaiting).length;
                const resolvedCount = channelScopedMails.filter(isMailResolved).length;

                const filteredInboxMails = channelScopedMails.filter((m) => {
                  if (inboxStatusFilter === 'unread' && m.is_read) return false;
                  if (inboxStatusFilter === 'needs_reply' && m.reply_status === 'replied') return false;
                  if (inboxStatusFilter === 'done' && m.reply_status !== 'replied') return false;
                  if (inboxStatusFilter === 'breached' && !getMailSlaStatus(m)?.overdue) return false;
                  if (inboxStatusFilter === 'at_risk' && !getMailSlaStatus(m)?.atRisk) return false;

                  if (inboxBucketFilter === 'unassigned' && !isMailUnassigned(m)) return false;
                  if (inboxBucketFilter === 'assigned' && !isMailAssigned(m)) return false;
                  if (inboxBucketFilter === 'waiting' && !isMailWaiting(m)) return false;
                  if (inboxBucketFilter === 'resolved' && !isMailResolved(m)) return false;

                  if (!mailSearchQuery.trim()) return true;
                  const q = mailSearchQuery.toLowerCase();
                  return (
                    m.from_email?.toLowerCase().includes(q) ||
                    m.from_name?.toLowerCase().includes(q) ||
                    m.subject?.toLowerCase().includes(q) ||
                    m.snippet?.toLowerCase().includes(q) ||
                    m.body?.toLowerCase().includes(q)
                  );
                });

                // Group filtered emails into Gmail-style Conversation Threads (Re:, Fwd:, in_reply_to, thread_key)
                const msgIdToThreadKey = new Map<string, string>();
                filteredInboxMails.forEach((m) => {
                  const key =
                    m.thread_key ||
                    (() => {
                      const clean = (m.subject || '').replace(/^((re|fwd|fw)\s*:\s*)+/gi, '').trim().toLowerCase();
                      return clean && clean !== 'no subject' ? `subj:${clean}` : `id:${m.id}`;
                    })();
                  if (m.message_id) msgIdToThreadKey.set(m.message_id, key);
                });

                const threadGroupsMap = new Map<string, CompanyMailItem[]>();
                filteredInboxMails.forEach((m) => {
                  const replyParentKey = m.in_reply_to ? msgIdToThreadKey.get(m.in_reply_to) : null;
                  const clean = (m.subject || '').replace(/^((re|fwd|fw)\s*:\s*)+/gi, '').trim().toLowerCase();
                  const key =
                    replyParentKey ||
                    m.thread_key ||
                    (clean && clean !== 'no subject' ? `subj:${clean}` : `id:${m.id}`);
                  if (!threadGroupsMap.has(key)) threadGroupsMap.set(key, []);
                  threadGroupsMap.get(key)!.push(m);
                });

                const groupedThreads = Array.from(threadGroupsMap.entries())
                  .map(([threadKey, msgs]) => {
                    const chronological = [...msgs].sort(
                      (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
                    );
                    const latest = chronological[chronological.length - 1];
                    const hasUnread = chronological.some((x) => !x.is_read);
                    const totalAttachments = chronological.reduce(
                      (sum, x) => sum + (x.attachments_count || x.attachments?.length || 0),
                      0
                    );
                    const totalNotes = chronological.reduce((sum, x) => sum + (x.notes_count || 0), 0);
                    return {
                      threadKey,
                      messages: chronological,
                      latest,
                      hasUnread,
                      totalAttachments,
                      totalNotes,
                    };
                  })
                  .sort(
                    (a, b) =>
                      new Date(b.latest.created_at).getTime() - new Date(a.latest.created_at).getTime()
                  );

                const activeThread = selectedCompanyMail
                  ? groupedThreads.find((t) => t.messages.some((m) => m.id === selectedCompanyMail.id)) || null
                  : null;
                const activeThreadMessages = activeThread
                  ? activeThread.messages
                  : selectedCompanyMail
                  ? [selectedCompanyMail]
                  : [];

                return (
                <div className="flex-1 flex flex-col lg:flex-row min-h-0 w-full overflow-hidden">
                  {/* Left Pane: Conversation List (Grouped by Thread) */}
                  <div className="w-full lg:w-[360px] xl:w-[400px] max-h-[38vh] lg:max-h-none shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-800/80 bg-zinc-900/30 flex flex-col min-h-0">
                    <div className="p-3 border-b border-zinc-800/80 space-y-2.5">
                      <input
                        type="text"
                        placeholder="Search these conversations..."
                        value={mailSearchQuery}
                        onChange={(e) => setMailSearchQuery(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                      />
                      <div className="flex items-center gap-1.5 flex-wrap text-[10px] font-mono">
                        {(
                          [
                            { id: 'all', label: 'All Channels' },
                            { id: 'email', label: '✉️ Email' },
                            { id: 'whatsapp', label: '💬 WhatsApp' },
                            { id: 'linkedin', label: 'in LinkedIn' },
                          ] as const
                        ).map((ch) => (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => setInboxChannelFilter(ch.id)}
                            className={`px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                              inboxChannelFilter === ch.id
                                ? 'bg-indigo-950/70 text-indigo-200 border-indigo-700/70 font-semibold'
                                : 'bg-zinc-950 text-zinc-400 border-zinc-800/80 hover:text-zinc-200'
                            }`}
                          >
                            {ch.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap text-[10px] font-mono">
                        {[
                          { id: 'unassigned', label: `Unassigned ${unassignedCount}` },
                          { id: 'assigned', label: `Assigned ${assignedCount}` },
                          { id: 'waiting', label: `Waiting ${waitingCount}` },
                          { id: 'resolved', label: `Resolved ${resolvedCount}` },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() =>
                              setInboxBucketFilter((prev) => (prev === tab.id ? 'all' : (tab.id as any)))
                            }
                            className={`px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                              inboxBucketFilter === tab.id
                                ? 'bg-zinc-800 text-zinc-100 border-zinc-600 font-semibold'
                                : 'bg-zinc-950 text-zinc-400 border-zinc-800/80 hover:text-zinc-200'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/60 min-h-0">
                      {groupedThreads.length === 0 ? (
                        <div className="p-8 text-center text-xs font-mono text-zinc-500">
                          No emails match this filter.
                        </div>
                      ) : groupedThreads.map((thread) => {
                        const mail = thread.latest;
                        const sla = getMailSlaStatus(mail);
                        const isUnread = thread.hasUnread;
                        const isSelected = Boolean(
                          selectedCompanyMail && thread.messages.some((m) => m.id === selectedCompanyMail.id)
                        );
                        return (
                          <button
                            key={thread.threadKey}
                            type="button"
                            onClick={() => handleOpenCompanyMail(mail)}
                            className={`w-full text-left p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                              isSelected
                                ? 'bg-indigo-950/35 border-l-2 border-indigo-500'
                                : isUnread
                                ? 'bg-zinc-900/75 hover:bg-zinc-900'
                                : 'bg-transparent hover:bg-zinc-900/50 opacity-85'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                {isUnread && (
                                  <span
                                    className="w-2 h-2 rounded-full bg-indigo-400 shrink-0"
                                    title="Unread"
                                  />
                                )}
                                <span
                                  className={`text-xs truncate ${
                                    isUnread ? 'font-bold text-white' : 'font-normal text-zinc-400'
                                  }`}
                                >
                                  {mail.from_name || mail.from_email || 'Unknown Sender'}
                                </span>
                                {thread.messages.length > 1 && (
                                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-300 border border-zinc-700 shrink-0">
                                    {thread.messages.length}
                                  </span>
                                )}
                              </div>
                              <span
                                className={`text-[10px] font-mono shrink-0 ${
                                  isUnread ? 'text-indigo-300 font-semibold' : 'text-zinc-500'
                                }`}
                              >
                                {new Date(mail.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <div
                              className={`text-xs truncate ${
                                isUnread ? 'font-bold text-zinc-100' : 'font-normal text-zinc-300'
                              }`}
                            >
                              {mail.subject}
                            </div>
                            <div className="text-[11px] text-zinc-500 truncate">
                              {mail.snippet || mail.body}
                            </div>
                            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                              {mail.tag && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-violet-950/60 text-violet-300 border border-violet-800/70">
                                  🏷 {mail.tag}
                                </span>
                              )}
                              {mail.team_name && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                                  {mail.team_name}
                                </span>
                              )}
                              {mail.assigned_to_name && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-950/60 text-sky-300 border border-sky-800/70">
                                  👤 {mail.assigned_to_name}
                                </span>
                              )}
                              {thread.totalAttachments > 0 && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-700">
                                  📎 {thread.totalAttachments}
                                </span>
                              )}
                              {sla && (
                                <span
                                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                                    sla.overdue
                                      ? 'bg-rose-950/60 text-rose-300 border-rose-800/70'
                                      : 'bg-amber-950/60 text-amber-300 border-amber-800/70'
                                  }`}
                                >
                                  ⏱ {sla.label}
                                </span>
                              )}
                              <span
                                className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                                  mail.reply_status === 'replied'
                                    ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/70'
                                    : 'bg-indigo-950/60 text-indigo-300 border border-indigo-800/70'
                                }`}
                              >
                                {mail.reply_status}
                              </span>
                              {thread.totalNotes > 0 && (
                                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-800/60">
                                  💬 {thread.totalNotes}
                                </span>
                              )}
                              {(() => {
                                const otherViewers = (mailPresenceMap[mail.id] || []).filter(
                                  (v) => v.userId !== user?.id
                                );
                                if (otherViewers.length === 0) return null;
                                const isReplying = otherViewers.some((v) => v.action === 'replying');
                                return (
                                  <span
                                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                                      isReplying
                                        ? 'bg-amber-950/70 text-amber-300 border-amber-700/80 animate-pulse'
                                        : 'bg-sky-950/60 text-sky-300 border-sky-800/70'
                                    }`}
                                  >
                                    {isReplying ? '✍️' : '👁️'} {otherViewers.map((v) => v.name.split(' ')[0]).join(', ')}
                                  </span>
                                );
                              })()}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Pane: Mail Reader + Internal Notes / Comments */}
                  <div className="flex-1 min-w-0 bg-zinc-950/60 p-5 flex flex-col justify-between min-h-0 space-y-4">
                    {!selectedCompanyMail ? (
                      <div className="flex-1 flex items-center justify-center text-xs font-mono text-zinc-500">
                        Select an email on the left to read its full content and team notes.
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4 flex-1 flex flex-col min-h-0">
                          <div className="pb-3 border-b border-zinc-800 space-y-2">
                            <div className="flex items-start justify-between gap-3">
                              <h2 className="text-base font-semibold text-zinc-100 leading-snug">
                                {selectedCompanyMail.subject}
                              </h2>
                              <div className="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
                                {/* Owner/Admin: Custom Assign Member Dropdown */}
                                {canManageCompany ? (
                                  <div className="relative">
                                    <button
                                      type="button"
                                      disabled={assigningMail}
                                      onClick={() => {
                                        setAssignDropdownOpen((prev) => !prev);
                                        setStateDropdownOpen(false);
                                      }}
                                      className="h-7 px-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-[11px] font-medium text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                                      title="Assign email to a team member"
                                    >
                                      {selectedCompanyMail.assigned_to_name ? (
                                        <span className="w-4 h-4 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[9px] font-semibold flex items-center justify-center shrink-0">
                                          {selectedCompanyMail.assigned_to_name[0].toUpperCase()}
                                        </span>
                                      ) : (
                                        <IconUsers className="w-3 h-3 text-zinc-400" />
                                      )}
                                      <span className="max-w-[110px] truncate">
                                        {selectedCompanyMail.assigned_to_name || 'Assign'}
                                      </span>
                                      <IconChevronDown className="w-3 h-3 text-zinc-500" />
                                    </button>

                                    {assignDropdownOpen && (
                                      <>
                                        <div
                                          className="fixed inset-0 z-40"
                                          onClick={() => setAssignDropdownOpen(false)}
                                        />
                                        <div className="absolute right-0 mt-1.5 w-60 rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl z-50 p-1.5 space-y-0.5">
                                          <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                            Assign to Team Member
                                          </div>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setAssignDropdownOpen(false);
                                              handleAssignCompanyMail(selectedCompanyMail.id, { assigned_to: null });
                                            }}
                                            className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                              !selectedCompanyMail.assigned_to
                                                ? 'bg-zinc-800 text-white'
                                                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                                            }`}
                                          >
                                            <span>Unassigned</span>
                                            {!selectedCompanyMail.assigned_to && (
                                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                            )}
                                          </button>
                                          <div className="max-h-52 overflow-y-auto space-y-0.5 pt-0.5 border-t border-zinc-800/70">
                                            {(() => {
                                              const teamMembersList = selectedCompanyMail.team_id
                                                ? (companyTeams.find((t) => t.id === selectedCompanyMail.team_id)?.members || [])
                                                : [];
                                              const assignable = teamMembersList.length > 0 ? teamMembersList : companyMembers;
                                              return assignable.map((m) => {
                                                const displayName = m.name || m.email.split('@')[0];
                                                const isSelected = selectedCompanyMail.assigned_to === m.id;
                                                return (
                                                  <button
                                                    key={m.id}
                                                    type="button"
                                                    onClick={() => {
                                                      setAssignDropdownOpen(false);
                                                      handleAssignCompanyMail(selectedCompanyMail.id, { assigned_to: m.id });
                                                    }}
                                                    className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                                      isSelected
                                                        ? 'bg-indigo-950/50 text-indigo-200 border border-indigo-800/60'
                                                        : 'text-zinc-300 hover:bg-zinc-900'
                                                    }`}
                                                  >
                                                    <div className="flex items-center gap-2 min-w-0">
                                                      <span className="w-5 h-5 rounded-full bg-zinc-800 border border-zinc-700 text-[10px] font-semibold text-zinc-200 flex items-center justify-center shrink-0">
                                                        {displayName[0].toUpperCase()}
                                                      </span>
                                                      <div className="min-w-0">
                                                        <div className="font-medium truncate">{displayName}</div>
                                                        <div className="text-[10px] font-mono text-zinc-500 truncate">{m.email}</div>
                                                      </div>
                                                    </div>
                                                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 shrink-0">
                                                      {m.role}
                                                    </span>
                                                  </button>
                                                );
                                              });
                                            })()}
                                          </div>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                ) : selectedCompanyMail.assigned_to_name ? (
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-950/60 text-sky-300 border border-sky-800/70">
                                    {selectedCompanyMail.assigned_to_name}
                                  </span>
                                ) : null}

                                {/* Custom Conversation State Dropdown: Open / Waiting / Resolved */}
                                {(() => {
                                  const currentState =
                                    selectedCompanyMail.inbox_state ||
                                    (selectedCompanyMail.reply_status === 'replied' ? 'resolved' : 'open');
                                  const stateMeta = {
                                    open: { label: 'Open', dot: 'bg-indigo-400' },
                                    waiting: { label: 'Waiting', dot: 'bg-amber-400' },
                                    resolved: { label: 'Resolved', dot: 'bg-emerald-400' },
                                  }[currentState];

                                  return (
                                    <div className="relative">
                                      <button
                                        type="button"
                                        disabled={assigningMail}
                                        onClick={() => {
                                          setStateDropdownOpen((prev) => !prev);
                                          setAssignDropdownOpen(false);
                                        }}
                                        className="h-7 px-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-[11px] font-medium text-zinc-200 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                                        title="Update conversation state"
                                      >
                                        <span className={`w-1.5 h-1.5 rounded-full ${stateMeta.dot}`} />
                                        <span>{stateMeta.label}</span>
                                        <IconChevronDown className="w-3 h-3 text-zinc-500" />
                                      </button>

                                      {stateDropdownOpen && (
                                        <>
                                          <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setStateDropdownOpen(false)}
                                          />
                                          <div className="absolute right-0 mt-1.5 w-40 rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl z-50 p-1.5 space-y-0.5">
                                            {(
                                              [
                                                { id: 'open', label: 'Open', dot: 'bg-indigo-400' },
                                                { id: 'waiting', label: 'Waiting', dot: 'bg-amber-400' },
                                                { id: 'resolved', label: 'Resolved', dot: 'bg-emerald-400' },
                                              ] as const
                                            ).map((opt) => (
                                              <button
                                                key={opt.id}
                                                type="button"
                                                onClick={() => {
                                                  setStateDropdownOpen(false);
                                                  handleAssignCompanyMail(selectedCompanyMail.id, { inbox_state: opt.id });
                                                }}
                                                className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                                  currentState === opt.id
                                                    ? 'bg-zinc-800 text-white font-medium'
                                                    : 'text-zinc-300 hover:bg-zinc-900'
                                                }`}
                                              >
                                                <div className="flex items-center gap-2">
                                                  <span className={`w-1.5 h-1.5 rounded-full ${opt.dot}`} />
                                                  <span>{opt.label}</span>
                                                </div>
                                                {currentState === opt.id && (
                                                  <span className="text-[10px] text-emerald-400">✓</span>
                                                )}
                                              </button>
                                            ))}
                                          </div>
                                        </>
                                      )}
                                    </div>
                                  );
                                })()}

                                {companyMailSource && !loadingCompanyMailDetail && (
                                  <span
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                      companyMailSource === 'unipile_live'
                                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/70'
                                        : companyMailSource === 'redis_cache'
                                        ? 'bg-sky-950/60 text-sky-300 border-sky-800/70'
                                        : 'bg-zinc-900 text-zinc-400 border-zinc-700'
                                    }`}
                                  >
                                    {companyMailSource === 'unipile_live'
                                      ? '● Live from Unipile'
                                      : companyMailSource === 'redis_cache'
                                      ? '● Cached (Redis 1h)'
                                      : '● Stored in DB'}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  disabled={loadingCompanyMailDetail}
                                  onClick={() => handleOpenCompanyMail(selectedCompanyMail, true)}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 transition-colors cursor-pointer disabled:opacity-50"
                                  title="Bypass Redis cache and reload live from Unipile"
                                >
                                  ↻ Reload
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleMailRead(selectedCompanyMail)}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 transition-colors cursor-pointer"
                                  title={selectedCompanyMail.is_read ? 'Mark as unread for you' : 'Mark as read for you'}
                                >
                                  {selectedCompanyMail.is_read ? '● Mark Unread' : '✓ Mark Read'}
                                </button>
                                <button
                                  type="button"
                                  disabled={summarizingMailId === selectedCompanyMail.id}
                                  onClick={() => handleSummarizeAndSpeak(selectedCompanyMail)}
                                  className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border transition-colors cursor-pointer disabled:opacity-50 ${
                                    speakingMailId === selectedCompanyMail.id
                                      ? 'bg-emerald-600/90 text-white border-emerald-500 animate-pulse'
                                      : 'bg-indigo-950/70 hover:bg-indigo-900/80 text-indigo-200 border-indigo-700/70'
                                  }`}
                                  title="Generate AI conversation summary and speak it aloud"
                                >
                                  {summarizingMailId === selectedCompanyMail.id
                                    ? '⏳ Summarizing...'
                                    : speakingMailId === selectedCompanyMail.id
                                    ? '⏹ Stop Audio'
                                    : '🔊 AI Listen'}
                                </button>
                                <button
                                  type="button"
                                  disabled={draftingMailId === selectedCompanyMail.id}
                                  onClick={() => handleGenerateAiDraft(selectedCompanyMail, draftTone, '', false)}
                                  className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border bg-violet-950/70 hover:bg-violet-900/80 text-violet-200 border-violet-700/70 transition-colors cursor-pointer disabled:opacity-50"
                                  title="Generate an AI reply suggestion using email, notes & policies"
                                >
                                  {draftingMailId === selectedCompanyMail.id ? '⏳ Drafting...' : '✨ AI Draft'}
                                </button>
                              </div>
                            </div>

                            {/* Tag & Metadata Row under Subject (Front-style) */}
                            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                              {selectedCompanyMail.tag && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-violet-950/60 text-violet-300 border border-violet-800/70">
                                  🏷 {selectedCompanyMail.tag}
                                </span>
                              )}
                              {selectedCompanyMail.team_name && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-900 text-emerald-300 border border-zinc-800">
                                  Team: {selectedCompanyMail.team_name}
                                </span>
                              )}
                              {formatReplyGoal(selectedCompanyMail.team_reply_goal_minutes) && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-950/50 text-amber-300 border border-amber-800/70">
                                  ⏱ SLA: {formatReplyGoal(selectedCompanyMail.team_reply_goal_minutes)}
                                </span>
                              )}
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                                  selectedCompanyMail.reply_status === 'replied'
                                    ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/70'
                                    : 'bg-indigo-950/60 text-indigo-300 border border-indigo-800/70'
                                }`}
                              >
                                {selectedCompanyMail.reply_status}
                              </span>
                            </div>

                            {/* Live Agent Collision Detection Banner */}
                            {(() => {
                              const otherViewers = (mailPresenceMap[selectedCompanyMail.id] || []).filter(
                                (v) => v.userId !== user?.id
                              );
                              if (otherViewers.length === 0) return null;
                              const replyingAgents = otherViewers.filter((v) => v.action === 'replying');
                              const viewingAgents = otherViewers.filter((v) => v.action !== 'replying');
                              return (
                                <div className="flex items-center gap-2 flex-wrap pt-1">
                                  {replyingAgents.length > 0 && (
                                    <div className="px-2.5 py-1 rounded-lg bg-amber-950/60 border border-amber-700/80 text-amber-200 text-[11px] font-mono flex items-center gap-1.5 animate-pulse">
                                      <span>⚠️</span>
                                      <span>
                                        {replyingAgents.map((a) => a.name).join(', ')}{' '}
                                        {replyingAgents.length === 1 ? 'is' : 'are'} currently replying to this email...
                                      </span>
                                    </div>
                                  )}
                                  {viewingAgents.length > 0 && (
                                    <div className="px-2.5 py-1 rounded-lg bg-sky-950/50 border border-sky-800/70 text-sky-200 text-[11px] font-mono flex items-center gap-1.5">
                                      <span>👁️</span>
                                      <span>
                                        {viewingAgents.map((a) => a.name).join(', ')}{' '}
                                        {viewingAgents.length === 1 ? 'is' : 'are'} viewing
                                      </span>
                                    </div>
                                  )}
                                </div>
                              );
                            })()}
                          </div>

                          <div className="space-y-3 flex-1 overflow-y-auto min-h-0 pr-1">
                            {mailSummaries[selectedCompanyMail.id] && !hiddenSummaryIds[selectedCompanyMail.id] && (
                              <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-700/60 space-y-2">
                                <div className="flex items-center justify-between gap-2 flex-wrap">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                                      🔊 AI Audio Summary
                                    </span>
                                    {mailSummaries[selectedCompanyMail.id].modelUsed && (
                                      <span className="text-[10px] font-mono text-indigo-400/80">
                                        ({mailSummaries[selectedCompanyMail.id].modelUsed})
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    {[1, 1.25, 1.5].map((r) => (
                                      <button
                                        key={r}
                                        type="button"
                                        onClick={() => {
                                          setSpeechRate(r);
                                          if (speakingMailId === selectedCompanyMail.id) {
                                            speakSummaryText(selectedCompanyMail.id, mailSummaries[selectedCompanyMail.id].text, r);
                                          }
                                        }}
                                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono border cursor-pointer ${
                                          speechRate === r
                                            ? 'bg-indigo-600 text-white border-indigo-500'
                                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                                        }`}
                                      >
                                        {r}x
                                      </button>
                                    ))}
                                    <button
                                      type="button"
                                      onClick={() =>
                                        speakingMailId === selectedCompanyMail.id
                                          ? stopSpeech()
                                          : speakSummaryText(selectedCompanyMail.id, mailSummaries[selectedCompanyMail.id].text)
                                      }
                                      className="px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-mono cursor-pointer"
                                    >
                                      {speakingMailId === selectedCompanyMail.id ? '⏹ Stop' : '▶ Speak'}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={summarizingMailId === selectedCompanyMail.id}
                                      onClick={() => handleSummarizeAndSpeak(selectedCompanyMail, true)}
                                      className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 text-[10px] font-mono cursor-pointer disabled:opacity-50"
                                    >
                                      ↻ Regenerate
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (speakingMailId === selectedCompanyMail.id) stopSpeech();
                                        setHiddenSummaryIds((prev) => ({ ...prev, [selectedCompanyMail.id]: true }));
                                      }}
                                      title="Hide AI Audio Summary"
                                      className="px-1.5 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border border-zinc-700 text-[10px] font-mono cursor-pointer"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                </div>
                                <p className="text-xs text-indigo-100 leading-relaxed font-sans">
                                  {mailSummaries[selectedCompanyMail.id].text}
                                </p>
                              </div>
                            )}
                            {loadingCompanyMailDetail ? (
                              <div className="p-8 rounded-xl bg-zinc-900/40 border border-zinc-800/80 flex items-center justify-center gap-2 text-xs font-mono text-zinc-400">
                                <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                                <span>Fetching full email content from Unipile...</span>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                {activeThreadMessages.map((msg, idx) => {
                                  const isLatest = msg.id === selectedCompanyMail.id || idx === activeThreadMessages.length - 1;
                                  const isExpanded = isLatest || Boolean(expandedThreadMsgIds[msg.id]);
                                  const msgAtts = msg.attachments || [];
                                  return (
                                    <div
                                      key={msg.id}
                                      className="rounded-xl bg-zinc-900/50 border border-zinc-800/90 p-5 space-y-3.5 shadow-sm"
                                    >
                                      <div
                                        onClick={() => {
                                          if (!isLatest) {
                                            setExpandedThreadMsgIds((prev) => ({ ...prev, [msg.id]: !prev[msg.id] }));
                                          }
                                        }}
                                        className={`flex items-start justify-between gap-3 ${!isLatest ? 'cursor-pointer' : ''}`}
                                      >
                                        <div className="flex items-center gap-3 min-w-0">
                                          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-semibold text-zinc-100 shrink-0">
                                            {(msg.from_name || msg.from_email || 'U')
                                              .split(/\s+/)
                                              .slice(0, 2)
                                              .map((p) => p[0])
                                              .join('')
                                              .toUpperCase()}
                                          </div>
                                          <div className="min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                              <span className="text-xs font-semibold text-zinc-100 truncate">
                                                {msg.from_name || msg.from_email || 'Unknown Sender'}
                                              </span>
                                              {msg.from_name && msg.from_email && (
                                                <span className="text-[11px] font-mono text-zinc-400 truncate">
                                                  {msg.from_email}
                                                </span>
                                              )}
                                              {activeThreadMessages.length > 1 && !isLatest && (
                                                <span className="text-[10px] font-mono text-zinc-500">
                                                  {isExpanded ? '▾ Collapse' : '▸ Expand'}
                                                </span>
                                              )}
                                            </div>
                                            {isExpanded && msg.to_email && (
                                              <div className="text-[11px] text-zinc-500 truncate">
                                                To: {msg.to_email}
                                              </div>
                                            )}
                                            {!isExpanded && (
                                              <div className="text-[11px] text-zinc-500 truncate">
                                                {msg.snippet || msg.body}
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                        <span className="text-[11px] font-mono text-zinc-400 shrink-0">
                                          {new Date(msg.created_at).toLocaleString([], {
                                            month: 'short',
                                            day: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                          })}
                                        </span>
                                      </div>

                                      {isExpanded && (
                                        <>
                                          <div className="sm:pl-11 text-[13px] text-zinc-200 whitespace-pre-wrap leading-relaxed font-sans">
                                            {msg.body || msg.snippet || 'No email body available.'}
                                          </div>

                                          {msgAtts.length > 0 && (
                                            <div className="sm:pl-11 pt-2 border-t border-zinc-800/70 space-y-1.5">
                                              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                                                Attachments ({msgAtts.length})
                                              </div>
                                              <div className="flex items-center gap-2 flex-wrap">
                                                {msgAtts.map((att) => (
                                                  <div
                                                    key={att.id}
                                                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                                                  >
                                                    <span className="text-zinc-200 truncate max-w-[180px]">
                                                      📎 {att.name}
                                                    </span>
                                                    {att.size ? (
                                                      <span className="text-[10px] font-mono text-zinc-500">
                                                        {Math.max(1, Math.round(att.size / 1024))} KB
                                                      </span>
                                                    ) : null}
                                                    <button
                                                      type="button"
                                                      disabled={loadingAttachmentKey === `${msg.id}:${att.id}`}
                                                      onClick={() => handlePreviewAttachment(msg.id, att)}
                                                      className="px-2 py-0.5 rounded bg-indigo-950/70 hover:bg-indigo-900 border border-indigo-700/70 text-indigo-200 text-[10px] font-mono cursor-pointer disabled:opacity-50"
                                                    >
                                                      {loadingAttachmentKey === `${msg.id}:${att.id}` ? '...' : '👁️ View'}
                                                    </button>
                                                    <button
                                                      type="button"
                                                      disabled={loadingAttachmentKey === `dl:${msg.id}:${att.id}`}
                                                      onClick={() => handleDownloadAttachment(msg.id, att)}
                                                      className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-mono cursor-pointer disabled:opacity-50"
                                                    >
                                                      ⬇ Save
                                                    </button>
                                                  </div>
                                                ))}
                                              </div>
                                            </div>
                                          )}
                                        </>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Attachment Preview Modal */}
                            {attachmentPreview && (
                              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
                                <div className="w-full max-w-3xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-5 space-y-4 max-h-[90vh] flex flex-col">
                                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-zinc-800">
                                    <div className="min-w-0">
                                      <h3 className="text-sm font-semibold text-zinc-100 truncate">
                                        📎 {attachmentPreview.name}
                                      </h3>
                                      <span className="text-[10px] font-mono text-zinc-500">
                                        {attachmentPreview.contentType}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <a
                                        href={attachmentPreview.url}
                                        download={attachmentPreview.name}
                                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
                                      >
                                        ⬇ Download
                                      </a>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          URL.revokeObjectURL(attachmentPreview.url);
                                          setAttachmentPreview(null);
                                        }}
                                        className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs cursor-pointer"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  </div>
                                  <div className="flex-1 min-h-0 overflow-auto rounded-lg bg-zinc-900/50 border border-zinc-800 flex items-center justify-center p-2">
                                    {attachmentPreview.contentType.startsWith('image/') ? (
                                      <img
                                        src={attachmentPreview.url}
                                        alt={attachmentPreview.name}
                                        className="max-h-[70vh] object-contain rounded"
                                      />
                                    ) : attachmentPreview.contentType.includes('pdf') ||
                                      attachmentPreview.contentType.startsWith('text/') ? (
                                      <iframe
                                        src={attachmentPreview.url}
                                        title={attachmentPreview.name}
                                        className="w-full h-[65vh] rounded bg-white"
                                      />
                                    ) : (
                                      <div className="p-8 text-center space-y-2 text-xs text-zinc-400">
                                        <p>Inline preview is unavailable for this file type.</p>
                                        <a
                                          href={attachmentPreview.url}
                                          download={attachmentPreview.name}
                                          className="inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium"
                                        >
                                          Download {attachmentPreview.name}
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}

                            {selectedCompanyMail.ai_generated_reply && (
                              <div
                                className={`rounded-xl border p-5 space-y-3.5 shadow-sm ${
                                  selectedCompanyMail.ai_model_used
                                    ? 'bg-indigo-950/20 border-indigo-800/60'
                                    : 'bg-zinc-900/50 border-zinc-800/90'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex items-center gap-3 min-w-0">
                                    <div
                                      className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-semibold shrink-0 ${
                                        selectedCompanyMail.ai_model_used
                                          ? 'bg-indigo-950 border-indigo-700 text-indigo-200'
                                          : 'bg-emerald-950 border-emerald-700 text-emerald-200'
                                      }`}
                                    >
                                      {selectedCompanyMail.ai_model_used
                                        ? 'AI'
                                        : (user?.name || 'Y')[0].toUpperCase()}
                                    </div>
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-xs font-semibold text-zinc-100">
                                          {selectedCompanyMail.ai_model_used
                                            ? 'AI Assistant'
                                            : user?.name || 'Team Reply'}
                                        </span>
                                        <span
                                          className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${
                                            selectedCompanyMail.ai_model_used
                                              ? 'bg-indigo-950/70 text-indigo-300 border-indigo-700/70'
                                              : 'bg-emerald-950/70 text-emerald-300 border-emerald-700/70'
                                          }`}
                                        >
                                          {selectedCompanyMail.ai_model_used
                                            ? `🤖 ${selectedCompanyMail.ai_model_used}`
                                            : '✓ Sent Reply'}
                                        </span>
                                      </div>
                                      <div className="text-[11px] text-zinc-500 truncate">
                                        To: {selectedCompanyMail.from_email}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="text-[11px] font-mono text-zinc-500 shrink-0">
                                    Replied
                                  </span>
                                </div>
                                <div className="sm:pl-11 text-[13px] text-zinc-200 whitespace-pre-wrap leading-relaxed font-sans">
                                  {selectedCompanyMail.ai_generated_reply}
                                </div>
                              </div>
                            )}

                            {/* AI Suggested Reply Draft Card (Suggestion only — never auto-sent) */}
                            {!selectedCompanyMail.ai_generated_reply && !hiddenDraftIds[selectedCompanyMail.id] && (
                              draftingMailId === selectedCompanyMail.id && !mailDrafts[selectedCompanyMail.id] ? (
                                <div className="rounded-xl border border-indigo-800/50 bg-indigo-950/15 px-4 py-3 flex items-center justify-between gap-3">
                                  <div className="flex items-center gap-2 text-xs font-mono text-indigo-300">
                                    <div className="w-3.5 h-3.5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                                    <span>Drafting AI reply suggestion from email, notes &amp; policies...</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => setHiddenDraftIds((prev) => ({ ...prev, [selectedCompanyMail.id]: true }))}
                                    className="text-zinc-500 hover:text-zinc-200 text-xs cursor-pointer"
                                  >
                                    ✕
                                  </button>
                                </div>
                              ) : mailDrafts[selectedCompanyMail.id] ? (
                                <div className="rounded-xl border border-indigo-800/60 bg-indigo-950/20 p-4 space-y-3">
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                                        {draftingMailId === selectedCompanyMail.id
                                          ? '⏳ Updating Tone...'
                                          : '✨ AI Suggested Reply (Draft Only)'}
                                      </span>
                                      {mailDrafts[selectedCompanyMail.id].modelUsed && (
                                        <span className="text-[10px] font-mono text-indigo-400/80">
                                          ({mailDrafts[selectedCompanyMail.id].modelUsed})
                                        </span>
                                      )}
                                      {mailDrafts[selectedCompanyMail.id].policySources &&
                                        mailDrafts[selectedCompanyMail.id].policySources!.length > 0 && (
                                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60">
                                            📚 {mailDrafts[selectedCompanyMail.id].policySources!.join(', ')}
                                          </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1 flex-wrap">
                                      {(['professional', 'friendly', 'concise', 'apologetic'] as const).map((t) => (
                                        <button
                                          key={t}
                                          type="button"
                                          disabled={draftingMailId === selectedCompanyMail.id}
                                          onClick={() =>
                                            handleGenerateAiDraft(
                                              selectedCompanyMail,
                                              t,
                                              mailDrafts[selectedCompanyMail.id].draft,
                                              false
                                            )
                                          }
                                          className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize border transition-colors cursor-pointer disabled:opacity-50 ${
                                            mailDrafts[selectedCompanyMail.id].tone === t
                                              ? 'bg-indigo-600 text-white border-indigo-500'
                                              : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                                          }`}
                                        >
                                          {t}
                                        </button>
                                      ))}
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleUseSuggestedDraft(
                                            selectedCompanyMail,
                                            mailDrafts[selectedCompanyMail.id].draft
                                          )
                                        }
                                        className="ml-1 px-2.5 py-0.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-semibold cursor-pointer"
                                      >
                                        Use This Draft →
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setHiddenDraftIds((prev) => ({ ...prev, [selectedCompanyMail.id]: true }))
                                        }
                                        title="Dismiss AI draft suggestion"
                                        className="px-1.5 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border border-zinc-700 text-[10px] font-mono cursor-pointer"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                  </div>
                                  <div className="text-xs text-indigo-100 whitespace-pre-wrap leading-relaxed font-sans">
                                    {mailDrafts[selectedCompanyMail.id].draft}
                                  </div>
                                </div>
                              ) : null
                            )}

                            {/* Internal Team Notes & Comments */}
                            {selectedMailNotes.length > 0 && (
                              <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300">
                                  Team Notes &amp; Comments ({selectedMailNotes.length})
                                </div>
                                {selectedMailNotes.map((n) => (
                                  <div
                                    key={n.id}
                                    className={`p-3 rounded-lg border text-xs space-y-1 ${
                                      n.note_type === 'comment'
                                        ? 'bg-indigo-950/20 border-indigo-800/50'
                                        : 'bg-amber-950/20 border-amber-800/50'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                                      <div className="flex items-center gap-1.5">
                                        <span className="font-semibold text-zinc-200">
                                          {n.author_name || n.author_email}
                                        </span>
                                        <span className="px-1.5 py-0.2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 uppercase">
                                          {n.author_role}
                                        </span>
                                        <span
                                          className={`px-1.5 py-0.2 rounded uppercase ${
                                            n.note_type === 'comment'
                                              ? 'bg-indigo-950 text-indigo-300'
                                              : 'bg-amber-950 text-amber-300'
                                          }`}
                                        >
                                          {n.note_type}
                                        </span>
                                      </div>
                                      <span className="text-zinc-500">
                                        {new Date(n.created_at).toLocaleString()}
                                      </span>
                                    </div>
                                    <p className="text-zinc-200 whitespace-pre-wrap leading-relaxed">
                                      {n.content}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Bottom Action Bar: Reply / Attach Note / Comment */}
                        <div className="pt-3 border-t border-zinc-800/80 space-y-2.5 shrink-0">
                          {replyComposerOpen && (
                            <form onSubmit={handleSendMailReply} className="p-3.5 rounded-xl bg-zinc-900/80 border border-indigo-800/60 space-y-2.5 text-xs">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                                    Reply to Email
                                  </span>
                                  <button
                                    type="button"
                                    disabled={draftingMailId === selectedCompanyMail.id}
                                    onClick={() =>
                                      handleGenerateAiDraft(selectedCompanyMail, draftTone, replyBodyInput, true)
                                    }
                                    className="px-2.5 py-0.5 rounded-md bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700/70 text-indigo-200 text-[11px] font-mono transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center gap-1"
                                  >
                                    <span>
                                      {draftingMailId === selectedCompanyMail.id ? '⏳ Drafting...' : '✨ AI Draft Reply'}
                                    </span>
                                  </button>

                                  {/* Quick-Reply Templates & One-Click Macros Dropdown */}
                                  <div className="relative">
                                    <button
                                      type="button"
                                      disabled={applyingMacroId !== null}
                                      onClick={() => setTemplatesDropdownOpen((prev) => !prev)}
                                      className="px-2.5 py-0.5 rounded-md bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[11px] font-mono transition-colors cursor-pointer disabled:opacity-50 inline-flex items-center gap-1"
                                      title="Insert a quick-reply template or run a one-click macro"
                                    >
                                      <span>{applyingMacroId ? '⏳ Running...' : '⚡ Templates'}</span>
                                      <IconChevronDown className="w-3 h-3 text-zinc-400" />
                                    </button>

                                    {templatesDropdownOpen && (
                                      <>
                                        <div
                                          className="fixed inset-0 z-40"
                                          onClick={() => setTemplatesDropdownOpen(false)}
                                        />
                                        <div className="absolute left-0 mt-1.5 w-72 rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl z-50 p-1.5 space-y-1">
                                          <div className="px-2 py-1 flex items-center justify-between border-b border-zinc-800/80">
                                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                                              Templates &amp; Macros
                                            </span>
                                            {canManageCompany && (
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setTemplatesDropdownOpen(false);
                                                  handleOpenNewTemplateModal();
                                                }}
                                                className="text-[10px] font-mono text-indigo-400 hover:text-indigo-300 cursor-pointer"
                                              >
                                                + Manage
                                              </button>
                                            )}
                                          </div>
                                          {replyTemplates.length === 0 ? (
                                            <div className="px-2.5 py-3 text-[11px] text-zinc-500 text-center">
                                              No templates yet.
                                              {canManageCompany && ' Click "+ Manage" to create one.'}
                                            </div>
                                          ) : (
                                            <div className="max-h-60 overflow-y-auto space-y-0.5">
                                              {replyTemplates.map((tpl) => (
                                                <button
                                                  key={tpl.id}
                                                  type="button"
                                                  onClick={() => handleApplyTemplateOrMacro(tpl, selectedCompanyMail)}
                                                  className="w-full px-2.5 py-2 rounded-lg text-left hover:bg-zinc-900 transition-colors cursor-pointer space-y-1"
                                                >
                                                  <div className="flex items-center justify-between gap-2">
                                                    <span className="text-xs font-medium text-zinc-200 truncate">
                                                      {tpl.is_macro ? '⚡ ' : ''}{tpl.title}
                                                    </span>
                                                    {tpl.shortcut && (
                                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 shrink-0">
                                                        {tpl.shortcut}
                                                      </span>
                                                    )}
                                                  </div>
                                                  <p className="text-[10px] text-zinc-500 truncate">
                                                    {tpl.body}
                                                  </p>
                                                  {tpl.is_macro && (
                                                    <div className="flex items-center gap-1 flex-wrap">
                                                      {tpl.macro_tag && (
                                                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-violet-950/70 text-violet-300 border border-violet-800/60">
                                                          Tag: {tpl.macro_tag}
                                                        </span>
                                                      )}
                                                      {tpl.macro_assign_to_name && (
                                                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sky-950/70 text-sky-300 border border-sky-800/60">
                                                          Assign: {tpl.macro_assign_to_name}
                                                        </span>
                                                      )}
                                                      {tpl.macro_resolve && (
                                                        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/70 text-emerald-300 border border-emerald-800/60">
                                                          Resolve
                                                        </span>
                                                      )}
                                                    </div>
                                                  )}
                                                </button>
                                              ))}
                                            </div>
                                          )}
                                        </div>
                                      </>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    {(['professional', 'friendly', 'concise', 'apologetic'] as const).map((t) => (
                                      <button
                                        key={t}
                                        type="button"
                                        disabled={draftingMailId === selectedCompanyMail.id}
                                        onClick={() =>
                                          handleGenerateAiDraft(selectedCompanyMail, t, replyBodyInput, true)
                                        }
                                        title={`Rewrite or draft in ${t} tone`}
                                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono capitalize border transition-colors cursor-pointer disabled:opacity-50 ${
                                          draftTone === t
                                            ? 'bg-indigo-600 text-white border-indigo-500'
                                            : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                                        }`}
                                      >
                                        {t}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setReplyComposerOpen(false)}
                                  className="text-zinc-500 hover:text-zinc-200 text-xs cursor-pointer"
                                >
                                  ✕
                                </button>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input
                                  type="email"
                                  required
                                  value={replyToInput}
                                  onChange={(e) => setReplyToInput(e.target.value)}
                                  placeholder="To email..."
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={replyCcInput}
                                  onChange={(e) => setReplyCcInput(e.target.value)}
                                  placeholder="CC (optional, comma-separated)"
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                                />
                              </div>
                              <input
                                type="text"
                                required
                                value={replySubjectInput}
                                onChange={(e) => setReplySubjectInput(e.target.value)}
                                placeholder="Subject..."
                                className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                              />
                              <textarea
                                rows={4}
                                required
                                placeholder="Write your reply..."
                                value={replyBodyInput}
                                onChange={(e) => setReplyBodyInput(e.target.value)}
                                className="w-full p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                              />

                              {/* Attachments list */}
                              {replyAttachments.length > 0 && (
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  {replyAttachments.map((file, idx) => (
                                    <span
                                      key={`${file.name}-${idx}`}
                                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-zinc-950 border border-zinc-700 text-[11px] font-mono text-zinc-200"
                                    >
                                      <span className="truncate max-w-[180px]">📎 {file.name}</span>
                                      <span className="text-zinc-500">
                                        ({Math.max(1, Math.round(file.size / 1024))} KB)
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setReplyAttachments((prev) => prev.filter((_, i) => i !== idx))
                                        }
                                        className="text-zinc-400 hover:text-rose-400 cursor-pointer"
                                      >
                                        ✕
                                      </button>
                                    </span>
                                  ))}
                                </div>
                              )}

                              <div className="flex items-center justify-between gap-2 pt-1">
                                <div>
                                  <input
                                    ref={replyFileInputRef}
                                    type="file"
                                    multiple
                                    className="hidden"
                                    onChange={(e) => {
                                      const picked = Array.from(e.target.files || []);
                                      if (picked.length > 0) {
                                        setReplyAttachments((prev) => [...prev, ...picked]);
                                      }
                                      e.target.value = '';
                                    }}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => replyFileInputRef.current?.click()}
                                    className="px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5"
                                  >
                                    <span>📎 Attach Files</span>
                                  </button>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setReplyComposerOpen(false);
                                      setReplyAttachments([]);
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-zinc-400 text-xs cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                  <button
                                    type="submit"
                                    disabled={sendingMailReply || !replyBodyInput.trim()}
                                    className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs disabled:opacity-50 cursor-pointer inline-flex items-center gap-1.5"
                                  >
                                    {sendingMailReply ? 'Sending...' : 'Send Reply'}
                                  </button>
                                </div>
                              </div>
                            </form>
                          )}

                          {noteComposerMode && (
                            <form onSubmit={handleAddMailNote} className="space-y-2">
                              <textarea
                                rows={2}
                                required
                                placeholder={
                                  noteComposerMode === 'comment'
                                    ? 'Write an internal team comment on this email...'
                                    : 'Attach an internal note to this email...'
                                }
                                value={noteInput}
                                onChange={(e) => setNoteInput(e.target.value)}
                                className="w-full p-2.5 rounded-lg bg-zinc-950 border border-zinc-700 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
                              />
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setNoteComposerMode(null);
                                    setNoteInput('');
                                  }}
                                  className="px-3 py-1 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-400 text-xs cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  disabled={savingMailNote || !noteInput.trim()}
                                  className="px-3.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs disabled:opacity-50 cursor-pointer"
                                >
                                  {savingMailNote
                                    ? 'Saving...'
                                    : noteComposerMode === 'comment'
                                    ? 'Post Comment'
                                    : 'Save Note'}
                                </button>
                              </div>
                            </form>
                          )}

                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              type="button"
                              onClick={handleOpenReplyComposer}
                              className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                                replyComposerOpen
                                  ? 'bg-indigo-600 text-white border-indigo-500'
                                  : 'bg-indigo-600/90 hover:bg-indigo-500 text-white border-indigo-500/80'
                              }`}
                            >
                              ↩ Reply
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setReplyComposerOpen(false);
                                setNoteComposerMode(noteComposerMode === 'note' ? null : 'note');
                              }}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                noteComposerMode === 'note'
                                  ? 'bg-amber-950/60 text-amber-200 border-amber-700'
                                  : 'bg-zinc-950 hover:bg-zinc-900 text-zinc-300 border-zinc-800'
                              }`}
                            >
                              📝 Note
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setReplyComposerOpen(false);
                                setNoteComposerMode(noteComposerMode === 'comment' ? null : 'comment');
                              }}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                noteComposerMode === 'comment'
                                  ? 'bg-indigo-950/60 text-indigo-200 border-indigo-700'
                                  : 'bg-zinc-950 hover:bg-zinc-900 text-zinc-300 border-zinc-800'
                              }`}
                            >
                              💬 Comment
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Collapsible Right-Hand Customer CRM Profile & Timeline Sidebar */}
                  {crmSidebarOpen && selectedCompanyMail && (
                    <div className="w-72 xl:w-80 border-l border-zinc-800/80 bg-zinc-950/80 p-4 flex flex-col min-h-0 overflow-y-auto space-y-4 shrink-0">
                      <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800/80">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                          Customer CRM
                        </span>
                        <button
                          type="button"
                          onClick={() => setCrmSidebarOpen(false)}
                          className="text-zinc-500 hover:text-zinc-200 text-xs cursor-pointer"
                          title="Collapse CRM sidebar"
                        >
                          ✕
                        </button>
                      </div>

                      {loadingCrmProfile ? (
                        <div className="py-8 text-center text-xs font-mono text-zinc-500 animate-pulse">
                          Loading customer timeline...
                        </div>
                      ) : !crmProfile ? (
                        <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs text-zinc-500">
                          No historical CRM activity found yet for this contact.
                        </div>
                      ) : (
                        <>
                          {/* Contact Card */}
                          <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-9 h-9 rounded-full bg-indigo-950/80 border border-indigo-700/70 text-indigo-200 flex items-center justify-center text-sm font-bold shrink-0">
                                {(crmProfile.name || 'C')[0].toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-zinc-100 truncate">
                                  {crmProfile.name}
                                </div>
                                <div className="text-[11px] font-mono text-zinc-400 truncate">
                                  {crmProfile.email}
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800/70 text-center">
                              <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800/70">
                                <div className="text-sm font-bold font-mono text-zinc-100">
                                  {crmProfile.totalInteractions}
                                </div>
                                <div className="text-[9px] font-mono uppercase text-zinc-500">
                                  Threads
                                </div>
                              </div>
                              <div className="p-1.5 rounded-lg bg-zinc-950 border border-zinc-800/70">
                                <div className="text-sm font-bold font-mono text-amber-300">
                                  {crmProfile.totalNotes}
                                </div>
                                <div className="text-[9px] font-mono uppercase text-zinc-500">
                                  Notes
                                </div>
                              </div>
                            </div>

                            {crmProfile.channels.length > 0 && (
                              <div className="flex items-center gap-1 flex-wrap">
                                {crmProfile.channels.map((ch) => (
                                  <span
                                    key={ch}
                                    className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300"
                                  >
                                    {ch === 'whatsapp'
                                      ? '💬 WhatsApp'
                                      : ch === 'linkedin'
                                      ? 'in LinkedIn'
                                      : ch === 'chatbot'
                                      ? '🤖 Chatbot'
                                      : '✉️ Email'}
                                  </span>
                                ))}
                              </div>
                            )}

                            {crmProfile.tags.length > 0 && (
                              <div className="flex items-center gap-1 flex-wrap pt-1">
                                {crmProfile.tags.map((tg) => (
                                  <span
                                    key={tg}
                                    className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-violet-950/60 border border-violet-800/60 text-violet-300"
                                  >
                                    🏷 {tg}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Chronological Interaction Timeline */}
                          <div className="space-y-2">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                              Interaction Timeline ({crmProfile.timeline.length})
                            </div>
                            <div className="space-y-2">
                              {crmProfile.timeline.map((item) => (
                                <div
                                  key={`${item.type}-${item.id}`}
                                  className={`p-2.5 rounded-lg border text-[11px] space-y-1 ${
                                    item.type === 'note'
                                      ? 'bg-amber-950/15 border-amber-800/50'
                                      : 'bg-zinc-900/50 border-zinc-800/80'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 text-[9px] font-mono text-zinc-500">
                                    <span className="uppercase text-zinc-300 font-semibold">
                                      {item.type === 'note'
                                        ? '📝 Team Note'
                                        : item.channel === 'chatbot'
                                        ? '🤖 Chatbot'
                                        : item.channel === 'whatsapp'
                                        ? '💬 WhatsApp'
                                        : item.channel === 'linkedin'
                                        ? 'in LinkedIn'
                                        : '✉️ Email'}
                                    </span>
                                    <span>{new Date(item.created_at).toLocaleDateString()}</span>
                                  </div>
                                  <div className="font-medium text-zinc-200 truncate">
                                    {item.title}
                                  </div>
                                  {item.preview && (
                                    <p className="text-[10px] text-zinc-400 line-clamp-2 leading-snug">
                                      {item.preview}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
                );
              })()}

              {/* MODAL: Quick-Reply Templates & One-Click Macros Manager */}
              {showTemplatesModal && canManageCompany && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 my-8">
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Quick-Reply Templates &amp; One-Click Macros
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Create reusable replies with dynamic placeholders and optional one-click actions (tag, assign, resolve).
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowTemplatesModal(false);
                          setEditingTemplate(null);
                        }}
                        className="text-zinc-400 hover:text-white text-sm cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Create / Edit Form */}
                      <form onSubmit={handleSaveTemplate} className="space-y-3 text-xs">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-semibold">
                          {editingTemplate ? `Editing: ${editingTemplate.title}` : 'Create New Template or Macro'}
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-2">
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">
                              Title *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Refund Confirmed"
                              value={templateForm.title}
                              onChange={(e) => setTemplateForm((f) => ({ ...f, title: e.target.value }))}
                              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono text-zinc-400 mb-1">
                              Shortcut
                            </label>
                            <input
                              type="text"
                              placeholder="/refund"
                              value={templateForm.shortcut}
                              onChange={(e) => setTemplateForm((f) => ({ ...f, shortcut: e.target.value }))}
                              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono focus:border-indigo-500 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <label className="text-[10px] font-mono text-zinc-400">
                              Reply Body *
                            </label>
                            <span className="text-[10px] font-mono text-zinc-500">
                              Click chip to insert
                            </span>
                          </div>
                          <div className="flex items-center gap-1 flex-wrap mb-1.5">
                            {[
                              '{{customer_name}}',
                              '{{company_name}}',
                              '{{agent_name}}',
                              '{{customer_email}}',
                              '{{subject}}',
                              '{{team_name}}',
                            ].map((chip) => (
                              <button
                                key={chip}
                                type="button"
                                onClick={() => handleInsertPlaceholderChip(chip)}
                                className="px-1.5 py-0.5 rounded bg-zinc-900 hover:bg-indigo-950/60 border border-zinc-800 hover:border-indigo-700/60 text-[10px] font-mono text-indigo-300 cursor-pointer"
                              >
                                {chip}
                              </button>
                            ))}
                          </div>
                          <textarea
                            ref={templateBodyRef}
                            rows={4}
                            required
                            placeholder={`Hi {{customer_name}},\n\nThanks for contacting {{company_name}}! We've resolved your request.`}
                            value={templateForm.body}
                            onChange={(e) => setTemplateForm((f) => ({ ...f, body: e.target.value }))}
                            className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          />
                        </div>

                        <label className="flex items-center gap-2 p-2.5 rounded-lg bg-zinc-900/70 border border-zinc-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={templateForm.is_macro}
                            onChange={(e) => setTemplateForm((f) => ({ ...f, is_macro: e.target.checked }))}
                            className="accent-indigo-500"
                          />
                          <div>
                            <div className="text-xs font-medium text-zinc-200">
                              ⚡ Enable as One-Click Macro
                            </div>
                            <div className="text-[10px] text-zinc-500">
                              Simultaneously insert reply, apply tag, assign member, and resolve
                            </div>
                          </div>
                        </label>

                        {templateForm.is_macro && (
                          <div className="p-3 rounded-lg bg-indigo-950/20 border border-indigo-800/50 space-y-2.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[10px] font-mono text-zinc-400 mb-1">
                                  Apply Tag
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g. Refund, VIP, Billing"
                                  value={templateForm.macro_tag}
                                  onChange={(e) => setTemplateForm((f) => ({ ...f, macro_tag: e.target.value }))}
                                  className="w-full px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-mono text-zinc-400 mb-1">
                                  Assign Team Member
                                </label>
                                <select
                                  value={templateForm.macro_assign_to}
                                  onChange={(e) => setTemplateForm((f) => ({ ...f, macro_assign_to: e.target.value }))}
                                  className="w-full px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none cursor-pointer"
                                >
                                  <option value="">Keep current assignee</option>
                                  {companyMembers.map((m) => (
                                    <option key={m.id} value={m.id}>
                                      {m.name || m.email.split('@')[0]} ({m.role})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            <label className="flex items-center gap-2 text-[11px] text-emerald-300 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={templateForm.macro_resolve}
                                onChange={(e) => setTemplateForm((f) => ({ ...f, macro_resolve: e.target.checked }))}
                                className="accent-emerald-500"
                              />
                              <span>Mark conversation as Resolved automatically</span>
                            </label>
                          </div>
                        )}

                        <div className="flex items-center justify-end gap-2 pt-2">
                          {editingTemplate && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingTemplate(null);
                                setTemplateForm({
                                  title: '',
                                  shortcut: '',
                                  body: '',
                                  is_macro: false,
                                  macro_tag: '',
                                  macro_assign_to: '',
                                  macro_resolve: true,
                                });
                              }}
                              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 cursor-pointer"
                            >
                              Cancel Edit
                            </button>
                          )}
                          <button
                            type="submit"
                            disabled={savingTemplate}
                            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold disabled:opacity-50 cursor-pointer"
                          >
                            {savingTemplate
                              ? 'Saving...'
                              : editingTemplate
                              ? 'Update'
                              : templateForm.is_macro
                              ? 'Create Macro'
                              : 'Create Template'}
                          </button>
                        </div>
                      </form>

                      {/* Existing Templates & Macros List */}
                      <div className="space-y-2.5 flex flex-col min-h-0">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                          Saved ({replyTemplates.length})
                        </div>
                        {loadingReplyTemplates ? (
                          <div className="text-xs font-mono text-zinc-500 py-8 text-center">
                            Loading...
                          </div>
                        ) : replyTemplates.length === 0 ? (
                          <div className="p-6 rounded-xl bg-zinc-900/40 border border-dashed border-zinc-800 text-center text-xs text-zinc-500">
                            No templates or macros yet. Create your first one on the left!
                          </div>
                        ) : (
                          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                            {replyTemplates.map((tpl) => (
                              <div
                                key={tpl.id}
                                className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1.5 text-xs"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span className="font-semibold text-zinc-100 truncate">
                                      {tpl.is_macro ? '⚡ ' : ''}{tpl.title}
                                    </span>
                                    <span
                                      className={`text-[9px] font-mono px-1.5 py-0.2 rounded border uppercase ${
                                        tpl.is_macro
                                          ? 'bg-indigo-950/70 text-indigo-300 border-indigo-800/60'
                                          : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                                      }`}
                                    >
                                      {tpl.is_macro ? 'Macro' : 'Template'}
                                    </span>
                                    {tpl.shortcut && (
                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-950 text-zinc-400 border border-zinc-800">
                                        {tpl.shortcut}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1 shrink-0">
                                    <button
                                      type="button"
                                      onClick={() => handleEditTemplate(tpl)}
                                      className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[10px] cursor-pointer"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteTemplate(tpl)}
                                      className="px-2 py-0.5 rounded bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-[10px] cursor-pointer"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </div>
                                <p className="text-[11px] text-zinc-400 line-clamp-2 whitespace-pre-wrap">
                                  {tpl.body}
                                </p>
                                {tpl.is_macro && (
                                  <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                                    {tpl.macro_tag && (
                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-violet-950/60 text-violet-300 border border-violet-800/60">
                                        🏷 {tpl.macro_tag}
                                      </span>
                                    )}
                                    {tpl.macro_assign_to_name && (
                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sky-950/60 text-sky-300 border border-sky-800/60">
                                        👤 {tpl.macro_assign_to_name}
                                      </span>
                                    )}
                                    {tpl.macro_resolve && (
                                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60">
                                        ✓ Resolve
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: WEBSITE CHATBOT (COMPANY-ASSOCIATED PINECONE RAG INTEGRATION)
          ========================================================================= */}
          {currentSection === 'chatbot' && (
            <div className="space-y-6">
              {/* Header Bar with Company Association & Quick Switcher */}
              <div className="pb-4 border-b border-zinc-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-semibold text-zinc-100">
                      Website Chatbot &amp; Embed Integration
                    </h2>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950/60 text-indigo-400 border border-indigo-800/60 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      Company-Scoped Knowledge Base
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    Deploy a branded AI chatbot on your website that answers customer questions using {company ? <span className="text-zinc-200 font-semibold">{company.name}</span> : 'your company'}&apos;s verified policy documents from Pinecone DB.
                  </p>
                </div>

                {/* Company Switcher Controls */}
                <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setChatbotCompanyDropdownOpen(!chatbotCompanyDropdownOpen)}
                      className="h-9 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800/90 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-200 font-medium flex items-center gap-2.5 transition-all cursor-pointer shadow-sm"
                      title="Switch Active Company Chatbot"
                    >
                      <div className="w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-[11px] shrink-0">
                        {company ? company.name.charAt(0).toUpperCase() : <IconBuilding className="w-3 h-3 text-zinc-400" />}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="text-zinc-500 font-mono text-[11px]">Chatbot For:</span>
                        <span className="font-semibold text-zinc-100 max-w-[140px] sm:max-w-[190px] truncate">
                          {company ? company.name : 'Select Company'}
                        </span>
                      </div>
                      <IconChevronDown
                        className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 shrink-0 ${
                          chatbotCompanyDropdownOpen ? 'rotate-180 text-zinc-200' : ''
                        }`}
                      />
                    </button>

                    {chatbotCompanyDropdownOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setChatbotCompanyDropdownOpen(false)}
                        />
                        <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-zinc-950/95 backdrop-blur-md border border-zinc-800 shadow-2xl z-50 p-2 space-y-1.5 animate-in fade-in zoom-in-95 duration-150">
                          <div className="px-2.5 py-1.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-500 border-b border-zinc-900 pb-2">
                            <span>Switch Company Chatbot</span>
                            <span className="text-zinc-600">{companiesList.length} total</span>
                          </div>

                          <div className="max-h-60 overflow-y-auto space-y-1 pr-0.5">
                            {companiesList.map((comp) => {
                              const isSelected = company?.id === comp.id;
                              return (
                                <button
                                  key={comp.id}
                                  type="button"
                                  onClick={() => {
                                    handleSelectCompany(comp);
                                    setChatbotCompanyDropdownOpen(false);
                                  }}
                                  className={`w-full px-2.5 py-2 rounded-xl text-left text-xs flex items-center justify-between transition-all cursor-pointer ${
                                    isSelected
                                      ? 'bg-zinc-800/90 text-white border border-zinc-700/60 shadow-sm'
                                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                                    <div
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                                        isSelected
                                          ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/40'
                                          : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                                      }`}
                                    >
                                      {comp.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="min-w-0">
                                      <div className={`font-semibold truncate ${isSelected ? 'text-zinc-100' : 'text-zinc-300'}`}>
                                        {comp.name}
                                      </div>
                                      <div className="text-[10px] font-mono text-zinc-500 truncate">
                                        {comp.industry || comp.website || 'No industry set'}
                                      </div>
                                    </div>
                                  </div>
                                  {isSelected && (
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          <div className="pt-1.5 border-t border-zinc-900">
                            <button
                              type="button"
                              onClick={() => {
                                setChatbotCompanyDropdownOpen(false);
                                handleStartCreateCompany();
                                setCurrentSection('company');
                              }}
                              className="w-full px-2.5 py-2 rounded-xl text-left text-xs font-medium text-emerald-400 hover:bg-emerald-950/40 border border-emerald-900/30 hover:border-emerald-700/50 flex items-center gap-2 transition-all cursor-pointer"
                            >
                              <IconPlus className="w-3.5 h-3.5" />
                              <span>Create New Company Profile</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      handleStartCreateCompany();
                      setCurrentSection('company');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer shrink-0 border border-zinc-700/60"
                    title="Create New Company Profile"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>New Company</span>
                  </button>
                </div>
              </div>

              {!company ? (
                <div className="p-8 rounded-xl bg-zinc-900/60 border border-zinc-800/80 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 text-zinc-400 mx-auto flex items-center justify-center">
                    <IconBuilding className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-200">Company Profile Required</h3>
                  <p className="text-xs text-zinc-400 max-w-md mx-auto">
                    Please create your company profile first before generating website chatbot credentials or testing policy retrieval.
                  </p>
                  <button
                    onClick={() => setCurrentSection('company')}
                    className="px-4 py-2 rounded-md bg-zinc-100 text-zinc-950 font-medium text-xs hover:bg-white transition-colors"
                  >
                    Set Up Company Profile
                  </button>
                </div>
              ) : (
                <>
                  {/* Top Company Association & Pinecone Knowledge Base Hero Card */}
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-zinc-900 via-zinc-900/70 to-zinc-950 border border-zinc-800 shadow-lg relative overflow-hidden">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
                      {/* Company Identity */}
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-lg shrink-0 shadow-inner">
                          {company.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h3 className="text-base font-bold text-zinc-100">{company.name}</h3>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Chatbot Connected
                            </span>
                            {company.industry && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700/60">
                                {company.industry}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-400 max-w-xl">
                            {company.description || `Customer questions submitted to this chatbot query ${company.name}'s dedicated Pinecone vector knowledge base with zero cross-company data leakage.`}
                          </p>
                          <div className="flex items-center gap-3 pt-1 text-[11px] font-mono text-zinc-500 flex-wrap">
                            <span className="text-zinc-400">
                              Pinecone Namespace: <span className="text-indigo-400">company-{company.id.slice(0, 8)}...</span>
                            </span>
                            <span>•</span>
                            <span className="text-zinc-400">
                              AI Engine: <span className="text-zinc-300">{aiModels[0]?.name || 'Gemini 3.1 Flash Lite'}</span>
                            </span>
                            {company.website && (
                              <>
                                <span>•</span>
                                <a
                                  href={company.website.startsWith('http') ? company.website : `https://${company.website}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-zinc-400 hover:text-zinc-200 underline"
                                >
                                  {company.website.replace(/^https?:\/\//, '')}
                                </a>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Knowledge Base Status & Quick Action */}
                      <div className="flex items-center gap-3 lg:border-l lg:border-zinc-800/80 lg:pl-6 shrink-0">
                        <div className="text-right hidden sm:block">
                          <div className="text-xs font-semibold text-zinc-200">
                            {policies.length} {policies.length === 1 ? 'Policy Document' : 'Policy Documents'}
                          </div>
                          <div className="text-[10px] font-mono text-zinc-500">
                            {policies.length > 0 ? 'Pinecone RAG Active' : 'No Policies Uploaded'}
                          </div>
                        </div>
                        <button
                          onClick={() => setCurrentSection('company')}
                          className="px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center gap-1.5 border border-zinc-700/80 cursor-pointer shadow-sm"
                        >
                          <IconFileText className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{policies.length === 0 ? 'Upload Company Policies' : 'Manage Company Policies'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Feature Verification Bar */}
                    <div className="mt-4 pt-3 border-t border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>Isolated Vector Namespace</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>AES-256 Key Encryption</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>{aiModels[0]?.name ? `${aiModels[0].name} Inference` : 'Gemini 3.1 Flash Lite'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400">✓</span>
                        <span>Company-Branded Embed</span>
                      </div>
                    </div>
                  </div>

                  {/* Subscription Paywall Warning Banner if not paid / trial expired */}
                  {!hasActiveSubscription && (
                    <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-600/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 mt-0.5">
                          <IconLock className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-amber-200">
                            {isTrialExpired
                              ? '7-Day Free Trial Expired — Chatbot Locked'
                              : 'Subscription Required for Website Chatbot & Embeds'}
                          </h4>
                          <p className="text-zinc-300 mt-0.5 leading-relaxed">
                            {isTrialExpired
                              ? 'Your 1-week free trial has ended. Chatbot queries and embed widgets are paused until a subscription is activated.'
                              : 'Generating Chatbot client API keys, testing policy Q&A, and embedding the chatbot widget on external websites require an active subscription plan.'}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setCurrentSection('billing')}
                        className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-colors shrink-0 cursor-pointer self-start sm:self-auto"
                      >
                        Subscribe to Unlock →
                      </button>
                    </div>
                  )}

                  {/* AI Model Key Warning Banner if missing */}
                  {!hasUserAiKey && (
                    <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-600/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-400 mt-0.5">
                          <IconKey className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-amber-200">AI Model Provider Required for {company.name} Chatbot</h4>
                          <p className="text-zinc-300 mt-0.5 leading-relaxed">
                            You must configure an active AI Model (Google Gemini, OpenAI, Claude, etc.) in the &ldquo;AI Models&rdquo; tab before you can generate chatbot keys, test responses, or implement the chatbot embed on your website.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setCurrentSection('models')}
                        className="px-4 py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-colors shrink-0 cursor-pointer self-start sm:self-auto"
                      >
                        Add AI Model Now →
                      </button>
                    </div>
                  )}

                  {/* Prominent Policy Selector Dropdown Bar */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm shrink-0 shadow-inner">
                        <IconFileText className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <label className="text-xs font-semibold text-zinc-100 uppercase tracking-wider">
                            Active Policy / Knowledge Scope:
                          </label>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/70 text-indigo-300 border border-indigo-800/70">
                            {selectedChatbotPolicyId === 'all'
                              ? `All Company Policies (${policies.length} Documents)`
                              : `Single Policy: ${policies.find((p) => p.id === selectedChatbotPolicyId)?.title || 'Selected'}`}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 truncate">
                          Select a policy from the dropdown below to view its dedicated webpage embed code, chatbot link, and inspect its vectorized content.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-stretch md:self-auto shrink-0">
                      <select
                        value={selectedChatbotPolicyId}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSelectedChatbotPolicyId(val);
                          setSelectedTesterPolicyId(val);
                          handleSwitchTesterPolicy(val);
                        }}
                        className="w-full md:w-auto min-w-[280px] h-10 px-3.5 py-1.5 rounded-xl bg-zinc-950 border border-zinc-700 hover:border-indigo-500 focus:border-indigo-500 text-xs font-semibold text-zinc-100 cursor-pointer shadow-lg transition-all focus:outline-none"
                      >
                        <option value="all">🏢 All Company Policies (Master Chatbot • {policies.length} Documents)</option>
                        {policies.map((p) => (
                          <option key={p.id} value={p.id}>
                            📄 {p.title} ({p.file_name})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Column: Embed Code, Policy Content, and API Keys */}
                    <div className="space-y-5">
                      {/* Alert Feedback */}
                      {chatbotKeyFeedback && (
                        <div
                          className={`p-3 rounded-lg text-xs font-mono flex items-center justify-between ${
                            chatbotKeyFeedback.error
                              ? 'bg-rose-950/40 border border-rose-900/80 text-rose-300'
                              : 'bg-emerald-950/40 border border-emerald-900/80 text-emerald-300'
                          }`}
                        >
                          <span>{chatbotKeyFeedback.text}</span>
                          <button onClick={() => setChatbotKeyFeedback(null)} className="hover:text-white">✕</button>
                        </div>
                      )}

                      {/* 1. THE CODE: 1-Line HTML Embed Code Card */}
                      <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-300 font-semibold">
                              1-Line HTML Embed Code
                            </span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                              {selectedChatbotPolicyId === 'all'
                                ? 'Global Website Chatbot'
                                : `Dedicated: ${policies.find((p) => p.id === selectedChatbotPolicyId)?.title || 'Single Policy'}`}
                            </span>
                          </div>
                          {hasUserAiKey ? (
                            <span className="text-[10px] font-mono text-indigo-400">Plug &amp; Play</span>
                          ) : (
                            <span className="text-[10px] font-mono text-amber-400 font-semibold">🔒 Key Required</span>
                          )}
                        </div>

                        {/* Embed Implementation Advice */}
                        <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800/80 text-xs">
                          <p className="text-zinc-300 text-[11px] leading-relaxed">
                            {selectedChatbotPolicyId === 'all' ? (
                              <span>
                                <strong className="text-zinc-100">Global Website Embed:</strong> Paste this single tag before the closing <code className="text-indigo-400">&lt;/body&gt;</code> tag of your website. The floating chatbot will answer customer queries across all company policy documents.
                              </span>
                            ) : (
                              <span>
                                <strong className="text-indigo-300">Dedicated Page Embed:</strong> Paste this tag on your website&apos;s specific page (e.g. <code className="text-indigo-400 font-mono">/{policies.find((p) => p.id === selectedChatbotPolicyId)?.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'policy'}</code>). Responses will be strictly constrained to &ldquo;{policies.find((p) => p.id === selectedChatbotPolicyId)?.title}&rdquo;.
                              </span>
                            )}
                          </p>
                        </div>

                        {!hasUserAiKey ? (
                          <div className="p-4 rounded-lg bg-zinc-950 border border-amber-900/60 space-y-3">
                            <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
                              <span className="text-amber-400">⚠️</span>
                              <span>AI Model Required Before Script Implementation</span>
                            </div>
                            <p className="text-zinc-400 text-xs leading-relaxed">
                              Please configure an active AI Model in the &ldquo;AI Models&rdquo; tab before you can implement or embed this chatbot script. The script requires an active model to query Pinecone and generate AI responses.
                            </p>
                            <button
                              onClick={() => setCurrentSection('models')}
                              className="w-full py-2 rounded-md bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                            >
                              <IconKey className="w-3.5 h-3.5" />
                              <span>Add AI Model in Models Tab to Unlock</span>
                            </button>
                          </div>
                        ) : (
                          <div className="relative bg-zinc-950 p-3 rounded-lg border border-zinc-800 font-mono text-xs shadow-inner">
                            <pre className="text-zinc-300 text-[11px] whitespace-pre-wrap break-all selection:bg-zinc-800">
{getEmbedScriptCode(
  selectedChatbotPolicyId,
  policies.find((p) => p.id === selectedChatbotPolicyId)?.title
)}
                            </pre>
                            <button
                              type="button"
                              onClick={() => {
                                const activePolicy = policies.find((p) => p.id === selectedChatbotPolicyId);
                                const code = getEmbedScriptCode(selectedChatbotPolicyId, activePolicy?.title);
                                navigator.clipboard.writeText(code);
                                setCopiedEmbedScript(true);
                                setTimeout(() => setCopiedEmbedScript(false), 2000);
                                toast.success(
                                  selectedChatbotPolicyId === 'all'
                                    ? 'Copied global embed code!'
                                    : `Copied embed code for "${activePolicy?.title || 'policy'}"!`
                                );
                              }}
                              className="mt-3 w-full py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                            >
                              {copiedEmbedScript ? <IconCheck className="text-emerald-400" /> : <IconCopy />}
                              <span>{copiedEmbedScript ? 'Copied Embed Code!' : 'Copy Embed Script Tag'}</span>
                            </button>
                          </div>
                        )}

                        {/* Direct Shareable Link Strip */}
                        <div className="pt-2 border-t border-zinc-800/80 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                              Standalone Chatbot URL
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400">Direct Link</span>
                          </div>
                          <div className="bg-zinc-950 p-2 rounded-md border border-zinc-800 text-[11px] font-mono text-zinc-300 break-all select-all flex items-center justify-between gap-2">
                            <span className="truncate">
                              {getDirectChatbotUrl(
                                selectedChatbotPolicyId,
                                policies.find((p) => p.id === selectedChatbotPolicyId)?.title
                              )}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const activePolicy = policies.find((p) => p.id === selectedChatbotPolicyId);
                                const url = getDirectChatbotUrl(selectedChatbotPolicyId, activePolicy?.title);
                                navigator.clipboard.writeText(url);
                                setCopiedDirectChatLink(true);
                                setTimeout(() => setCopiedDirectChatLink(false), 2000);
                                toast.success('Direct Chatbot URL copied!');
                              }}
                              className="flex-1 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              {copiedDirectChatLink ? <IconCheck className="text-emerald-400" /> : <IconCopy />}
                              <span>{copiedDirectChatLink ? 'Copied Link' : 'Copy Chatbot Link'}</span>
                            </button>
                            <a
                              href={getDirectChatbotUrl(
                                selectedChatbotPolicyId,
                                policies.find((p) => p.id === selectedChatbotPolicyId)?.title
                              )}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3.5 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                            >
                              <span>Open Chat ↗</span>
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* 2. THE CONTENT: Policy Content & Knowledge Base Inspector Card */}
                      <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <IconFileText className="w-4 h-4 text-indigo-400" />
                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-300 font-semibold">
                              {selectedChatbotPolicyId !== 'all'
                                ? `Policy Content: ${policies.find((p) => p.id === selectedChatbotPolicyId)?.title}`
                                : `Knowledge Base Content (${policies.length} Policies)`}
                            </span>
                          </div>
                          {selectedChatbotPolicyId !== 'all' ? (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                              {policies.find((p) => p.id === selectedChatbotPolicyId)?.chunk_count || 1} Chunks in Pinecone
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono text-emerald-400">
                              Master Vector Store
                            </span>
                          )}
                        </div>

                        {selectedChatbotPolicyId !== 'all' ? (
                          (() => {
                            const curPol = policies.find((p) => p.id === selectedChatbotPolicyId);
                            if (!curPol) return null;
                            return (
                              <div className="space-y-3">
                                {/* Policy Metadata Ribbon */}
                                <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                                  <div>
                                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">File Name</span>
                                    <span className="text-zinc-200 font-mono text-[11px] truncate block" title={curPol.file_name}>
                                      {curPol.file_name}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">File Size</span>
                                    <span className="text-zinc-200 font-mono text-[11px] block">
                                      {curPol.file_size || 'N/A'}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">Vector Status</span>
                                    <span className="text-emerald-400 font-mono text-[11px] block flex items-center gap-1">
                                      <span>✓</span> {curPol.status === 'indexed' ? 'Indexed in Pinecone' : 'Vectorized'}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-end">
                                    {curPol.r2_url ? (
                                      <a
                                        href={curPol.r2_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-medium transition-colors flex items-center gap-1 border border-zinc-700 cursor-pointer shadow-sm"
                                      >
                                        <span>R2 PDF</span>
                                        <IconExternalLink className="w-3 h-3 text-indigo-400" />
                                      </a>
                                    ) : (
                                      <span className="text-[10px] font-mono text-zinc-500">Stored in R2</span>
                                    )}
                                  </div>
                                </div>

                                {/* Extracted Policy Content Preview Box */}
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-[11px] font-mono text-zinc-400">
                                      Document Text / Extracted Content:
                                    </span>
                                    <div className="flex items-center gap-2">
                                      {policyContent && (
                                        <span className="text-[10px] font-mono text-zinc-500">
                                          {policyContent.split(/\s+/).filter(Boolean).length} words
                                        </span>
                                      )}
                                      {policyContent && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            navigator.clipboard.writeText(policyContent);
                                            setCopiedPolicyContent(true);
                                            setTimeout(() => setCopiedPolicyContent(false), 2000);
                                            toast.success(`Copied content for "${curPol.title}"`);
                                          }}
                                          className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-mono transition-colors flex items-center gap-1 cursor-pointer"
                                        >
                                          {copiedPolicyContent ? <IconCheck className="text-emerald-400" /> : <IconCopy />}
                                          <span>{copiedPolicyContent ? 'Copied' : 'Copy Content'}</span>
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  {loadingPolicyContent ? (
                                    <div className="h-40 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center gap-2 text-zinc-500 text-xs font-mono">
                                      <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                                      <span>Fetching policy content from Pinecone &amp; R2...</span>
                                    </div>
                                  ) : policyContent ? (
                                    <div className="relative rounded-lg bg-zinc-950 border border-zinc-800 p-3 max-h-56 overflow-y-auto font-mono text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed select-text shadow-inner">
                                      {policyContent}
                                    </div>
                                  ) : (
                                    <div className="p-4 rounded-lg bg-zinc-950/90 border border-zinc-800/80 text-xs text-zinc-400 space-y-2">
                                      <div className="flex items-center gap-2 text-zinc-300 font-medium">
                                        <IconFileText className="w-4 h-4 text-indigo-400" />
                                        <span>Document Vectorized in Pinecone DB</span>
                                      </div>
                                      <p className="text-zinc-400 leading-relaxed text-[11px]">
                                        This document was vectorized into <span className="text-zinc-200 font-mono font-medium">{curPol.chunk_count || 1} vector chunks</span> and indexed into your Pinecone namespace. AI queries will retrieve semantic matches directly from this document.
                                      </p>
                                      {curPol.r2_url && (
                                        <a
                                          href={curPol.r2_url}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="inline-flex items-center gap-1.5 text-[11px] text-indigo-400 hover:text-indigo-300 font-medium underline"
                                        >
                                          <span>View original uploaded PDF file in Cloudflare R2</span>
                                          <IconExternalLink className="w-3 h-3" />
                                        </a>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()
                        ) : (
                          /* All Policies Overview */
                          <div className="space-y-3">
                            <div className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800/80 text-xs text-zinc-400 leading-relaxed">
                              Currently viewing the <span className="text-zinc-200 font-medium">Master Company Chatbot</span>. When embedded, it answers queries referencing all <span className="text-zinc-200 font-medium">{policies.length} uploaded policies</span>.
                            </div>

                            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                              {policies.map((p) => (
                                <div
                                  key={p.id}
                                  onClick={() => {
                                    setSelectedChatbotPolicyId(p.id);
                                    setSelectedTesterPolicyId(p.id);
                                    handleSwitchTesterPolicy(p.id);
                                  }}
                                  className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/80 hover:border-zinc-700 flex items-center justify-between gap-3 text-xs cursor-pointer group transition-all"
                                >
                                  <div className="min-w-0 flex items-center gap-2">
                                    <IconFileText className="w-3.5 h-3.5 text-zinc-500 group-hover:text-indigo-400 transition-colors shrink-0" />
                                    <div className="min-w-0">
                                      <span className="font-medium text-zinc-200 group-hover:text-white truncate block">
                                        {p.title}
                                      </span>
                                      <span className="text-[10px] font-mono text-zinc-500 truncate block">
                                        {p.file_name} • {p.chunk_count || 1} chunks • {p.file_size || ''}
                                      </span>
                                    </div>
                                  </div>
                                  <span className="text-[10px] font-mono text-indigo-400 group-hover:underline shrink-0">
                                    Select &amp; View Code →
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 3. API KEY MANAGER: Active API Keys & Generator (Compact) */}
                      <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                            Chatbot API Keys for {company.name} ({1 + chatbotKeys.length})
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500">Live Auth</span>
                        </div>

                        {/* Quick Key Generator */}
                        <form onSubmit={handleCreateChatbotKey} className="flex gap-2">
                          <input
                            type="text"
                            required
                            disabled={!hasUserAiKey || !hasActiveSubscription}
                            placeholder={!hasActiveSubscription ? "Subscription required to generate chatbot keys" : hasUserAiKey ? `Key label e.g. ${company.name} Main Website, Support Desk...` : "Configure AI Model in Models tab first"}
                            value={newChatbotKeyName}
                            onChange={(e) => setNewChatbotKeyName(e.target.value)}
                            className="flex-1 px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 font-sans text-xs disabled:opacity-50"
                          />
                          <button
                            type="submit"
                            disabled={creatingChatbotKey || !newChatbotKeyName.trim() || !hasUserAiKey || !hasActiveSubscription}
                            className="px-3 py-1.5 rounded-md bg-zinc-100 text-zinc-950 hover:bg-white font-medium text-xs transition-colors disabled:opacity-50 shrink-0 flex items-center gap-1.5 cursor-pointer shadow-sm"
                          >
                            {creatingChatbotKey ? (
                              <span>Generating...</span>
                            ) : (
                              <>
                                <IconPlus className="w-3.5 h-3.5" />
                                <span>+ New Key</span>
                              </>
                            )}
                          </button>
                        </form>

                        <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                          {/* Primary Company Default Key */}
                          {company.api_key && (
                            <div
                              className={`p-2.5 rounded-lg border text-xs transition-all ${
                                selectedEmbedKey === company.api_key
                                  ? 'bg-zinc-900 border-zinc-600'
                                  : 'bg-zinc-950/70 border-zinc-800 hover:border-zinc-700'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-zinc-200">{company.name} Primary Key</span>
                                  <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/60">
                                    Default
                                  </span>
                                </div>
                                <button
                                  onClick={handleRegenerateCompanyKey}
                                  disabled={regeneratingKey}
                                  className="text-[10px] font-mono text-zinc-500 hover:text-zinc-300 underline cursor-pointer"
                                >
                                  Rotate
                                </button>
                              </div>
                              <div className="flex items-center gap-2 font-mono text-[11px]">
                                <span className="text-zinc-300 flex-1 truncate select-all">
                                  {company.api_key}
                                </span>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(company.api_key!);
                                    setCopiedCompanyKey(true);
                                    setTimeout(() => setCopiedCompanyKey(false), 2000);
                                  }}
                                  className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                                >
                                  {copiedCompanyKey ? <IconCheck className="text-emerald-400" /> : <IconCopy />}
                                  <span>{copiedCompanyKey ? 'Copied' : 'Copy'}</span>
                                </button>
                                <button
                                  onClick={() => setSelectedEmbedKey(company.api_key!)}
                                  className={`px-2 py-0.5 rounded text-[10px] transition-colors shrink-0 cursor-pointer ${
                                    selectedEmbedKey === company.api_key
                                      ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/60'
                                      : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400'
                                  }`}
                                >
                                  {selectedEmbedKey === company.api_key ? 'Selected' : 'Use in Embed'}
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Generated Keys */}
                          {chatbotKeys.map((k) => (
                            <div
                              key={k.id}
                              className={`p-2.5 rounded-lg border text-xs transition-all ${
                                selectedEmbedKey === k.api_key
                                  ? 'bg-zinc-900 border-zinc-600'
                                  : 'bg-zinc-950/70 border-zinc-800 hover:border-zinc-700'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2 truncate">
                                  <span className="font-medium text-zinc-200 truncate">{k.name}</span>
                                  <span className="text-[9px] font-mono text-zinc-500 shrink-0">
                                    {new Date(k.created_at).toLocaleDateString()}
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleDeleteChatbotKey(k.id, k.name)}
                                  className="text-[10px] font-mono text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                >
                                  Revoke
                                </button>
                              </div>
                              <div className="flex items-center gap-2 font-mono text-[11px]">
                                <span className="text-zinc-300 flex-1 truncate select-all">
                                  {k.api_key}
                                </span>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(k.api_key);
                                    toast.success(`Copied key for "${k.name}"`);
                                  }}
                                  className="px-2 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                                >
                                  <IconCopy />
                                  <span>Copy</span>
                                </button>
                                <button
                                  onClick={() => setSelectedEmbedKey(k.api_key)}
                                  className={`px-2 py-0.5 rounded text-[10px] transition-colors shrink-0 cursor-pointer ${
                                    selectedEmbedKey === k.api_key
                                      ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/60'
                                      : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400'
                                  }`}
                                >
                                  {selectedEmbedKey === k.api_key ? 'Selected' : 'Use in Embed'}
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Live Interactive Chatbot Tester */}
                    <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col justify-between h-[580px]">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                        <div className="min-w-0 pr-2">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-md bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xs shrink-0">
                              {company.name.charAt(0).toUpperCase()}
                            </div>
                            <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                              {company.name} AI Assistant
                            </h3>
                          </div>
                          <p className="text-[11px] text-zinc-500 mt-0.5 truncate font-mono">
                            {selectedTesterPolicyId === 'all'
                              ? `All Knowledge Base • ${policies.length} Policies`
                              : `Scoped: ${policies.find((p) => p.id === selectedTesterPolicyId)?.title || 'Policy'}`}
                          </p>
                        </div>

                        {/* Tester Scope Switcher & Human Handoff */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenChatHandoff('visitor_requested')}
                            className="h-7 px-2.5 rounded-md bg-indigo-950/60 hover:bg-indigo-900/70 border border-indigo-700/60 text-indigo-200 text-[11px] font-medium transition-colors cursor-pointer"
                            title="Convert this chat transcript into an open Team Inbox ticket"
                          >
                            Talk to a Human
                          </button>
                          <select
                            value={selectedTesterPolicyId}
                            onChange={(e) => {
                              const val = e.target.value;
                              setSelectedTesterPolicyId(val);
                              setSelectedChatbotPolicyId(val);
                              handleSwitchTesterPolicy(val);
                            }}
                            className="h-7 px-2 rounded-md bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-300 focus:border-zinc-600 focus:outline-none cursor-pointer"
                            title="Filter tester queries to a specific policy"
                          >
                            <option value="all">Scope: All Policies ({policies.length})</option>
                            {policies.map((p) => (
                              <option key={p.id} value={p.id}>
                                Scope: {p.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Notice if company has 0 policies */}
                      {policies.length === 0 && (
                        <div className="mt-3 p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/50 text-[11px] text-amber-300/90 flex items-center justify-between gap-2">
                          <span>⚠️ No policy documents uploaded for {company.name} yet.</span>
                          <button
                            onClick={() => setCurrentSection('company')}
                            className="text-amber-200 underline font-medium hover:text-white shrink-0 cursor-pointer"
                          >
                            Upload Policies →
                          </button>
                        </div>
                      )}

                      {/* Chat Messages Log */}
                      <div className="flex-1 overflow-y-auto py-3 space-y-3 font-sans text-xs">
                        {chatMessages.map((msg, i) => (
                          <div
                            key={i}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-lg p-3 leading-relaxed ${
                                msg.role === 'user'
                                  ? 'bg-zinc-800 text-zinc-100'
                                  : 'bg-zinc-950 border border-zinc-800 text-zinc-300'
                              }`}
                            >
                              <p className="whitespace-pre-wrap">{msg.text}</p>
                              {msg.sources && msg.sources.length > 0 && (
                                <div className="mt-2 pt-2 border-t border-zinc-800/80 text-[10px] font-mono text-zinc-500 flex items-center gap-1.5 flex-wrap">
                                  <span>Sources:</span>
                                  {msg.sources.map((s, idx) => (
                                    <span
                                      key={idx}
                                      className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400"
                                    >
                                      {s.title || s.file_name}
                                    </span>
                                  ))}
                                </div>
                              )}
                              {msg.role === 'assistant' && msg.needsHandoff && (
                                <div className="mt-2.5 pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                                  <span className="text-[10px] text-amber-300/90 font-mono">
                                    AI could not fully answer this
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleOpenChatHandoff('ai_unanswered')}
                                    className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-medium transition-colors cursor-pointer"
                                  >
                                    Escalate to Team Inbox →
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}

                        {chatLoading && (
                          <div className="flex justify-start">
                            <div className="bg-zinc-950 border border-zinc-800 text-zinc-500 rounded-lg p-3 text-xs flex items-center gap-2">
                              <div className="w-3.5 h-3.5 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
                              <span>Reading {company.name} Pinecone vectors &amp; generating answer...</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Quick Sample Questions Scoped to Selection */}
                      <div className="pt-2 pb-1 flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono">
                        <span className="text-zinc-500 shrink-0 text-[10px]">Test questions:</span>
                        {selectedTesterPolicyId !== 'all' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const target = policies.find((p) => p.id === selectedTesterPolicyId);
                                setChatInput(`What are the key terms in ${target?.title || 'this policy'}?`);
                              }}
                              className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
                            >
                              Key terms
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setChatInput('What conditions or rules apply according to this document?');
                              }}
                              className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
                            >
                              Conditions &amp; rules
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setChatInput('Can you summarize this policy for a customer?');
                              }}
                              className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
                            >
                              Customer summary
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => setChatInput(`What are ${company.name}'s main policies?`)}
                              className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
                            >
                              Main policies
                            </button>
                            <button
                              type="button"
                              onClick={() => setChatInput('What is your return and refund policy?')}
                              className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
                            >
                              Refund policy
                            </button>
                            <button
                              type="button"
                              onClick={() => setChatInput('What are your shipping delivery times?')}
                              className="px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
                            >
                              Shipping times
                            </button>
                          </>
                        )}
                      </div>

                      {/* Chat Input Form */}
                      <form onSubmit={handleSendChatMessage} className="pt-2 border-t border-zinc-800 flex items-center gap-2">
                        <input
                          type="text"
                          placeholder={hasUserAiKey ? `Ask about ${company.name}'s policies, rules, security, hours...` : "Configure AI Model in 'AI Models' tab to test chatbot..."}
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          disabled={chatLoading || !hasUserAiKey}
                          className="flex-1 px-3 py-2 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 placeholder:text-zinc-600 text-xs font-sans disabled:opacity-60"
                        />
                        <button
                          type="submit"
                          disabled={chatLoading || !chatInput.trim() || !hasUserAiKey}
                          className="px-4 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
                        >
                          Send
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* MODAL: Chatbot Human Handoff */}
                  {showChatHandoffModal && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-zinc-100">
                              Escalate Chat to Team Inbox
                            </h3>
                            <p className="text-xs text-zinc-400 mt-0.5">
                              Converts the current {chatMessages.length}-message transcript into an open ticket.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowChatHandoffModal(false)}
                            className="text-zinc-500 hover:text-zinc-200 text-sm cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>

                        <form onSubmit={handleSubmitChatHandoff} className="space-y-3 text-xs">
                          <div>
                            <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                              Visitor Name
                            </label>
                            <input
                              type="text"
                              value={chatHandoffForm.visitor_name}
                              onChange={(e) => setChatHandoffForm((f) => ({ ...f, visitor_name: e.target.value }))}
                              placeholder="e.g. Alex Johnson"
                              className="w-full px-3 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-zinc-600 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                              Visitor Email *
                            </label>
                            <input
                              type="email"
                              required
                              value={chatHandoffForm.visitor_email}
                              onChange={(e) => setChatHandoffForm((f) => ({ ...f, visitor_email: e.target.value }))}
                              placeholder="visitor@example.com"
                              className="w-full px-3 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-zinc-600 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                              Ticket Subject (optional)
                            </label>
                            <input
                              type="text"
                              value={chatHandoffForm.subject}
                              onChange={(e) => setChatHandoffForm((f) => ({ ...f, subject: e.target.value }))}
                              placeholder="Auto-generated from last visitor question if blank"
                              className="w-full px-3 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-zinc-600 focus:outline-none"
                            />
                          </div>
                          {companyTeams.length > 0 && (
                            <div>
                              <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                                Assign to Team (optional)
                              </label>
                              <select
                                value={chatHandoffForm.team_id}
                                onChange={(e) => setChatHandoffForm((f) => ({ ...f, team_id: e.target.value }))}
                                className="w-full px-3 py-2 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-zinc-600 focus:outline-none cursor-pointer"
                              >
                                <option value="">Auto-route (Support / First Team)</option>
                                {companyTeams.map((t) => (
                                  <option key={t.id} value={t.id}>
                                    {t.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                          <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800">
                            <button
                              type="button"
                              onClick={() => setShowChatHandoffModal(false)}
                              disabled={escalatingChat}
                              className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer disabled:opacity-50"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              disabled={escalatingChat}
                              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer disabled:opacity-50"
                            >
                              {escalatingChat ? 'Creating Ticket...' : 'Create Inbox Ticket'}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* MODAL: Revoke Chatbot Key Confirmation */}
                  {chatbotKeyToDelete && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                            <IconTrash className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-sm font-semibold text-zinc-100">
                              Revoke Chatbot Key
                            </h3>
                            <p className="text-xs text-zinc-400 leading-relaxed">
                              Are you sure you want to revoke the key <span className="font-semibold text-zinc-200">&ldquo;{chatbotKeyToDelete.name}&rdquo;</span> for <span className="font-semibold text-zinc-200">{company.name}</span>? Any website widget or client using this key will immediately stop responding.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                          <button
                            type="button"
                            onClick={() => setChatbotKeyToDelete(null)}
                            disabled={deletingChatbotKey}
                            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={deletingChatbotKey}
                            onClick={handleConfirmDeleteChatbotKey}
                            className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {deletingChatbotKey ? (
                              <>
                                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Revoking...</span>
                              </>
                            ) : (
                              <span>Revoke Key</span>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* MODAL: Rotate Primary Key Confirmation */}
                  {showRegenKeyModal && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                      <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-amber-950/60 border border-amber-800/80 flex items-center justify-center text-amber-400 shrink-0">
                            <IconRefresh className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-sm font-semibold text-zinc-100">
                              Rotate Primary API Key
                            </h3>
                            <p className="text-xs text-zinc-400 leading-relaxed">
                              Are you sure you want to rotate the primary key for <span className="font-semibold text-zinc-200">{company.name}</span>? Any live website widgets or embeds using this default key will stop working until you update their script tag.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                          <button
                            type="button"
                            onClick={() => setShowRegenKeyModal(false)}
                            disabled={regeneratingKey}
                            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={regeneratingKey}
                            onClick={handleConfirmRegenerateKey}
                            className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {regeneratingKey ? (
                              <>
                                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Rotating...</span>
                              </>
                            ) : (
                              <span>Rotate Primary Key</span>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}


          {/* =========================================================================
              VIEW: VISUAL IF-THEN WORKFLOW AUTOMATION RULES (OWNER-ONLY)
          ========================================================================= */}
          {currentSection === 'rules' && currentCompanyRole === 'owner' && (
            <div className="space-y-6 max-w-6xl">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                      Automation Rules
                    </h1>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/60 text-amber-300 border border-amber-800/70">
                      {workflowRules.filter((r) => r.is_active).length} Active
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    type="button"
                    disabled={runningSlaRules || !company}
                    onClick={handleRunSlaRules}
                    className="h-9 px-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <span>{runningSlaRules ? 'Checking SLA...' : '⏱ Run SLA Check'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenNewRule}
                    className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>New Rule</span>
                  </button>
                </div>
              </div>

              {/* One-Click Starter Templates */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    id: 'finance' as const,
                    badge: 'ROUTING',
                    title: 'Refund / Invoice → Finance',
                    desc: 'Route matching keywords to Finance.',
                  },
                  {
                    id: 'sla' as const,
                    badge: 'SLA',
                    title: 'At-Risk Threads → Admin',
                    desc: 'Escalate unassigned SLA threads.',
                  },
                  {
                    id: 'vip' as const,
                    badge: 'TAGGING',
                    title: 'VIP Domains → VIP Tag',
                    desc: 'Auto-tag priority sender domains.',
                  },
                ].map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleApplyStarterRule(tpl.id)}
                    className="p-4 rounded-xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/80 hover:border-indigo-700/60 text-left space-y-1.5 transition-all cursor-pointer"
                  >
                    <div className="text-[9px] font-mono uppercase tracking-wider text-indigo-400">
                      + Use Template · {tpl.badge}
                    </div>
                    <div className="text-xs font-semibold text-zinc-100">{tpl.title}</div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">{tpl.desc}</p>
                  </button>
                ))}
              </div>

              {/* Rules List */}
              {loadingWorkflowRules ? (
                <div className="text-xs font-mono text-zinc-500 py-10 text-center">
                  Loading automation rules...
                </div>
              ) : workflowRules.length === 0 ? (
                <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-2">
                  <h3 className="text-sm font-semibold text-zinc-200">No Automation Rules Yet</h3>
                  <p className="text-xs text-zinc-400">
                    Pick one of the starter templates above or click &ldquo;New Rule&rdquo; to create your first If-Then workflow.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {workflowRules.map((rule) => (
                    <div
                      key={rule.id}
                      className={`p-4 rounded-xl border transition-all space-y-3 ${
                        rule.is_active
                          ? 'bg-zinc-900/60 border-zinc-800/90'
                          : 'bg-zinc-950/50 border-zinc-800/50 opacity-70'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-zinc-100">{rule.name}</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-indigo-300">
                              {rule.trigger_type === 'email_received'
                                ? 'On Email Received'
                                : rule.trigger_type === 'sla_at_risk'
                                ? 'On SLA At-Risk'
                                : 'On SLA Breached'}
                            </span>
                            <span className="text-[10px] font-mono text-zinc-500">
                              {rule.executions_count || 0} run{rule.executions_count === 1 ? '' : 's'}
                            </span>
                          </div>
                          {rule.description && (
                            <p className="text-xs text-zinc-400">{rule.description}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleRuleActive(rule)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-mono border cursor-pointer ${
                              rule.is_active
                                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/70'
                                : 'bg-zinc-900 text-zinc-400 border-zinc-700'
                            }`}
                          >
                            {rule.is_active ? '● Active' : '○ Paused'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEditRule(rule)}
                            className="px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRule(rule)}
                            className="px-2.5 py-1 rounded-md bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-[11px] cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      {/* Visual IF → THEN flow strip */}
                      <div className="flex items-center gap-2 flex-wrap text-[11px] font-mono pt-1">
                        <span className="px-1.5 py-0.5 rounded bg-indigo-950/70 text-indigo-300 border border-indigo-800/60 font-semibold">
                          IF ({rule.match_mode.toUpperCase()})
                        </span>
                        {(rule.conditions || []).map((c, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300"
                          >
                            {c.field} <span className="text-zinc-500">{c.operator}</span>{' '}
                            {c.operator === 'is_unassigned' ? '' : `"${c.value}"`}
                          </span>
                        ))}
                        <span className="text-zinc-500 font-bold">→</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-950/70 text-emerald-300 border border-emerald-800/60 font-semibold">
                          THEN
                        </span>
                        {(rule.actions || []).map((a, idx) => {
                          let label = a.value;
                          if (a.type === 'route_team') {
                            label = `Route → ${companyTeams.find((t) => t.id === a.value)?.name || 'Team'}`;
                          } else if (a.type === 'assign_member') {
                            const mem = companyMembers.find((m) => m.id === a.value);
                            label = `Assign → ${mem ? (mem.name || mem.email.split('@')[0]) : 'Member'}`;
                          } else if (a.type === 'apply_tag') {
                            label = `Tag: ${a.value}`;
                          } else if (a.type === 'set_state') {
                            label = `Status: ${a.value}`;
                          }
                          return (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-zinc-950 border border-emerald-900/60 text-emerald-200"
                            >
                              {label}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Dry-Run Rule Simulator */}
              <div className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Dry-Run Rule Simulator
                  </h3>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Test a sample email against your active rules without modifying your inbox.
                  </p>
                </div>
                <form onSubmit={handleTestRules} className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <input
                    type="text"
                    placeholder="From email (e.g. ceo@vipclient.com)"
                    value={ruleSimForm.from_email}
                    onChange={(e) => setRuleSimForm((f) => ({ ...f, from_email: e.target.value }))}
                    className="px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Email subject"
                    value={ruleSimForm.subject}
                    onChange={(e) => setRuleSimForm((f) => ({ ...f, subject: e.target.value }))}
                    className="px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <select
                      value={ruleSimForm.trigger_type}
                      onChange={(e) => setRuleSimForm((f) => ({ ...f, trigger_type: e.target.value as WorkflowTriggerType }))}
                      className="flex-1 px-2.5 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 focus:border-indigo-500 focus:outline-none cursor-pointer"
                    >
                      <option value="email_received">On Email Received</option>
                      <option value="sla_at_risk">On SLA At-Risk</option>
                      <option value="sla_breached">On SLA Breached</option>
                    </select>
                    <button
                      type="submit"
                      disabled={testingRules}
                      className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs cursor-pointer disabled:opacity-50"
                    >
                      {testingRules ? 'Testing...' : 'Test'}
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Sample email body text..."
                    value={ruleSimForm.body}
                    onChange={(e) => setRuleSimForm((f) => ({ ...f, body: e.target.value }))}
                    className="md:col-span-3 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                  />
                </form>
                {ruleSimResult && (
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs space-y-1.5">
                    <div className="font-mono text-[11px] text-zinc-300">
                      Matched <strong className="text-indigo-300">{ruleSimResult.matchedCount}</strong> active rule(s):
                    </div>
                    {ruleSimResult.matchedRules.length === 0 ? (
                      <div className="text-zinc-500">No active rules matched this sample email.</div>
                    ) : (
                      <div className="flex items-center gap-2 flex-wrap">
                        {ruleSimResult.matchedRules.map((mr) => (
                          <span
                            key={mr.id}
                            className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/70 text-emerald-300 font-mono text-[11px]"
                          >
                            ✓ {mr.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* MODAL: Visual If-Then Rule Builder */}
              {showRuleModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 my-8">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingRule ? `Edit Rule: ${editingRule.name}` : 'Create Visual If-Then Rule'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Define trigger, conditions (IF), and automated actions (THEN).
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowRuleModal(false)}
                        className="text-zinc-400 hover:text-white text-sm cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveRule} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-mono text-zinc-400 mb-1">Rule Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Route Refunds to Finance"
                            value={ruleForm.name}
                            onChange={(e) => setRuleForm((f) => ({ ...f, name: e.target.value }))}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-zinc-400 mb-1">Trigger Event</label>
                          <select
                            value={ruleForm.trigger_type}
                            onChange={(e) => setRuleForm((f) => ({ ...f, trigger_type: e.target.value as WorkflowTriggerType }))}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none cursor-pointer"
                          >
                            <option value="email_received">When an email arrives</option>
                            <option value="sla_at_risk">When thread approaches SLA breach</option>
                            <option value="sla_breached">When thread breaches SLA</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 mb-1">Description (optional)</label>
                        <input
                          type="text"
                          placeholder="Short summary of what this rule does"
                          value={ruleForm.description}
                          onChange={(e) => setRuleForm((f) => ({ ...f, description: e.target.value }))}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      {/* IF Block */}
                      <div className="p-4 rounded-xl bg-indigo-950/15 border border-indigo-800/50 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-semibold text-indigo-300 uppercase">
                            IF Conditions Match
                          </span>
                          <div className="flex items-center gap-1">
                            {(['all', 'any'] as const).map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setRuleForm((f) => ({ ...f, match_mode: m }))}
                                className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase border cursor-pointer ${
                                  ruleForm.match_mode === m
                                    ? 'bg-indigo-600 text-white border-indigo-500'
                                    : 'bg-zinc-950 text-zinc-400 border-zinc-800'
                                }`}
                              >
                                {m === 'all' ? 'ALL (AND)' : 'ANY (OR)'}
                              </button>
                            ))}
                          </div>
                        </div>

                        {ruleForm.conditions.map((cond, idx) => (
                          <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                            <select
                              value={cond.field}
                              onChange={(e) =>
                                setRuleForm((f) => ({
                                  ...f,
                                  conditions: f.conditions.map((c, i) =>
                                    i === idx ? { ...c, field: e.target.value as WorkflowCondition['field'] } : c
                                  ),
                                }))
                              }
                              className="col-span-4 px-2 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-200 cursor-pointer"
                            >
                              <option value="subject_or_body">Subject or Body</option>
                              <option value="subject">Subject</option>
                              <option value="body">Body</option>
                              <option value="from_email">Sender Email</option>
                              <option value="sender_domain">Sender Domain</option>
                              <option value="to_email">Recipient Email</option>
                              <option value="tag">Tag</option>
                              <option value="assigned_status">Assigned Status</option>
                            </select>
                            <select
                              value={cond.operator}
                              onChange={(e) =>
                                setRuleForm((f) => ({
                                  ...f,
                                  conditions: f.conditions.map((c, i) =>
                                    i === idx ? { ...c, operator: e.target.value as WorkflowCondition['operator'] } : c
                                  ),
                                }))
                              }
                              className="col-span-3 px-2 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-200 cursor-pointer"
                            >
                              <option value="contains">contains</option>
                              <option value="not_contains">does not contain</option>
                              <option value="equals">equals</option>
                              <option value="ends_with">ends with</option>
                              <option value="starts_with">starts with</option>
                              <option value="is_unassigned">is unassigned</option>
                            </select>
                            <input
                              type="text"
                              disabled={cond.operator === 'is_unassigned'}
                              placeholder={cond.operator === 'is_unassigned' ? 'No value needed' : 'e.g. refund, invoice'}
                              value={cond.value}
                              onChange={(e) =>
                                setRuleForm((f) => ({
                                  ...f,
                                  conditions: f.conditions.map((c, i) =>
                                    i === idx ? { ...c, value: e.target.value } : c
                                  ),
                                }))
                              }
                              className="col-span-4 px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100 disabled:opacity-40"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setRuleForm((f) => ({
                                  ...f,
                                  conditions: f.conditions.filter((_, i) => i !== idx),
                                }))
                              }
                              className="col-span-1 text-zinc-500 hover:text-rose-400 cursor-pointer text-center"
                            >
                              ✕
                            </button>
                          </div>
                        ))}

                        <button
                          type="button"
                          onClick={() =>
                            setRuleForm((f) => ({
                              ...f,
                              conditions: [...f.conditions, { field: 'subject_or_body', operator: 'contains', value: '' }],
                            }))
                          }
                          className="text-[11px] font-mono text-indigo-400 hover:text-indigo-300 cursor-pointer"
                        >
                          + Add Condition
                        </button>
                      </div>

                      {/* THEN Block */}
                      <div className="p-4 rounded-xl bg-emerald-950/15 border border-emerald-800/50 space-y-2.5">
                        <span className="text-[11px] font-mono font-semibold text-emerald-300 uppercase">
                          THEN Execute Actions
                        </span>

                        {ruleForm.actions.map((act, idx) => (
                          <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                            <select
                              value={act.type}
                              onChange={(e) =>
                                setRuleForm((f) => ({
                                  ...f,
                                  actions: f.actions.map((a, i) =>
                                    i === idx ? { type: e.target.value as WorkflowAction['type'], value: '' } : a
                                  ),
                                }))
                              }
                              className="col-span-4 px-2 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-200 cursor-pointer"
                            >
                              <option value="route_team">Route to Team</option>
                              <option value="assign_member">Assign to Member</option>
                              <option value="apply_tag">Apply Tag</option>
                              <option value="set_state">Set Status</option>
                            </select>

                            {act.type === 'route_team' ? (
                              <select
                                value={act.value}
                                onChange={(e) =>
                                  setRuleForm((f) => ({
                                    ...f,
                                    actions: f.actions.map((a, i) => (i === idx ? { ...a, value: e.target.value } : a)),
                                  }))
                                }
                                className="col-span-7 px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100 cursor-pointer"
                              >
                                <option value="">Select team...</option>
                                {companyTeams.map((t) => (
                                  <option key={t.id} value={t.id}>
                                    {t.name}
                                  </option>
                                ))}
                              </select>
                            ) : act.type === 'assign_member' ? (
                              <select
                                value={act.value}
                                onChange={(e) =>
                                  setRuleForm((f) => ({
                                    ...f,
                                    actions: f.actions.map((a, i) => (i === idx ? { ...a, value: e.target.value } : a)),
                                  }))
                                }
                                className="col-span-7 px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100 cursor-pointer"
                              >
                                <option value="">Select team member...</option>
                                {companyMembers.map((m) => (
                                  <option key={m.id} value={m.id}>
                                    {m.name || m.email.split('@')[0]} ({m.role})
                                  </option>
                                ))}
                              </select>
                            ) : act.type === 'set_state' ? (
                              <select
                                value={act.value}
                                onChange={(e) =>
                                  setRuleForm((f) => ({
                                    ...f,
                                    actions: f.actions.map((a, i) => (i === idx ? { ...a, value: e.target.value } : a)),
                                  }))
                                }
                                className="col-span-7 px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100 cursor-pointer"
                              >
                                <option value="">Select status...</option>
                                <option value="open">Open</option>
                                <option value="waiting">Waiting</option>
                                <option value="resolved">Resolved</option>
                              </select>
                            ) : (
                              <input
                                type="text"
                                placeholder="Tag name (e.g. Finance, VIP)"
                                value={act.value}
                                onChange={(e) =>
                                  setRuleForm((f) => ({
                                    ...f,
                                    actions: f.actions.map((a, i) => (i === idx ? { ...a, value: e.target.value } : a)),
                                  }))
                                }
                                className="col-span-7 px-2.5 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-100"
                              />
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                setRuleForm((f) => ({
                                  ...f,
                                  actions: f.actions.filter((_, i) => i !== idx),
                                }))
                              }
                              className="col-span-1 text-zinc-500 hover:text-rose-400 cursor-pointer text-center"
                            >
                              ✕
                            </button>
                          </div>
                        ))}

                        <button
                          type="button"
                          onClick={() =>
                            setRuleForm((f) => ({
                              ...f,
                              actions: [...f.actions, { type: 'apply_tag', value: '' }],
                            }))
                          }
                          className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 cursor-pointer"
                        >
                          + Add Action
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                        <label className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={ruleForm.is_active}
                            onChange={(e) => setRuleForm((f) => ({ ...f, is_active: e.target.checked }))}
                            className="accent-indigo-500"
                          />
                          <span>Active immediately</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowRuleModal(false)}
                            className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={savingRule}
                            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold disabled:opacity-50 cursor-pointer"
                          >
                            {savingRule ? 'Saving...' : editingRule ? 'Update Rule' : 'Save Rule'}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW 3: EMAIL CAMPAIGNS (UNIPILE WEBHOOK & AI AUTOMATION)
          ========================================================================= */}
          {(currentSection === 'email' || (currentSection === 'connected-emails' && connectedEmailsSubTab === 'campaigns')) && (
            <div className="space-y-6 max-w-6xl">
              {/* Header Title Section */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                      Unipile Email Campaigns
                    </h1>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/80 font-medium whitespace-nowrap shrink-0">
                      {campaigns.length} {campaigns.length === 1 ? 'Campaign' : 'Campaigns'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
                    Route incoming emails into AI-driven campaigns via Unipile webhooks. Configure custom prompts and choose your AI model.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => { if (token) loadCampaignsData(token); }}
                    className="h-9 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <IconRefresh className="w-3.5 h-3.5 shrink-0" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCampaign(null);
                      setCampaignForm({
                        name: '',
                        description: '',
                        company_id: company?.id || '',
                        team_id: '',
                        connected_email_id: connectedEmails[0]?.id || '',
                        unipile_api_key: '',
                        unipile_account_id: connectedEmails[0]?.unipile_account_id || '',
                        unipile_dsn: connectedEmails[0]?.unipile_dsn || '',
                        ai_model_id: aiModels[0]?.id || '',
                        ai_prompt: `You are an executive customer assistant. Analyze the incoming email, answer questions professionally based on company knowledge, and provide clear next steps. Keep tone courteous, concise, and helpful.`,
                        status: 'active',
                      });
                      setShowCampaignModal(true);
                    }}
                    className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors inline-flex items-center gap-1.5 shadow-sm shadow-indigo-600/30 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <IconPlus className="w-3.5 h-3.5 shrink-0" />
                    <span>Create Campaign</span>
                  </button>
                </div>
              </div>

              {/* High-level Overview Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Total Campaigns</span>
                  <div className="text-xl font-bold text-zinc-100 font-mono">{campaigns.length}</div>
                  <div className="text-[11px] font-mono text-zinc-500">
                    {campaigns.filter((c) => c.status === 'active').length} active • {campaigns.filter((c) => c.status === 'paused').length} paused
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Inbound Emails Received</span>
                  <div className="text-xl font-bold text-indigo-400 font-mono">
                    {campaigns.reduce((sum, c) => sum + (c.total_received || 0), 0)}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500">Processed through webhooks</div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">AI Replies Sent</span>
                  <div className="text-xl font-bold text-emerald-400 font-mono">
                    {campaigns.reduce((sum, c) => sum + (c.total_replied || 0), 0)}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500">Sent via Unipile API</div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Security & Keys</span>
                  <div className="text-sm font-bold text-zinc-200 flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>KEYS_HASH Encrypted</span>
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500">AES-256 at rest in DB</div>
                </div>
              </div>

              {/* Campaigns List */}
              {loadingCampaigns ? (
                <div className="p-12 text-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading email campaigns...
                </div>
              ) : campaigns.length === 0 ? (
                <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-4 max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                    <IconMail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">No Email Campaigns Created Yet</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                      Create an email campaign to generate a dedicated Unipile webhook, configure prompt rules, and choose an AI model to automate replies.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCampaign(null);
                      setCampaignForm({
                        name: 'Customer Inquiries & Support',
                        description: 'Auto-responds to incoming customer questions with company policies',
                        company_id: company?.id || '',
                        team_id: '',
                        connected_email_id: connectedEmails[0]?.id || '',
                        unipile_api_key: '',
                        unipile_account_id: connectedEmails[0]?.unipile_account_id || '',
                        unipile_dsn: connectedEmails[0]?.unipile_dsn || '',
                        ai_model_id: aiModels[0]?.id || '',
                        ai_prompt: `You are an automated support assistant for our company. Analyze customer emails, answer questions using verified company policies, and provide helpful, concise instructions.`,
                        status: 'active',
                      });
                      setShowCampaignModal(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>Create Your First Campaign</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {campaigns.map((camp) => (
                    <div
                      key={camp.id}
                      className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all space-y-4 shadow-sm"
                    >
                      {/* Top Bar: Name, Status, Actions */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-zinc-100 text-sm">{camp.name}</span>
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                camp.status === 'active'
                                  ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/70'
                                  : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                              }`}
                            >
                              {camp.status === 'active' ? '● Active' : '○ Paused'}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 text-indigo-300">
                              🤖 {aiModels.find((m) => m.id === camp.ai_model_id)?.name || camp.ai_model_name || aiModels[0]?.name || 'Active AI Model'}
                            </span>
                            {camp.connected_email_address && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-950/40 border border-emerald-800/60 text-emerald-300">
                                ✉️ {camp.connected_email_address}
                              </span>
                            )}
                          </div>
                          {camp.description && (
                            <p className="text-xs text-zinc-400 leading-relaxed">{camp.description}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setSimulatingCampaignId(camp.id);
                              setSimulateResult(null);
                              setShowSimulateModal(true);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                            title="Simulate inbound email to test AI response"
                          >
                            <IconSparkles className="w-3.5 h-3.5 text-indigo-400" />
                            <span>Simulate Trigger</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenCampaignLogs(camp)}
                            className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                            title="View processed email logs"
                          >
                            <span>Logs</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingCampaign(camp);
                              setCampaignForm({
                                name: camp.name,
                                description: camp.description || '',
                                company_id: camp.company_id || company?.id || '',
                                team_id: camp.team_id || '',
                                connected_email_id: camp.connected_email_id || '',
                                unipile_api_key: '',
                                unipile_account_id: camp.unipile_account_id || '',
                                unipile_dsn: camp.unipile_dsn || '',
                                ai_model_id: camp.ai_model_id || '',
                                ai_prompt: camp.ai_prompt,
                                status: camp.status || 'active',
                              });
                              setShowCampaignModal(true);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors cursor-pointer"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => setCampaignToDelete({ id: camp.id, name: camp.name })}
                            className="p-1.5 rounded-lg hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                            title="Delete campaign"
                          >
                            <IconTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Webhook URL Box */}
                      <div className="p-3.5 rounded-lg bg-zinc-950 border border-zinc-800/80 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-zinc-400 font-medium uppercase tracking-wider text-[10px]">
                            Dedicated Webhook URL (Add to Unipile)
                          </span>
                          <span className="text-indigo-400">POST Handler • Multi-Tenant Isolated</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800 font-mono text-xs text-indigo-200 truncate select-all">
                            {camp.webhook_url}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopyCampaignWebhook(camp)}
                            className="px-3 py-1.5 rounded bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-medium text-xs transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
                          >
                            {copiedCampaignWebhookId === camp.id ? (
                              <>
                                <IconCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <IconCopy className="w-3.5 h-3.5" />
                                <span>Copy Webhook</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-[11px] text-zinc-500 font-mono">
                          Paste this webhook URL into your Unipile Dashboard under Webhooks to route inbound emails to this campaign.
                        </p>
                      </div>

                      {/* Credentials & Prompt Details Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                        <div className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/60">
                          <span className="text-[10px] text-zinc-500 uppercase block">Unipile Account ID</span>
                          <span className="text-zinc-300 font-semibold truncate block mt-0.5">
                            {camp.unipile_account_id || 'Not configured'}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-zinc-950/60 border border-zinc-800/60">
                          <span className="text-[10px] text-zinc-500 uppercase block">Activity Counters</span>
                          <span className="text-zinc-300 font-semibold truncate block mt-0.5">
                            {camp.total_received} received • {camp.total_replied} replied
                          </span>
                        </div>
                      </div>

                      {/* Prompt instructions preview */}
                      <div className="p-3 rounded-lg bg-zinc-950/40 border border-zinc-800/60 space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          AI Prompt Rules & Instructions:
                        </div>
                        <p className="text-xs text-zinc-300 font-mono whitespace-pre-wrap line-clamp-3">
                          {camp.ai_prompt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* MODAL: Create / Edit Campaign */}
              {showCampaignModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 my-8">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <h2 className="text-base font-semibold text-zinc-100">
                        {editingCampaign ? 'Edit Campaign' : 'Create Campaign'}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowCampaignModal(false)}
                        className="text-zinc-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveCampaign} className="space-y-4 text-xs">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Campaign Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Inbound Support Auto-Responder"
                          value={campaignForm.name}
                          onChange={(e) => setCampaignForm({ ...campaignForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Description (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Brief description of this campaign's purpose"
                          value={campaignForm.description}
                          onChange={(e) => setCampaignForm({ ...campaignForm, description: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      {/* AI Model Selection */}
                      <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="font-mono uppercase text-[10px] text-zinc-400">
                            AI Model *
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setShowCampaignModal(false);
                              setCurrentSection('models');
                            }}
                            className="text-[10px] font-semibold text-indigo-400 hover:underline cursor-pointer"
                          >
                            + Manage Models
                          </button>
                        </div>
                        {aiModels.length === 0 ? (
                          <div className="p-3 rounded-lg bg-zinc-950 border border-amber-900/60 text-xs text-amber-300 flex items-center justify-between gap-2">
                            <span>⚠️ No AI Models added yet. Please configure a model first.</span>
                            <button
                              type="button"
                              onClick={() => {
                                setShowCampaignModal(false);
                                setCurrentSection('models');
                              }}
                              className="text-amber-200 underline font-medium hover:text-white shrink-0 cursor-pointer"
                            >
                              Add Model →
                            </button>
                          </div>
                        ) : (
                          <select
                            value={campaignForm.ai_model_id || aiModels[0]?.id || ''}
                            onChange={(e) => setCampaignForm({ ...campaignForm, ai_model_id: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs focus:border-indigo-500 focus:outline-none cursor-pointer"
                          >
                            {aiModels.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.name} ({m.provider.toUpperCase()})
                              </option>
                            ))}
                          </select>
                        )}
                      </div>

                      {/* Connected Email Selection */}
                      <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="font-mono uppercase text-[10px] text-zinc-400">
                            Mailbox *
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setShowCampaignModal(false);
                              setCurrentSection('connected-emails');
                            }}
                            className="text-[10px] font-semibold text-indigo-400 hover:underline cursor-pointer"
                          >
                            + Manage Mailboxes
                          </button>
                        </div>

                        {connectedEmails.length === 0 ? (
                          <div className="p-3 rounded-lg bg-zinc-950 border border-amber-900/60 text-xs text-amber-300 flex items-center justify-between gap-2">
                            <span>⚠️ No connected emails found for {company?.name || 'this company'}.</span>
                            <button
                              type="button"
                              onClick={() => {
                                setShowCampaignModal(false);
                                setCurrentSection('connected-emails');
                              }}
                              className="text-amber-200 underline font-medium hover:text-white shrink-0 cursor-pointer"
                            >
                              Connect Email →
                            </button>
                          </div>
                        ) : (
                          <>
                            <select
                              required
                              value={campaignForm.connected_email_id || connectedEmails[0]?.id || ''}
                              onChange={(e) => {
                                const chosenId = e.target.value;
                                const chosenEmail = connectedEmails.find((ce) => ce.id === chosenId);
                                if (chosenEmail) {
                                  setCampaignForm({
                                    ...campaignForm,
                                    company_id: chosenEmail.company_id,
                                    connected_email_id: chosenEmail.id,
                                    unipile_account_id: chosenEmail.unipile_account_id,
                                    unipile_dsn: chosenEmail.unipile_dsn || '',
                                    unipile_api_key: '',
                                  });
                                }
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono text-xs focus:border-indigo-500 focus:outline-none cursor-pointer"
                            >
                              {connectedEmails.map((ce) => (
                                <option key={ce.id} value={ce.id}>
                                  {ce.label && ce.label.toLowerCase() !== ce.email_address.toLowerCase()
                                    ? `${ce.label} (${ce.email_address})`
                                    : ce.email_address}
                                </option>
                              ))}
                            </select>
                          </>
                        )}
                      </div>

                      {/* AI Prompt Box */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="font-mono uppercase text-[10px] text-zinc-400">
                            AI Prompt *
                          </label>
                          <span className="text-[10px] font-mono text-zinc-500">
                            {campaignForm.ai_prompt.length} chars
                          </span>
                        </div>

                        {/* Quick Presets */}
                        <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                          <span className="text-[10px] text-zinc-500 font-mono">Presets:</span>
                          <button
                            type="button"
                            onClick={() =>
                              setCampaignForm({
                                ...campaignForm,
                                ai_prompt: `You are an automated support assistant for our company. Analyze customer emails, answer questions using verified company policies, and provide helpful, concise instructions.`,
                              })
                            }
                            className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                          >
                            Support Auto-Responder
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCampaignForm({
                                ...campaignForm,
                                ai_prompt: `You are a sales development representative. When prospects reach out, thank them for their interest, highlight our core SaaS features, and invite them to book a 15-minute product walkthrough.`,
                              })
                            }
                            className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                          >
                            Sales Demo Booker
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setCampaignForm({
                                ...campaignForm,
                                ai_prompt: `Review the incoming lead inquiry. If it asks about pricing, explain our Starter ($19) and Pro ($49) plans. If it is spam or an automated receipt, politely ignore or decline.`,
                              })
                            }
                            className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                          >
                            Lead Qualifier
                          </button>
                        </div>

                        <textarea
                          rows={6}
                          required
                          placeholder="Enter instructions for how AI should handle and respond to incoming emails for this campaign..."
                          value={campaignForm.ai_prompt}
                          onChange={(e) => setCampaignForm({ ...campaignForm, ai_prompt: e.target.value })}
                          className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none font-mono text-xs leading-relaxed"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Status
                        </label>
                        <select
                          value={campaignForm.status}
                          onChange={(e) => setCampaignForm({ ...campaignForm, status: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-xs focus:border-indigo-500 focus:outline-none"
                        >
                          <option value="active">Active</option>
                          <option value="paused">Paused</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setShowCampaignModal(false)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingCampaign}
                          className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {savingCampaign ? 'Saving Campaign...' : editingCampaign ? 'Update Campaign' : 'Create Campaign'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Delete Campaign Confirmation */}
              {campaignToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-zinc-100">
                          Delete Email Campaign
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to delete <span className="font-semibold text-zinc-200">&ldquo;{campaignToDelete.name}&rdquo;</span>? This will permanently delete its webhook routing and all associated inbound email logs.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setCampaignToDelete(null)}
                        disabled={deletingCampaign}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingCampaign}
                        onClick={handleConfirmDeleteCampaign}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {deletingCampaign ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Deleting...</span>
                          </>
                        ) : (
                          <span>Delete Campaign</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODAL: Simulate Campaign Trigger */}
              {showSimulateModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 my-8">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Simulate Inbound Email Trigger
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Test this campaign's prompt & AI model immediately with sample inbound email data.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSimulateModal(false)}
                        className="text-zinc-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleRunSimulateCampaign} className="space-y-3 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">From Name</label>
                          <input
                            type="text"
                            required
                            value={simulateForm.from_name}
                            onChange={(e) => setSimulateForm({ ...simulateForm, from_name: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">From Email</label>
                          <input
                            type="email"
                            required
                            value={simulateForm.from_email}
                            onChange={(e) => setSimulateForm({ ...simulateForm, from_email: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Email Subject</label>
                        <input
                          type="text"
                          required
                          value={simulateForm.subject}
                          onChange={(e) => setSimulateForm({ ...simulateForm, subject: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Email Body Content</label>
                        <textarea
                          rows={4}
                          required
                          value={simulateForm.body}
                          onChange={(e) => setSimulateForm({ ...simulateForm, body: e.target.value })}
                          className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-xs leading-relaxed"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowSimulateModal(false)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                        >
                          Close
                        </button>
                        <button
                          type="submit"
                          disabled={simulatingRun}
                          className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                        >
                          {simulatingRun ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              <span>Generating AI Reply...</span>
                            </>
                          ) : (
                            <>
                              <IconSparkles className="w-3.5 h-3.5" />
                              <span>Run Test Simulation</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>

                    {/* Result Card */}
                    {simulateResult && (
                      <div className="p-4 rounded-xl bg-zinc-900 border border-indigo-500/40 space-y-2 mt-3">
                        <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300">
                          <span>✅ Generated Response ({simulateResult.modelUsed})</span>
                          <span>{simulateResult.durationMs}ms</span>
                        </div>
                        <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-200 whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
                          {simulateResult.reply}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* MODAL: Campaign Activity Logs */}
              {showLogsModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 my-8">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Campaign Activity Logs: {selectedCampaignForLogs?.name}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Inbound emails processed and AI replies generated for this campaign.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowLogsModal(false)}
                        className="text-zinc-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    {loadingCampaignLogs ? (
                      <div className="p-8 text-center text-xs font-mono text-zinc-500 animate-pulse">
                        Loading email activity logs...
                      </div>
                    ) : campaignLogs.length === 0 ? (
                      <div className="p-8 text-center text-xs font-mono text-zinc-500">
                        No emails processed for this campaign yet. Use "Simulate Trigger" or send a live email to test!
                      </div>
                    ) : (
                      <div className="max-h-96 overflow-y-auto space-y-3 pr-1">
                        {campaignLogs.map((log) => (
                          <div
                            key={log.id}
                            className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-zinc-200 font-mono">
                                {log.from_name ? `${log.from_name} <${log.from_email}>` : log.from_email}
                              </span>
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                                  log.reply_status === 'replied'
                                    ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                                    : 'bg-indigo-950/60 text-indigo-300 border border-indigo-800/60'
                                }`}
                              >
                                {log.reply_status}
                              </span>
                            </div>
                            <div className="text-zinc-400 text-xs">
                              <strong>Subject:</strong> {log.subject}
                            </div>
                            {log.body && (
                              <div className="p-2.5 rounded bg-zinc-950 border border-zinc-800/60 font-mono text-[11px] text-zinc-400">
                                {log.body}
                              </div>
                            )}
                            {log.ai_generated_reply && (
                              <div className="p-2.5 rounded bg-indigo-950/20 border border-indigo-900/40 font-mono text-[11px] text-indigo-200">
                                <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-1">
                                  AI Generated Reply:
                                </span>
                                {log.ai_generated_reply}
                              </div>
                            )}
                            <div className="text-[10px] font-mono text-zinc-500">
                              {new Date(log.created_at).toLocaleString()} {log.ai_model_used ? `• Model: ${log.ai_model_used}` : ''}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-end pt-2 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setShowLogsModal(false)}
                        className="px-4 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                      >
                        Close Logs
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: AI MODELS (MULTI-PROVIDER HUB - ENCRYPTED WITH KEYS_HASH)
          ========================================================================= */}
          {currentSection === 'models' && (
            <div className="space-y-6 max-w-6xl">
              {/* Header Title Section */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div className="flex-1 min-w-0 pr-4">
                  <h1 className="text-xl font-semibold text-zinc-100">
                    AI Models
                  </h1>
                  <p className="text-xs text-zinc-400 mt-1">
                    Manage AI models for campaigns and chatbots.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => { if (token) loadAiModelsData(token); }}
                    className="h-9 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <IconRefresh className="w-3.5 h-3.5 shrink-0" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAiModel(null);
                      setAiModelForm({
                        name: '',
                        provider: 'gemini',
                        api_key: '',
                        base_url: '',
                        temperature: 0.7,
                      });
                      setShowAiModelModal(true);
                    }}
                    className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors inline-flex items-center gap-1.5 shadow-sm shadow-indigo-600/30 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <IconPlus className="w-3.5 h-3.5 shrink-0" />
                    <span>Add AI Model</span>
                  </button>
                </div>
              </div>

              {/* Status / Security Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Models</span>
                  <div className="text-xl font-bold text-zinc-100 font-mono">{aiModels.length}</div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Security</span>
                  <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Encrypted</span>
                  </div>
                </div>
              </div>

              {/* AI Models Cards Grid */}
              {loadingAiModels ? (
                <div className="p-12 rounded-xl bg-zinc-950 border border-zinc-800/80 flex flex-col items-center justify-center space-y-3">
                  <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-mono text-zinc-400">Loading AI models...</span>
                </div>
              ) : aiModels.length === 0 ? (
                <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-4 max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                    <IconCpu className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">No Custom AI Models Added</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                      Add your AI models with API keys to select them in Unipile Email Campaigns and Chatbots.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAiModel(null);
                      setAiModelForm({
                        name: '',
                        provider: 'gemini',
                        api_key: '',
                        base_url: '',
                        temperature: 0.7,
                      });
                      setShowAiModelModal(true);
                    }}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>Add Your First AI Model</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-800/80 bg-zinc-950/60 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          <th className="py-3 px-4">Model</th>
                          <th className="py-3 px-4">Provider</th>
                          <th className="py-3 px-4">Temp</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Added</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 text-xs">
                        {aiModels.map((model) => (
                          <tr key={model.id} className="hover:bg-zinc-900/80 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="font-semibold text-zinc-100">{model.name}</div>
                              {modelTestResult?.id === model.id && (
                                <div
                                  className={`text-[10px] font-mono mt-1 ${
                                    modelTestResult.error ? 'text-rose-400' : 'text-emerald-400'
                                  }`}
                                >
                                  {modelTestResult.error
                                    ? `Error: ${modelTestResult.error}`
                                    : `Ping: ${modelTestResult.durationMs}ms`}
                                </div>
                              )}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase font-medium ${
                                  model.provider === 'gemini'
                                    ? 'bg-blue-950/60 text-blue-300 border-blue-800/60'
                                    : model.provider === 'openai'
                                    ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/60'
                                    : model.provider === 'anthropic'
                                    ? 'bg-amber-950/60 text-amber-300 border-amber-800/60'
                                    : 'bg-purple-950/60 text-purple-300 border-purple-800/60'
                                }`}
                              >
                                {model.provider}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-[11px] text-zinc-300 whitespace-nowrap">
                              {model.temperature ?? 0.7}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/70 inline-flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                <span>Active</span>
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-[11px] text-zinc-500 whitespace-nowrap">
                              {new Date(model.created_at).toLocaleDateString()}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={testingModelId === model.id}
                                  onClick={() => handleTestAiModel(model)}
                                  className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-medium transition-colors inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                >
                                  {testingModelId === model.id ? (
                                    <span>Testing...</span>
                                  ) : (
                                    <>
                                      <IconSparkles className="w-3 h-3 text-indigo-400" />
                                      <span>Test Ping</span>
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingAiModel(model);
                                    setAiModelForm({
                                      name: model.name,
                                      provider: model.provider,
                                      api_key: '',
                                      base_url: model.base_url || '',
                                      temperature: Number(model.temperature) || 0.7,
                                    });
                                    setShowAiModelModal(true);
                                  }}
                                  className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] font-mono transition-colors cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setModelToDelete({ id: model.id, name: model.name })}
                                  className="p-1.5 rounded hover:bg-rose-950/40 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                  title="Delete AI model"
                                >
                                  <IconTrash className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* MODAL: Add / Edit AI Model */}
              {showAiModelModal && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 my-8">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingAiModel ? 'Edit AI Model' : 'Add AI Model'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Keys are securely encrypted using KEYS_HASH with AES-256-GCM.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAiModelModal(false)}
                        className="text-zinc-400 hover:text-white p-1"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveAiModel} className="space-y-4 text-xs">
                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Display Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Support Gemini Flash, Closer GPT-4o"
                          value={aiModelForm.name}
                          onChange={(e) => setAiModelForm({ ...aiModelForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Provider *
                        </label>
                        <select
                          value={aiModelForm.provider}
                          onChange={(e) => {
                            setAiModelForm({ ...aiModelForm, provider: e.target.value });
                          }}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-xs focus:border-indigo-500 focus:outline-none"
                        >
                          <option value="gemini">Google Gemini</option>
                          <option value="openai">OpenAI</option>
                          <option value="anthropic">Anthropic Claude</option>
                          <option value="groq">Groq</option>
                          <option value="deepseek">DeepSeek</option>
                          <option value="mistral">Mistral AI</option>
                          <option value="openrouter">OpenRouter</option>
                          <option value="custom">Custom / Any OpenAI-Compatible API</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="font-mono uppercase text-[10px] text-zinc-400">
                            {editingAiModel ? 'API Key (Leave blank to keep existing)' : 'API Key *'}
                          </label>
                          <span className="text-[10px] font-mono text-emerald-400">Encrypted with KEYS_HASH</span>
                        </div>
                        <input
                          type="password"
                          required={!editingAiModel}
                          placeholder={editingAiModel ? 'Leave blank to keep existing key' : 'Paste API Key'}
                          value={aiModelForm.api_key}
                          onChange={(e) => setAiModelForm({ ...aiModelForm, api_key: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none font-mono"
                        />
                      </div>

                      {(aiModelForm.provider === 'custom' || aiModelForm.provider === 'openrouter') && (
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                            Custom Base URL (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="https://api.yourprovider.com/v1 (e.g. OpenRouter, Ollama, Together AI, vLLM)"
                            value={aiModelForm.base_url}
                            onChange={(e) => setAiModelForm({ ...aiModelForm, base_url: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-xs focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block font-mono uppercase text-[10px] text-zinc-400">
                            Temperature: {aiModelForm.temperature}
                          </label>
                          <span className="text-[10px] font-mono text-zinc-500">Creativity & Determinism</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={aiModelForm.temperature}
                          onChange={(e) => setAiModelForm({ ...aiModelForm, temperature: parseFloat(e.target.value) })}
                          className="w-full accent-indigo-500 cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-0.5">
                          <span>0.0 (Strict / Factual)</span>
                          <span>0.7 (Balanced)</span>
                          <span>1.0 (Creative)</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setShowAiModelModal(false)}
                          className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingAiModel}
                          className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {savingAiModel ? 'Saving...' : editingAiModel ? 'Update Model' : 'Save AI Model'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* MODAL: Delete AI Model Confirmation */}
              {modelToDelete && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-rose-950/60 border border-rose-800/80 flex items-center justify-center text-rose-400 shrink-0">
                        <IconTrash className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold text-zinc-100">
                          Delete AI Model
                        </h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Are you sure you want to delete <span className="font-semibold text-zinc-200">&ldquo;{modelToDelete.name}&rdquo;</span>? This will permanently remove its stored API credentials.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-zinc-800">
                      <button
                        type="button"
                        onClick={() => setModelToDelete(null)}
                        disabled={deletingModel}
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingModel}
                        onClick={handleConfirmDeleteAiModel}
                        className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {deletingModel ? (
                          <>
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Deleting...</span>
                          </>
                        ) : (
                          <span>Delete Model</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          {/* =========================================================================
              VIEW: SYSTEM & AI MODEL HEALTH (1-HOUR TELEMETRY & PUSH NOTIFICATIONS)
          ========================================================================= */}
          {currentSection === 'health' && (
            <div className="space-y-8 max-w-5xl">
              {/* Header Title Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-zinc-800">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h1 className="text-xl font-semibold tracking-tight text-zinc-100">
                      System & AI Model Health
                    </h1>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded-full border flex items-center gap-1.5 ${
                        healthData?.overall_status === 'degraded'
                          ? 'bg-rose-950/60 text-rose-300 border-rose-800/80'
                          : 'bg-emerald-950/60 text-emerald-300 border-emerald-800/80'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          healthData?.overall_status === 'degraded'
                            ? 'bg-rose-400 animate-pulse'
                            : 'bg-emerald-400'
                        }`}
                      />
                      <span>
                        {healthData?.overall_status === 'degraded'
                          ? 'Degraded: Errors Detected'
                          : 'All Models Operational'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleSendTestPush}
                    disabled={testingPush}
                    className="h-8 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                    title="Send a sample push notification to verify permissions"
                  >
                    <IconBell className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{testingPush ? 'Sending...' : 'Test Push Alert'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunHealthCheckNow}
                    disabled={checkingAllModels}
                    className="h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
                  >
                    {checkingAllModels ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Checking Models...</span>
                      </>
                    ) : (
                      <>
                        <IconActivity className="w-3.5 h-3.5 text-indigo-200" />
                        <span>Run Health Check Now</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Push Notification Permission Request Banner */}
              {pushPermission === 'default' && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/70 via-zinc-900 to-indigo-950/70 border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0 mt-0.5">
                      <IconBell className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-zinc-100">
                        Enable Push Alerts
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Get notified if any AI model health check fails.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRequestPushPermission}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shrink-0 transition-colors cursor-pointer shadow-md"
                  >
                    Allow Push Notifications
                  </button>
                </div>
              )}

              {pushPermission === 'denied' && (
                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-900/60 flex items-start gap-3 text-xs text-amber-200">
                  <IconAlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-amber-300">Notifications Blocked:</span> Desktop push notifications are disabled in your browser preferences. To receive real-time failure alerts, open your browser site settings and allow notifications for this domain.
                  </div>
                </div>
              )}

              {pushPermission === 'granted' && (
                <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 flex items-center justify-between text-xs text-emerald-300">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Push Notifications Active: Authorized to deliver desktop alerts on AI model downtime.</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSendTestPush}
                    className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2 text-[11px] cursor-pointer"
                  >
                    Send Test Alert
                  </button>
                </div>
              )}

              {/* 4 Telemetry Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    System Status
                  </div>
                  <div className="text-base font-semibold text-zinc-100 flex items-center gap-2">
                    {loadingHealth && !healthData ? (
                      <span className="h-5 w-24 bg-zinc-800 animate-pulse rounded inline-block" />
                    ) : (
                      <>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            healthData?.overall_status === 'degraded' ? 'bg-rose-400' : 'bg-emerald-400'
                          }`}
                        />
                        <span>{healthData?.overall_status === 'degraded' ? 'Degraded' : 'Operational'}</span>
                      </>
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    {loadingHealth && !healthData ? (
                      <span className="h-3 w-28 bg-zinc-800/60 animate-pulse rounded inline-block mt-0.5" />
                    ) : healthData?.failing_count ? (
                      `${healthData.failing_count} model(s) failing`
                    ) : (
                      'All endpoints healthy'
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Monitored AI Models
                  </div>
                  <div className="text-base font-semibold text-zinc-100">
                    {loadingHealth && !healthData ? (
                      <span className="h-5 w-20 bg-zinc-800 animate-pulse rounded inline-block" />
                    ) : (
                      `${healthData?.total_models ?? aiModels.length} Configured`
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-500 flex items-center gap-2 font-mono">
                    {loadingHealth && !healthData ? (
                      <span className="h-3 w-28 bg-zinc-800/60 animate-pulse rounded inline-block mt-0.5" />
                    ) : (
                      <>
                        <span className="text-emerald-400">{healthData?.healthy_count ?? 0} passing</span>
                        <span>•</span>
                        <span className="text-rose-400">{healthData?.failing_count ?? 0} failing</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Automated Cron Check
                  </div>
                  <div className="text-base font-semibold text-zinc-100 font-mono">
                    Every 1 Hour
                  </div>
                  <div className="text-[11px] text-zinc-500 truncate">
                    {healthData?.last_check_time
                      ? `Last: ${new Date(healthData.last_check_time).toLocaleTimeString()}`
                      : 'Background timer active'}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    Push Alert Channel
                  </div>
                  <div className="text-base font-semibold text-zinc-100 flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        pushPermission === 'granted'
                          ? 'bg-emerald-400'
                          : pushPermission === 'denied'
                          ? 'bg-rose-400'
                          : 'bg-amber-400'
                      }`}
                    />
                    <span className="capitalize">{pushPermission}</span>
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    {pushPermission === 'granted'
                      ? 'Desktop notifications active'
                      : 'Permission requested'}
                  </div>
                </div>
              </div>

              {/* Per-Model Health Status List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                    <IconCpu className="w-4 h-4 text-indigo-400" />
                    <span>AI Model Endpoints Telemetry</span>
                  </h2>
                  <span className="text-xs font-mono text-zinc-500">
                    {healthData?.models.length || aiModels.length} models monitored
                  </span>
                </div>

                {loadingHealth && !healthData ? (
                  <div className="p-10 rounded-xl bg-zinc-950 border border-zinc-800/80 flex flex-col items-center justify-center space-y-3">
                    <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-mono text-zinc-400">Loading AI model endpoints & telemetry...</span>
                  </div>
                ) : (!healthData?.models || healthData.models.length === 0) && aiModels.length === 0 ? (
                  <div className="p-8 rounded-xl bg-zinc-950 border border-zinc-800/80 text-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto text-zinc-400">
                      <IconCpu className="w-5 h-5" />
                    </div>
                    <div className="text-sm font-medium text-zinc-300">No AI Models Configured Yet</div>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                      Add your AI models with API keys to start automated 1-hour health monitoring and downtime notifications.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCurrentSection('models')}
                      className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      Configure AI Models →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(healthData?.models || aiModels.map(m => ({ ...m, health: { status: 'untested', latency_ms: null, error_message: null, check_type: null, last_checked: null } }))).map((m: any) => {
                      const isFailing = m.health?.status === 'error';
                      const isHealthy = m.health?.status === 'healthy';
                      const isTesting = checkingModelId === m.id;

                      return (
                        <div
                          key={m.id}
                          className={`p-4 rounded-xl bg-zinc-900/50 border transition-all ${
                            isFailing
                              ? 'border-rose-800/70 bg-rose-950/10'
                              : isHealthy
                              ? 'border-zinc-800/80 hover:border-zinc-700/80'
                              : 'border-zinc-800/80'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-zinc-100">{m.name}</span>
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700/60 uppercase">
                                  {m.provider}
                                </span>
                                <span
                                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border flex items-center gap-1.5 ${
                                    isHealthy
                                      ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800/70'
                                      : isFailing
                                      ? 'bg-rose-950/60 text-rose-300 border-rose-800/70'
                                      : 'bg-zinc-800 text-zinc-400 border-zinc-700/60'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      isHealthy
                                        ? 'bg-emerald-400'
                                        : isFailing
                                        ? 'bg-rose-400 animate-pulse'
                                        : 'bg-zinc-500'
                                    }`}
                                  />
                                  <span className="capitalize">{m.health?.status || 'untested'}</span>
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 font-mono">
                                {m.health?.latency_ms !== null && m.health?.latency_ms !== undefined && (
                                  <span>Latency: <span className={isHealthy ? 'text-emerald-400' : 'text-zinc-300'}>{m.health.latency_ms}ms</span></span>
                                )}
                                <span>
                                  Last Checked:{' '}
                                  <span className="text-zinc-300">
                                    {m.health?.last_checked
                                      ? new Date(m.health.last_checked).toLocaleTimeString()
                                      : 'Pending 1-hour ping'}
                                  </span>
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleCheckSingleModel(m.id)}
                                disabled={isTesting}
                                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                              >
                                {isTesting ? (
                                  <>
                                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    <span>Pinging...</span>
                                  </>
                                ) : (
                                  <>
                                    <IconActivity className="w-3.5 h-3.5 text-zinc-400" />
                                    <span>Check Now</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Failure diagnostic banner */}
                          {isFailing && m.health?.error_message && (
                            <div className="mt-3 p-3 rounded-lg bg-rose-950/40 border border-rose-900/60 flex items-start gap-2.5 text-xs text-rose-300">
                              <IconAlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                              <div className="space-y-0.5">
                                <div className="font-semibold text-rose-200">Failure Detected:</div>
                                <div className="font-mono text-[11px] text-rose-300/90 break-words">
                                  {m.health.error_message}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Health Incident History & Push Notification Logs */}
              <div className="space-y-4 pt-4 border-t border-zinc-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                      <IconBell className="w-4 h-4 text-indigo-400" />
                      <span>Alert & Incident Log Feed</span>
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      History of hourly checks and push notifications dispatched for your account.
                    </p>
                  </div>

                  {notificationsList.some((n) => !n.is_read) && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      disabled={markingRead}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {markingRead ? 'Updating...' : 'Mark All as Read'}
                    </button>
                  )}
                </div>

                {notificationsList.length === 0 ? (
                  <div className="p-6 rounded-xl bg-zinc-950 border border-zinc-800/80 text-center text-xs text-zinc-500">
                    No incident alerts logged. Your AI models are healthy and responding normally.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                    {notificationsList.map((notif) => {
                      const isCritical = notif.severity === 'critical';
                      const isWarning = notif.severity === 'warning';

                      return (
                        <div
                          key={notif.id}
                          className={`p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                            notif.is_read
                              ? 'bg-zinc-950/40 border-zinc-800/60 opacity-80'
                              : isCritical
                              ? 'bg-rose-950/20 border-rose-800/60'
                              : isWarning
                              ? 'bg-amber-950/20 border-amber-800/60'
                              : 'bg-zinc-900/60 border-zinc-800'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                isCritical
                                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                                  : isWarning
                                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                  : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                              }`}
                            >
                              {isCritical ? (
                                <IconAlertTriangle className="w-3.5 h-3.5" />
                              ) : (
                                <IconBell className="w-3.5 h-3.5" />
                              )}
                            </div>
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-zinc-200">
                                  {notif.title}
                                </span>
                                <span
                                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded uppercase ${
                                    isCritical
                                      ? 'bg-rose-900/60 text-rose-300'
                                      : isWarning
                                      ? 'bg-amber-900/60 text-amber-300'
                                      : 'bg-zinc-800 text-zinc-400'
                                  }`}
                                >
                                  {notif.severity}
                                </span>
                                {!notif.is_read && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                )}
                              </div>
                              <p className="text-xs text-zinc-400 leading-relaxed">
                                {notif.message}
                              </p>
                              <div className="text-[10px] font-mono text-zinc-500 pt-0.5">
                                {new Date(notif.created_at).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
          {/* =========================================================================
              VIEW 6: BILLING, PLANS & INVOICES (STRIPE INTEGRATION)
          ========================================================================= */}
          {currentSection === 'billing' && (
            <div className="space-y-8 max-w-5xl">
              {/* Alert Feedback */}
              {billingFeedback && (
                <div
                  className={`p-4 rounded-xl text-xs font-mono flex items-center justify-between shadow-lg ${
                    billingFeedback.error
                      ? 'bg-rose-950/50 border border-rose-900/80 text-rose-300'
                      : 'bg-emerald-950/50 border border-emerald-900/80 text-emerald-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{billingFeedback.text}</span>
                  </div>
                  <button onClick={() => setBillingFeedback(null)} className="hover:text-white cursor-pointer ml-4">
                    ✕
                  </button>
                </div>
              )}

              {/* Header Title Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-zinc-800/80">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h1 className="text-lg font-semibold tracking-tight text-zinc-100">
                      Billing, Plans & Invoices
                    </h1>
                    {!isBillingLoaded ? (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700/60 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        Checking Status...
                      </span>
                    ) : isPaid ? (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-800/80 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Active Subscription ({billingStatus?.subscription?.plan_name || 'Paid Plan'})
                      </span>
                    ) : isTrialActive ? (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-700/80 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        7-Day Free Trial ({trialCountdown.days}d {String(trialCountdown.hours).padStart(2, '0')}h {String(trialCountdown.minutes).padStart(2, '0')}m Remaining)
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-950/60 text-rose-400 border border-rose-800/80 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        Trial Expired — Features Locked
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Manage your subscription plan, view payment due dates, and track historical Stripe invoices.
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => handleAdjustTrial('reset')}
                    disabled={checkoutLoading === 'trial_reset'}
                    className="px-2.5 py-1.5 rounded-lg border border-indigo-800/80 bg-indigo-950/30 hover:bg-indigo-900/40 text-indigo-300 text-xs font-mono transition-colors cursor-pointer"
                    title="Reset 7-day trial to test active state"
                  >
                    {checkoutLoading === 'trial_reset' ? 'Updating...' : '⚡ Test Trial (7 Days)'}
                  </button>
                  <button
                    onClick={() => handleAdjustTrial('expire')}
                    disabled={checkoutLoading === 'trial_expire'}
                    className="px-2.5 py-1.5 rounded-lg border border-amber-800/80 bg-amber-950/30 hover:bg-amber-900/40 text-amber-300 text-xs font-mono transition-colors cursor-pointer"
                    title="Simulate Day 8 to test expired locked state"
                  >
                    {checkoutLoading === 'trial_expire' ? 'Updating...' : '⚡ Test Trial (Expired)'}
                  </button>
                  <button
                    onClick={() => { if (token) loadBillingData(token); }}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <IconRefresh className="w-3.5 h-3.5" />
                    <span>Refresh Status</span>
                  </button>

                  {billingStatus?.subscription?.stripe_customer_id && (
                    <button
                      onClick={handleOpenCustomerPortal}
                      disabled={checkoutLoading === 'portal'}
                      className="px-3 py-1.5 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-zinc-200 text-xs font-medium transition-colors cursor-pointer"
                    >
                      {checkoutLoading === 'portal' ? 'Opening...' : 'Stripe Customer Portal ↗'}
                    </button>
                  )}
                </div>
              </div>

              {/* Status & Payment Due Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Card 1: Current Plan */}
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Current Plan</span>
                  <div className="text-lg font-bold text-zinc-100 truncate">
                    {!isBillingLoaded ? (
                      <span className="text-zinc-500 animate-pulse">Checking Plan...</span>
                    ) : isPaid ? (
                      billingStatus?.subscription?.plan_name || 'Active Paid Plan'
                    ) : isTrialActive ? (
                      '7-Day Free Trial'
                    ) : (
                      'Trial Expired (Unpaid)'
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400">
                    {!isBillingLoaded ? (
                      'Syncing with database...'
                    ) : isPaid ? (
                      `$${((billingStatus?.subscription?.amount || 0) / 100).toFixed(2)} / ${billingStatus?.subscription?.interval || 'month'}`
                    ) : isTrialActive ? (
                      '$0.00 (1-Week Free Trial)'
                    ) : (
                      '$0.00 / month (locked)'
                    )}
                  </div>
                </div>

                {/* Card 2: Next Payment Due */}
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    {!isBillingLoaded ? 'Trial Countdown' : isPaid ? 'Payment Due / Renewal' : 'Trial Countdown'}
                  </span>
                  <div className="text-base font-semibold text-zinc-100 truncate font-mono">
                    {!isBillingLoaded ? (
                      <span className="text-zinc-500 animate-pulse">Calculating...</span>
                    ) : isPaid && billingStatus?.subscription?.current_period_end ? (
                      new Date(billingStatus.subscription.current_period_end).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    ) : isTrialActive ? (
                      `${trialCountdown.days}d ${String(trialCountdown.hours).padStart(2, '0')}h ${String(trialCountdown.minutes).padStart(2, '0')}m left`
                    ) : (
                      'Immediate'
                    )}
                  </div>
                  <div className="text-[11px] font-mono">
                    {!isBillingLoaded ? (
                      <span className="text-zinc-500">Retrieving countdown...</span>
                    ) : isPastDue ? (
                      <span className="text-rose-400">⚠️ Payment overdue</span>
                    ) : isPaid ? (
                      <span className="text-emerald-400">Auto-renews via Stripe</span>
                    ) : isTrialActive ? (
                      <span className="text-indigo-300">
                        Ends {trialEndsAt ? new Date(trialEndsAt).toLocaleDateString([], { month: 'short', day: 'numeric' }) : 'in 7 days'}
                      </span>
                    ) : (
                      <span className="text-rose-400">Trial ended • Pay below</span>
                    )}
                  </div>
                </div>

                {/* Card 3: Unipile & Chatbot Status */}
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Automation Gating</span>
                  <div className="text-base font-semibold text-zinc-100 truncate flex items-center gap-2">
                    {!isBillingLoaded ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-zinc-500 animate-pulse" />
                        <span className="text-zinc-400">Loading...</span>
                      </>
                    ) : (
                      <>
                        <span className={`w-2 h-2 rounded-full ${hasActiveSubscription ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                        <span>{isPaid ? 'Unlocked (Paid Plan)' : isTrialActive ? 'Unlocked (7-Day Trial)' : 'Locked (Trial Expired)'}</span>
                      </>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400">
                    {!isBillingLoaded ? 'Checking access...' : hasActiveSubscription ? 'Unipile + Chatbot active' : 'Chatbot & email stopped'}
                  </div>
                </div>

                {/* Card 4: Stripe Gateway */}
                <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">Payment Processor</span>
                  <div className="text-base font-semibold text-zinc-100 truncate flex items-center gap-1.5">
                    <span>Stripe Checkout</span>
                  </div>
                  <div className="text-[11px] font-mono text-emerald-400">
                    256-bit SSL Encrypted
                  </div>
                </div>
              </div>

              {/* Plans Selection Section */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-semibold tracking-tight text-zinc-100">
                    Select a Plan to Unlock Automated Email & Chatbots
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Choose the plan that fits your volume. You can pay via Stripe hosted checkout or use test activation.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {(billingStatus?.plans && billingStatus.plans.length > 0
                    ? billingStatus.plans
                    : [
                        {
                          id: 'starter',
                          name: 'Starter Plan',
                          price: 19,
                          amount: 1900,
                          interval: 'month',
                          description: 'For solo founders launching their first automated customer chatbot.',
                          features: [
                            '1 Company profile',
                            'Up to 10 PDF Documents in Pinecone',
                            'Website Chatbot 1-Line Embed Script',
                            'Dedicated Unipile Webhook Listener',
                            'Basic Inbound Email Ingest',
                            'Standard Gemini 1.5 Flash Model',
                          ],
                          popular: false,
                        },
                        {
                          id: 'pro',
                          name: 'Pro Automation',
                          price: 49,
                          amount: 4900,
                          interval: 'month',
                          description: 'For growing teams requiring robust email automation and multi-company chatbots.',
                          features: [
                            'Unlimited Company Profiles',
                            'Unlimited Knowledge Base Storage',
                            'Custom Multi-Tenant Chatbot API Keys',
                            'AI Email Auto-Responder with Rule Engine',
                            'Live Unipile API Synchronization & Viewer',
                            'High-Speed Gemini 3.1 Flash Lite Inference',
                            'Priority Email Support',
                          ],
                          popular: true,
                        },
                        {
                          id: 'enterprise',
                          name: 'Enterprise Scale',
                          price: 99,
                          amount: 9900,
                          interval: 'month',
                          description: 'High throughput, guaranteed SLAs, and dedicated webhook processing pipelines.',
                          features: [
                            'Everything in Pro, without usage caps',
                            'Dedicated Webhook Concurrency & Retries',
                            'Multi-Model Fallbacks & Custom Timeout Logic',
                            '99.9% Uptime SLA Guarantee',
                            'Custom Knowledge Base Partitioning',
                            '24/7 Dedicated Support',
                          ],
                          popular: false,
                        },
                      ]
                  ).map((plan: any) => {
                    const isCurrentPlan = isPaid && billingStatus?.subscription?.plan_id === plan.id;
                    return (
                      <div
                        key={plan.id}
                        className={`p-6 rounded-2xl flex flex-col justify-between transition-all relative ${
                          plan.popular
                            ? 'bg-zinc-900 border-2 border-indigo-500/80 shadow-2xl shadow-indigo-500/10'
                            : 'bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700'
                        }`}
                      >
                        {plan.popular && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-indigo-600 text-[10px] font-mono uppercase tracking-wider text-white font-semibold">
                            Most Popular
                          </div>
                        )}

                        <div className="space-y-4">
                          <div>
                            <div className="flex items-center justify-between">
                              <h3 className="text-base font-bold text-zinc-100">{plan.name}</h3>
                              {isCurrentPlan && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/80">
                                  Current Plan
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{plan.description}</p>
                          </div>

                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-extrabold text-white">${plan.price}</span>
                            <span className="text-xs font-mono text-zinc-400">/ {plan.interval}</span>
                          </div>

                          <div className="border-t border-zinc-800/80 pt-4 space-y-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                              What&apos;s Included:
                            </span>
                            <ul className="space-y-2 text-xs text-zinc-300">
                              {plan.features.map((feature: string, idx: number) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <IconCheck className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                                  <span className="leading-snug">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-6">
                          <button
                            type="button"
                            onClick={() => handleSubscribePlan(plan.id)}
                            disabled={checkoutLoading === plan.id}
                            className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                              plan.popular
                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25'
                                : 'bg-zinc-100 hover:bg-white text-zinc-950'
                            }`}
                          >
                            <IconCreditCard className="w-4 h-4" />
                            <span>
                              {checkoutLoading === plan.id
                                ? 'Redirecting to Stripe...'
                                : isCurrentPlan
                                ? 'Renew Plan with Stripe'
                                : `Pay $${plan.price} with Stripe`}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Past Payments & Invoices Table */}
              <div className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden space-y-0">
                <div className="p-4 sm:p-5 border-b border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">
                      Payment History & Invoices
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      All historical Stripe transactions, invoices, and payment receipts.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {paymentHistory.length > 0 && (
                      <button
                        onClick={handleClearPayments}
                        className="px-2.5 py-1 rounded text-[11px] font-mono text-rose-400 hover:text-rose-200 bg-rose-950/40 hover:bg-rose-950/80 border border-rose-900/60 transition-colors cursor-pointer"
                        title="Delete all payments and empty table"
                      >
                        Empty Table
                      </button>
                    )}
                    <span className="text-xs font-mono text-zinc-500">
                      {paymentHistory.length} transaction{paymentHistory.length === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>

                {paymentHistory.length === 0 ? (
                  <div className="p-10 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 text-zinc-400 mx-auto flex items-center justify-center">
                      <IconCreditCard className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-medium text-zinc-300">No Payment History Yet</div>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                      You are currently on the 7-day free trial ($0.00 charged). Whenever you subscribe to a paid plan via Stripe Checkout, the verified transaction receipt and PDF invoice will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead className="bg-zinc-950/60 text-zinc-400 border-b border-zinc-800 uppercase text-[10px]">
                        <tr>
                          <th className="py-3 px-4">Invoice / ID</th>
                          <th className="py-3 px-4">Plan</th>
                          <th className="py-3 px-4">Amount</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Date</th>
                          <th className="py-3 px-4 text-right">Receipt</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/80 text-zinc-300">
                        {paymentHistory.map((pmt) => (
                          <tr key={pmt.id} className="hover:bg-zinc-800/30 transition-colors">
                            <td className="py-3 px-4 font-mono text-[11px] text-zinc-400 truncate max-w-[150px]">
                              {pmt.stripe_invoice_id || pmt.stripe_payment_intent_id || pmt.id}
                            </td>
                            <td className="py-3 px-4 font-sans font-medium text-zinc-200">
                              {pmt.plan_name || 'Automation Plan'}
                            </td>
                            <td className="py-3 px-4 font-semibold text-zinc-100">
                              ${((pmt.amount || 0) / 100).toFixed(2)} {pmt.currency.toUpperCase()}
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded border ${
                                  pmt.status === 'paid'
                                    ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60'
                                    : pmt.status === 'failed'
                                    ? 'bg-rose-950/60 text-rose-400 border-rose-800/60'
                                    : 'bg-zinc-800 text-zinc-400 border-zinc-700/60'
                                }`}
                              >
                                {pmt.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-zinc-400 text-[11px]">
                              {pmt.paid_at
                                ? new Date(pmt.paid_at).toLocaleString([], {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })
                                : new Date(pmt.created_at).toLocaleDateString()}
                            </td>
                            <td className="py-3 px-4 text-right">
                              {pmt.receipt_url || pmt.invoice_pdf ? (
                                <a
                                  href={pmt.receipt_url || pmt.invoice_pdf}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-indigo-400 hover:text-indigo-300 underline font-sans text-xs inline-flex items-center gap-1"
                                >
                                  <span>View</span>
                                  <span className="text-[10px]">↗</span>
                                </a>
                              ) : (
                                <span className="text-zinc-600 text-[11px]">System Record</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW: OWNER AI CRON JOBS & SCHEDULER
             ========================================================================= */}
          {currentSection === 'cron-jobs' && currentCompanyRole === 'owner' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-lg font-semibold text-zinc-100">Cron Jobs & AI Scheduler</h1>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/70">
                      OWNER ONLY
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-800/70">
                      AI ENABLED
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    Schedule automated emails, member reminders, and AI-generated workspace reports for {company?.name || 'your company'}.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => loadCronJobsData()}
                    disabled={loadingCronJobs}
                    className="px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <IconRefresh className={`w-3.5 h-3.5 ${loadingCronJobs ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openCreateCronModal()}
                    className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>Schedule Cron Job</span>
                  </button>
                </div>
              </div>

              {/* Quick Start Presets */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => openCreateCronModal('daily_report')}
                  className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-indigo-500/50 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
                      Daily AI Inbox Report
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-800/60">
                      0 9 * * *
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1.5">
                    AI summarizes open mails, SLA risks, and priorities and emails you every morning.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => openCreateCronModal('member_message')}
                  className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-indigo-500/50 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
                      Scheduled Member Message
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60">
                      Weekdays 10AM
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1.5">
                    Send an AI-crafted check-in email or notification to any team member on a schedule.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => openCreateCronModal('weekly_summary')}
                  className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-indigo-500/50 text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
                      Weekly Executive Digest
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                      0 9 * * 1
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1.5">
                    Every Monday, get an AI rollup of campaigns, teams, and inbox throughput.
                  </p>
                </button>
              </div>

              {/* Cron Jobs List */}
              {loadingCronJobs ? (
                <div className="p-12 text-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading scheduled cron jobs...
                </div>
              ) : cronJobs.length === 0 ? (
                <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-4 max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
                    <IconActivity className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-200">No Cron Jobs Scheduled Yet</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                      Schedule your first AI-powered cron job to email reports to yourself, send scheduled messages to team members, or trigger workspace notifications.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openCreateCronModal('daily_report')}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                    <span>Create Your First AI Cron Job</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cronJobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 transition-all space-y-3"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-zinc-100 text-sm">{job.name}</span>
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                job.status === 'active'
                                  ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/70'
                                  : job.status === 'completed'
                                  ? 'bg-sky-950/60 text-sky-300 border-sky-800/70'
                                  : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                              }`}
                            >
                              {job.status === 'active' ? '● Active' : job.status === 'completed' ? '✓ Completed' : '○ Paused'}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleToggleCronJobAi(job)}
                              title="Click to toggle AI for this cron job"
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-colors cursor-pointer ${
                                job.ai_enabled
                                  ? 'bg-indigo-950/70 text-indigo-300 border-indigo-700/70 hover:bg-indigo-900/70'
                                  : 'bg-zinc-950 text-zinc-500 border-zinc-800 hover:text-zinc-300'
                              }`}
                            >
                              {job.ai_enabled ? `🤖 AI Enabled (${job.ai_model_name || 'Auto'})` : '🤖 AI Off'}
                            </button>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300">
                              {job.action_type === 'email_report'
                                ? '📊 Email Report'
                                : job.action_type === 'email_message'
                                ? '✉️ Email User'
                                : '🔔 In-App Notification'}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-amber-300">
                              {job.schedule_type === 'cron'
                                ? `cron: ${job.cron_expression}`
                                : job.schedule_type === 'interval'
                                ? `every ${job.interval_minutes}m`
                                : `once: ${job.run_at ? new Date(job.run_at).toLocaleString() : 'N/A'}`}
                            </span>
                          </div>
                          {job.description && <p className="text-xs text-zinc-400">{job.description}</p>}
                        </div>

                        <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                          <button
                            type="button"
                            onClick={() => handleRunCronJobNow(job)}
                            disabled={runningCronJobId === job.id}
                            className="px-2.5 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-medium transition-colors cursor-pointer"
                          >
                            {runningCronJobId === job.id ? 'Running...' : '▶ Run Now'}
                          </button>
                          {job.status !== 'completed' && (
                            <button
                              type="button"
                              onClick={() => handleToggleCronJobStatus(job)}
                              className="px-2.5 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs transition-colors cursor-pointer"
                            >
                              {job.status === 'active' ? 'Pause' : 'Resume'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleViewCronLogs(job)}
                            className="px-2.5 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs transition-colors cursor-pointer"
                          >
                            Logs ({job.run_count || 0})
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditCronModal(job)}
                            className="px-2.5 py-1.5 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setCronJobToDelete(job)}
                            className="px-2.5 py-1.5 rounded-md border border-rose-900/60 bg-rose-950/30 hover:bg-rose-950/60 text-rose-300 text-xs transition-colors cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-zinc-800/70 text-[11px] font-mono">
                        <div>
                          <span className="text-zinc-500 block uppercase text-[10px]">Target Recipient</span>
                          <span className="text-zinc-200 truncate block">
                            {job.target_type === 'owner'
                              ? `Owner (${job.target_email || user?.email})`
                              : job.target_name || job.target_email || 'Member'}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block uppercase text-[10px]">Data Scope</span>
                          <span className="text-zinc-300 uppercase">{job.data_scope}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block uppercase text-[10px]">Next Run</span>
                          <span className="text-zinc-300">
                            {job.next_run_at ? new Date(job.next_run_at).toLocaleString() : '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-500 block uppercase text-[10px]">Last Run</span>
                          <span className={job.last_status === 'failed' ? 'text-rose-400' : 'text-zinc-300'}>
                            {job.last_run_at
                              ? `${new Date(job.last_run_at).toLocaleString()} (${job.last_status || 'ok'})`
                              : 'Never'}
                          </span>
                        </div>
                      </div>

                      {job.last_error && (
                        <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-900/70 text-xs font-mono text-rose-300">
                          Last Error: {job.last_error}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Create / Edit Cron Job Modal */}
              {showCronJobModal && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
                  <div className="w-full max-w-2xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-6 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          {editingCronJob ? 'Edit Cron Job' : 'Schedule New AI Cron Job'}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Configure automated reports, scheduled user messages, and AI prompt generation.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowCronJobModal(false)}
                        className="text-zinc-400 hover:text-zinc-100 text-sm px-2 py-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveCronJob} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Job Name *</label>
                          <input
                            type="text"
                            required
                            value={cronJobForm.name}
                            onChange={(e) => setCronJobForm({ ...cronJobForm, name: e.target.value })}
                            placeholder="e.g. Daily AI Operations Report"
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Action Type *</label>
                          <select
                            value={cronJobForm.action_type}
                            onChange={(e) => setCronJobForm({ ...cronJobForm, action_type: e.target.value as any })}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          >
                            <option value="email_report">Email Data / Report (via Unipile)</option>
                            <option value="email_message">Send Scheduled Email to User</option>
                            <option value="user_notification">Send In-App / Push Notification</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Recipient Type</label>
                          <select
                            value={cronJobForm.target_type}
                            onChange={(e) => {
                              const nextType = e.target.value as 'owner' | 'member' | 'custom_email';
                              setCronJobForm({
                                ...cronJobForm,
                                target_type: nextType,
                                target_email: nextType === 'owner' ? (user?.email || '') : cronJobForm.target_email,
                                target_name: nextType === 'owner' ? (user?.name || 'Owner') : cronJobForm.target_name,
                              });
                            }}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          >
                            <option value="owner">Owner (Myself)</option>
                            <option value="member">Company Member</option>
                            <option value="custom_email">Custom Email Address</option>
                          </select>
                        </div>

                        {cronJobForm.target_type === 'member' ? (
                          <div className="sm:col-span-2">
                            <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Select Member</label>
                            <select
                              value={cronJobForm.target_user_id}
                              onChange={(e) => {
                                const m = companyMembers.find((mem) => mem.id === e.target.value);
                                setCronJobForm({
                                  ...cronJobForm,
                                  target_user_id: e.target.value,
                                  target_email: m?.email || '',
                                  target_name: m?.name || '',
                                });
                              }}
                              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            >
                              <option value="">-- Choose a member --</option>
                              {companyMembers.map((m) => (
                                <option key={m.id} value={m.id}>
                                  {m.name} ({m.email}) - {m.role}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="sm:col-span-2">
                            <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                              {cronJobForm.target_type === 'owner' ? 'Owner Email' : 'Recipient Email *'}
                            </label>
                            <input
                              type="email"
                              required={cronJobForm.target_type === 'custom_email'}
                              value={cronJobForm.target_email}
                              onChange={(e) => setCronJobForm({ ...cronJobForm, target_email: e.target.value })}
                              placeholder="recipient@company.com"
                              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            />
                          </div>
                        )}
                      </div>

                      {cronJobForm.action_type !== 'user_notification' && (
                        <div>
                          <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                            Send From (Connected Email)
                          </label>
                          <select
                            value={cronJobForm.connected_email_id}
                            onChange={(e) => setCronJobForm({ ...cronJobForm, connected_email_id: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                          >
                            <option value="">Auto-select first active Connected Email</option>
                            {connectedEmails.map((ce) => (
                              <option key={ce.id} value={ce.id}>
                                {ce.label ? `${ce.label} — ` : ''}{ce.email_address}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Schedule Settings */}
                      <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Schedule Type</label>
                            <select
                              value={cronJobForm.schedule_type}
                              onChange={(e) => setCronJobForm({ ...cronJobForm, schedule_type: e.target.value as any })}
                              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            >
                              <option value="cron">Cron Expression (UTC)</option>
                              <option value="interval">Every N Minutes</option>
                              <option value="once">One-Time Date/Time</option>
                            </select>
                          </div>

                          {cronJobForm.schedule_type === 'cron' && (
                            <div className="sm:col-span-2">
                              <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                                Cron Expression (min hr dom mon dow)
                              </label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  required
                                  value={cronJobForm.cron_expression}
                                  onChange={(e) => setCronJobForm({ ...cronJobForm, cron_expression: e.target.value })}
                                  placeholder="0 9 * * *"
                                  className="flex-1 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 font-mono focus:border-indigo-500 focus:outline-none"
                                />
                                <select
                                  value=""
                                  onChange={(e) => {
                                    if (e.target.value) setCronJobForm({ ...cronJobForm, cron_expression: e.target.value });
                                  }}
                                  className="px-2.5 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs focus:outline-none"
                                >
                                  <option value="">Presets...</option>
                                  <option value="*/15 * * * *">Every 15 mins</option>
                                  <option value="0 * * * *">Hourly</option>
                                  <option value="0 9 * * *">Daily 09:00 UTC</option>
                                  <option value="0 9 * * 1-5">Weekdays 09:00 UTC</option>
                                  <option value="0 9 * * 1">Weekly Mon 09:00 UTC</option>
                                </select>
                              </div>
                            </div>
                          )}

                          {cronJobForm.schedule_type === 'interval' && (
                            <div className="sm:col-span-2">
                              <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Run Every (Minutes)</label>
                              <input
                                type="number"
                                min={1}
                                required
                                value={cronJobForm.interval_minutes}
                                onChange={(e) => setCronJobForm({ ...cronJobForm, interval_minutes: Number(e.target.value) })}
                                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                              />
                            </div>
                          )}

                          {cronJobForm.schedule_type === 'once' && (
                            <div className="sm:col-span-2">
                              <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Run At (Date & Time)</label>
                              <input
                                type="datetime-local"
                                required
                                value={cronJobForm.run_at}
                                onChange={(e) => setCronJobForm({ ...cronJobForm, run_at: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                              />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Data Scope & AI Integration */}
                      <div className="p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-900/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold text-indigo-200">🤖 Cron Job AI Integration</span>
                            <p className="text-[11px] text-zinc-400">
                              Let AI analyze live workspace data and compose the report or message automatically.
                            </p>
                          </div>
                          <label className="inline-flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={cronJobForm.ai_enabled}
                              onChange={(e) => setCronJobForm({ ...cronJobForm, ai_enabled: e.target.checked })}
                              className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                            />
                            <span className="text-xs font-mono text-indigo-300">
                              {cronJobForm.ai_enabled ? 'AI ENABLED' : 'AI OFF'}
                            </span>
                          </label>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Workspace Data Included</label>
                            <select
                              value={cronJobForm.data_scope}
                              onChange={(e) => setCronJobForm({ ...cronJobForm, data_scope: e.target.value as any })}
                              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            >
                              <option value="all">All Workspace Data (Inbox + Campaigns + Teams)</option>
                              <option value="inbox">Team Inbox & Open Threads Only</option>
                              <option value="campaigns">Email Campaigns Stats Only</option>
                              <option value="teams">Teams & Members Summary</option>
                              <option value="none">No Data Snapshot (Message Only)</option>
                            </select>
                          </div>

                          {cronJobForm.ai_enabled && (
                            <div>
                              <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">AI Model</label>
                              <select
                                value={cronJobForm.ai_model_id}
                                onChange={(e) => setCronJobForm({ ...cronJobForm, ai_model_id: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                              >
                                <option value="">Auto (First Active Model / Gemini)</option>
                                {aiModels.map((m) => (
                                  <option key={m.id} value={m.id}>
                                    {m.name} ({m.provider}/{m.model_name})
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </div>

                        {cronJobForm.ai_enabled && (
                          <div>
                            <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">AI Prompt / Instructions</label>
                            <textarea
                              rows={3}
                              value={cronJobForm.ai_prompt}
                              onChange={(e) => setCronJobForm({ ...cronJobForm, ai_prompt: e.target.value })}
                              placeholder="e.g. Summarize unanswered emails, highlight urgent customer requests, and suggest next steps..."
                              className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                            />
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Subject / Notification Title</label>
                        <input
                          type="text"
                          value={cronJobForm.subject}
                          onChange={(e) => setCronJobForm({ ...cronJobForm, subject: e.target.value })}
                          placeholder="e.g. Daily Workspace Summary"
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">
                          Message Template / Additional Context
                        </label>
                        <textarea
                          rows={2}
                          value={cronJobForm.message_template}
                          onChange={(e) => setCronJobForm({ ...cronJobForm, message_template: e.target.value })}
                          placeholder="Optional static text or extra context for AI..."
                          className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 focus:border-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-800">
                        <button
                          type="button"
                          onClick={() => setShowCronJobModal(false)}
                          className="px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingCronJob}
                          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-medium cursor-pointer"
                        >
                          {savingCronJob ? 'Saving...' : editingCronJob ? 'Update Cron Job' : 'Schedule Cron Job'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Execution Logs Modal */}
              {showCronLogsModal && selectedCronJobForLogs && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="w-full max-w-2xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h2 className="text-base font-semibold text-zinc-100">
                          Execution Logs — {selectedCronJobForLogs.name}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">Recent scheduled and manual executions</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowCronLogsModal(false)}
                        className="text-zinc-400 hover:text-zinc-100 text-sm px-2 py-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>

                    {loadingCronJobLogs ? (
                      <div className="p-8 text-center text-xs font-mono text-zinc-500 animate-pulse">Loading logs...</div>
                    ) : cronJobLogs.length === 0 ? (
                      <div className="p-8 text-center text-xs text-zinc-400">No executions recorded yet. Click &ldquo;Run Now&rdquo; to test this job.</div>
                    ) : (
                      <div className="space-y-3">
                        {cronJobLogs.map((log) => (
                          <div key={log.id} className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-2 text-xs">
                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                    log.status === 'success'
                                      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/70'
                                      : 'bg-rose-950/60 text-rose-400 border-rose-800/70'
                                  }`}
                                >
                                  {log.status.toUpperCase()}
                                </span>
                                {log.ai_used && (
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-800/60">
                                    🤖 {log.ai_model_used || 'AI'}
                                  </span>
                                )}
                                <span className="text-zinc-400 font-mono text-[11px]">→ {log.recipient || 'Owner'}</span>
                              </div>
                              <span className="text-[10px] font-mono text-zinc-500">
                                {new Date(log.executed_at).toLocaleString()} {log.duration_ms ? `(${log.duration_ms}ms)` : ''}
                              </span>
                            </div>
                            {log.error_message && (
                              <div className="p-2 rounded bg-rose-950/40 border border-rose-900/60 text-rose-300 font-mono text-[11px]">
                                {log.error_message}
                              </div>
                            )}
                            {log.output_preview && (
                              <pre className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 text-[11px] whitespace-pre-wrap font-sans max-h-48 overflow-y-auto">
                                {log.output_preview}
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Delete Confirmation Modal */}
              {cronJobToDelete && (
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="w-full max-w-md rounded-2xl bg-zinc-950 border border-zinc-800 p-6 space-y-4">
                    <h3 className="text-sm font-semibold text-zinc-100">Delete Cron Job?</h3>
                    <p className="text-xs text-zinc-400">
                      Are you sure you want to delete <strong className="text-zinc-200">{cronJobToDelete.name}</strong>? This will stop all future scheduled runs.
                    </p>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setCronJobToDelete(null)}
                        className="px-3.5 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteCronJob}
                        disabled={deletingCronJob}
                        className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-medium cursor-pointer"
                      >
                        {deletingCronJob ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: OWNER-ONLY WEBHOOK DELIVERY MONITOR & ACTIVITY AUDIT LOG
             ========================================================================= */}
          {currentSection === 'audit-logs' && currentCompanyRole === 'owner' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800/80">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h1 className="text-lg font-semibold text-zinc-100">Webhook Delivery Monitor &amp; Activity Audit Log</h1>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-950/60 text-indigo-300 border border-indigo-800/70">
                      OWNER ONLY
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    Inspect incoming Unipile webhooks, AI classification &amp; reply executions, and team member actions with one-click retry for failed deliveries.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => loadAuditLogsData()}
                  disabled={loadingAuditLogs}
                  className="px-3 py-2 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <IconRefresh className={`w-3.5 h-3.5 ${loadingAuditLogs ? 'animate-spin' : ''}`} />
                  <span>Refresh Logs</span>
                </button>
              </div>

              {/* Filters Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap text-xs">
                  {(
                    [
                      { id: 'all', label: 'All Events' },
                      { id: 'webhook', label: 'Unipile Webhooks' },
                      { id: 'ai_execution', label: 'AI Executions' },
                      { id: 'team_action', label: 'Team Actions' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setAuditCategoryFilter(cat.id);
                        loadAuditLogsData(company?.id, token || undefined, { category: cat.id });
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        auditCategoryFilter === cat.id
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={auditStatusFilter}
                    onChange={(e) => {
                      const next = e.target.value as any;
                      setAuditStatusFilter(next);
                      loadAuditLogsData(company?.id, token || undefined, { status: next });
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="success">Success</option>
                    <option value="failed">Failed</option>
                    <option value="ignored">Ignored</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Search logs..."
                    value={auditSearchQuery}
                    onChange={(e) => setAuditSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') loadAuditLogsData();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Logs List */}
              {loadingAuditLogs ? (
                <div className="p-12 text-center text-xs font-mono text-zinc-500 animate-pulse">
                  Loading webhook &amp; activity audit logs...
                </div>
              ) : auditLogs.length === 0 ? (
                <div className="p-10 rounded-2xl bg-zinc-900/30 border border-dashed border-zinc-800 text-center space-y-2 max-w-xl mx-auto">
                  <h3 className="text-sm font-semibold text-zinc-200">No Audit Logs Recorded Yet</h3>
                  <p className="text-xs text-zinc-400">
                    Incoming Unipile webhooks, AI classifications/replies, and team actions (assignments, status changes, role updates, reply sends) will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-800/80 bg-zinc-950/60 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Action</th>
                          <th className="py-3 px-4">Summary</th>
                          <th className="py-3 px-4">Actor</th>
                          <th className="py-3 px-4">Timestamp</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/60 text-xs">
                        {auditLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-zinc-900/80 transition-colors">
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                  log.status === 'success'
                                    ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/70'
                                    : log.status === 'failed'
                                    ? 'bg-rose-950/60 text-rose-400 border-rose-800/70'
                                    : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                                }`}
                              >
                                {log.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                                  log.category === 'webhook'
                                    ? 'bg-sky-950/60 text-sky-300 border-sky-800/70'
                                    : log.category === 'ai_execution'
                                    ? 'bg-indigo-950/60 text-indigo-300 border-indigo-800/70'
                                    : 'bg-amber-950/60 text-amber-300 border-amber-800/70'
                                }`}
                              >
                                {log.category === 'webhook'
                                  ? 'WEBHOOK'
                                  : log.category === 'ai_execution'
                                  ? 'AI'
                                  : 'TEAM'}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-mono text-[11px] text-zinc-300 whitespace-nowrap">
                              {log.action}
                              {log.retry_count > 0 && (
                                <span className="text-[10px] text-zinc-500 ml-1">({log.retry_count}x)</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-zinc-100 max-w-md">
                              <div>{log.summary}</div>
                              {log.error_message && (
                                <div className="text-[10px] font-mono text-rose-400 mt-1 truncate max-w-md">
                                  {log.error_message}
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-4 font-mono text-[11px] text-zinc-400 whitespace-nowrap">
                              {log.actor_name || log.actor_email || '—'}
                              {log.actor_role ? ` (${log.actor_role})` : ''}
                            </td>
                            <td className="py-3 px-4 font-mono text-[11px] text-zinc-500 whitespace-nowrap">
                              {new Date(log.created_at).toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                {log.payload && (
                                  <button
                                    type="button"
                                    onClick={() => setSelectedAuditLogPayload(log)}
                                    className="px-2.5 py-1 rounded border border-zinc-700 bg-zinc-950 hover:bg-zinc-800 text-zinc-200 text-[11px] font-mono cursor-pointer"
                                  >
                                    Payload
                                  </button>
                                )}
                                {(log.status === 'failed' || log.retryable) && log.payload && (
                                  <button
                                    type="button"
                                    disabled={retryingAuditLogId === log.id}
                                    onClick={() => handleRetryAuditLog(log)}
                                    className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-[11px] font-medium cursor-pointer"
                                  >
                                    {retryingAuditLogId === log.id ? '...' : '↻ Retry'}
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Payload Inspection Modal */}
              {selectedAuditLogPayload && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="w-full max-w-2xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-6 space-y-4 max-h-[85vh] flex flex-col">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                      <div>
                        <h3 className="text-sm font-semibold text-zinc-100">
                          Payload Inspection — {selectedAuditLogPayload.action}
                        </h3>
                        <p className="text-[11px] font-mono text-zinc-500">
                          {new Date(selectedAuditLogPayload.created_at).toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedAuditLogPayload(null)}
                        className="text-zinc-400 hover:text-zinc-100 text-sm px-2 py-1 cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <pre className="flex-1 overflow-auto p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 text-[11px] font-mono text-zinc-200 whitespace-pre-wrap break-all">
                      {JSON.stringify(selectedAuditLogPayload.payload, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW: REAL-TIME TEAM CHAT
          ========================================================================= */}
          {currentSection === 'teamchat' && company && token && (
            <TeamChatPanel
              companyId={company.id}
              companyName={company.name}
              token={token}
              currentUserId={user?.id}
              currentUserRole={currentCompanyRole || 'employee'}
              incomingEvent={teamChatEvent}
            />
          )}

          {/* =========================================================================
              VIEW 7: ACCOUNT SETTINGS
          ========================================================================= */}
          {currentSection === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl">
              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Profile Details
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">Update display credentials.</p>
                </div>

                {profileMessage && (
                  <div
                    className={`p-3 rounded-md text-xs font-mono ${profileMessage.error
                        ? 'bg-rose-950/40 border border-rose-900/80 text-rose-300'
                        : 'bg-emerald-950/40 border border-emerald-900/80 text-emerald-300'
                      }`}
                  >
                    {profileMessage.text}
                  </div>
                )}

                <form onSubmit={handleUpdateProfile} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Email</label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || ''}
                      className="w-full px-3 py-1.5 rounded-md bg-zinc-950/50 border border-zinc-800 text-zinc-500 font-mono text-xs cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Display Name</label>
                    <input
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="px-4 py-2 rounded-md bg-zinc-100 text-zinc-950 hover:bg-white font-medium text-xs transition-colors"
                  >
                    {profileSaving ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-4">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    Password Security
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">Rotate account password.</p>
                </div>

                {passwordMessage && (
                  <div
                    className={`p-3 rounded-md text-xs font-mono ${passwordMessage.error
                        ? 'bg-rose-950/40 border border-rose-900/80 text-rose-300'
                        : 'bg-emerald-950/40 border border-emerald-900/80 text-emerald-300'
                      }`}
                  >
                    {passwordMessage.text}
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Current Password</label>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">New Password</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-mono uppercase text-[10px] text-zinc-400 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 focus:border-zinc-600 focus:outline-none text-zinc-100 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={passwordSaving}
                    className="px-4 py-2 rounded-md border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-medium text-xs transition-colors"
                  >
                    {passwordSaving ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
