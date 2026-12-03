import { FormEvent, useState } from "react";
import { createPost } from "../features/posts/postsSlice";
import { useAppDispatch } from "../app/store";

export default function PostForm() {
  const dispatch = useAppDispatch();
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [sending, setSending] = useState(false);

  const canSubmit = nombre.trim() !== "" && descripcion.trim() !== "" && !sending;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSending(true);
    const result = await dispatch(
      createPost({ nombre: nombre.trim(), descripcion: descripcion.trim() })
    );
    setSending(false);
    if (createPost.fulfilled.match(result)) {
      setNombre("");
      setDescripcion("");
    }
  };

  return (
    <form className="row" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Nombre"
        maxLength={100}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Descripción"
        maxLength={500}
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <button type="submit" disabled={!canSubmit}>
        Crear
      </button>
    </form>
  );
}
