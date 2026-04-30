import React, { useEffect, useMemo, useState } from "react";

const IconBase = ({ children, className = "", size = 32 }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const ShirtIcon = (props) => (
  <IconBase {...props}>
    <path d="M8 4 5 6 3 10l3 2 1-2v10h10V10l1 2 3-2-2-4-3-2-2 2h-4L8 4Z" />
  </IconBase>
);

const BagIcon = (props) => (
  <IconBase {...props}>
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9 8a3 3 0 0 1 6 0" />
  </IconBase>
);

const WristbandIcon = (props) => (
  <IconBase {...props}>
    <rect x="6" y="4" width="12" height="16" rx="4" />
    <path d="M9 8h6" />
    <path d="M9 16h6" />
    <circle cx="12" cy="12" r="1" />
  </IconBase>
);

const FlagIcon = (props) => (
  <IconBase {...props}>
    <path d="M5 21V4" />
    <path d="M5 5h12l-2 4 2 4H5" />
  </IconBase>
);

const MailIcon = (props) => (
  <IconBase {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </IconBase>
);

const PhoneIcon = (props) => (
  <IconBase {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.61a2 2 0 0 1-.45 2.11L8 9.72a16 16 0 0 0 6.28 6.28l1.28-1.29a2 2 0 0 1 2.11-.45c.84.3 1.71.51 2.61.63A2 2 0 0 1 22 16.92Z" />
  </IconBase>
);

const MapPinIcon = (props) => (
  <IconBase {...props}>
    <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </IconBase>
);

const CartIcon = (props) => (
  <IconBase {...props}>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L23 6H6" />
  </IconBase>
);

const MysteryBoxIcon = (props) => (
  <IconBase {...props}>
    <path d="M4 9h16v11H4V9Z" />
    <path d="M3 5h18v4H3V5Z" />
    <path d="M12 5v15" />
    <path d="M8.5 5C7 3.5 7.8 2 9.3 2c1.4 0 2.1 1.4 2.7 3" />
    <path d="M15.5 5C17 3.5 16.2 2 14.7 2c-1.4 0-2.1 1.4-2.7 3" />
    <path d="M12 12h.01" />
    <path d="M12 16h.01" />
  </IconBase>
);



const products = [
  {
    id: "mystery-box",
    name: "TadFits Mystery Box",
    category: "Clothing",
    price: 90,
    icon: MysteryBoxIcon,
    description: "A surprise $90 bundle with mystery TadFits gear, bonus items, and exclusive possible drops.",
  },
  {
    id: "hoodie",
    name: "TadFits Hoodie",
    category: "Clothing",
    price: 58,
    icon: BagIcon,
    description: "Warm heavyweight hoodie with a clean logo hit and relaxed comfort fit.",
  },
  {
    id: "wristbands",
    name: "Motivation Wristband Pack",
    category: "Wristbands",
    price: 14,
    icon: WristbandIcon,
    description: "Durable silicone wristbands with TadFits slogans, sold in a 3-pack.",
  },
  {
    id: "flag",
    name: "TadFits Gym Flag",
    category: "Flags",
    price: 26,
    icon: FlagIcon,
    description: "Large wall flag made for gyms, bedrooms, studios, and content backdrops.",
  },
];

function assertSiteData() {
  const requiredCategories = ["Clothing", "Wristbands", "Flags"];
  const categories = new Set(products.map((product) => product.category));

  console.assert(products.length >= 4, "Expected at least four products on the TadFits storefront.");
  requiredCategories.forEach((category) => {
    console.assert(categories.has(category), `Expected product category: ${category}`);
  });
  products.forEach((product) => {
    console.assert(product.id && product.name && product.price && product.description, "Each product needs an id, name, price, and description.");
    console.assert(typeof product.icon === "function", `${product.name} needs a local icon component.`);
  });
}

assertSiteData();

const formatPrice = (amount) => `$${amount.toFixed(2)}`;

const NavButton = ({ active, children, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full px-4 py-2 text-sm font-bold transition ${
      active ? "bg-red-600 text-white" : "text-neutral-300 hover:bg-white/10 hover:text-white"
    }`}
  >
    {children}
  </button>
);

const PageShell = ({ eyebrow, title, children }) => (
  <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
    <p className="font-bold uppercase tracking-[0.3em] text-red-400">{eyebrow}</p>
    <h1 className="mt-3 text-4xl font-black md:text-6xl">{title}</h1>
    <div className="mt-10">{children}</div>
  </section>
);

export default function TadFitsSite() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState({});
  const [message, setMessage] = useState("");
  const [confetti, setConfetti] = useState([]);

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({ ...product, quantity: cart[product.id] })),
    [cart]
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (confetti.length === 0) return undefined;
    const timer = window.setTimeout(() => setConfetti([]), 1200);
    return () => window.clearTimeout(timer);
  }, [confetti]);

  const launchConfetti = () => {
    const pieces = Array.from({ length: 28 }, (_, index) => ({
      id: `${Date.now()}-${index}`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 0.2}s`,
      duration: `${0.8 + Math.random() * 0.5}s`,
      rotate: `${Math.random() * 360}deg`,
    }));
    setConfetti(pieces);
  };

  const showPage = (nextPage) => {
    setPage(nextPage);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product) => {
    setCart((currentCart) => ({
      ...currentCart,
      [product.id]: (currentCart[product.id] || 0) + 1,
    }));

    

    if (product.id === "mystery-box") {
      launchConfetti();
    }

    setMessage(`${product.name} added to cart.`);
  };

  const decreaseItem = (productId) => {
    setCart((currentCart) => {
      const nextQuantity = (currentCart[productId] || 0) - 1;
      const nextCart = { ...currentCart };
      if (nextQuantity <= 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQuantity;
      }
      return nextCart;
    });
  };

  const removeItem = (productId) => {
    setCart((currentCart) => {
      const nextCart = { ...currentCart };
      delete nextCart[productId];
      return nextCart;
    });
  };

  const checkout = () => {
    if (cartCount === 0) {
      setMessage("Your cart is empty. Add a product before checking out.");
      return;
    }
    setMessage("Checkout demo ready. Connect Stripe, Shopify, or PayPal before publishing for real payments.");
  };

  const renderProducts = () => (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => {
        const Icon = product.icon;
        const isMystery = product.id === "mystery-box";
        return (
          <article key={product.id} className={`rounded-3xl border p-6 shadow-xl transition hover:-translate-y-1 ${isMystery ? "mystery-card border-yellow-400 bg-gradient-to-br from-yellow-900/40 to-neutral-900 hover:from-yellow-800/40" : "border-white/10 bg-neutral-900 hover:bg-neutral-800"}`}>
            <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/15 text-red-400 ${isMystery ? "mystery-gift" : ""}`}>
              <Icon size={32} />
            </div>
            <p className="text-sm font-bold text-red-400">{product.category}</p>
            {isMystery && (
              <p className="mt-1 text-xs font-black uppercase tracking-widest text-yellow-300">Mystery Item • Do Not Peek 👀</p>
            )}
            <h3 className="mt-2 text-xl font-black">{product.name}</h3>
            <p className={`mt-3 min-h-24 text-sm leading-6 ${isMystery ? "text-yellow-200 blur-[1px] hover:blur-0 transition" : "text-neutral-400"}`}>
              {product.description}
            </p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-2xl font-black">{formatPrice(product.price)}</span>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="rounded-full bg-white px-4 py-2 text-sm font-bold text-neutral-950 hover:bg-neutral-200"
              >
                Add to Cart
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <style>{`
        @keyframes tadfits-shake {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          20% { transform: rotate(-2deg) translateX(-2px); }
          40% { transform: rotate(2deg) translateX(2px); }
          60% { transform: rotate(-1deg) translateX(-1px); }
          80% { transform: rotate(1deg) translateX(1px); }
        }

        @keyframes tadfits-confetti-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(120vh) rotate(720deg); opacity: 0; }
        }

        .mystery-card:hover .mystery-gift {
          animation: tadfits-shake 0.38s ease-in-out infinite;
        }

        .confetti-piece {
          animation-name: tadfits-confetti-fall;
          animation-timing-function: ease-in;
          animation-fill-mode: forwards;
        }
      `}</style>

      {confetti.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
          {confetti.map((piece, index) => (
            <span
              key={piece.id}
              className={`confetti-piece absolute top-0 h-3 w-2 rounded-sm ${index % 3 === 0 ? "bg-red-500" : index % 3 === 1 ? "bg-yellow-300" : "bg-white"}`}
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                transform: `rotate(${piece.rotate})`,
              }}
            />
          ))}
        </div>
      )}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <button type="button" onClick={() => showPage("home")} className="text-2xl font-black tracking-tight" aria-label="TadFits home">
            <span className="text-white">Tad</span><span className="text-red-500">Fits</span>
          </button>
          <div className="flex flex-wrap gap-2 text-sm font-semibold">
            <NavButton active={page === "shop"} onClick={() => showPage("shop")}>Shop</NavButton>
            <NavButton active={page === "about"} onClick={() => showPage("about")}>About</NavButton>
            <NavButton active={page === "contact"} onClick={() => showPage("contact")}>Contact</NavButton>
            <NavButton active={page === "cart"} onClick={() => showPage("cart")}>
              <span className="inline-flex items-center gap-2"><CartIcon size={18} /> Cart ({cartCount})</span>
            </NavButton>
          </div>
          <button
            type="button"
            onClick={() => showPage("shop")}
            className="rounded-full bg-red-600 px-5 py-2 text-sm font-bold shadow-lg shadow-red-900/30 hover:bg-red-500"
          >
            Shop Now
          </button>
        </nav>
      </header>

      {message && (
        <div className="mx-auto mt-4 max-w-7xl px-6">
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-bold text-red-100">
            {message}
          </div>
        </div>
      )}

      <main>
        {page === "home" && (
          <>
            <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
              <div className="transition duration-300 ease-out">
                <p className="mb-4 inline-flex rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-300">
                  Gear that keeps the energy loud
                </p>
                <h1 className="text-5xl font-black leading-tight md:text-7xl">
                  Wear the grind. <span className="text-6xl font-extrabold text-red-500 md:text-8xl">Rep</span> TadFits.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300">
                  TadFits makes bold clothing, wristbands, and flags for people who train hard, stay positive, and want their gear to show it.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => showPage("shop")}
                    className="rounded-2xl bg-white px-6 py-3 font-bold text-neutral-950 hover:bg-neutral-200"
                  >
                    View Products
                  </button>
                  <button
                    type="button"
                    onClick={() => showPage("about")}
                    className="rounded-2xl border border-white/20 px-6 py-3 font-bold hover:bg-white/10"
                  >
                    Our Story
                  </button>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 shadow-2xl transition duration-300 ease-out">
                <div className="rounded-[1.5rem] bg-neutral-950 p-8 text-center">
                  <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-3xl bg-green-600 text-6xl font-black shadow-xl shadow-red-900/30">
                    <span className="text-black">T</span><span className="text-red-500">F</span>
                  </div>
                  <h2 className="text-4xl font-black"><span>Tad</span><span className="text-red-500">Fits</span></h2>
                  <p className="mt-4 text-neutral-400">Clothing • Wristbands • Flags</p>
                </div>
              </div>
            </section>

            <section className="border-y border-white/10 bg-white/[0.03] px-6 py-20">
              <div className="mx-auto max-w-7xl">
                <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="font-bold uppercase tracking-[0.3em] text-red-400">Shop</p>
                    <h2 className="mt-3 text-4xl font-black md:text-5xl">Featured Products</h2>
                  </div>
                  <p className="max-w-xl text-neutral-300">Launch-ready essentials for workouts, events, teams, and everyday TadFits fans.</p>
                </div>
                {renderProducts()}
              </div>
            </section>
          </>
        )}

        {page === "shop" && (
          <PageShell eyebrow="Shop" title="TadFits Products">
            {renderProducts()}
          </PageShell>
        )}

        {page === "about" && (
          <PageShell eyebrow="About" title="About TadFits">
            <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div className="rounded-[2rem] bg-red-600 p-8 shadow-2xl shadow-red-950/40">
                <h2 className="text-5xl font-black">Built to stand out.</h2>
                <p className="mt-6 text-lg leading-8 text-red-50">
                  TadFits is built around confidence, humor, and high-energy fitness culture. The brand creates gear that feels fun, memorable, and easy to wear anywhere.
                </p>
              </div>
              <div className="space-y-5 text-lg leading-8 text-neutral-300">
                <p>
                  From graphic tees to wristbands and flags, TadFits products are designed to bring personality into gyms, events, content shoots, and everyday fits.
                </p>
                <p>
                  The goal is simple: make bold gear people actually want to wear, gift, hang up, and rep.
                </p>
                <button type="button" onClick={() => showPage("shop")} className="rounded-2xl bg-white px-6 py-3 font-bold text-neutral-950 hover:bg-neutral-200">
                  Shop TadFits
                </button>
              </div>
            </div>
          </PageShell>
        )}

        {page === "contact" && (
          <PageShell eyebrow="Contact" title="Get in Touch">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-neutral-900 p-8">
                <div className="space-y-5 text-neutral-300">
                  <p className="flex items-center gap-3"><MailIcon className="text-red-400" size={24} /> TDF@Tadfits.com</p>
                  <p className="flex items-center gap-3"><PhoneIcon className="text-red-400" size={24} /> (317) 926-8249</p>
                  <p className="flex items-center gap-3"><MapPinIcon className="text-red-400" size={24} /> Online store launching soon</p>
                </div>
              </div>
              <form
                className="rounded-3xl border border-white/10 bg-neutral-900 p-8"
                aria-label="Contact form"
                onSubmit={(event) => {
                  event.preventDefault();
                  setMessage("Thanks! Your message was submitted in this demo.");
                }}
              >
                <div className="grid gap-4">
                  <input required className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-red-500" placeholder="Name" aria-label="Name" />
                  <input required type="email" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-red-500" placeholder="Email" aria-label="Email" />
                  <textarea required className="min-h-32 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-red-500" placeholder="Message" aria-label="Message" />
                  <button type="submit" className="rounded-2xl bg-red-600 px-6 py-3 font-black hover:bg-red-500">Send Message</button>
                </div>
              </form>
            </div>
          </PageShell>
        )}

        {page === "cart" && (
          <PageShell eyebrow="Cart" title="Your Cart">
            {cartItems.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-neutral-900 p-8 text-center">
                <CartIcon className="mx-auto text-red-400" size={54} />
                <h2 className="mt-5 text-3xl font-black">Your cart is empty.</h2>
                <p className="mt-3 text-neutral-400">Add clothing, wristbands, or flags from the shop.</p>
                <button type="button" onClick={() => showPage("shop")} className="mt-6 rounded-2xl bg-red-600 px-6 py-3 font-bold hover:bg-red-500">
                  Go to Shop
                </button>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
                <div className="space-y-4">
                  {cartItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-neutral-900 p-6 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/15 text-red-400">
                            <Icon size={28} />
                          </div>
                          <div>
                            <h3 className="text-xl font-black">{item.name}</h3>
                            <p className="text-neutral-400">{formatPrice(item.price)} each</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          <button type="button" onClick={() => decreaseItem(item.id)} className="rounded-full border border-white/20 px-4 py-2 font-bold hover:bg-white/10">−</button>
                          <span className="min-w-8 text-center text-lg font-black">{item.quantity}</span>
                          <button type="button" onClick={() => addToCart(item)} className="rounded-full border border-white/20 px-4 py-2 font-bold hover:bg-white/10">+</button>
                          <button type="button" onClick={() => removeItem(item.id)} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-neutral-950 hover:bg-neutral-200">Remove</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <aside className="h-fit rounded-3xl border border-white/10 bg-neutral-900 p-6">
                  <h2 className="text-2xl font-black">Order Summary</h2>
                  <div className="mt-6 space-y-3 text-neutral-300">
                    <div className="flex justify-between"><span>Items</span><span>{cartCount}</span></div>
                    <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>Calculated later</span></div>
                  </div>
                  <div className="mt-6 flex justify-between border-t border-white/10 pt-6 text-2xl font-black">
                    <span>Total</span><span>{formatPrice(cartTotal)}</span>
                  </div>
                  <button type="button" onClick={checkout} className="mt-6 w-full rounded-2xl bg-red-600 px-6 py-3 font-black hover:bg-red-500">
                    Checkout
                  </button>
                  <button type="button" onClick={() => showPage("shop")} className="mt-3 w-full rounded-2xl border border-white/20 px-6 py-3 font-bold hover:bg-white/10">
                    Keep Shopping
                  </button>
                </aside>
              </div>
            )}
          </PageShell>
        )}
      </main>
    </div>
  );
}
