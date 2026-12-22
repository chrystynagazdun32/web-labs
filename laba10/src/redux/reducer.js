import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
} from "./actions";

const initialState = {
  items: [],
};

const getItemKey = (item) => `${item.id}_${item.color || "default"}`;

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const car = action.payload;
      const color = car.color || "Чорний";
      const addQty = Math.max(1, Number(car.quantity) || 1);
      const key = `${car.id}_${color}`;

      const existing = state.items.find((item) => getItemKey(item) === key);

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            getItemKey(item) === key
              ? { ...item, quantity: item.quantity + addQty }
              : item
          ),
        };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            ...car,
            color,
            cartKey: key,
            quantity: addQty,
          },
        ],
      };
    }

    case REMOVE_FROM_CART: {
      return {
        ...state,
        items: state.items.filter((item) => getItemKey(item) !== action.payload),
      };
    }

    case INCREASE_QUANTITY: {
      return {
        ...state,
        items: state.items.map((item) =>
          getItemKey(item) === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };
    }

    case DECREASE_QUANTITY: {
      return {
        ...state,
        items: state.items
          .map((item) =>
            getItemKey(item) === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
    }

    default:
      return state;
  }
}