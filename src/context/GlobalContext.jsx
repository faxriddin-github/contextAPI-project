import { createContext, useEffect, useMemo, useReducer } from "react";

export const GlobalContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem("cart") || "[]"),
};

const reducer = (state, action) => {
  const { type, payload } = action;
  switch (type) {
    case "ADD_TO_CART":
      return { ...state, cart: [...state.cart, payload] };
    case "DELETE":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== payload),
      };
    case "INCREASE":
      return {
        ...state,
        cart: state.cart.map((item) => {
          if (item.id === payload) {
            return { ...item, amount: item.amount + 1 };
          } else {
            return item;
          }
        }),
      };
    case "DECREASE":
      return {
        ...state,
        cart: state.cart.map((item) => {
          if (item.id === payload) {
            return { ...item, amount: item.amount - 1 };
          } else {
            return item;
          }
        }),
      };
    case "CLEAR":
      return {
        cart: [],
        totalPrice: 0,
        totalAmount: 0,
      };
    default:
      return state;
  }
};

export const GlobalContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  const totalAmount = useMemo(
    () => state.cart.reduce((acc, item) => acc + item.amount, 0),
    [state.cart],
  );

    const totalPrice = useMemo(
      () => state.cart.reduce((acc, item) => acc + item.amount * item.price, 0),
      [state.cart]
    );

  return (
    <GlobalContext.Provider value={{ ...state, totalAmount, totalPrice, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};
