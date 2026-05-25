import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  SearchIcon,
  UserIcon,
  HeartIcon,
  CartIcon,
  MenuIcon,
  ChevronDown,
} from "../common/Icons";
import { CATEGORIES } from "../../data";
import "./Header.css";

/* ─── Mega-menu data ─────────────────────────────────────────── */
const SHOP_MENU = {
  Layout: [
    "1. Filter Sidebar",
    "2. Filter Top",
    "3. Filter Drawer",
    "4. Without Filter",
    "5. Collection - 2 columns",
    "6. Collection - 3 columns",
    "7. Collection - 4 columns",
  ],
  Features: [
    "Banner Image",
    "Banner No Image",
    "Banner Split",
    "Collection list",
    "Sub Collection",
    "Pagination",
    "Infinity",
    "Load More",
  ],
  "Hover Style": [
    "Hover Style 1",
    "Hover Style 2",
    "Hover Style 3",
    "Hover Style 4",
    "Hover Style 5",
    "Hover Style 6",
    "Hover Style 7",
    "Hover Style 8",
  ],
};

/* ─── Login Modal ────────────────────────────────────────────── */
function LoginModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login"); // "login" | "register"

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle auth logic here
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <h2 className="modal__title">{mode === "login" ? "Login" : "Register"}</h2>
        <p className="modal__subtitle">
          {mode === "login"
            ? "Please enter your e-mail and password:"
            : "Create your account below:"}
        </p>

        <form className="modal__form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="modal__field">
              <label className="modal__label">Name</label>
              <input
                type="text"
                className="modal__input"
                placeholder="Your full name"
                required
              />
            </div>
          )}

          <div className="modal__field">
            <label className="modal__label">Email</label>
            <input
              type="email"
              className="modal__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="modal__field">
            <label className="modal__label">Password</label>
            <input
              type="password"
              className="modal__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {mode === "login" && (
            <div className="modal__forgot">
              <button
                type="button"
                className="modal__link"
                onClick={() => {}}
              >
                Forgot your password?
              </button>
            </div>
          )}

          <button type="submit" className="modal__submit">
            {mode === "login" ? "LOGIN" : "REGISTER"}
          </button>
        </form>

        <p className="modal__switch">
          {mode === "login" ? (
            <>
              New customer?{" "}
              <button
                type="button"
                className="modal__link modal__link--underline"
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                className="modal__link modal__link--underline"
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/* ─── Cart Drawer ────────────────────────────────────────────── */
function CartDrawer({ onClose, cartItems = [] }) {
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="cart-drawer">
        <div className="cart-drawer__header">
          <span className="cart-drawer__title">
            Cart <span className="cart-drawer__count">{cartItems.length}</span>
          </span>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        <div className="cart-drawer__divider" />

        <div className="cart-drawer__body">
          {cartItems.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </div>
              <p className="cart-drawer__empty-text">No products in the cart.</p>
            </div>
          ) : (
            <ul className="cart-drawer__items">
              {cartItems.map((item, i) => (
                <li key={i} className="cart-drawer__item">
                  <img src={item.image} alt={item.name} className="cart-drawer__item-img" />
                  <div className="cart-drawer__item-info">
                    <p className="cart-drawer__item-name">{item.name}</p>
                    <p className="cart-drawer__item-price">${item.price.toFixed(2)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer__footer">
            <Link to="/cart" className="cart-drawer__checkout" onClick={onClose}>
              CHECKOUT
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}

/* ─── Search Overlay ─────────────────────────────────────────── */
function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-overlay__inner" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          type="text"
          className="search-overlay__input"
          placeholder="Search for products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="search-overlay__close" onClick={onClose} aria-label="Close search">
          ×
        </button>
      </div>
    </div>
  );
}

/* ─── Main Header ────────────────────────────────────────────── */
export default function Header({ onMenuOpen, cartItems = [], wishlistCount = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [megaTop, setMegaTop] = useState(80);
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateMegaTop = () => {
      if (headerRef.current) {
        setMegaTop(headerRef.current.getBoundingClientRect().bottom);
      }
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      updateMegaTop();
    };
    updateMegaTop();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updateMegaTop);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateMegaTop);
    };
  }, []);

  // Close modals on route change
  useEffect(() => {
    setLoginOpen(false);
    setCartOpen(false);
    setSearchOpen(false);
    setShopOpen(false);
  }, [location.pathname]);

  // Lock body scroll when modals open
  useEffect(() => {
    document.body.style.overflow =
      loginOpen || cartOpen || searchOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [loginOpen, cartOpen, searchOpen]);

  const isShop = location.pathname === "/shop";

  return (
    <>
      {/* ── Header bar ─────────────────────────── */}
      <header
        ref={headerRef}
        className={`header ${scrolled ? "header--scrolled" : ""}`}
      >
        <div className="header__inner">

          {/* Hamburger */}
          <button
            className="header__hamburger"
            onClick={onMenuOpen}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>

          {/* Logo */}
          <Link to="/" className="header__logo">
            <img src="/logo-shooz.png" alt="Shooz" className="header__logo-img" />
          </Link>

          {/* Nav */}
          <nav className="header__nav" aria-label="Main navigation">
            <Link to="/" className="header__nav-link">Home</Link>

            {/* Shop mega menu */}
            <div
              className="header__nav-item"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <Link
                to="/shop"
                className={`header__nav-link ${isShop ? "active" : ""}`}
              >
                Shop <ChevronDown />
              </Link>

              <div
                className={`mega-menu ${shopOpen ? "mega-menu--open" : ""}`}
                style={{ top: megaTop }}
              >
                <div className="mega-menu__cols">
                  {Object.entries(SHOP_MENU).map(([heading, items]) => (
                    <div key={heading} className="mega-menu__col">
                      <p className="mega-menu__heading">{heading}</p>
                      <ul>
                        {items.map((item) => (
                          <li key={item}>
                            <a
                              onClick={() => {
                                navigate("/shop");
                                setShopOpen(false);
                              }}
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Category image cards */}
                  <div className="mega-menu__cats">
                    {CATEGORIES.slice(0, 2).map((cat) => (
                      <div
                        key={cat.name}
                        className="mega-menu__cat-card"
                        onClick={() => {
                          navigate("/shop");
                          setShopOpen(false);
                        }}
                      >
                        <img src={cat.image} alt={cat.name} />
                        <p className="mega-menu__cat-name">{cat.name}</p>
                        <span className="mega-menu__cat-count">
                          {cat.count} products
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button className="header__nav-link">
              Product <ChevronDown />
            </button>
            <button className="header__nav-link">
              Blog <ChevronDown />
            </button>
            <button className="header__nav-link">
              Pages <ChevronDown />
            </button>
            <button className="header__nav-link header__nav-link--buynow">
              Buy Now
              <span className="header__sale-badge">Sale</span>
            </button>
          </nav>

          {/* Action icons */}
          <div className="header__actions">
            {/* Search */}
            <button
              className="header__action-btn"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>

            {/* Account / Login */}
            <button
              className="header__action-btn"
              aria-label="Account"
              onClick={() => setLoginOpen(true)}
            >
              <UserIcon />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="header__action-btn header__action-wishlist"
              aria-label="Wishlist"
            >
              <HeartIcon />
              <span className="header__badge">{wishlistCount}</span>
            </Link>

            {/* Cart */}
            <button
              className="header__action-btn header__action-cart"
              aria-label="Cart"
              onClick={() => setCartOpen(true)}
            >
              <CartIcon />
              <span className="header__cart-count">({cartItems.length})</span>
            </button>
          </div>

        </div>
      </header>

      {/* ── Portals ────────────────────────────── */}
      {loginOpen  && <LoginModal  onClose={() => setLoginOpen(false)} />}
      {cartOpen   && <CartDrawer  onClose={() => setCartOpen(false)}  cartItems={cartItems} />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}
