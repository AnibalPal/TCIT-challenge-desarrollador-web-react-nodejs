export interface IPostAction {
    nombre: string;
    descripcion: string;
}

export interface IPost {
    id: number;
    nombre: string;
    descripcion: string;
}

export interface IPostsState {
    postsData: IPost[];
}
