import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Content from "./Content";
import "./index.css";
import AddItem from "./AddItem";
import SearchItem from "./SearchItem";

const App = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      checked: false,
      item: "JavaScript",
    },
    {
      id: 2,
      checked: false,
      item: "Bootstrap",
    },
    {
      id: 3,
      checked: false,
      item: "React",
    },
  ]);
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState(""); 

  const handleCheck = (id) => {
    const listItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item,
    );
    setItems(listItems);
  };

  const handleDelete = (id) => {
    const listItems = items.filter((item) => item.id !== id);
    setItems(listItems);
  };

  const addItem = (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, checked: false, item };
    setItems([...items, myNewItem]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newItem.trim()) {
      addItem(newItem.trim());
      setNewItem("");
    }
  };

  const handleEdit = (id) => {
    const itemToEdit = prompt(
      "Edit item",
      items.find((item  ) => item.id === id).item,
    );
    const listItems = items.map((item) =>
      item.id === id ? { ...item, item: itemToEdit } : item,
    );
    setItems(listItems);
  };

  return (
    <div className="App">
      <Header title="My Todo App" />
      <SearchItem search={search} setSearch={setSearch} />
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <Content
        items={items.filter((item) =>
          item.item.toLowerCase().includes(search.toLowerCase()),
        )}
        handleCheck={handleCheck}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
      <Footer />
    </div>
  );
};

export default App;
