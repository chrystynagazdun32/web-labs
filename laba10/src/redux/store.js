import { createStore, combineReducers } from "redux";
import cartReducer from "./reducer";

const STORAGE_KEY = "fastcars_cart_state";

const loadState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return undefined;
    return { cart: JSON.parse(saved) };
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
  }
};

const rootReducer = combineReducers({
  cart: cartReducer,
});

const store = createStore(rootReducer, loadState());

store.subscribe(() => {
  saveState(store.getState());
});

export default store;