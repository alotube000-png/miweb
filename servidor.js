
const express = require("express");
const os = require("os");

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

const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Utiliza una contraseña nueva, que no hayas compartido.
const CLAVE_ADMIN = "Cited2026!";

const archivoDatos = path.join(__dirname, "pruebas.json");

app.use(express.json({ limit: "10kb" }));
app.use(express.static(__dirname));

function leerDatos() {
  try {
    return JSON.parse(fs.readFileSync(archivoDatos, "utf8"));
  } catch {
    return [];
  }
}

// Guardar exclusivamente textos ficticios de demostración.
app.post("/api/pruebas", (req, res) => {
  const letraA = String(req.body.letraA || "").trim().slice(0, 60);
  const letraB = String(req.body.letraB || "").trim().slice(0, 60);
  const letraC = String(req.body.letraC || "").trim().slice(0, 60);
  const letraD = String(req.body.letraD || "").trim().slice(0, 60);

  if (!letraA || !letraB || !letraC || !letraD) {
    return res.status(400).json({
      error: "Completa los cuatro campos de demostración."
    });
  }

  const registros = leerDatos();

  registros.push({
    letraA,
    letraB,
    letraC,
    letraD,
    fecha: new Date().toLocaleString("es-ES")
  });

  fs.writeFileSync(
    archivoDatos,
    JSON.stringify(registros, null, 2)
  );

  res.json({ mensaje: "Demostración guardada correctamente." });
});

// Consultar registros desde el panel local.
app.get("/api/pruebas", (req, res) => {
  if (req.get("x-admin-key") !== CLAVE_ADMIN) {
    return res.status(401).json({
      error: "Acceso no autorizado."
    });
  }

  res.json(leerDatos());
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor iniciado: http://localhost:${PORT}`);
  for (const ip of obtenerIPsLocales()) {
    console.log(`En móvil (misma Wi-Fi): http://${ip}:${PORT}`);
  }
});

