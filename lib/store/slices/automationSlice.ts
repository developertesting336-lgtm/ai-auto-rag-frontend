import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  EmailCampaignItem,
  AiModelItem,
  fetchCampaigns,
  fetchAiModels,
} from '../../api';

export interface AutomationState {
  campaigns: EmailCampaignItem[];
  aiModels: AiModelItem[];
  loadingCampaigns: boolean;
  loadingAiModels: boolean;
}

const initialState: AutomationState = {
  campaigns: [],
  aiModels: [],
  loadingCampaigns: false,
  loadingAiModels: false,
};

export const loadCampaignsThunk = createAsyncThunk(
  'automation/loadCampaigns',
  async (token: string) => {
    const res = await fetchCampaigns(token);
    return res.success && res.campaigns ? res.campaigns : [];
  }
);

export const loadAiModelsThunk = createAsyncThunk(
  'automation/loadAiModels',
  async (token: string) => {
    const res = await fetchAiModels(token);
    return res.success && res.models ? res.models : [];
  }
);

const automationSlice = createSlice({
  name: 'automation',
  initialState,
  reducers: {
    setCampaigns(state, action: PayloadAction<EmailCampaignItem[]>) {
      state.campaigns = action.payload;
    },
    setAiModels(state, action: PayloadAction<AiModelItem[]>) {
      state.aiModels = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCampaignsThunk.pending, (state) => {
        state.loadingCampaigns = true;
      })
      .addCase(loadCampaignsThunk.fulfilled, (state, action) => {
        state.loadingCampaigns = false;
        state.campaigns = action.payload;
      })
      .addCase(loadCampaignsThunk.rejected, (state) => {
        state.loadingCampaigns = false;
      })
      .addCase(loadAiModelsThunk.pending, (state) => {
        state.loadingAiModels = true;
      })
      .addCase(loadAiModelsThunk.fulfilled, (state, action) => {
        state.loadingAiModels = false;
        state.aiModels = action.payload;
      })
      .addCase(loadAiModelsThunk.rejected, (state) => {
        state.loadingAiModels = false;
      });
  },
});

export const { setCampaigns, setAiModels } = automationSlice.actions;
export default automationSlice.reducer;
