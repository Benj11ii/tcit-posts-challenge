import { createAsyncThunk, createSlice, PayloadAction, createSelector} from "@reduxjs/toolkit";
import { postsApi } from "../../api";
import type { NewPost, Post } from "../../types";
import type { RootState } from "../../app/store";

type Status = "idle" | "loading" | "succeeded" | "failed";

interface PostsState {
  items: Post[];        // lista completa (nunca se pisa al filtrar)
  filter: string;       // texto del filtro; se aplica con el selector
  status: Status;
  error: string | null;
  deletingIds: number[]; // evita doble clic mientras se borra un id
}

const initialState: PostsState = {
  items: [],
  filter: "",
  status: "idle",
  error: null,
  deletingIds: [],
};

// `condition` garantiza UNA sola llamada a GET /api/posts por carga de la vista.
export const fetchPosts = createAsyncThunk("posts/fetchAll", () => postsApi.getAll(), {
  condition: (_arg, { getState }) => (getState() as RootState).posts.status === "idle",
});

export const createPost = createAsyncThunk("posts/create", (post: NewPost) =>
  postsApi.create(post)
);

export const deletePost = createAsyncThunk("posts/delete", (id: number) =>
  postsApi.remove(id)
);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<string>) {
      state.filter = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "No se pudo cargar la lista";
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.error = null;
      })
      .addCase(createPost.rejected, (state, action) => {
        state.error = action.error.message ?? "No se pudo crear el post";
      })
      .addCase(deletePost.pending, (state, action) => {
        state.deletingIds.push(action.meta.arg);
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload.id);
        state.deletingIds = state.deletingIds.filter((id) => id !== action.meta.arg);
        state.error = null;
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.deletingIds = state.deletingIds.filter((id) => id !== action.meta.arg);
        state.error = action.error.message ?? "No se pudo eliminar el post";
      });
  },
});

export const { setFilter, clearError } = postsSlice.actions;
export default postsSlice.reducer;

// Filtrado local por nombre (insensible a mayúsculas y tildes).
const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const selectItems = (state: RootState) => state.posts.items;
const selectFilter = (state: RootState) => state.posts.filter;

export const selectFilteredPosts = createSelector(
  [selectItems, selectFilter],
  (items, filter): Post[] => {
    const q = normalize(filter);
    if (!q) return items;
    return items.filter((p) => normalize(p.nombre).includes(q));
  }
);
