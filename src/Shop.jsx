import React, { useState } from "react"; 
import { ShoppingCartIcon } from "@heroicons/react/24/solid";
import Header from "./Header";
import Footer from "./Footer";
import { useCart } from "./context/CartContext"; // Import the useCart hook

// Import product images
import simg from "./assets/simg.png";
import simg2 from "./assets/simg2.png";
import simg3 from "./assets/simg3.jpg";
import simg4 from "./assets/simg4.png";
import simg5 from "./assets/simg5.png";
import simg6 from "./assets/simg6.png";
import simg7 from "./assets/simg7.png";
import simg8 from "./assets/simg8.png";
import simg9 from "./assets/simg9.png";
import cimg1 from "./assets/cimg1.png";
import cimg2 from "./assets/cimg2.png";
import cimg4 from "./assets/cimg4.png";
import pimg1 from "./assets/pimg1.png";
import pimg2 from "./assets/pimg2.png";
import pimg3 from "./assets/pimg3.png";
import pimg4 from "./assets/pimg4.png";
import pimg5 from "./assets/pimg5.png";
import pimg6 from "./assets/pimg6.png";
import pimg7 from "./assets/pimg7.png";
import pimg8 from "./assets/pimg8.png";
import fimg1 from "./assets/fimg1.png";
import fimg2 from "./assets/fimg2.png";
import fimg4 from "./assets/fimg4.png";
import fimg5 from "./assets/fimg5.png";
import fimg6 from "./assets/fimg6.png";
import fimg7 from "./assets/fimg7.png";
import fimg8 from "./assets/fimg8.png";
import fimg9 from "./assets/fimg9.png";
import fimg10 from "./assets/fimg10.png";
import cbimg1 from "./assets/cbimg1.png";
import cbimg2 from "./assets/cbimg2.png";
import cbimg3 from "./assets/cbimg3.png";
import cbimg4 from "./assets/cbimg4.png";
import cbimg5 from "./assets/cbimg5.png";
import cbimg6 from "./assets/cbimg6.png";
import cbimg7 from "./assets/cbimg7.png";
import cbimg8 from "./assets/cbimg8.png";
import cbimg9 from "./assets/cbimg9.png";
import cbimg10 from "./assets/cbimg10.png";
import cbimg11 from "./assets/cbimg11.png";
import cbimg12 from "./assets/cbimg12.png";

