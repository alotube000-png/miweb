const express = require("express");
const mongoose = require("mongoose");
const os = require("os");
const path = require("path");

function obtenerIPsLocales() {
  const redes = os.networkInterfaces();
  const ips = [];
  for (const nombre of Object.keys(redes)) {
    for (const net of redes[nombre] || []) {
      if (net.family === "IPv4" && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

const app = express();
const PORT = process.env.PORT || 3000;

// Usa la variable de entorno de Render; si no existe (por ejemplo en local), usa el respaldo.
const CLAVE_ADMIN = process.env.CLAVE_ADMIN || "Cited2026!";
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(__dirname));

const pruebaSchema = new mongoose.Schema(
  {
    letraA: { type: String, required: true, trim: true, maxlength: 60 },
    letraB: { type: String, required: true, trim: true, maxlength: 60 },
    letraC: { type: String, required: true, trim: true, maxlength: 60 },
    letraD: { type: String, required: true, trim: true, maxlength: 60 },
    fecha: { type: String, required: true }
  },
  { timestamps: true }
);

const Prueba = mongoose.model("Prueba", pruebaSchema, "pruebas");

// Endpoint ligero para comprobar salud del servidor y conexión a MongoDB (ideal para el monitor externo).
app.get("/health", (req, res) => {
  const mongoOk = mongoose.connection.readyState === 1;
  res.status(mongoOk ? 200 : 503).json({
    ok: mongoOk,
    db: mongoOk ? "connected" : "disconnected"
  });
});

// Guardar exclusivamente textos ficticios de demostración.
app.post("/api/pruebas", async (req, res) => {
  try {
    const letraA = String(req.body.letraA || "").trim().slice(0, 60);
    const letraB = String(req.body.letraB || "").trim().slice(0, 60);
    const letraC = String(req.body.letraC || "").trim().slice(0, 60);
    const letraD = String(req.body.letraD || "").trim().slice(0, 60);

    if (!letraA || !letraB || !letraC || !letraD) {
      return res.status(400).json({
        error: "Completa los cuatro campos de demostración."
      });
    }

    await Prueba.create({
      letraA,
      letraB,
      letraC,
      letraD,
      fecha: new Date().toLocaleString("es-ES")
    });

    res.json({ mensaje: "Demostración guardada correctamente." });
  } catch (err) {
    console.error("Error guardando en MongoDB:", err);
    res.status(500).json({ error: "No se pudo guardar la demostración." });
  }
});

// Consultar registros desde el panel de administración.
app.get("/api/pruebas", async (req, res) => {
  try {
    if (req.get("x-admin-key") !== CLAVE_ADMIN) {
      return res.status(401).json({
        error: "Acceso no autorizado."
      });
    }

    const registros = await Prueba.find({}, { __v: 0 })
      .sort({ _id: -1 })
      .lean();

    res.json(registros);
  } catch (err) {
    console.error("Error leyendo de MongoDB:", err);
    res.status(500).json({ error: "No se pudieron cargar los registros." });
  }
});

async function iniciarServidor() {
  if (!MONGODB_URI) {
    console.error("Falta la variable de entorno MONGODB_URI.");
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);
  console.log("Conectado a MongoDB Atlas");

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor iniciado: http://localhost:${PORT}`);
    for (const ip of obtenerIPsLocales()) {
      console.log(`En móvil (misma Wi-Fi): http://${ip}:${PORT}`);
    }
  });
}

iniciarServidor().catch((err) => {
  console.error("Error al conectar con MongoDB Atlas:", err);
  process.exit(1);
});

