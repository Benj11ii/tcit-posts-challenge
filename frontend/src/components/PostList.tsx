import { deletePost, selectFilteredPosts } from "../features/posts/postsSlice";
import { useAppDispatch, useAppSelector } from "../app/store";

export default function PostList() {
  const dispatch = useAppDispatch();
  const posts = useAppSelector(selectFilteredPosts);
  const status = useAppSelector((s) => s.posts.status);
  const deletingIds = useAppSelector((s) => s.posts.deletingIds);

  if (status === "loading") return <p className="muted">Cargando…</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {posts.length === 0 ? (
          <tr>
            <td colSpan={3} className="muted">
              Sin posts
            </td>
          </tr>
        ) : (
          posts.map((p) => (
            <tr key={p.id}>
              <td>{p.nombre}</td>
              <td>{p.descripcion}</td>
              <td>
                <button
                  className="link"
                  disabled={deletingIds.includes(p.id)}
                  onClick={() => dispatch(deletePost(p.id))}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
