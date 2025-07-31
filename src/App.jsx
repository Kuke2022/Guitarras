import { useState, useEffect } from 'react';
import Header from './componentes/Header';
import Guitar from './componentes/Guitar';
import { db } from './componentes/Data/db';

function App() {

  const [data] = useState(db);
  const [cart, setCart] = useState([]);
  // Función para agregar al carrito
  function addToCart(item) {
    const itemExists = cart.findIndex(guitar => guitar.id === item.id);

    if (itemExists >= 0) {
      const updatedCart = [...cart]; 
      updatedCart[itemExists].quantity++;
      setCart(updatedCart); 
    } else {
      item.quantity = 1;
      setCart([...cart, item]);
    }
  }

  // Función para eliminar un item del carrito
  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(guitar => guitar.id !== id));
  }

  // Función para decrementar la cantidad de un item
  function decreaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    });
    setCart(updatedCart);
  }

  // Función para incrementar la cantidad de un item
  function increaseQuantity(id) {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.quantity < 5) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCart(updatedCart);
  }

  // Función para vaciar completamente el carrito
  function clearCart() {
    setCart([]);
  }

  // --- RENDERIZADO DEL COMPONENTE ---
  return (
    <>
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        clearCart={clearCart}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {data.map(guitar => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
