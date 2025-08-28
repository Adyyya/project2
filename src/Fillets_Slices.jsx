import React, { useRef, useState } from "react";
import { Link, BrowserRouter } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  UserIcon,
  ShoppingCartIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";
import "./App2.css";
import simg from "./assets/fimg1.png";
import simg2 from "./assets/fimg2.png";
import simg3 from "./assets/fpmg3.png";
import simg4 from "./assets/fimg4.png";
import simg5 from "./assets/fimg5.png";
import simg6 from "./assets/fimg6.png";
import simg7 from "./assets/fimg7.png";
import simg8 from "./assets/fimg8.png";
import simg9 from "./assets/fimg9.png";
import simg10 from "./assets/fimg10.png";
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
    <button className="cart-button" onClick={onToggle} aria-label="Open cart">
      <ShoppingCartIcon style={{ width: 20, height: 20 }} />
      <span className="cart-count">{count}</span>
    </button>
  );
}

// ---------------- CART PANEL ----------------
function CartPanel({ open, onClose }) {
  const { state, dispatch } = useCart();
  const subtotal = state.items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <div className={`cart-panel ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
      <div className="cart-panel-header">
        <strong>Your Cart</strong>
        <button onClick={onClose} className="cart-close">✕</button>
      </div>

      <div className="cart-panel-body">
        {state.items.length === 0 ? (
          <div className="cart-empty">Cart is empty</div>
        ) : (
          state.items.map((it) => (
            <div key={it.id} className="cart-item">
              <div className="cart-item-info">
                <div className="cart-item-title">{it.title}</div>
                <div className="cart-item-price">₹{it.price.toFixed(2)}</div>
              </div>
              <div className="cart-item-controls">
                <button onClick={() => dispatch({ type: "DECREMENT", payload: { id: it.id } })}>−</button>
                <span className="cart-item-qty">{it.qty}</span>
                <button onClick={() => dispatch({ type: "INCREMENT", payload: { id: it.id } })}>+</button>
                <button className="cart-item-remove" onClick={() => dispatch({ type: "REMOVE", payload: { id: it.id } })}>Remove</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cart-panel-footer">
        <div>Subtotal: <strong>₹{subtotal.toFixed(2)}</strong></div>
      </div>
    </div>
  );
}

// ---------------- DATA ----------------
const categories = [];

const products = [
  {
    id: 1,
    title: "Tuna / Surai Cubes",
    netWeight: "340 - 390 gms",
    price: 399,
    priceOld: 449,
    startFrom:false,
    action: "Customize",
    actionStyle: "customize",
    offer: "17% Offer",
    img: simg,
    inStock: true,
  },
  {
    id: 2,
    title: "Seer / Vanjaram Large Full Slice",
    netWeight: "280 - 360 gms",
    price: 409,
    priceOld: 459,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "11% Offer",
    img: simg2,
    inStock: true,
  },
  {
    id: 3,
    title: "Seer / Vanjaram curry Cut",
    netWeight: "480 - 520 gms",
    price: 399,
    priceOld: 454,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "12% Offer",
    img: simg3,
    inStock: true,
  },
  {
    id: 4,
    title: "Butter Fish / Kadal Viral Finger",
    netWeight: "300 - 400 gms",
    price: 249,
    priceOld: null,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "8% Offer",
    img: simg4,
    inStock: true,
  },
  {
    id: 5,
    title: "Paarai Curry Cut ( Boneless & Skinless )",
    netWeight: "600 - 720 gms",
    price: 419,
    priceOld: 489,
    action: "Customize",
    actionStyle: "customize",
    offer: "14% Offer",
    img: simg5,
    inStock: true,
  },
  {
    id: 6,
    title: "Asal Koduva / Bekti Slice",
    netWeight: "400 - 500 gms",
    price: 299,
    priceOld: 499,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "19% Offer",
    img: simg6,
    inStock: true,
  },
  {
    id: 7,
    title: "Korali slice",
    netWeight: "400 - 500 gms",
    price: 129,
    priceOld: 239,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "2% Offer",
    img: simg7,
    inStock: true,
  },
  {
    id: 8,
    title: "Emperor / Vilaimeen",
    netWeight: "400 - 500 gms",
    price:319,
    priceOld: 549,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "4% Offer",
    img: simg8,
    inStock: true,
  },
  {
    id: 9,
    title: "Black Pomfret / Karuppu vavval",
    netWeight: "400 - 500 gms",
    price: 199,
    priceOld: 299,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "6% Offer",
    img: simg9,
    inStock: true,
  },{
    id: 10,
    title: "Black Pomfret / Karuppu vavval",
    netWeight: "400 - 500 gms",
    price: 499,
    priceOld: 799,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "6% Offer",
    img: simg10,
    inStock: true,
  },
  
];

// ---------------- GLOBAL STYLES ----------------
const globalCSS = `
  body { background: #f6faf8; margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial; color: #1f2937; }
  .no-scrollbar::-webkit-scrollbar { display: none; }
`;

// ---------------- CATEGORY BAR ----------------
function CategoryBar() {
  const scrollerRef = useRef(null);
  const scrollBy = (distance) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <div style={{ background: "#fff", padding: "14px 0", borderBottom: "1px solid #e6eef0" }}>
      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "0 16px" }}>
        <div style={{ position: "relative" }}>
          <button
            onClick={() => scrollBy(-300)}
            style={{
              position: "absolute", left: -12, top: "50%", transform: "translateY(-50%)",
              zIndex: 5, width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(0,0,0,0.06)",
              background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
            }}
            aria-label="scroll-left"
          >
            <ChevronLeftIcon style={{ width: 18, height: 18, color: "#0a2540" }} />
          </button>

          <button
            onClick={() => scrollBy(300)}
            style={{
              position: "absolute", right: -12, top: "50%", transform: "translateY(-50%)",
              zIndex: 5, width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(0,0,0,0.06)",
              background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
            }}
            aria-label="scroll-right"
          >
            <ChevronRightIcon style={{ width: 18, height: 18, color: "#0a2540" }} />
          </button>

          <div ref={scrollerRef} style={{ display: "flex", gap: 12, overflowX: "auto", padding: "6px 4px", alignItems: "center" }} className="no-scrollbar">
           {categories.map((c) => (
             <Link key={c.label} to={c.link} style={{ minWidth: 120, flexShrink: 0, background: "#fff", borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)", padding: 12, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
               <img src={c.img} alt={c.label} style={{ width: 48, height: 48, objectFit: "contain", marginBottom: 8 }} />
               <div style={{ fontSize: 13, fontWeight: 600, color: "#0f5166" }}>{c.label}</div>
             </Link>
           ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- PRODUCT CARD ----------------
function ProductCard({ p }) {
  const { dispatch } = useCart();

  return (
    <div className="product-card card-hover">
      <div className="product-img-wrap">
        <img className="product-img" src={p.img} alt={p.title} />
        <div className="offer-badge">{p.offer}</div>
      </div>

      <div className="product-body">
        <h3 className="product-title">{p.title}</h3>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="net-badge">Net Weight: {p.netWeight}</span>
        </div>

        <div className="product-bottom">
          <div className="price-block">
            {p.startFrom ? (
              <div className="price-start">Start from ₹{p.price.toFixed(2)}</div>
            ) : (
              <>
                {p.priceOld ? <div className="price-old">₹{p.priceOld.toFixed(2)}</div> : null}
                <div className="price-new">₹{p.price.toFixed(2)}</div>
              </>
            )}
          </div>

          <div className="product-actions">
            <button
              className="btn-add"
              disabled={!p.inStock}
              onClick={() => dispatch({ type: "ADD_ITEM", payload: { id: p.id, title: p.title, price: p.price } })}
            >
              Add to Cart
            </button>
            {p.actionStyle === "oos" && <button className="btn-oos" disabled>Out Of Stock</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- PRODUCT GRID ----------------
function ProductGrid() {
  return (
    <section style={{ paddingTop: 24, paddingBottom: 24 }}>
      <div className="category-section">
        <h2 className="category-title">Fillets & Slices</h2>
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- FOOTER ----------------
function Footer() {
  return (
    <footer style={{ background: "#fff", padding: "20px 0", marginTop: 30, borderTop: "1px solid #e6eef0", color: "#6b7280", fontSize: 13, textAlign: "center" }}>
      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "0 16px" }}>
        © {new Date().getFullYear()} NP Fish Company — sample UI
      </div>
    </footer>
  );
}

// ---------------- MAIN APP ----------------
function Fillets_Slices({ onBack }) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <CartProvider>
        <>
          <style>{globalCSS}</style>
          <Header onHomeClick={onBack} />
          <CategoryBar />
          <ProductGrid />
          <CartButton onToggle={() => setCartOpen((s) => !s)} />
          <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
          <Footer />
        </>
      </CartProvider>
    </BrowserRouter>
  );
}

export default Fillets_Slices;
