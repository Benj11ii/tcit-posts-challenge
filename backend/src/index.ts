import "dotenv/config";
import { app } from "./app";
import { initDb } from "./db";

const port = Number(process.env.PORT ?? 3001);

initDb()
  .then(() => {
    app.listen(port, () => console.log(`API escuchando en http://localhost:${port}`));
  })
  .catch((err) => {
    console.error("No se pudo conectar a PostgreSQL:", err.message);
    process.exit(1);
  });
