import { configureStore } from '@reduxjs/toolkit';
import { reducer } from './reducer';

const store = configureStore({
  reducer,
});

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export { store };
export type { RootState, AppDispatch };

