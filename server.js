import express from "express"; 
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  const servicios = [
    { nombre: "Desarrollo Web", descripcion: "Creamos páginas modernas", icono: "fa fa-laptop-code" },
    { nombre: "Diseño Gráfico", descripcion: "Logos y branding", icono: "fa fa-paint-brush" },
    { nombre: "Soporte Técnico", descripcion: "Reparación y mantenimiento", icono: "fa fa-tools" }
  ];

  res.render("index", { title: "Inicio", servicios });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "Sobre Nosotros" });
});

app.get("/service", (req, res) => {
  res.render("service", { title: "Servicios" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { title: "Contacto" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});