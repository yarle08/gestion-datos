
import { useState } from 'react';
import './App.css';


function App() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() !== "") {
      setItems([...items, input.trim()]);
      setInput("");
    }
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Gestión de Datos</h1>
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Agregar elemento"
        />
        <button onClick={handleAdd} style={{ marginLeft: 8 }}>Agregar</button>
      </div>
      <ul>
        {items.length === 0 && <li>No hay elementos.</li>}
        {items.map((item, idx) => (
          <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ flex: 1 }}>{item}</span>
            <button onClick={() => handleDelete(idx)} style={{ marginLeft: 8 }}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
