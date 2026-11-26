import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import companyReducer from './slices/companySlice';
import automationReducer from './slices/automationSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      company: companyReducer,
      automation: automationReducer,
    },
    devTools: process.env.NODE_ENV !== 'production',
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
