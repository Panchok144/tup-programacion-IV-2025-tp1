import express from "express";

const port = 3002;

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  
  res.send("Hola mundo!");
});

const alumnos= [{

  alumno: "Francisco",
  notas:[7,8,9],
}
];

// POST agregar alumno
app.post("/alumnos", (req, res) => {
  const { alumno, notas} = req.body;
 
  if (!alumno || !Array.isArray(notas) || notas.length !== 3 || !notas.every(n => typeof n === "number" && n >= 0 && n <= 10)
) {
  return res.status(400).json({ 
    success: false, 
    message: "Se pide nombre del alumno y 3 notas numéricas entre 0 y 10"
  });
}


  const repetidos = alumnos.filter(a => a.alumno.toLowerCase() === alumno.toLowerCase());
 if (repetidos.length > 0) {
    return res.status(400).json({ 
        success: false,
        message: "El alumno existe" });
  }

  alumnos.push({alumno, notas});
  res.json({ message: "Alumno agregado correctamente." });

});

// Modificar alumno
app.put("/alumnos/:index", (req, res) => {

  const indice = parseInt(req.params.index);

  if (indice < 0 || indice > alumnos.length) {
    return res
      .status(404) 
      .json({ success: false, message: "Alumno no encontrado" });
  }

  const nuevoNombre = req.body.nuevoNombre.trim();
  alumnos[indice].alumno = nuevoNombre;

  res.json({ success: true, data: alumnos[indice] });
});


function getResultado(notas) {
  const promedio = notas.reduce((a, b) => a + b, 0) / 3;
  if (promedio < 6) return { promedio, estado: "Reprobado" };
  if (promedio < 8) return { promedio, estado: "Aprobado" };
  if (promedio >= 8) return { promedio, estado: "Promocionado" };
}

// GET consultar alumno
app.get("/alumnos", (req, res) => {
  const listaAlumnos = alumnos.map((cal) => {
    const { promedio, estado } = getResultado(cal.notas);
    return { ...cal, promedio, estado };
  });
  res.json(listaAlumnos);
});



// consultar por nombre
app.get("/alumnos/:nombre", (req,res) => {

const nombre = req.params.nombre.toLowerCase();
const alumno = alumnos.find(a => a.alumno.toLowerCase() === nombre)

if(!alumno) {

  return res.status(400).json({
    success:false,
    message: "No se pudo encontrar al alumno"
  })
}

 const { promedio, estado } = getResultado(alumno.notas);
  res.json({ ...alumno, promedio, estado });

})

// borrar alumno
app.delete("/alumnos/:index", (req, res) => {
  const indice = parseInt(req.params.index);

  if (indice < 0 || indice >= alumnos.length) {
    return res
      .status(404)
      .json({ success: false, message: "Alumno no encontrado" });
  }

  
  const eliminado = alumnos.splice(indice, 1);

  res.json({ success: true, data: eliminado[0] });
});



app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
