import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/actions";
import PrimaryButton from "../components/PrimaryButton";

const getItemKey = (item) =>
  item.cartKey || `${item.id}_${item.color || "default"}`;

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.quantity,
    0
  );

  return (
    <div style={{ padding: "30px 48px", maxWidth: "900px", margin: "0 auto", color: "#fff" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "24px" }}>Кошик</h1>

      {items.length === 0 ? (
        <div
          style={{
            backgroundColor: "#111a2e",
            border: "1px solid #1e293b",
            borderRadius: "12px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#94a3b8", marginBottom: "20px" }}>Кошик поки порожній.</p>
          <Link to="/catalog">
            <PrimaryButton>Перейти до каталогу</PrimaryButton>
          </Link>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {items.map((item) => {
              const itemKey = getItemKey(item);

              return (
                <div
                  key={itemKey}
                  style={{
                    backgroundColor: "#111a2e",
                    border: "1px solid #1e293b",
                    borderRadius: "12px",
                    padding: "20px 24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 6px 0" }}>{item.brand || item.title}</h3>
                    {item.color && (
                      <p style={{ margin: "0 0 6px 0", color: "#94a3b8", fontSize: "14px" }}>
                        Колір: {item.color}
                      </p>
                    )}
                    <p style={{ margin: 0, color: "#38bdf8", fontWeight: "bold" }}>
                      {item.price} $
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button
                      type="button"
                      onClick={() => dispatch(decreaseQuantity(itemKey))}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        border: "1px solid #334155",
                        background: "#0f172a",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(increaseQuantity(itemKey))}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        border: "1px solid #334155",
                        background: "#0f172a",
                        color: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(itemKey))}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "6px",
                        border: "1px solid #ef4444",
                        background: "transparent",
                        color: "#f87171",
                        cursor: "pointer",
                      }}
                    >
                      Видалити
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: "28px",
              paddingTop: "20px",
              borderTop: "1px solid #1e293b",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2 style={{ margin: 0 }}>Разом: {totalPrice} $</h2>
            <Link to="/catalog">
              <PrimaryButton>Продовжити покупки</PrimaryButton>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}