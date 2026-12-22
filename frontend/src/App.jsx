import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShoppingBag,
  Phone,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import "./App.css";

const WHATSAPP_NUMBER = "2348100512176";

const slides = [
  {
    image: "/products/look-1.jpeg",
    title: "Dress with confidence.",
    subtitle: "STYLE THAT SPEAKS FOR YOU",
  },
  {
    image: "/products/look-2.jpeg",
    title: "Make every entrance count.",
    subtitle: "ELEVATED FASHION, TIMELESS STYLE",
  },
  {
    image: "/products/look-3.jpeg",
    title: "Your style. Your statement.",
    subtitle: "DISCOVER HOUSE OF SAMTETTO",
  },
  {
    image: "/products/look-4.jpeg",
    title: "Confidence in every detail.",
    subtitle: "MADE TO MAKE AN IMPRESSION",
  },
  {
    image: "/products/look-5.jpeg",
    title: "Own your moment.",
    subtitle: "DRESS WITH CONFIDENCE",
  },
];

const categories = [
  "Unisex Outfits",
  "Bespoke Outfits & Suits",
  "Traditional Clothes",
  "Bridal Wear",
];

const initialProducts = [
  {
    id: 1,
    name: "Unisex Outfit",
    category: "Unisex Outfits",
    price: 0,
    image: "/products/look-1.jpeg",
    colors: ["Black", "Gold", "White"],
  },
  {
    id: 2,
    name: "Bespoke Outfit & Suit",
    category: "Bespoke Outfits & Suits",
    price: 0,
    image: "/products/look-2.jpeg",
    colors: ["Black", "Gold", "White"],
  },
  {
    id: 3,
    name: "Traditional Wear",
    category: "Traditional Clothes",
    price: 0,
    image: "/products/look-3.jpeg",
    colors: ["Black", "Gold", "White"],
  },
  {
    id: 4,
    name: "Bridal Wear",
    category: "Bridal Wear",
    price: 0,
    image: "/products/look-4.jpeg",
    colors: ["White", "Gold"],
  },
];

