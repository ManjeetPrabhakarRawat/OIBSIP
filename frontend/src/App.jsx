import React, { useEffect, useMemo, useState } from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Pizza,
  Menu as MenuIcon,
  X,
  Plus,
  Minus,
  Clock3,
  MapPin,
  ArrowRight,
  LogOut,
  PackageCheck,
} from "lucide-react";
import api from "./api";

const money = (n) => `₹${Number(n || 0).toFixed(0)}`;
const fallback =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900";
function Header({ count, user, logout }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <Pizza size={22} />
        </span>
        <span>
          CRUSTORA<small> PIZZA, PERFECTED.</small>
        </span>
      </Link>
      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <MenuIcon />}
      </button>
      <nav className={open ? "nav open" : "nav"}>
        <Link to="/menu">Our menu</Link>
        <Link to="/orders">My orders</Link>
        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        {user ? (
          <button className="nav-link" onClick={logout}>
            <LogOut size={15} /> Sign out
          </button>
        ) : (
          <>
            <Link to="/login">Customer sign in</Link>
            <Link to="/admin/login">Admin</Link>
          </>
        )}
        <Link className="cart-link" to="/cart">
          <ShoppingBag size={17} /> Cart <b>{count}</b>
        </Link>
      </nav>
    </header>
  );
}
function App() {
  const [products, setProducts] = useState([]),
    [cart, setCart] = useState(() =>
      JSON.parse(localStorage.getItem("crustora_cart") || "[]"),
    );
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("crustora_user") || "null"),
  );
  const [toast, setToast] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    api
      .get("/products")
      .then((r) => setProducts(r.data.products))
      .catch(() =>
        setToast("Could not connect to menu API. Start the backend."),
      );
  }, []);
  useEffect(
    () => localStorage.setItem("crustora_cart", JSON.stringify(cart)),
    [cart],
  );
  const count = cart.reduce((n, x) => n + x.quantity, 0);
  const add = (p) => {
    setCart((old) => {
      const found = old.find((x) => x.productId === p._id);
      return found
        ? old.map((x) =>
            x.productId === p._id
              ? { ...x, quantity: Math.min(10, x.quantity + 1) }
              : x,
          )
        : [
            ...old,
            {
              productId: p._id,
              name: p.name,
              price: p.price,
              image: p.image,
              quantity: 1,
            },
          ];
    });
    setToast(`${p.name} added to cart`);
  };
  const change = (id, delta) =>
    setCart((old) =>
      old
        .map((x) =>
          x.productId === id ? { ...x, quantity: x.quantity + delta } : x,
        )
        .filter((x) => x.quantity > 0),
    );
  const logout = () => {
    localStorage.removeItem("crustora_token");
    localStorage.removeItem("crustora_user");
    setUser(null);
    navigate("/");
  };
  const auth = (data) => {
    localStorage.setItem("crustora_token", data.token);
    localStorage.setItem("crustora_user", JSON.stringify(data.user));
    setUser(data.user);
    navigate(data.user.role === "admin" ? "/admin" : "/");
  };
  return (
    <>
      <Header count={count} user={user} logout={logout} />
      {toast && (
        <div className="toast" onClick={() => setToast("")}>
          {toast} <X size={14} />
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home products={products} add={add} />} />
        <Route path="/menu" element={<Menu products={products} add={add} />} />
        <Route path="/login" element={<Auth mode="login" onAuth={auth} />} />
        <Route
          path="/register"
          element={<Auth mode="register" onAuth={auth} />}
        />
        <Route
          path="/admin/login"
          element={<Auth mode="admin" onAuth={auth} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              change={change}
              onCheckout={() =>
                user ? navigate("/checkout") : navigate("/login")
              }
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <Checkout cart={cart} user={user} clear={() => setCart([])} />
          }
        />
        <Route path="/orders" element={<Orders user={user} />} />
        <Route
          path="/admin"
          element={
            <Admin
              user={user}
              products={products}
              refresh={() =>
                api.get("/products").then((r) => setProducts(r.data.products))
              }
            />
          }
        />
        <Route path="*" element={<Home products={products} add={add} />} />
      </Routes>
      <Footer />
    </>
  );
}
function Home({ products, add }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">HANDCRAFTED. FIRED TO PERFECTION.</span>
          <h1>
            Good times
            <br />
            are <em>rising.</em>
          </h1>
          <p>
            Big flavour, golden crusts, and the kind of pizza worth gathering
            for.
          </p>
          <Link className="primary-btn" to="/menu">
            Explore the menu <ArrowRight size={17} />
          </Link>
          <div className="hero-meta">
            <span>
              <Clock3 size={16} /> 30–40 min delivery
            </span>
            <span>
              <MapPin size={16} /> Fresh to your door
            </span>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=1200"
            alt="Freshly baked pizza"
          />
        </div>
        <div className="hero-stamp">
          MADE
          <br />
          WITH
          <br />
          LOVE <span>♥</span>
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">THE CROWD FAVOURITES</span>
            <h2>
              Worth every <em>slice.</em>
            </h2>
          </div>
          <Link to="/menu" className="text-link">
            View full menu <ArrowRight size={16} />
          </Link>
        </div>
        <ProductGrid products={products.slice(0, 4)} add={add} />
      </section>
      <section className="promise">
        <div>
          <span className="eyebrow">THE CRUSTORA PROMISE</span>
          <h2>
            Not fast food.
            <br />
            <em>Good food, faster.</em>
          </h2>
        </div>
        <p>
          We start with dough made fresh, layer on ingredients we believe in,
          and bake every order when you ask for it. No shortcuts. Just seriously
          good pizza.
        </p>
      </section>
    </>
  );
}
function ProductGrid({ products, add }) {
  if (!products.length)
    return (
      <p className="empty">
        Menu is loading or no products have been added yet.
      </p>
    );
  return (
    <div className="product-grid">
      {products.map((p) => (
        <article className="product-card" key={p._id}>
          <div className="product-photo">
            <img
              loading="lazy"
              src={p.image || fallback}
              onError={(e) => (e.currentTarget.src = fallback)}
              alt={p.name}
            />
            <span className={p.isVeg ? "veg" : "nonveg"}>
              {p.isVeg ? "VEG" : "NON-VEG"}
            </span>
          </div>
          <div className="product-info">
            <div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
            </div>
            <div className="product-bottom">
              <b>{money(p.price)}</b>
              <button
                className="add-btn"
                onClick={() => add(p)}
                aria-label={`Add ${p.name}`}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
function Menu({ products, add }) {
  const [q, setQ] = useState(""),
    [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(products.map((p) => p.category))];
  const shown = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <main className="page">
      <span className="eyebrow">FRESH FROM OUR OVEN</span>
      <h1>
        Our <em>menu.</em>
      </h1>
      <div className="menu-tools">
        <input
          placeholder="Find your favourite..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="chips">
          {cats.map((c) => (
            <button
              className={cat === c ? "chip active" : "chip"}
              key={c}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <ProductGrid products={shown} add={add} />
    </main>
  );
}
function Auth({ mode, onAuth }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post(
        mode === "admin" ? "/auth/admin/login" : `/auth/${mode}`,
        form,
      );
      onAuth(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to connect. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">
          {mode === "admin" ? "SECURE ADMIN ACCESS" : "WELCOME TO CRUSTORA"}
        </span>
        <h1>
          {mode === "login"
            ? "Good to see you."
            : mode === "admin"
              ? "Admin sign in."
              : "Join the table."}
        </h1>
        {mode === "register" && (
          <input
            required
            minLength="2"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}
        <input
          required
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          required
          minLength="8"
          type="password"
          placeholder="Password (8+ characters)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error && <p className="error">{error}</p>}
        <button className="primary-btn full" disabled={busy}>
          {busy
            ? "Please wait..."
            : mode === "register"
              ? "Create account"
              : "Sign in"}
        </button>
        {mode === "admin" ? (
          <p className="muted">
            Administrator account only.{" "}
            <Link to="/login">Customer sign in</Link>
          </p>
        ) : (
          <p className="muted">
            {mode === "login" ? "New here? " : "Already have an account? "}
            <Link to={mode === "login" ? "/register" : "/login"}>
              {mode === "login" ? "Create an account" : "Sign in"}
            </Link>
          </p>
        )}
      </form>
    </main>
  );
}
function Cart({ cart, change, onCheckout }) {
  const subtotal = cart.reduce((s, x) => s + x.price * x.quantity, 0),
    fee = subtotal >= 499 ? 0 : 49;
  return (
    <main className="page narrow">
      <span className="eyebrow">YOUR ORDER</span>
      <h1>
        The <em>good stuff.</em>
      </h1>
      {!cart.length ? (
        <div className="empty-panel">
          <ShoppingBag size={35} />
          <h2>Your cart is taking a nap.</h2>
          <Link className="primary-btn" to="/menu">
            Find your pizza
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((x) => (
              <div className="cart-row" key={x.productId}>
                <img
                  src={x.image || fallback}
                  onError={(e) => (e.currentTarget.src = fallback)}
                />
                <div className="cart-name">
                  <b>{x.name}</b>
                  <small>{money(x.price)} each</small>
                </div>
                <div className="qty">
                  <button onClick={() => change(x.productId, -1)}>
                    <Minus size={14} />
                  </button>
                  <b>{x.quantity}</b>
                  <button onClick={() => change(x.productId, 1)}>
                    <Plus size={14} />
                  </button>
                </div>
                <strong>{money(x.price * x.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="summary">
            <p>
              Subtotal <b>{money(subtotal)}</b>
            </p>
            <p>
              Delivery <b>{fee ? money(fee) : "FREE"}</b>
            </p>
            <p className="total">
              Total <b>{money(subtotal + fee)}</b>
            </p>
            <button className="primary-btn full" onClick={onCheckout}>
              Continue to checkout <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}
    </main>
  );
}
function Checkout({ cart, user, clear }) {
  const [address, setAddress] = useState(""),
    [method, setMethod] = useState("cod"),
    [error, setError] = useState(""),
    [done, setDone] = useState("");
  const nav = useNavigate();
  const total =
    cart.reduce((s, x) => s + x.price * x.quantity, 0) +
    (cart.reduce((s, x) => s + x.price * x.quantity, 0) >= 499 ? 0 : 49);
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/orders", {
        address,
        paymentMethod: method,
        items: cart.map((x) => ({
          productId: x.productId,
          quantity: x.quantity,
        })),
      });
      setDone(data.order._id);
      clear();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Order could not be placed. Check your connection and stock.",
      );
    }
  };
  if (done)
    return (
      <main className="auth-wrap">
        <div className="auth-card success">
          <PackageCheck size={45} />
          <h1>
            Order <em>placed!</em>
          </h1>
          <p>Your order reference is {done}. Track it in My Orders.</p>
          <button className="primary-btn full" onClick={() => nav("/orders")}>
            View my orders
          </button>
        </div>
      </main>
    );
  if (!user || !cart.length)
    return (
      <main className="page">
        <h1>Checkout</h1>
        <p>Please sign in and add items to your cart first.</p>
        <Link to="/menu">Browse menu</Link>
      </main>
    );
  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">ALMOST THERE</span>
        <h1>
          Delivery <em>details.</em>
        </h1>
        <p className="muted">Ordering as {user.name}</p>
        <textarea
          required
          minLength="8"
          placeholder="Full delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <label className="radio">
          <input
            type="radio"
            checked={method === "cod"}
            onChange={() => setMethod("cod")}
          />{" "}
          Cash on delivery
        </label>
        <label className="radio">
          <input
            type="radio"
            checked={method === "razorpay"}
            onChange={() => setMethod("razorpay")}
          />{" "}
          Razorpay (requires configured payment flow)
        </label>
        <p className="total">
          Total <b>{money(total)}</b>
        </p>
        {method === "razorpay" && (
          <p className="muted">
            Online checkout is not enabled in this starter UI. Choose COD or
            complete Razorpay checkout integration before enabling it.
          </p>
        )}
        {error && <p className="error">{error}</p>}
        <button className="primary-btn full" disabled={method === "razorpay"}>
          Place order
        </button>
      </form>
    </main>
  );
}
function Orders({ user }) {
  const [orders, setOrders] = useState([]),
    [error, setError] = useState("");
  useEffect(() => {
    if (user)
      api
        .get("/orders/mine")
        .then((r) => setOrders(r.data.orders))
        .catch((e) =>
          setError(e.response?.data?.message || "Could not load orders"),
        );
  }, [user]);
  if (!user)
    return (
      <main className="page">
        <h1>
          My <em>orders.</em>
        </h1>
        <Link to="/login">Sign in to view orders</Link>
      </main>
    );
  return (
    <main className="page narrow">
      <span className="eyebrow">YOUR CRUSTORA HISTORY</span>
      <h1>
        My <em>orders.</em>
      </h1>
      {error && <p className="error">{error}</p>}
      {!orders.length ? (
        <p className="empty">No orders yet. Your first favourite is waiting.</p>
      ) : (
        orders.map((o) => (
          <article className="order-card" key={o._id}>
            <div>
              <b>#{o._id.slice(-8).toUpperCase()}</b>
              <small>{new Date(o.createdAt).toLocaleString()}</small>
            </div>
            <span className="status">{o.status}</span>
            <strong>{money(o.total)}</strong>
            <p>{o.items.map((i) => `${i.quantity} × ${i.name}`).join(", ")}</p>
            <small>Payment: {o.paymentStatus}</small>
          </article>
        ))
      )}
    </main>
  );
}
function Admin({ user, products, refresh }) {
  const [orders, setOrders] = useState([]),
    [msg, setMsg] = useState(""),
    [form, setForm] = useState({
      name: "",
      description: "",
      category: "Classic",
      image: "",
      price: "",
      stock: "25",
      isVeg: true,
      featured: false,
    });
  const load = () =>
    api
      .get("/orders/admin/all")
      .then((r) => setOrders(r.data.orders))
      .catch(() => setMsg("Could not load admin orders."));
  useEffect(() => {
    if (user?.role === "admin") load();
  }, [user]);
  if (user?.role !== "admin")
    return (
      <main className="page">
        <h1>
          Admin <em>sign in required.</em>
        </h1>
        <p>Use the separate administrator login to access this dashboard.</p>
        <Link className="primary-btn" to="/admin/login">
          Admin sign in
        </Link>
      </main>
    );
  const update = async (id, status) => {
    try {
      await api.patch(`/orders/${id}/status`, { status });
      await load();
      setMsg("Order status updated.");
    } catch (e) {
      setMsg(e.response?.data?.message || "Update failed");
    }
  };
  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      setForm({
        name: "",
        description: "",
        category: "Classic",
        image: "",
        price: "",
        stock: "25",
        isVeg: true,
        featured: false,
      });
      await refresh();
      setMsg("Product added successfully.");
    } catch (e) {
      setMsg(e.response?.data?.message || "Could not add product.");
    }
  };
  return (
    <main className="page">
      <span className="eyebrow">CRUSTORA OPERATIONS</span>
      <h1>
        Admin <em>dashboard.</em>
      </h1>
      <div className="admin-stats">
        <div>
          <small>Total products</small>
          <b>{products.length}</b>
        </div>
        <div>
          <small>Total orders</small>
          <b>{orders.length}</b>
        </div>
        <div>
          <small>Order value</small>
          <b>{money(orders.reduce((s, o) => s + o.total, 0))}</b>
        </div>
      </div>
      {msg && <p className="muted">{msg}</p>}
      <section className="admin-panel">
        <h2>Add a menu item</h2>
        <form className="admin-product-form" onSubmit={create}>
          <input
            required
            placeholder="Product name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            required
            type="number"
            min="1"
            placeholder="Price (₹)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            type="number"
            min="0"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />
          <input
            className="wide"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <textarea
            className="wide"
            required
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <label className="radio">
            <input
              type="checkbox"
              checked={form.isVeg}
              onChange={(e) => setForm({ ...form, isVeg: e.target.checked })}
            />{" "}
            Vegetarian
          </label>
          <label className="radio">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />{" "}
            Featured
          </label>
          <button className="primary-btn">Add product</button>
        </form>
      </section>
      <h2>Manage products</h2>
      <div className="admin-products">
        {products.map((p) => (
          <div className="admin-order" key={p._id}>
            <div>
              <b>{p.name}</b>
              <small>
                {money(p.price)} · Stock {p.stock} ·{" "}
                {p.available ? "Available" : "Hidden"}
              </small>
            </div>
            <button
              className="chip"
              onClick={async () => {
                try {
                  await api.patch(`/products/${p._id}`, {
                    available: !p.available,
                  });
                  await refresh();
                } catch (e) {
                  setMsg("Product update failed.");
                }
              }}
            >
              {p.available ? "Hide" : "Publish"}
            </button>
          </div>
        ))}
      </div>
      <h2>Recent orders</h2>
      {orders.length === 0 ? (
        <p className="empty">No orders received yet.</p>
      ) : (
        orders.map((o) => (
          <div className="admin-order" key={o._id}>
            <div>
              <b>#{o._id.slice(-8).toUpperCase()}</b>
              <small>
                {o.user?.name || "Customer"} · {money(o.total)}
              </small>
            </div>
            <select
              value={o.status}
              onChange={(e) => update(o._id, e.target.value)}
            >
              {[
                "Order Placed",
                "Order Confirmed",
                "Preparing",
                "Baking",
                "Out for Delivery",
                "Delivered",
                "Cancelled",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        ))
      )}
    </main>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="brand">
        <span className="brand-mark">
          <Pizza />
        </span>
        <span>
          CRUSTORA<small> PIZZA, PERFECTED.</small>
        </span>
      </div>
      <p>Good food. Great company. Every single time.</p>
      <small>
        © {new Date().getFullYear()} CRUSTORA. Made for pizza people.
      </small>
    </footer>
  );
}
export default App;
