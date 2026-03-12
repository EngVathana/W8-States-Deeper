import { useState } from "react";

export default function StuffForm({ onAddStuff }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (i) => {
    i.preventDefault();

    onAddStuff(name, parseFloat(price));
    
    setName("");
    setPrice("");
  }

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input type="search" placeholder="Banana" value={name} onChange={(i) => setName(i.target.value)}/>

      <p>Stuff price</p>
      <input type="search" placeholder="15" value={price} onChange={(i) => setPrice(i.target.value)}/>

      <button>Add Stuff</button>
    </form>
  );
}