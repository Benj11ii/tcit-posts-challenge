import { useEffect } from "react";
import PostFilter from "./components/PostFilter";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import { fetchPosts } from "./features/posts/postsSlice";
import { useAppDispatch, useAppSelector } from "./app/store";

export default function App() {
  const dispatch = useAppDispatch();
  const error = useAppSelector((s) => s.posts.error);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <main className="container">
      <PostFilter />
      {error && <p className="error">{error}</p>}
      <PostList />
      <PostForm />
    </main>
  );
}
