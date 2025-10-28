import React, { useState } from 'react';

function Guitar({ guitar, addToCart }) {
  const { name, image, description, price } = guitar;
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(guitar);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000); // dura 0.5 segundos
  };

  return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
      <div className="col-4">
        <img
          className="img-fluid"
          src={`/img/${image}.jpg`}
          alt={`imagen guitarra ${name}`}
        />
      </div>
      <div className="col-8">
        <h3 className="text-black fs-4 fw-bold text-uppercase">{name}</h3>
        <p>{description}</p>
        <p className="fw-black text-primary fs-3">${price}</p>
        <button
          onClick={handleAddToCart}
          type="button"
          className="btn w-100"
          style={{
            backgroundColor: added ? '#28a745' : '#343a40', // verde si se agregó, oscuro por defecto
            color: 'white',
            transition: 'background-color 0.3s',
          }}
        >
          {added ? '¡Agregado!' : 'Agregar al Carrito'}
        </button>
      </div>
    </div>
  );
}

export default Guitar;
