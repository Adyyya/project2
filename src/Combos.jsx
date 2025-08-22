import React, { useRef, useState } from "react";
import { Link, BrowserRouter } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  UserIcon,
  ShoppingCartIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/solid";
import simg from "./assets/cbimg1.png";
import simg2 from "./assets/cbimg2.png";
import simg3 from "./assets/cbimg3.png";
import simg4 from "./assets/cbimg4.png";
import simg5 from "./assets/cbimg5.png";
import simg6 from "./assets/cbimg6.png";
import simg7 from "./assets/cbimg7.png";
import simg8 from "./assets/cbimg8.png";
import simg9 from "./assets/cbimg9.png";
import simg10 from "./assets/cbimg10.png";
import simg11 from "./assets/cbimg11.png";
import simg12 from "./assets/cbimg12.png";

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
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        backgroundColor: '#0f5166',
        color: 'white',
        border: 'none',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        zIndex: 1000
      }} 
      onClick={onToggle} 
      aria-label="Open cart"
    >
      <ShoppingCartIcon style={{ width: 20, height: 20 }} />
      {count > 0 && (
        <span style={{
          position: 'absolute',
          top: '-5px',
          right: '-5px',
          backgroundColor: '#ff4757',
          color: 'white',
          borderRadius: '50%',
          width: '20px',
          height: '20px',
          fontSize: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold'
        }}>{count}</span>
      )}
    </button>
  );
}

// ---------------- CART PANEL ----------------
function CartPanel({ open, onClose }) {
  const { state, dispatch } = useCart();
  const subtotal = state.items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: open ? 0 : '-400px',
      width: '400px',
      height: '100vh',
      backgroundColor: 'white',
      boxShadow: '-4px 0 12px rgba(0,0,0,0.1)',
      zIndex: 1001,
      display: 'flex',
      flexDirection: 'column',
      transition: 'right 0.3s ease'
    }} role="dialog" aria-hidden={!open}>
      <div style={{
        padding: '20px',
        borderBottom: '1px solid #e6eef0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <strong style={{ fontSize: '18px', color: '#1f2937' }}>Your Cart</strong>
        <button 
          onClick={onClose} 
          style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: '#6b7280'
          }}
        >✕</button>
      </div>

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px'
      }}>
        {state.items.length === 0 ? (
          <div style={{
            textAlign: 'center',
            color: '#6b7280',
            marginTop: '50px'
          }}>Cart is empty</div>
        ) : (
          state.items.map((it) => (
            <div key={it.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '15px 0',
              borderBottom: '1px solid #f3f4f6'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '4px'
                }}>{it.title}</div>
                <div style={{
                  fontSize: '14px',
                  color: '#0f5166',
                  fontWeight: 'bold'
                }}>₹{it.price.toFixed(2)}</div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <button 
                  onClick={() => dispatch({ type: "DECREMENT", payload: { id: it.id } })}
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    border: '1px solid #d1d5db',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >−</button>
                <span style={{
                  minWidth: '30px',
                  textAlign: 'center',
                  fontWeight: 'bold'
                }}>{it.qty}</span>
                <button 
                  onClick={() => dispatch({ type: "INCREMENT", payload: { id: it.id } })}
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    border: '1px solid #d1d5db',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >+</button>
                <button 
                  onClick={() => dispatch({ type: "REMOVE", payload: { id: it.id } })}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                    fontSize: '12px',
                    textDecoration: 'underline'
                  }}
                >Remove</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{
        padding: '20px',
        borderTop: '1px solid #e6eef0'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '16px',
          fontWeight: 'bold'
        }}>
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

// ---------------- DATA ----------------
const categories = [];

