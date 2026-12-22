"use client";

import { useRef, useState } from "react";
import { cedis } from "@/lib/money";
import { spark } from "@/lib/motion";
import { Mark } from "../Logo";
import { Roll } from "../Roll";
import { ART, MENU } from "./art";

const PRODUCTS = [
  { id: "sobolo", name: "Sobolo 500ml", category: "Drinks", price: 12 },
  { id: "water", name: "Sachet water, bag", category: "Drinks", price: 10 },
  { id: "bread", name: "Butter bread", category: "Bakery", price: 18 },
  { id: "pie", name: "Meat pie", category: "Bakery", price: 15 },
  { id: "eggs", name: "Eggs, tray of 30", category: "Groceries", price: 65 },
  { id: "oil", name: "Palm oil 1L", category: "Groceries", price: 38 },
  { id: "rice", name: "Local rice 5kg", category: "Groceries", price: 120 },
  { id: "soap", name: "Bar soap", category: "Household", price: 9 },
];
const CATEGORIES = ["All", "Drinks", "Bakery", "Groceries", "Household"];
const PAYMENTS = [
  { name: "Cash", icon: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></> },
  { name: "Card", icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></> },
  { name: "MoMo", icon: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></> },
];
const CONFETTI = Array.from({ length: 16 }, (_, i) => i);

type Cart = Record<string, number>;

function Icon({ size, children, weight = 2 }: { size: number; children: React.ReactNode; weight?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

/** A working till with a sample shop. Nothing is saved or sent anywhere. */
export function Till() {
  const [cart, setCart] = useState<Cart>({ sobolo: 2, bread: 1 });
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [payment, setPayment] = useState("MoMo");
  const [paid, setPaid] = useState(false);
  const linesBox = useRef<HTMLDivElement>(null);

  const setQuantity = (id: string, quantity: number) =>
    setCart((old) => {
      const next = { ...old };
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return next;
    });
  const add = (id: string) => {
    if (paid) { setPaid(false); setCart({ [id]: 1 }); }
    else setQuantity(id, (cart[id] ?? 0) + 1);
    // The order list is short, so bring the product just tapped into view.
    requestAnimationFrame(() => {
      const box = linesBox.current;
      const line = box?.querySelector<HTMLElement>(`[data-line="${id}"]`);
      if (box && line) box.scrollTop = line.offsetTop - box.offsetTop - 8;
    });
  };
  const newSale = () => { setPaid(false); setCart({}); };

  const wanted = query.trim().toLowerCase();
  const shown = PRODUCTS.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(wanted));
  const lines = PRODUCTS.filter((p) => cart[p.id]);
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  return (
    <div className="till-box">
      <div className="till">
        <div className="till-side" aria-hidden="true">
          <div className="till-brand"><Mark size={28} tone="dark" />Archer POS</div>
          <div className="till-user">Ama · ADMIN</div>
          {MENU.map(([name, icon]) => (
            <div key={name} className="till-menu" data-on={name === "POS" || undefined}>{icon}<span>{name}</span>{name === "Inventory" && <b>3</b>}</div>
          ))}
        </div>

        <div className="till-shop">
          <div className="till-top">
            <div className="till-find">
              <label>
                <Icon size={16}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Icon>
                <input type="search" aria-label="Search the sample shop" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
              </label>
              <div className="till-scanner"><Icon size={16}><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 7v10M12 7v10M17 7v10" /></Icon>Scanner ready</div>
            </div>
            <div role="group" aria-label="Filter by category" className="till-cats">
              {CATEGORIES.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
            </div>
          </div>
          <div className="till-grid">
            {shown.length === 0 && <p className="till-none">No products found</p>}
            {shown.map((p) => {
              const count = paid ? 0 : (cart[p.id] ?? 0);
              return (
                <button key={p.id} type="button" className="till-product" data-on={count > 0 || undefined} onClick={(e) => { add(p.id); spark(e); }}>
                  <span className="till-art">{ART[p.id]}{count > 0 && <span key={count} className="till-count" aria-hidden="true">{count}</span>}</span>
                  <span className="till-name">{p.name}</span>
                  <span className="till-cat">{p.category}</span>
                  <span className="till-price">{cedis(p.price)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="till-order">
          <p className="sr-only" role="status">{paid ? "Sale complete" : `Total ${cedis(total)}`}</p>
          {paid ? (
            <div className="till-paid">
              <span className="till-tick">
                <Icon size={34} weight={3}><path d="M4 12l5 5L20 6" pathLength={1} /></Icon>
                {CONFETTI.map((i) => <i key={i} aria-hidden="true" style={{ "--i": i } as React.CSSProperties} />)}
              </span>
              <strong>Sale complete</strong>
              <span>{cedis(total)} {payment === "Cash" ? "paid in cash" : `paid by ${payment}`}</span>
              <button type="button" className="till-main-button" onClick={newSale}>New sale</button>
            </div>
          ) : (
            <>
              <div className="till-order-top">
                <span>Current Order</span>
                <button type="button" aria-label="Clear order" onClick={() => setCart({})}><Icon size={17}><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6" /></Icon></button>
              </div>
              <div ref={linesBox} className="till-lines">
                {lines.length === 0 && <div className="till-empty"><strong>Cart is empty</strong><span>Tap a product to add it</span></div>}
                {lines.map((p) => {
                  const quantity = cart[p.id];
                  return (
                    <div key={p.id} data-line={p.id} className="till-line">
                      <div className="till-line-top"><div><strong>{p.name}</strong><small>{cedis(p.price)} each</small></div><b><Roll value={cedis(p.price * quantity)} /></b></div>
                      <div className="till-line-bottom">
                        <div>
                          <button type="button" aria-label={`One less ${p.name}`} onClick={() => setQuantity(p.id, quantity - 1)}>−</button>
                          <span>{quantity}</span>
                          <button type="button" aria-label={`One more ${p.name}`} onClick={() => setQuantity(p.id, quantity + 1)}>+</button>
                        </div>
                        <button type="button" aria-label={`Remove ${p.name}`} onClick={() => setQuantity(p.id, 0)}>Remove</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="till-pay">
                <div className="till-sub"><span>Subtotal</span><span>{cedis(total)}</span></div>
                <div className="till-total"><span>Total</span><strong><Roll value={cedis(total)} /></strong></div>
                <div role="group" aria-label="Payment method" className="till-methods">
                  {PAYMENTS.map((m) => <button key={m.name} type="button" aria-pressed={payment === m.name} onClick={() => setPayment(m.name)}><Icon size={19}>{m.icon}</Icon>{m.name}</button>)}
                </div>
                <button type="button" className="till-main-button till-charge" disabled={total === 0} onClick={() => setPaid(true)}>
                  Charge · {cedis(total)}<Icon size={18}><path d="M5 12h14M12 5l7 7-7 7" /></Icon>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
