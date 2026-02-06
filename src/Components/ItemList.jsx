import { useState } from "react";

function ItemList() {
  const [items, setItems] = useState(["HTML", "CSS", "React", "Tailwind"]);
  const [newitem,setNewitem]=useState("");

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const addItem = () => {
    if (newitem.trim() !== "") {
      setItems([...items, newitem]);
      setNewitem("");
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Skills</h3>

      <div className="flex mb-3">
        <input
          type="text"
          value={newitem}
          onChange={(e) => setNewitem(e.target.value)}
          className="border border-gray-300 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addItem}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r-lg"
        >
          Add
        </button>
      </div>

      {items.map((item, index) => (
        <div
          key={index}
          className="flex justify-between items-center bg-gray-100 p-2 rounded-lg mb-2"
        >
          <span>{item}</span>

          <button
            onClick={() => removeItem(index)}
            className="bg-gray-300 hover:bg-gray-400 px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default ItemList;
