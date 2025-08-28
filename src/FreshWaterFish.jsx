import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  UserIcon,
  ShoppingCartIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";
import simg from "./assets/simg.png";
import simg2 from "./assets/simg2.png";
import simg3 from "./assets/simg3.jpg";
import simg4 from "./assets/simg4.png";
import simg5 from "./assets/simg5.png";
import simg6 from "./assets/simg6.png";
import simg7 from "./assets/simg7.png";
import simg8 from "./assets/simg8.png";
import simg9 from "./assets/simg9.png";
import Header from "./Header";

// ---------------- CART CONTEXT ----------------
const CartContext = React.createContext({ state: { items: [] }, dispatch: () => {} });
const useCart = () => React.useContext(CartContext);

function CartProvider({ children }) {
  const [state, setState] = useState({ items: [] });

  const dispatch = (action) => {
    setState((prev) => {
      const items = [...prev.items];
      switch (action.type) {
        case "ADD_ITEM": {
          const p = action.payload;
          const idx = items.findIndex((it) => it.id === p.id);
          if (idx >= 0) {
            items[idx] = { ...items[idx], qty: items[idx].qty + 1 };
          } else {
            items.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
          }
          return { items };
        }
        case "INCREMENT": {
          const idx = items.findIndex((it) => it.id === action.payload.id);
          if (idx >= 0) items[idx] = { ...items[idx], qty: items[idx].qty + 1 };
          return { items };
        }
        case "DECREMENT": {
          const idx = items.findIndex((it) => it.id === action.payload.id);
          if (idx >= 0) {
            const nextQty = items[idx].qty - 1;
            if (nextQty <= 0) items.splice(idx, 1);
            else items[idx] = { ...items[idx], qty: nextQty };
          }
          return { items };
        }
        case "REMOVE": {
          const idx = items.findIndex((it) => it.id === action.payload.id);
          if (idx >= 0) items.splice(idx, 1);
          return { items };
        }
        default:
          return prev;
      }
    });
  };

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

// ---------------- CART BUTTON ----------------
function CartButton({ onToggle }) {
  const { state } = useCart();
  const count = state.items.reduce((s, i) => s + (i.qty || 0), 0);
  return (
    <button
      onClick={onToggle}
      aria-label="Open cart"
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        background: "#0f766e",
        color: "#fff",
        border: "none",
        padding: "10px 14px",
        borderRadius: "50%",
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ShoppingCartIcon style={{ width: 20, height: 20 }} />
      <span
        style={{
          position: "absolute",
          top: 8,
          right: 6,
          background: "#f43f5e",
          color: "#fff",
          fontSize: 11,
          fontWeight: "bold",
          padding: "2px 5px",
          borderRadius: "50%",
        }}
      >
        {count}
      </span>
    </button>
  );
}

// ---------------- CART PANEL ----------------
function CartPanel({ open, onClose }) {
  const { state, dispatch } = useCart();
  const subtotal = state.items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <div
      role="dialog"
      aria-hidden={!open}
      style={{
        position: "fixed",
        top: 0,
        right: open ? 0 : "-100%",
        width: 340,
        height: "100%",
        background: "#fff",
        boxShadow: "-4px 0 12px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        transition: "right 0.3s ease",
        zIndex: 1000,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: 16,
          borderBottom: "1px solid #e6eef0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: "bold",
        }}
      >
        <strong>Your Cart</strong>
        <button
          onClick={onClose}
          style={{ border: "none", background: "transparent", fontSize: 18, cursor: "pointer" }}
        >
          ✕
        </button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, padding: 12, overflowY: "auto" }}>
        {state.items.length === 0 ? (
          <div style={{ textAlign: "center", color: "#6b7280", marginTop: 40 }}>Cart is empty</div>
        ) : (
          state.items.map((it) => (
            <div
              key={it.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
                borderBottom: "1px solid #f1f5f9",
                paddingBottom: 8,
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{it.title}</div>
                <div style={{ fontSize: 13, color: "#374151" }}>₹{it.price.toFixed(2)}</div>
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <button onClick={() => dispatch({ type: "DECREMENT", payload: { id: it.id } })}>
                  −
                </button>
                <span>{it.qty}</span>
                <button onClick={() => dispatch({ type: "INCREMENT", payload: { id: it.id } })}>
                  +
                </button>
                <button
                  onClick={() => dispatch({ type: "REMOVE", payload: { id: it.id } })}
                  style={{
                    color: "#f43f5e",
                    border: "none",
                    background: "transparent",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid #e6eef0",
          padding: 14,
          fontSize: 14,
          fontWeight: 600,
          textAlign: "right",
        }}
      >
        Subtotal: <strong>₹{subtotal.toFixed(2)}</strong>
      </div>
    </div>
  );
}

// ---------------- PRODUCT CARD ----------------
function ProductCard({ p }) {
  const { dispatch } = useCart();

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <div style={{ position: "relative" }}>
        <img src={p.img} alt={p.title} style={{ width: "100%", height: 200, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            background: "#f43f5e",
            color: "#fff",
            padding: "4px 8px",
            fontSize: 12,
            borderRadius: 4,
          }}
        >
          {p.offer}
        </div>
      </div>

      <div style={{ padding: 12, flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>{p.title}</h3>
        <span
          style={{
            background: "#e0f2fe",
            color: "#0369a1",
            padding: "2px 6px",
            fontSize: 12,
            borderRadius: 4,
          }}
        >
          Net Weight: {p.netWeight}
        </span>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {p.priceOld && (
              <div style={{ textDecoration: "line-through", fontSize: 13, color: "#9ca3af" }}>
                ₹{p.priceOld.toFixed(2)}
              </div>
            )}
            <div style={{ fontSize: 16, fontWeight: "bold", color: "#0a2540" }}>
              ₹{p.price.toFixed(2)}
            </div>
          </div>

          <button
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              background: "#0f766e",
              color: "#fff",
              fontSize: 13,
              border: "none",
              cursor: "pointer",
            }}
            onClick={() =>
              dispatch({ type: "ADD_ITEM", payload: { id: p.id, title: p.title, price: p.price } })
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------- PRODUCT GRID ----------------
function ProductGrid({ products }) {
  return (
    <section style={{ padding: "24px 16px" }}>
      <h2 style={{ textAlign: "center",fontSize: 28, fontWeight: 800, marginBottom: 16, color: "#053515ff" }}>FreshWaterFish</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)", // fixed 3 per row
          gap: 18,
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}

// ---------------- FOOTER ----------------
function Footer() {
  return (
    <footer
      style={{
        background: "#fff",
        padding: "20px 0",
        marginTop: 30,
        borderTop: "1px solid #e6eef0",
        color: "#6b7280",
        fontSize: 13,
        textAlign: "center",
      }}
    >
      © {new Date().getFullYear()} NP Fish Company — sample UI
    </footer>
  );
}

// ---------------- DATA ----------------
const products = [
  { id: 1, title: "Seer Fish", netWeight: "340 - 390 gms", price: 299, priceOld: 349, offer: "17% Offer", img: simg, inStock: true },
  { id: 2, title: "Lady Fish", netWeight: "280 - 360 gms", price: 409, priceOld: 459, offer: "11% Offer", img: simg2, inStock: true },
  { id: 3, title: "Sankara", netWeight: "480 - 520 gms", price: 399, priceOld: 454, offer: "12% Offer", img: simg3, inStock: true },
  { id: 4, title: "Blue Crab", netWeight: "300 - 400 gms", price: 249, offer: "8% Offer", img: simg4, inStock: true },
  { id: 5, title: "Anchovy", netWeight: "600 - 720 gms", price: 419, priceOld: 489, offer: "14% Offer", img: simg5, inStock: true },
  { id: 6, title: "Milk Shark", netWeight: "400 - 500 gms", price: 199, priceOld: 499, offer: "19% Offer", img: simg6, inStock: true },
  { id: 7, title: "Korali Slice", netWeight: "400 - 500 gms", price: 199, priceOld: 239, offer: "2% Offer", img: simg7, inStock: true },
  { id: 8, title: "Emperor", netWeight: "400 - 500 gms", price: 199, priceOld: 249, offer: "4% Offer", img: simg8, inStock: true },
  { id: 9, title: "Black Pomfret", netWeight: "400 - 500 gms", price: 199, priceOld: 299, offer: "6% Offer", img: simg9, inStock: true },
];

// ---------------- MAIN APP ----------------
function FreshWaterFish({ onBack }) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <>
        {/* ✅ Fixed: Header goes here */}
        <Header onHomeClick={onBack} />
        <ProductGrid products={products} />
        <CartButton onToggle={() => setCartOpen((s) => !s)} />
        <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
        <Footer />
      </>
    </CartProvider>
  );
}

export default FreshWaterFish;
