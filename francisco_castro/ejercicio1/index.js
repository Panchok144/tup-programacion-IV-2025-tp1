import express from "express";

const app = express();
const port = 3001;

app.use(express.json());


const calculos = [];


app.get("/", (req, res) => {
  res.send("Hola mundo!");
});

// POST agregar calculo
app.post("/calcular", (req, res) => {
  const { base, altura } = req.body;

  if (!base || !altura || base <= 0 || altura <= 0) {
    return res.status(400).json({
      success: false,
      message: "Error en los valores de base y altura",
    });
  }

  const perimetro = 2 * (base + altura);
  const superficie = base * altura;

  
  calculos.push({ base, altura, perimetro, superficie });

  res.json({
    success: true,
    message: "Calculo agregado correctamente",
  });
});

// GET consultar calculos
app.get("/calculos", (req, res) => {
  const respuesta = calculos.map((cal) => {
    const tipo = cal.base === cal.altura ? "Cuadrado" : "Rectngulo";
    return { ...cal, tipo };
  });

  res.json(respuesta);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
