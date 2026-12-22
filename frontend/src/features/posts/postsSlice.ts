import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

import type { IPost, IPostAction, IPostsState } from "../../types";

const initialState: IPostsState = {
    postsData: []
}

export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        setPosts: (state, action: PayloadAction<IPost[]>) => {
            state.postsData = action.payload;
        },
        addPost: (state, action: PayloadAction<IPostAction>) => {
            const newPost = {
                id: 1,
                nombre: action.payload.nombre,
                descripcion: action.payload.descripcion
            }

            const newPostsData = [...state.postsData, newPost];
            state.postsData = newPostsData
        },
        deletePost: (state, action: PayloadAction<number>) => {
            const newPostsData = state.postsData.filter((post) => {
                return post.id !== action.payload;
            })
            state.postsData = newPostsData;
        }
    }
});

export const { setPosts, addPost, deletePost } = postsSlice.actions;
export const selectPost = (state: RootState) => state.posts.postsData;
export default postsSlice.reducer;
