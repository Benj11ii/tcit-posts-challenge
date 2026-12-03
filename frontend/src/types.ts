export interface Post {
  id: number;
  nombre: string;
  descripcion: string;
  createdAt: string;
}

export interface NewPost {
  nombre: string;
  descripcion: string;
}