// Product data for each category
const seaFishProducts = [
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

const freshWaterFishProducts = [
  { id: 10, title: "Rohu", netWeight: "500 - 600 gms", price: 350, priceOld: 400, offer: "13% Offer", img: fimg1, inStock: true },
  { id: 11, title: "Catla", netWeight: "600 - 700 gms", price: 420, priceOld: 480, offer: "13% Offer", img: fimg2, inStock: true },
  { id: 12, title: "Tilapia", netWeight: "300 - 400 gms", price: 280, priceOld: 320, offer: "13% Offer", img: fimg4, inStock: true },
  { id: 13, title: "Pangasius", netWeight: "400 - 500 gms", price: 320, priceOld: 380, offer: "16% Offer", img: fimg5, inStock: true },
  { id: 14, title: "Mrigal", netWeight: "500 - 600 gms", price: 380, priceOld: 430, offer: "12% Offer", img: fimg6, inStock: true },
  { id: 15, title: "Grass Carp", netWeight: "600 - 700 gms", price: 450, priceOld: 520, offer: "14% Offer", img: fimg7, inStock: true },
  { id: 16, title: "Silver Carp", netWeight: "500 - 600 gms", price: 320, priceOld: 380, offer: "16% Offer", img: fimg8, inStock: true },
  { id: 17, title: "Common Carp", netWeight: "600 - 700 gms", price: 480, priceOld: 550, offer: "13% Offer", img: fimg9, inStock: true },
  { id: 18, title: "Catfish", netWeight: "400 - 500 gms", price: 350, priceOld: 420, offer: "17% Offer", img: fimg10, inStock: true },
];

const crabsProducts = [
  { id: 19, title: "Blue Crab / Neela Nandu", netWeight: "340 - 390 gms", price: 299, priceOld: 349, offer: "17% Offer", img: cimg1, inStock: true },
  { id: 20, title: "Mud Crab Live / Samba Nandu", netWeight: "280 - 360 gms", price: 399, priceOld: 759, offer: "57% Offer", img: cimg2, inStock: true },
  { id: 21, title: "Mud Crab Cleaned", netWeight: "300 - 400 gms", price: 449, priceOld: 749, offer: "41% Offer", img: cimg4, inStock: true },
];

const prawnsProducts = [
  { id: 22, title: "Tiger Prawns", netWeight: "300 - 400 gms", price: 499, priceOld: 599, offer: "17% Offer", img: pimg1, inStock: true },
  { id: 23, title: "White Prawns", netWeight: "250 - 350 gms", price: 420, priceOld: 520, offer: "19% Offer", img: pimg2, inStock: true },
  { id: 24, title: "King Prawns", netWeight: "400 - 500 gms", price: 650, priceOld: 750, offer: "13% Offer", img: pimg3, inStock: true },
  { id: 25, title: "Jumbo Prawns", netWeight: "500 - 600 gms", price: 780, priceOld: 880, offer: "11% Offer", img: pimg4, inStock: true },
  { id: 26, title: "Scampi", netWeight: "300 - 400 gms", price: 520, priceOld: 620, offer: "16% Offer", img: pimg5, inStock: true },
  { id: 27, title: "Freshwater Prawns", netWeight: "250 - 350 gms", price: 380, priceOld: 480, offer: "21% Offer", img: pimg6, inStock: true },
  { id: 28, title: "Peeled Prawns", netWeight: "200 - 300 gms", price: 450, priceOld: 550, offer: "18% Offer", img: pimg7, inStock: true },
  { id: 29, title: "Prawns with Head", netWeight: "350 - 450 gms", price: 520, priceOld: 620, offer: "16% Offer", img: pimg8, inStock: true },
];

const filletsSlicesProducts = [
  { id: 30, title: "Salmon Fillets", netWeight: "300 - 400 gms", price: 699, priceOld: 799, offer: "13% Offer", img: cbimg1, inStock: true },
  { id: 31, title: "Tuna Steaks", netWeight: "350 - 450 gms", price: 550, priceOld: 650, offer: "15% Offer", img: cbimg2, inStock: true },
  { id: 32, title: "Pomfret Slices", netWeight: "250 - 350 gms", price: 380, priceOld: 480, offer: "21% Offer", img: cbimg3, inStock: true },
  { id: 33, title: "King Fish Slices", netWeight: "300 - 400 gms", price: 420, priceOld: 520, offer: "19% Offer", img: cbimg4, inStock: true },
  { id: 34, title: "Seer Fish Slices", netWeight: "350 - 450 gms", price: 480, priceOld: 580, offer: "17% Offer", img: cbimg5, inStock: true },
];

const combosProducts = [
  { id: 35, title: "Family Combo Pack", netWeight: "2 kg", price: 1499, priceOld: 1899, offer: "21% Offer", img: cbimg6, inStock: true },
  { id: 36, title: "Seafood Lover's Pack", netWeight: "1.5 kg", price: 1199, priceOld: 1499, offer: "20% Offer", img: cbimg7, inStock: true },
  { id: 37, title: "Weekend Special", netWeight: "2.5 kg", price: 1799, priceOld: 2199, offer: "18% Offer", img: cbimg8, inStock: true },
  { id: 38, title: "Premium Selection", netWeight: "3 kg", price: 2499, priceOld: 2999, offer: "17% Offer", img: cbimg9, inStock: true },
];

const todaysDealsProducts = [
  { id: 39, title: "Daily Special - Salmon", netWeight: "500 gms", price: 599, priceOld: 799, offer: "25% Offer", img: cbimg10, inStock: true },
  { id: 40, title: "Flash Sale - Prawns", netWeight: "1 kg", price: 899, priceOld: 1199, offer: "25% Offer", img: cbimg11, inStock: true },
  { id: 41, title: "Weekend Offer - Crab", netWeight: "1 kg", price: 699, priceOld: 999, offer: "30% Offer", img: cbimg12, inStock: true },
];

const lobstersProducts = [
  { id: 42, title: "Australian Lobster", netWeight: "600 - 700 gms", price: 2499, priceOld: 2999, offer: "17% Offer", img: simg, inStock: true },
  { id: 43, title: "Rock Lobster", netWeight: "500 - 600 gms", price: 1899, priceOld: 2299, offer: "17% Offer", img: simg2, inStock: true },
  { id: 44, title: "Spiny Lobster", netWeight: "700 - 800 gms", price: 2999, priceOld: 3499, offer: "14% Offer", img: simg3, inStock: true },
];

const dryFishProducts = [
  { id: 45, title: "Dried Anchovies", netWeight: "200 gms", price: 199, priceOld: 249, offer: "20% Offer", img: simg4, inStock: true },
  { id: 46, title: "Salted Fish", netWeight: "250 gms", price: 220, priceOld: 280, offer: "21% Offer", img: simg5, inStock: true },
  { id: 47, title: "Dried Shrimp", netWeight: "150 gms", price: 180, priceOld: 220, offer: "18% Offer", img: simg6, inStock: true },
];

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

// ---------------- PRODUCT GRID SECTION ----------------
function ProductGridSection({ title, products }) {
  return (
    <section style={{ padding: "24px 16px" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: "#0a2540" }}>{title}</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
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

// ---------------- MAIN SHOP COMPONENT ----------------
function Shop({ onBack }) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div style={{ background: "#f6faf8", minHeight: "100vh" }}>
      <Header onHomeClick={onBack} />
      
      {/* All Product Categories */}
      <ProductGridSection title="SEA FISH" products={seaFishProducts} />
      <ProductGridSection title="FRESHWATER FISH" products={freshWaterFishProducts} />
      <ProductGridSection title="CRABS" products={crabsProducts} />
      <ProductGridSection title="PRAWNS" products={prawnsProducts} />
      <ProductGridSection title="FILLETS & SLICES" products={filletsSlicesProducts} />
      <ProductGridSection title="COMBOS" products={combosProducts} />
      <ProductGridSection title="TODAY'S DEALS" products={todaysDealsProducts} />
      <ProductGridSection title="LOBSTERS" products={lobstersProducts} />
      <ProductGridSection title="DRY FISH" products={dryFishProducts} />

      <CartButton onToggle={() => setCartOpen((s) => !s)} />
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
      <Footer />
    </div>
  );
}

export default Shop;