const money = (amount) =>
  amount > 0
    ? `NGN ${Number(amount).toLocaleString("en-NG")}`
    : "Contact for price";

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedColors, setSelectedColors] = useState({});

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("samtetto-cart")) || [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);

  const [styling, setStyling] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    details: "",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("samtetto-cart", JSON.stringify(cart));
  }, [cart]);

  const closeMenu = () => setMenuOpen(false);

  const filteredProducts =
    activeCategory === "All"
      ? initialProducts
      : initialProducts.filter(
          (product) => product.category === activeCategory
        );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    const color = selectedColors[product.id] || product.colors[0];

    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === product.id && item.color === color
      );

      if (existing) {
        return previous.map((item) =>
          item.id === product.id && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previous,
        { ...product, color, quantity: 1 },
      ];
    });

    setCartOpen(true);
  }

  function updateQuantity(id, color, change) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id && item.color === color
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id, color) {
    setCart((previous) =>
      previous.filter(
        (item) => !(item.id === id && item.color === color)
      )
    );
  }

  function placeOrder() {
    if (!cart.length) return;

    const lines = cart.map(
      (item) =>
        `${item.name} - ${item.color} - Qty: ${item.quantity} - ${
          item.price > 0
            ? money(item.price * item.quantity)
            : "Price to confirm"
        }`
    );

    const message = [
      "Hello House of Samtetto. I would like to place an order.",
      "",
      ...lines,
      "",
      `Total: ${
        cartTotal > 0
          ? money(cartTotal)
          : "Please confirm prices."
      }`,
      "",
      "Please share the next steps.",
    ].join("\n");

    window.open(
      whatsappUrl(message),
      "_blank",
      "noopener,noreferrer"
    );
  }

  function submitStyling(event) {
    event.preventDefault();

    const message = [
      "Hello House of Samtetto. I would like to book a styling session.",
      "",
      `Name: ${styling.name}`,
      `Phone: ${styling.phone}`,
      `Service: ${styling.service}`,
      `Preferred date: ${styling.date || "To be discussed"}`,
      `Additional details: ${styling.details || "None"}`,
    ].join("\n");

    window.open(
      whatsappUrl(message),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="site-shell">
      <div className="top-bar">
        <span>HOUSE OF SAMTETTO</span>
        <span>AVAILABLE 24 HOURS · 7 DAYS A WEEK</span>
      </div>

      <header className="header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-symbol">HS</span>
          <span className="brand-name">
            HOUSE OF SAMTETTO
            <small>DRESS WITH CONFIDENCE</small>
          </span>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav
          className={
            menuOpen
              ? "navigation navigation-open"
              : "navigation"
          }
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#collection" onClick={closeMenu}>E-Shop</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#styling" onClick={closeMenu}>Book Styling</a>
          <a href="#visit" onClick={closeMenu}>Visit Store</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <button
          className="cart-button"
          onClick={() => setCartOpen(true)}
          aria-label="Open shopping cart"
        >
          <ShoppingBag size={19} />
          <span>Cart</span>
          <b>{cartCount}</b>
        </button>
      </header>

      <main>
        <section className="hero" id="home">
        <div className="hero-slides">
          {slides.map((item, index) => (
            <div
              key={item.image}
              className={`hero-slide ${slide === index ? "active" : ""} hero-slide-${index + 1}`}
              style={{
                backgroundImage: `url("${item.image}")`,
              }}
            />
          ))}
        </div>

          <div className="hero-overlay" />

          <div className="hero-content">
            <p className="hero-kicker">
              <span /> HOUSE OF SAMTETTO
            </p>

            <h1>{slides[slide].title}</h1>

            <p className="hero-subtitle">
              {slides[slide].subtitle}
            </p>

            <div className="hero-buttons">
              <a className="gold-button" href="#collection">
                View Collection <ArrowUpRight size={17} />
              </a>

              <a className="outline-button" href="#styling">
                Book Styling <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="slide-indicators">
            {slides.map((item, index) => (
              <button
                key={item.image}
                className={
                  slide === index
                    ? "slide-indicator active"
                    : "slide-indicator"
                }
                onClick={() => setSlide(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>

          <span className="hero-side-text">
            DRESS WITH CONFIDENCE
          </span>
        </section>

        <section className="intro-section" id="about">
          <p className="eyebrow">
            THE HOUSE OF SAMTETTO EXPERIENCE
          </p>

          <h2>
            Style is personal.
            <br />
            <em>Confidence is everything.</em>
          </h2>

          <p className="intro-description">
            Discover fashion designed to express your individuality.
            From refined everyday looks to statement bespoke pieces,
            find the style that speaks for you.
          </p>
        </section>

        <section className="collection-section" id="collection">
          <div className="section-top">
            <div>
              <p className="eyebrow">CURATED FOR YOU</p>
              <h2>
                Explore the <em>collection.</em>
              </h2>
            </div>

            <p className="section-note">
              Find the look that feels like you.
            </p>
          </div>

          <div className="category-tabs">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-tab active"
                    : "category-tab"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => {
              const chosenColor =
                selectedColors[product.id] || product.colors[0];

              return (
                <article
                  className="product-card"
                  key={product.id}
                >
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <span className="product-category">
                      {product.category}
                    </span>

                    <button
                      className="quick-add"
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <Plus size={19} />
                    </button>
                  </div>

                  <div className="product-info">
                    <div>
                      <h3>{product.name}</h3>
                      <p>{product.category}</p>
                    </div>

                    <strong>{money(product.price)}</strong>
                  </div>

                  <div className="product-bottom">
                    <div className="color-options">
                      <span>Colour:</span>

                      {product.colors.map((color) => (
                        <button
                          key={color}
                          className={`color-dot ${color.toLowerCase()} ${
                            chosenColor === color ? "selected" : ""
                          }`}
                          title={color}
                          aria-label={color}
                          onClick={() =>
                            setSelectedColors((previous) => ({
                              ...previous,
                              [product.id]: color,
                            }))
                          }
                        />
                      ))}
                    </div>

                    <button
                      className="add-cart-link"
                      onClick={() => addToCart(product)}
                    >
                      Add to cart <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="collection-bottom">
            <a href="#contact" className="text-link">
              Enquire about our collections{" "}
              <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section className="statement-section">
          <div className="statement-image">
            <img
              src="/products/look-5.jpeg"
              alt="House of Samtetto fashion"
            />
          </div>

          <div className="statement-content">
            <p className="eyebrow">
              MORE THAN WHAT YOU WEAR
            </p>

            <h2>
              Make your
              <br />
              <em>presence felt.</em>
            </h2>

            <p>
              Every outfit tells a story. Let yours reflect confidence,
              character and a style that is unmistakably yours.
            </p>

            <a href="#collection" className="gold-button">
              Discover your style <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="styling-section" id="styling">
          <div className="styling-copy">
            <p className="eyebrow">
              PERSONAL STYLE, REFINED
            </p>

            <h2>
              Let's create
              <br />
              <em>your next look.</em>
            </h2>

            <p>
              Have a special occasion or a look in mind? Tell us what
              you're looking for and book a styling conversation with
              House of Samtetto.
            </p>

            <div className="styling-note">
              <Sparkles size={19} />
              <span>
                Thoughtful styling. A look that is yours.
              </span>
            </div>
          </div>

          <form
            className="styling-form"
            onSubmit={submitStyling}
          >
            <h3>Book a Styling Session</h3>
            <p>Share a few details to get started.</p>

            <label>
              Full Name
              <input
                required
                value={styling.name}
                onChange={(event) =>
                  setStyling({
                    ...styling,
                    name: event.target.value,
                  })
                }
                placeholder="Enter your full name"
              />
            </label>

            <label>
              Phone Number
              <input
                required
                type="tel"
                value={styling.phone}
                onChange={(event) =>
                  setStyling({
                    ...styling,
                    phone: event.target.value,
                  })
                }
                placeholder="Your phone number"
              />
            </label>

            <label>
              What styling service do you need?
              <select
                required
                value={styling.service}
                onChange={(event) =>
                  setStyling({
                    ...styling,
                    service: event.target.value,
                  })
                }
              >
                <option value="">Select a service</option>
                <option>Personal styling</option>
                <option>Bespoke outfit consultation</option>
                <option>Traditional outfit styling</option>
                <option>Bridal styling</option>
                <option>Special occasion styling</option>
                <option>Other enquiry</option>
              </select>
            </label>

            <label>
              Preferred Date
              <input
                type="date"
                value={styling.date}
                onChange={(event) =>
                  setStyling({
                    ...styling,
                    date: event.target.value,
                  })
                }
              />
            </label>

            <label>
              Tell us what you have in mind
              <textarea
                rows="3"
                value={styling.details}
                onChange={(event) =>
                  setStyling({
                    ...styling,
                    details: event.target.value,
                  })
                }
                placeholder="Describe the look or occasion..."
              />
            </label>

            <button
              type="submit"
              className="gold-button form-submit"
            >
              Send Booking Request{" "}
              <ArrowUpRight size={17} />
            </button>
          </form>
        </section>

        <section className="visit-section" id="visit">
          <div>
            <p className="eyebrow">
              WE'RE ALWAYS AVAILABLE
            </p>

            <h2>
              Your style journey
              <br />
              <em>starts here.</em>
            </h2>

            <p>
              House of Samtetto is an online fashion destination.
              Reach out whenever you're ready to find your next look.
            </p>
          </div>

          <div className="visit-details">
            <div>
              <span className="visit-icon">
                <ShoppingBag size={20} />
              </span>
              <section>
                <small>ONLINE STORE</small>
                <strong>Available 24 hours, every day</strong>
              </section>
            </div>

            <div>
              <span className="visit-icon">
                <FaWhatsapp size={20} />
              </span>
              <section>
                <small>WHATSAPP</small>
                <strong>0810 051 2176</strong>
              </section>
            </div>

            <a
              className="gold-button"
              href={whatsappUrl(
                "Hello House of Samtetto. I would like to make an enquiry."
              )}
              target="_blank"
              rel="noreferrer"
            >
              Contact the House <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            We'd love to hear
            <br />
            <em>from you.</em>
          </h2>

          <div className="contact-actions">
            <a
              href={whatsappUrl(
                "Hello House of Samtetto. Please I would like to know more details."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp size={19} /> WhatsApp Us
            </a>

            <a href="tel:+2348100512176">
              <Phone size={19} /> Call Us
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="brand-symbol">HS</span>
            <h3>HOUSE OF SAMTETTO</h3>
            <p>Dress with Confidence.</p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#collection">Collections</a>
            <a href="#styling">Book Styling</a>
            <a href="#visit">Visit Store</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>

            <a
              href="https://www.facebook.com/share/1EUWz1ZeTt/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF size={16} />
              Facebook
            </a>

            <a
              href="https://www.instagram.com/house_ofsamteeto?evlk=eHl0aWcxNG5hNXl5"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram size={16} />
              Instagram
            </a>

            <a
              href={whatsappUrl(
                "Hello House of Samtetto. Please I would like to know more details."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp size={17} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} House of Samtetto.
            All rights reserved.
          </span>

          <span>
            Developed by{" "}
            <a
              href="https://boms-portfolio.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              BOMS
            </a>
          </span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappUrl(
          "Hello House of Samtetto. Please I would like to know more details."
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with House of Samtetto on WhatsApp"
      >
        <FaWhatsapp size={27} />
      </a>

      {cartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-heading">
              <div>
                <p className="eyebrow">YOUR SELECTION</p>
                <h2>Shopping Bag ({cartCount})</h2>
              </div>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={40} />
                <h3>Your bag is empty</h3>
                <p>
                  Explore the collection and find something you love.
                </p>

                <button
                  className="gold-button"
                  onClick={() => {
                    setCartOpen(false);
                    document
                      .getElementById("collection")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View Collection <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={`${item.id}-${item.color}`}
                    >
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>{item.color}</p>
                        <strong>{money(item.price)}</strong>

                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.color,
                                -1
                              )
                            }
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.color,
                                1
                              )
                            }
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() =>
                          removeFromCart(item.id, item.color)
                        }
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>{money(cartTotal)}</strong>
                  </div>

                  <p>
                    Final prices and order details can be confirmed
                    with our team on WhatsApp.
                  </p>

                  <button
                    className="gold-button checkout-button"
                    onClick={placeOrder}
                  >
                    Place Order on WhatsApp{" "}
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
