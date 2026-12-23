import { useEffect, useMemo, useState } from 'react'

import axios from 'axios';

import './App.css'

import { useAppDispatch, useAppSelector } from './app/hooks';
import { addPost, deletePost, setPosts } from './features/posts/postsSlice';
import type { IPost } from './types';


function App() {

  const posts = useAppSelector(state => state.posts.postsData);
  const dispatch = useAppDispatch();

  const [filter, setFilter] = useState("");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    fetchRows();
  }, [])

  const fetchRows = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_HOST}/posts`)
      .then((res) => {
        console.log(res);
        dispatch(setPosts(res.data));
      })
      .catch((err) => {
        console.error(err);
      })
  }

  const filteredRowData = useMemo<IPost[]>(
    () => {
      var filteredRows = posts;
      var cleanFilter = filter.toLowerCase().trim();

      filteredRows = posts.filter((row) => {
        return row.nombre.toLowerCase().includes(cleanFilter);
      })
      
      return filteredRows;
    },
    [posts, filter]
  );

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  }

  const handleDescChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDesc(e.target.value);
  }

  const createPost = () => {

    if (!name) return;

    axios.post(`${import.meta.env.VITE_BACKEND_HOST}/posts`, {
      nombre: name,
      descripcion: desc
    })
      .then((res) => {
        setName("");
        setDesc("");

        const newRow = res.data;
        dispatch(addPost(newRow));
      })
      .catch((err) => {
        console.error(err);
      })
  }

  const removePost = (postIdx: number) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_HOST}/posts/${postIdx}`)
      .then(() => {
        dispatch(deletePost(postIdx));
      })
      .catch((err) => {
        console.error(err);
      })
  }

  return (
    <div className='main-container'>
      <div className='filter-container'>
        <input
          value={filter}
          onChange={handleFilterChange}
          placeholder='Filtro de nombre'
        />
      </div>
      <table className='content-table'>
        <thead className='table-header'>
          <tr>
            <th>
              Nombre
            </th>
            <th>
              Descripción
            </th>
            <th>
              Acción
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredRowData.map((row: IPost, idx: number) => {
            return <tr
              className={idx % 2 == 0 ? 'table-row-even' : 'table-row-odd'}
              key={`table-${idx}`}
            >
              <td>{row.nombre}</td>
              <td>{row.descripcion}</td>
              <td
                className='row-delete-action'
                onClick={() => { removePost(row.id) }}
              >
                Eliminar
              </td>
            </tr>
          })}
        </tbody>
      </table>
      <div className='create-post-container'>
        <input value={name} onChange={handleNameChange} placeholder='Nombre' />
        <input value={desc} onChange={handleDescChange} placeholder='Descripción' />
        <button onClick={createPost}>Crear</button>
      </div>
    </div>
  )
}

export default App
