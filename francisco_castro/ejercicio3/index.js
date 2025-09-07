import express from "express";

const app = express();
const port = 3003;

app.use(express.json());


let tareas = [
  { nombre: "Comprar jabon", completada: true }
];

// GET
app.get("/tareas", (req, res) => {
  const { completada } = req.query;

  if (completada !== undefined) {
    const estado = completada === "true";
    const filtradas = tareas.filter((t) => t.completada === estado);
    return res.json(filtradas);
  }

  res.json(tareas);
});

// POST 
app.post("/tareas", (req, res) => {
  const { nombre, completada } = req.body;

  if (!nombre || typeof completada !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "Debes poner nombre de la tarea y su estado (true/false)",
    });
  }


  if (tareas.some((t) => t.nombre.toLowerCase() === nombre.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: "Ya existe esa tarea",
    });
  }

  const nuevaTarea = { nombre, completada };
  tareas.push(nuevaTarea);

  res.status(201).json({
    success: true,
    message: "Tarea agregada correctamente.",
    tarea: nuevaTarea,
  });
});

// PUT 
app.put("/tareas/:index", (req, res) => {
  const indice = parseInt(req.params.index);

  
  if (isNaN(indice) || indice < 0 || indice >= tareas.length) {
    return res
      .status(404)
      .json({ success: false, message: "Tarea no encontrada" });
  }

  const { nuevoNombre, completada } = req.body;


  if (!nuevoNombre || typeof completada !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "Debes poner nombre de la tarea y su estado (true/false)",
    });
  }

  
  tareas[indice].nombre = nuevoNombre.trim();
  tareas[indice].completada = completada;

  res.json({ success: true, tarea: tareas[indice] });
});


// GET true
app.get("/tareas/completado", (req, res) => {
  const completadas = tareas.filter((t) => t.completada === true);
  res.json(completadas);
});

// GET false
app.get("/tareas/pendiente", (req, res) => {
  const pendiente = tareas.filter((t) => t.completada === false);
  res.json(pendiente);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
