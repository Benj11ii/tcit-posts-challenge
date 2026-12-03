import { FormEvent, useState } from "react";
import { setFilter } from "../features/posts/postsSlice";
import { useAppDispatch } from "../app/store";

export default function PostFilter() {
  const dispatch = useAppDispatch();
  const [text, setText] = useState("");

  const apply = (value: string) => dispatch(setFilter(value));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    apply(text);
  };

  return (
    <form className="row" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Filtro de Nombre"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          apply(e.target.value); // filtra en vivo; vaciar el input muestra todo
        }}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
