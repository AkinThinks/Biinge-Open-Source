import { ROOT_DATA_KEY } from "@/constants/store";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import userReducer from "./slices/user";

const storage = localStorage;
const rootPersistConfig = {
  key: ROOT_DATA_KEY,
  storage,
  blacklist: [],
};

const combinedReducers = combineReducers({
  user: userReducer,
});

const rootReducer: typeof combinedReducers = (state, action) => {
  if (action.type === "LOGOUT") {
    return combinedReducers(undefined, action);
  }

  return combinedReducers(state, action);
};

const persistedReducers = persistReducer(rootPersistConfig, rootReducer);

export const store = configureStore({
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  reducer: persistedReducers,
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;
