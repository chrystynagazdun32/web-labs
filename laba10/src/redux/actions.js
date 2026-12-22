export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const INCREASE_QUANTITY = "INCREASE_QUANTITY";
export const DECREASE_QUANTITY = "DECREASE_QUANTITY";

export const addToCart = (car) => ({
  type: ADD_TO_CART,
  payload: car,
});

export const removeFromCart = (itemKey) => ({
  type: REMOVE_FROM_CART,
  payload: itemKey,
});

export const increaseQuantity = (itemKey) => ({
  type: INCREASE_QUANTITY,
  payload: itemKey,
});

export const decreaseQuantity = (itemKey) => ({
  type: DECREASE_QUANTITY,
  payload: itemKey,
});