const products = [
  {
    id: 1,
    title: "Seer (500G) + Prawn small (500G) Seer Full slice / Prawn small & cleaned - Seer Net weight will be 480 - 520 gram Prawn gross weight will be 480 -520 gram",
    netWeight: "340 - 390 gms",
    price: 299,
    priceOld: 349,
    startFrom:false,
    action: "Customize",
    actionStyle: "customize",
    offer: "17% Offer",
    img: simg,
    inStock: true,
  },
  {
    id: 2,
    title: "Seer (500 G) / Small Prawn (Deshelled) (500 G) / Crab BL (500 G)",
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
    title: "Small Prawn (Deshelled) ( 500 Gram Gross weight ) + Sankara Cleaned (500 g)24% Offer",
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
    title: "Seer (500 G) / Sankara (500 G) / Small Prawn (Deshelled) ( 500 Gram Gross weight )",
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
    title: "Seer (500 G) / Sankara (500 G) / Crab BL (500 G)",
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
    title: "Seer (500 G) / Sankara (500 G) / Nethili (500 G) 500 Gram Gross weight",
    netWeight: "400 - 500 gms",
    price: 199,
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
    price: 199,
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
    price: 199,
    priceOld: 249,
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
  },
  {
    id: 10,
    title: "Black Pomfret / Karuppu vavval",
    netWeight: "400 - 500 gms",
    price: 199,
    priceOld: 299,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "6% Offer",
    img: simg10,
    inStock: true,
  },
  {
    id: 11,
    title: "Black Pomfret / Karuppu vavval",
    netWeight: "400 - 500 gms",
    price: 199,
    priceOld: 299,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "6% Offer",
    img: simg11,
    inStock: true,
  },
  {
    id: 12,
    title: "Black Pomfret / Karuppu vavval",
    netWeight: "400 - 500 gms",
    price: 199,
    priceOld: 299,
    action: "Add to Cart",
    actionStyle: "add",
    offer: "6% Offer",
    img: simg12,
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
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      overflow: 'hidden',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'pointer',
      ':hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
      }
    }}>
      <div style={{
        position: 'relative',
        width: '100%',
        height: '200px',
        overflow: 'hidden'
      }}>
        <img src={p.img} alt={p.title} style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }} />
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          backgroundColor: '#ff4757',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>{p.offer}</div>
      </div>

      <div style={{ padding: '16px' }}>
        <h3 style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#1f2937',
          marginBottom: '8px',
          lineHeight: '1.4',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>{p.title}</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{
            backgroundColor: '#f3f4f6',
            color: '#6b7280',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '12px'
          }}>Net Weight: {p.netWeight}</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '12px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {p.startFrom ? (
              <div style={{
                color: '#0f5166',
                fontSize: '16px',
                fontWeight: 'bold'
              }}>Start from ₹{p.price.toFixed(2)}</div>
            ) : (
              <>
                {p.priceOld && (
                  <div style={{
                    textDecoration: 'line-through',
                    color: '#9ca3af',
                    fontSize: '14px'
                  }}>₹{p.priceOld.toFixed(2)}</div>
                )}
                <div style={{
                  color: '#0f5166',
                  fontSize: '18px',
                  fontWeight: 'bold'
                }}>₹{p.price.toFixed(2)}</div>
              </>
            )}
          </div>

          <div style={{
            display: 'flex',
            gap: '8px'
          }}>
            <button
              style={{
                backgroundColor: p.inStock ? '#0f5166' : '#d1d5db',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: p.inStock ? 'pointer' : 'not-allowed',
                transition: 'background-color 0.2s ease'
              }}
              disabled={!p.inStock}
              onClick={() => dispatch({ type: "ADD_ITEM", payload: { id: p.id, title: p.title, price: p.price } })}
            >
              Add to Cart
            </button>
            {p.actionStyle === "oos" && (
              <button style={{
                backgroundColor: '#d1d5db',
                color: '#6b7280',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'not-allowed'
              }} disabled>Out Of Stock</button>
            )}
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
      <div style={{
        maxWidth: 1150,
        margin: '0 auto',
        padding: '0 16px'
      }}>
        <h2 style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '20px'
        }}>Combos</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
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
    <footer style={{
      background: "#fff",
      padding: "20px 0",
      marginTop: 30,
      borderTop: "1px solid #e6eef0",
      color: "#6b7280",
      fontSize: 13,
      textAlign: "center"
    }}>
      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "0 16px" }}>
        © {new Date().getFullYear()} NP Fish Company — sample UI
      </div>
    </footer>
  );
}

// ---------------- MAIN APP ----------------
function Combos() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <CartProvider>
        <>
          <style>{globalCSS}</style>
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

export default Combos;