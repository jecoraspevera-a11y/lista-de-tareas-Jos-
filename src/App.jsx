import { useState } from "react";
import "./App.css";

function App() {
  const [tareas, setTareas] = useState([]);

  const agregar = (texto) => {
    const nueva = { texto, completada: false };
    setTareas([...tareas, nueva]);
  };

  const eliminar = (index) => {
    const nuevas = tareas.filter((_, i) => i !== index);
    setTareas(nuevas);
  };

  const completar = (index) => {
    const nuevas = [...tareas];
    nuevas[index].completada = !nuevas[index].completada;
    setTareas(nuevas);
  };

  const [input, setInput] = useState("");

  return (
    <div className="app">
      <h1>Mis Pendientes</h1>
<p>
  Completadas: {tareas.filter(t => t.completada).length} / {tareas.length}
</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim() === "") return;
          agregar(input);
          setInput("");
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button>Guardar</button>
      </form>

      {tareas.length === 0 ? (
        <p>No tienes tareas todavía</p>
      ) : (
        <ul>
          {tareas.map((t, i) => (
            <li key={i}>
              <span
                onClick={() => completar(i)}
                style={{
                  textDecoration: t.completada ? "line-through" : "none",
                  cursor: "pointer",
                }}
              >
                {t.texto}
              </span>
              <button onClick={() => eliminar(i)}>X</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;