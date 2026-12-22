import { useState, useEffect } from "react";
import "./App.css";



function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://shopease-api-weqa.onrender.com/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => {
  console.error("Product loading error:", error);
  alert("Products loading failed!");
});
  }, []);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setOrderMessage("");
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const checkout = () => {
    if (cart.length === 0) return;
    const orderId = "ORD" + Date.now().toString().slice(-6);
    setOrderMessage(`Order placed successfully! Your order ID is ${orderId}`);
    setCart([]);
    setShowCart(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <a className="logo" href="#">Shop<span>Ease.</span></a>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>
        <button className="cart-button" onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div>
            <p className="eyebrow">WELCOME TO SHOPEASE</p>
            <h1>Shopping made<br /><span>simple & easy.</span></h1>
            <p className="hero-text">
              Discover amazing products at great prices. Your everyday
              shopping destination starts here.
            </p>
            <a href="#products" className="shop-button">Shop Now →</a>
          </div>
          <div className="hero-art">🛍️</div>
        </section>

        {orderMessage && (
          <div className="success-message">✅ {orderMessage}</div>
        )}

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Popular Products</h2>
            </div>
            <p>Find something you love.</p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">🛍️</div>
             <p className="category">Popular Product</p>
                <h3>{product.name}</h3>
                <div className="product-bottom">
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                  <button onClick={() => addToCart(product)}>Add to Cart +</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {showCart && (
          <section className="cart-panel">
            <div className="cart-heading">
              <h2>Your Cart</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>
            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <span>{item.emoji} {item.name}</span>
                    <div>
                      <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
                <h3 className="total">Total: ₹{total.toLocaleString("en-IN")}</h3>
                <button className="checkout-button" onClick={checkout}>
                  Place Order
                </button>
              </>
            )}
          </section>
        )}

        <section className="about-section" id="about">
          <h2>Why ShopEase?</h2>
          <p>Easy shopping, quality products and a simple checkout experience.</p>
        </section>
      </main>

      <footer>
        <p>© 2026 ShopEase. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;