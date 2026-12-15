"use client";

import React, { useState } from "react";
import Link from "next/link";
import "../ritulite-home.css";
import "./ritulite-account.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { AuthCard } from "@/components/auth/AuthCard";

type AccountTab = "orders" | "subscriptions" | "addresses" | "settings";

interface DemoOrder {
  id: string;
  date: string;
  status: "Delivered" | "In Transit";
  total: number;
  tracking: string;
  address: string;
  items: {
    title: string;
    variantTitle: string;
    price: number;
    quantity: number;
    thumbnail?: string;
  }[];
}

interface DemoSub {
  id: string;
  title: string;
  variant: string;
  price: number;
  cadence: string;
  nextShip: string;
  paused: boolean;
  skipped: boolean;
}

interface SavedAddress {
  id: string;
  name: string;
  street: string;
  cityLine: string;
  phone: string;
  isDefault: boolean;
}

const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: "#RTL-1042",
    date: "Dec 08, 2026",
    status: "In Transit",
    total: 70.2,
    tracking: "USPS 9400 1118 9922 3841",
    address: "742 Evergreen Terrace, Austin, TX 78701",
    items: [
      {
        title: "Forest Guard- Immunity Boost",
        variantTitle: "Freeze Dried (Subscribe & Save 20%)",
        price: 31.2,
        quantity: 1,
      },
      {
        title: "Daily Edge Coffee",
        variantTitle: "Medium Roast",
        price: 39,
        quantity: 1,
      },
    ],
  },
  {
    id: "#RTL-1018",
    date: "Nov 14, 2026",
    status: "Delivered",
    total: 58.0,
    tracking: "USPS 9400 1118 9922 1094",
    address: "742 Evergreen Terrace, Austin, TX 78701",
    items: [
      {
        title: "Deep Rest",
        variantTitle: "Blueberry",
        price: 40,
        quantity: 1,
      },
      {
        title: "Walnut & Brushed Steel Scoop",
        variantTitle: "25ml Scoop",
        price: 18,
        quantity: 1,
      },
    ],
  },
];

const INITIAL_SUBS: DemoSub[] = [
  {
    id: "sub-1",
    title: "Forest Guard- Immunity Boost",
    variant: "Freeze Dried",
    price: 31.2,
    cadence: "Every 30 days",
    nextShip: "Jan 07, 2027",
    paused: false,
    skipped: false,
  },
  {
    id: "sub-2",
    title: "Daily Edge Coffee",
    variant: "Medium Roast",
    price: 30.4,
    cadence: "Every 30 days",
    nextShip: "Jan 14, 2027",
    paused: false,
    skipped: false,
  },
];

const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    name: "Maya Chen",
    street: "742 Evergreen Terrace, Apt 4B",
    cityLine: "Austin, TX 78701, United States",
    phone: "+1 (512) 555-0194",
    isDefault: true,
  },
  {
    id: "addr-2",
    name: "Maya Chen (Studio)",
    street: "1205 S Congress Ave, Suite 210",
    cityLine: "Austin, TX 78704, United States",
    phone: "+1 (512) 555-0148",
    isDefault: false,
  },
];

