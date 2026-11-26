import { createSlice, createAsyncThunk, createSelector, PayloadAction } from '@reduxjs/toolkit';
import {
  Company,
  CompanyPolicy,
  CompanyMemberItem,
  TeamItem,
  ConnectedEmailItem,
  UnipileAccountItem,
  CompanyMailItem,
  getMyCompany,
  fetchCompanyMembers,
  fetchCompanyTeams,
  fetchConnectedEmails,
  fetchUnipileAccounts,
  fetchCompanyEmails,
} from '../../api';
import type { RootState } from '../store';

export interface CompanyWorkspaceState {
  companiesList: Company[];
  activeCompany: Company | null;
  policies: CompanyPolicy[];
  members: CompanyMemberItem[];
  teams: TeamItem[];
  connectedEmails: ConnectedEmailItem[];
  unipileAccounts: UnipileAccountItem[];
  companyMails: CompanyMailItem[];
  loadingCompanies: boolean;
  loadingWorkspace: boolean;
  error: string | null;
}

const initialState: CompanyWorkspaceState = {
  companiesList: [],
  activeCompany: null,
  policies: [],
  members: [],
  teams: [],
  connectedEmails: [],
  unipileAccounts: [],
  companyMails: [],
  loadingCompanies: false,
  loadingWorkspace: false,
  error: null,
};

export const loadCompaniesThunk = createAsyncThunk(
  'company/loadCompanies',
  async ({ token, targetCompanyId }: { token: string; targetCompanyId?: string }, { rejectWithValue }) => {
    const res = await getMyCompany(token);
    if (!res.success) {
      return rejectWithValue(res.error || 'Failed to load companies');
    }
    const list = res.companies || [];
    const chosen = targetCompanyId
      ? list.find((c) => c.id === targetCompanyId) || list[0] || null
      : res.company || list[0] || null;
    return { list, chosen };
  }
);

export const loadCompanyWorkspaceThunk = createAsyncThunk(
  'company/loadWorkspace',
  async ({ companyId, token }: { companyId: string; token: string }) => {
    const [mRes, tRes, ceRes, uaRes, mailRes] = await Promise.all([
      fetchCompanyMembers(companyId, token),
      fetchCompanyTeams(companyId, token),
      fetchConnectedEmails(companyId, token),
      fetchUnipileAccounts(companyId, token),
      fetchCompanyEmails(companyId, token),
    ]);

    return {
      members: mRes.success && mRes.members ? mRes.members : [],
      teams: tRes.success && tRes.teams ? tRes.teams : [],
      connectedEmails: ceRes.success && ceRes.connectedEmails ? ceRes.connectedEmails : [],
      unipileAccounts: uaRes.success && uaRes.unipileAccounts ? uaRes.unipileAccounts : [],
      companyMails: mailRes.success && mailRes.emails ? mailRes.emails : [],
    };
  }
);

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    setCompaniesList(state, action: PayloadAction<Company[]>) {
      state.companiesList = action.payload;
    },
    setActiveCompany(state, action: PayloadAction<Company | null>) {
      state.activeCompany = action.payload;
    },
    setPolicies(state, action: PayloadAction<CompanyPolicy[]>) {
      state.policies = action.payload;
    },
    setCompanyMembers(state, action: PayloadAction<CompanyMemberItem[]>) {
      state.members = action.payload;
    },
    setCompanyTeams(state, action: PayloadAction<TeamItem[]>) {
      state.teams = action.payload;
    },
    setConnectedEmails(state, action: PayloadAction<ConnectedEmailItem[]>) {
      state.connectedEmails = action.payload;
    },
    setUnipileAccounts(state, action: PayloadAction<UnipileAccountItem[]>) {
      state.unipileAccounts = action.payload;
    },
    setCompanyMails(state, action: PayloadAction<CompanyMailItem[]>) {
      state.companyMails = action.payload;
    },
    resetCompanyWorkspace(state) {
      state.companiesList = [];
      state.activeCompany = null;
      state.policies = [];
      state.members = [];
      state.teams = [];
      state.connectedEmails = [];
      state.unipileAccounts = [];
      state.companyMails = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCompaniesThunk.pending, (state) => {
        state.loadingCompanies = true;
        state.error = null;
      })
      .addCase(loadCompaniesThunk.fulfilled, (state, action) => {
        state.loadingCompanies = false;
        state.companiesList = action.payload.list;
        state.activeCompany = action.payload.chosen;
      })
      .addCase(loadCompaniesThunk.rejected, (state, action) => {
        state.loadingCompanies = false;
        state.error = (action.payload as string) || 'Error loading companies';
      })
      .addCase(loadCompanyWorkspaceThunk.pending, (state) => {
        state.loadingWorkspace = true;
      })
      .addCase(loadCompanyWorkspaceThunk.fulfilled, (state, action) => {
        state.loadingWorkspace = false;
        state.members = action.payload.members;
        state.teams = action.payload.teams;
        state.connectedEmails = action.payload.connectedEmails;
        state.unipileAccounts = action.payload.unipileAccounts;
        state.companyMails = action.payload.companyMails;
      })
      .addCase(loadCompanyWorkspaceThunk.rejected, (state) => {
        state.loadingWorkspace = false;
      });
  },
});

export const {
  setCompaniesList,
  setActiveCompany,
  setPolicies,
  setCompanyMembers,
  setCompanyTeams,
  setConnectedEmails,
  setUnipileAccounts,
  setCompanyMails,
  resetCompanyWorkspace,
} = companySlice.actions;

// Memoized selectors
export const selectActiveCompany = (state: RootState) => state.company.activeCompany;
export const selectAuthUser = (state: RootState) => state.auth.user;
export const selectCompanyTeams = (state: RootState) => state.company.teams;

export const selectCurrentCompanyRole = createSelector(
  [selectActiveCompany, selectAuthUser],
  (company, user): 'owner' | 'admin' | 'employee' => {
    if (company?.myRole) return company.myRole;
    if (user?.accountType === 'company_user') {
      return (user.role as 'owner' | 'admin' | 'employee') || 'employee';
    }
    return 'owner';
  }
);

export const selectCanManageCompany = createSelector(
  [selectCurrentCompanyRole],
  (role) => role === 'owner' || role === 'admin'
);

export const selectMyAssignedTeams = createSelector(
  [selectCompanyTeams, selectAuthUser],
  (teams, user) => {
    if (!user) return [];
    return teams.filter((t) =>
      t.members.some(
        (m) =>
          m.id === user.id ||
          (user.email && m.email?.toLowerCase() === user.email.toLowerCase())
      )
    );
  }
);

export default companySlice.reducer;
