import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Sun, Moon, X } from "lucide-react";

const productsData = [
  { id: 1, name: "Sneakers", price: 1999, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Watch", price: 2999, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Headphones", price: 1499, image: "https://via.placeholder.com/150" }
];

export default function EcommerceApp() {
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [products, setProducts] = useState(productsData);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const addProduct = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const newProduct = {
      id: products.length + 1,
      name,
      price,
      image: "https://via.placeholder.com/150"
    };
    setProducts([...products, newProduct]);
  };

  return (
    <div className={dark ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      {/* Navbar */}
      <div className="flex justify-between items-center p-4 shadow-md">
        <div className="flex items-center gap-2">
          <img src="https://via.placeholder.com/40" alt="logo" className="rounded-full" />
          <h1 className="text-xl font-bold"> </h1>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button onClick={() => setShowLogin(true)}>Login</button>
          <button onClick={() => setShowCart(true)}>
            <ShoppingCart /> ({cart.length})
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center p-10"
      >
        <h2 className="text-3xl font-bold">Welcome to Premium Store</h2>
        <p className="mt-2">Shop like a pro ✨</p>
      </motion.div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {products.map((p) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={p.id}
            className="border rounded-2xl p-4 shadow"
          >
            <img src={p.image} alt="" className="w-full" />
            <h3 className="font-bold mt-2">{p.name}</h3>
            <p>₹{p.price}</p>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
              onClick={() => addToCart(p)}
            >
              Add to Cart
            </button>
          </motion.div>
        ))}
      </div>

      {/* Contact */}
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Contact Us</h2>
        <p>Email: support@store.com</p>
      </div>

      {/* Cart Panel */}
      {showCart && (
        <div className="fixed right-0 top-0 w-80 h-full bg-white text-black shadow-lg p-4">
          <button onClick={() => setShowCart(false)}><X /></button>
          <h2 className="text-xl font-bold">Cart</h2>
          {cart.map((item, i) => (
            <p key={i}>{item.name} - ₹{item.price}</p>
          ))}
          <button
            className="bg-green-500 text-white px-4 py-2 mt-4"
            onClick={() => setShowPayment(true)}
          >
            Checkout
          </button>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded">
            <h2 className="text-xl">Login</h2>
            <input placeholder="Username" className="border p-2 mt-2 w-full" />
            <input placeholder="Password" type="password" className="border p-2 mt-2 w-full" />
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowLogin(false)}>Cancel</button>
              <button onClick={() => { setIsAdmin(true); setShowLogin(false); }}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded">
            <h2 className="text-xl">Payment</h2>
            <p>Total: ₹{cart.reduce((a, b) => a + b.price, 0)}</p>
            <button className="bg-blue-500 text-white px-4 py-2 mt-4">Pay Now</button>
            <button onClick={() => setShowPayment(false)}>Back</button>
          </div>
        </div>
      )}

      {/* Admin Panel */}
      {isAdmin && (
        <div className="p-6 border-t">
          <h2 className="text-2xl font-bold">Admin Panel</h2>
          <form onSubmit={addProduct} className="flex gap-2 mt-2">
            <input name="name" placeholder="Product Name" className="border p-2" />
            <input name="price" placeholder="Price" className="border p-2" />
            <button className="bg-black text-white px-4">Add</button>
          </form>
        </div>
      )}
    </div>
  );
}
