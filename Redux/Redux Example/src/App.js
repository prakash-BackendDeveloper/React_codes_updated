import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./CartSlice";

const App = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAdd = () => {
    const newItem = {
      id: Date.now(), // Unique ID based on timestamp
      name: "Product " + (cartItems.length + 1),
    };
    dispatch(addItem(newItem));
  };

  return (
    <div>
      <h1>My App</h1>
      <button onClick={handleAdd}>Add Item</button>
      <h2>Cart Items</h2>
      {cartItems.map((item) => (
        <div key={item.id}>
          {item.name}
          <button onClick={() => dispatch(removeItem(item.id))}>Remove</button>
        </div>
      ))}
    </div>
  );
};

export default App;


// const timestamp = Date.now();
// console.log(new Date(timestamp));