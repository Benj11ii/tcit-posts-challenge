import { Router, Request, Response, NextFunction } from "express";
import { pool } from "../db";

const router = Router();
const COLUMNS = `id, nombre, descripcion, created_at AS "createdAt"`;

// GET /api/posts -> todos los posts
router.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const { rows } = await pool.query(`SELECT ${COLUMNS} FROM posts ORDER BY id ASC`);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// POST /api/posts -> crea y retorna el post creado
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const nombre = typeof req.body?.nombre === "string" ? req.body.nombre.trim() : "";
    const descripcion =
      typeof req.body?.descripcion === "string" ? req.body.descripcion.trim() : "";

    if (!nombre || !descripcion) {
      return res.status(400).json({ error: "nombre y descripcion son obligatorios" });
    }
    if (nombre.length > 100 || descripcion.length > 500) {
      return res
        .status(400)
        .json({ error: "nombre (máx 100) o descripcion (máx 500) demasiado largos" });
    }

    const { rows } = await pool.query(
      `INSERT INTO posts (nombre, descripcion) VALUES ($1, $2) RETURNING ${COLUMNS}`,
      [nombre, descripcion]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/posts/:id -> elimina y retorna el post eliminado
router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!/^\d+$/.test(req.params.id)) {
      return res.status(400).json({ error: "id inválido" });
    }
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
      return res.status(400).json({ error: "id inválido" });
    }

    const { rows } = await pool.query(
      `DELETE FROM posts WHERE id = $1 RETURNING ${COLUMNS}`,
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post no encontrado" });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