export default function AccountPage() {
  const { addItem } = useCart();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [tab, setTab] = useState<AccountTab>("orders");
  const [orderFilter, setOrderFilter] = useState<"All" | "In Transit" | "Delivered">("All");
  const [expandedOrder, setExpandedOrder] = useState<string | null>("#RTL-1042");

  const [subs, setSubs] = useState<DemoSub[]>(INITIAL_SUBS);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [showNewAddr, setShowNewAddr] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStreet, setNewStreet] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newPhone, setNewPhone] = useState("");

  const [firstName, setFirstName] = useState(user?.firstName || "Maya");
  const [lastName, setLastName] = useState(user?.lastName || "Chen");
  const [email, setEmail] = useState(user?.email || "maya@ritulite.com");
  const [phone, setPhone] = useState("+1 (512) 555-0194");
  const [smsUpdates, setSmsUpdates] = useState(true);
  const [emailDrops, setEmailDrops] = useState(true);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const visibleOrders =
    orderFilter === "All"
      ? INITIAL_ORDERS
      : INITIAL_ORDERS.filter((o) => o.status === orderFilter);

  const handleReorder = (order: DemoOrder) => {
    order.items.forEach((it) => {
      addItem({
        title: it.title,
        variantTitle: it.variantTitle,
        price: it.price,
        quantity: it.quantity,
        thumbnail: it.thumbnail,
      });
    });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newStreet.trim() || !newCity.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        name: newName.trim(),
        street: newStreet.trim(),
        cityLine: newCity.trim(),
        phone: newPhone.trim() || phone,
        isDefault: prev.length === 0,
      },
    ]);
    setNewName("");
    setNewStreet("");
    setNewCity("");
    setNewPhone("");
    setShowNewAddr(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice("Account preferences saved.");
    setTimeout(() => setSavedNotice(null), 3000);
  };

  if (!isLoading && !isAuthenticated) {
    return (
      <>
        <SiteHeader />
        <main className="auth-stage">
          <AuthCard initialMode="login" redirectTo="/account" />
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />

      <main className="acc-page">
        <div className="acc-container">
          {/* Member Header Banner */}
          <section className="acc-hero-card">
            <div className="acc-user-left">
              <div className="acc-avatar">
                {(user?.firstName || firstName || "M")[0]}
                {(user?.lastName || lastName || "R")[0]}
              </div>
              <div>
                <div className="acc-eyebrow">RITULITE MEMBER PORTAL</div>
                <h1 className="acc-name">
                  Welcome back, {user?.firstName || firstName} {user?.lastName || lastName}
                </h1>
                <div className="acc-email">{user?.email || email}</div>
              </div>
            </div>

            <div className="acc-stats-row">
              <div className="acc-stat-pill">
                <strong>{INITIAL_ORDERS.length}</strong>
                <span>Orders</span>
              </div>
              <div className="acc-stat-pill">
                <strong>{subs.filter((s) => !s.paused).length}</strong>
                <span>Active Subs</span>
              </div>
              <div className="acc-stat-pill">
                <strong>{addresses.length}</strong>
                <span>Addresses</span>
              </div>
              <button
                type="button"
                onClick={() => void logout()}
                className="acc-stat-pill"
                style={{
                  cursor: "pointer",
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  color: "#fff",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontSize: "12px", fontWeight: 600 }}>Sign out</span>
              </button>
            </div>
          </section>

          <div className="acc-grid">
            {/* Sidebar / Mobile Horizontal Tabs */}
            <aside className="acc-sidebar" role="tablist" aria-label="Account sections">
              <button
                type="button"
                role="tab"
                className="acc-tab-btn"
                aria-selected={tab === "orders"}
                onClick={() => setTab("orders")}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
                  <path d="M3.27 6.96L12 12.01l8.73-5.05" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
                <span>Orders</span>
              </button>

              <button
                type="button"
                role="tab"
                className="acc-tab-btn"
                aria-selected={tab === "subscriptions"}
                onClick={() => setTab("subscriptions")}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
                <span>Subscriptions</span>
              </button>

              <button
                type="button"
                role="tab"
                className="acc-tab-btn"
                aria-selected={tab === "addresses"}
                onClick={() => setTab("addresses")}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Addresses</span>
              </button>

              <button
                type="button"
                role="tab"
                className="acc-tab-btn"
                aria-selected={tab === "settings"}
                onClick={() => setTab("settings")}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <span>Account Settings</span>
              </button>
            </aside>

            {/* Right Content Area */}
            <div className="acc-panel">
              {/* TAB 1: ORDERS */}
              {tab === "orders" && (
                <section className="acc-section-card">
                  <div className="acc-section-head">
                    <h2 className="acc-section-title">Order History</h2>
                    <div className="acc-filter-row">
                      {(["All", "In Transit", "Delivered"] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          className={`acc-filter-pill ${orderFilter === f ? "active" : ""}`}
                          onClick={() => setOrderFilter(f)}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="acc-order-list">
                    {visibleOrders.map((order) => {
                      const isOpen = expandedOrder === order.id;
                      return (
                        <article key={order.id} className="acc-order-card">
                          <div className="acc-order-top">
                            <div>
                              <div className="acc-order-id">{order.id}</div>
                              <div className="acc-order-date">
                                Placed on {order.date}
                              </div>
                            </div>

                            <div className="acc-order-right">
                              <span
                                className={`acc-status-badge ${
                                  order.status === "Delivered"
                                    ? "acc-status-delivered"
                                    : "acc-status-transit"
                                }`}
                              >
                                {order.status}
                              </span>
                              <span className="acc-order-total">
                                ${order.total.toFixed(2)}
                              </span>
                              <button
                                type="button"
                                className="acc-btn-sm acc-btn-outline"
                                onClick={() =>
                                  setExpandedOrder(isOpen ? null : order.id)
                                }
                              >
                                {isOpen ? "Hide" : "Details"}
                              </button>
                            </div>
                          </div>

                          {isOpen && (
                            <div className="acc-order-body">
                              <div className="acc-order-items">
                                {order.items.map((it) => (
                                  <div
                                    key={`${order.id}-${it.title}`}
                                    className="acc-order-item"
                                  >
                                    <div className="acc-order-item-left">
                                      <div className="acc-mini-thumb">
                                        <svg width="20" height="24" viewBox="0 0 28 32" fill="none">
                                          <rect x="4" y="3" width="20" height="26" rx="4" fill="#FFFFFF" stroke="#3A5A40" strokeWidth="1.6" />
                                          <circle cx="14" cy="13" r="4" fill="#E9EDE2" stroke="#588157" strokeWidth="1.2" />
                                        </svg>
                                      </div>
                                      <div>
                                        <div style={{ fontWeight: 600 }}>
                                          {it.title} &times; {it.quantity}
                                        </div>
                                        <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                                          {it.variantTitle}
                                        </div>
                                      </div>
                                    </div>
                                    <strong>
                                      ${(it.price * it.quantity).toFixed(2)}
                                    </strong>
                                  </div>
                                ))}
                              </div>

                              <div className="acc-order-actions">
                                <div>
                                  <div>Tracking: {order.tracking}</div>
                                  <div>Ship to: {order.address}</div>
                                </div>
                                <button
                                  type="button"
                                  className="acc-btn-sm acc-btn-primary"
                                  onClick={() => handleReorder(order)}
                                >
                                  Reorder to Bag
                                </button>
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* TAB 2: SUBSCRIPTIONS */}
              {tab === "subscriptions" && (
                <section className="acc-section-card">
                  <div className="acc-section-head">
                    <h2 className="acc-section-title">
                      Subscribe &amp; Save (20% Off)
                    </h2>
                    <Link href="/shop" className="acc-btn-sm acc-btn-outline">
                      + Add Ritual
                    </Link>
                  </div>

                  <div className="acc-order-list">
                    {subs.map((sub) => (
                      <article key={sub.id} className="acc-sub-card">
                        <div className="acc-sub-top">
                          <div>
                            <div style={{ fontSize: "16px", fontWeight: 700 }}>
                              {sub.title}
                            </div>
                            <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                              {sub.variant} &bull; ${sub.price.toFixed(2)} / box
                            </div>
                          </div>
                          <div>
                            <span
                              className={`acc-status-badge ${
                                sub.paused
                                  ? "acc-status-transit"
                                  : "acc-status-delivered"
                              }`}
                            >
                              {sub.paused
                                ? "Paused"
                                : sub.skipped
                                  ? "Next Box Skipped"
                                  : `Next Ship: ${sub.nextShip}`}
                            </span>
                          </div>
                        </div>

                        <div className="acc-sub-controls">
                          <select
                            className="acc-select"
                            value={sub.cadence}
                            aria-label={`Delivery frequency for ${sub.title}`}
                            onChange={(e) =>
                              setSubs((prev) =>
                                prev.map((s) =>
                                  s.id === sub.id
                                    ? { ...s, cadence: e.target.value }
                                    : s
                                )
                              )
                            }
                          >
                            <option value="Every 14 days">Every 2 weeks</option>
                            <option value="Every 30 days">Every 4 weeks</option>
                            <option value="Every 45 days">Every 6 weeks</option>
                            <option value="Every 60 days">Every 8 weeks</option>
                          </select>

                          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                            <button
                              type="button"
                              className="acc-btn-sm acc-btn-outline"
                              onClick={() =>
                                setSubs((prev) =>
                                  prev.map((s) =>
                                    s.id === sub.id
                                      ? { ...s, skipped: !s.skipped }
                                      : s
                                  )
                                )
                              }
                            >
                              {sub.skipped ? "Unskip Box" : "Skip Next Box"}
                            </button>
                            <button
                              type="button"
                              className="acc-btn-sm acc-btn-primary"
                              onClick={() =>
                                setSubs((prev) =>
                                  prev.map((s) =>
                                    s.id === sub.id
                                      ? { ...s, paused: !s.paused }
                                      : s
                                  )
                                )
                              }
                            >
                              {sub.paused ? "Resume" : "Pause"}
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* TAB 3: ADDRESSES */}
              {tab === "addresses" && (
                <section className="acc-section-card">
                  <div className="acc-section-head">
                    <h2 className="acc-section-title">Saved Addresses</h2>
                    <button
                      type="button"
                      className="acc-btn-sm acc-btn-primary"
                      onClick={() => setShowNewAddr((v) => !v)}
                    >
                      {showNewAddr ? "Cancel" : "+ Add Address"}
                    </button>
                  </div>

                  {showNewAddr && (
                    <form
                      onSubmit={handleAddAddress}
                      style={{
                        marginBottom: "18px",
                        padding: "16px",
                        borderRadius: "16px",
                        background: "var(--cream)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div className="acc-form-grid">
                        <div className="acc-field">
                          <label>Full Name</label>
                          <input
                            required
                            className="acc-input"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            placeholder="Maya Chen"
                          />
                        </div>
                        <div className="acc-field">
                          <label>Phone</label>
                          <input
                            className="acc-input"
                            value={newPhone}
                            onChange={(e) => setNewPhone(e.target.value)}
                            placeholder="+1 (512) 555-0194"
                          />
                        </div>
                        <div className="acc-field">
                          <label>Street Address</label>
                          <input
                            required
                            className="acc-input"
                            value={newStreet}
                            onChange={(e) => setNewStreet(e.target.value)}
                            placeholder="123 Ritual Way, Apt 2"
                          />
                        </div>
                        <div className="acc-field">
                          <label>City, State, ZIP</label>
                          <input
                            required
                            className="acc-input"
                            value={newCity}
                            onChange={(e) => setNewCity(e.target.value)}
                            placeholder="Austin, TX 78701"
                          />
                        </div>
                      </div>
                      <div style={{ marginTop: "12px" }}>
                        <button type="submit" className="acc-btn-sm acc-btn-primary">
                          Save Address
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="acc-addr-grid">
                    {addresses.map((addr) => (
                      <article
                        key={addr.id}
                        className={`acc-addr-card ${addr.isDefault ? "default" : ""}`}
                      >
                        <div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              marginBottom: "6px",
                            }}
                          >
                            <strong>{addr.name}</strong>
                            {addr.isDefault && (
                              <span className="acc-status-badge acc-status-delivered">
                                Default
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.55 }}>
                            <div>{addr.street}</div>
                            <div>{addr.cityLine}</div>
                            <div>{addr.phone}</div>
                          </div>
                        </div>

                        <div style={{ display: "flex", gap: "8px" }}>
                          {!addr.isDefault && (
                            <button
                              type="button"
                              className="acc-btn-sm acc-btn-outline"
                              onClick={() =>
                                setAddresses((prev) =>
                                  prev.map((a) => ({
                                    ...a,
                                    isDefault: a.id === addr.id,
                                  }))
                                )
                              }
                            >
                              Set Default
                            </button>
                          )}
                          <button
                            type="button"
                            className="acc-btn-sm acc-btn-outline"
                            onClick={() =>
                              setAddresses((prev) =>
                                prev.filter((a) => a.id !== addr.id)
                              )
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* TAB 4: ACCOUNT SETTINGS */}
              {tab === "settings" && (
                <section className="acc-section-card">
                  <div className="acc-section-head">
                    <h2 className="acc-section-title">Account Settings</h2>
                  </div>

                  {savedNotice && (
                    <div className="acc-toast" style={{ marginBottom: "16px" }}>
                      &#10003; {savedNotice}
                    </div>
                  )}

                  <form onSubmit={handleSaveProfile}>
                    <div className="acc-form-grid">
                      <div className="acc-field">
                        <label>First Name</label>
                        <input
                          className="acc-input"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div className="acc-field">
                        <label>Last Name</label>
                        <input
                          className="acc-input"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                      <div className="acc-field">
                        <label>Email Address</label>
                        <input
                          type="email"
                          className="acc-input"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="acc-field">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          className="acc-input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: "20px",
                        paddingTop: "16px",
                        borderTop: "1px solid var(--border)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        fontSize: "13.5px",
                      }}
                    >
                      <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={smsUpdates}
                          onChange={(e) => setSmsUpdates(e.target.checked)}
                          style={{ accentColor: "var(--forest)", width: "16px", height: "16px" }}
                        />
                        <span>Receive SMS delivery &amp; subscription reminders</span>
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={emailDrops}
                          onChange={(e) => setEmailDrops(e.target.checked)}
                          style={{ accentColor: "var(--forest)", width: "16px", height: "16px" }}
                        />
                        <span>Early access to seasonal freeze-dried fruit drops</span>
                      </label>
                    </div>

                    <div style={{ marginTop: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <button type="submit" className="acc-btn-sm acc-btn-primary">
                        Save Changes
                      </button>
                      <Link href="/shop" className="acc-btn-sm acc-btn-outline">
                        Back to Shop
                      </Link>
                    </div>
                  </form>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
