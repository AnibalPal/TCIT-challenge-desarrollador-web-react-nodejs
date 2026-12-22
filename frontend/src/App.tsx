import type { IRow } from './types';
import { useEffect, useMemo, useState } from 'react'

import axios from 'axios';

import './App.css'

function App() {

  const [filter, setFilter] = useState("");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [rowData, setRowData] = useState<IRow[]>([]);

  useEffect(() => {
    fetchRows();
  }, [])

  const fetchRows = () => {
    axios.get(`${import.meta.env.VITE_BACKEND_HOST}/posts`)
      .then((res) => {
        setRowData(res.data);
      })
      .catch((err) => {
        console.error(err);
      })
  }

  const filteredRowData = useMemo<IRow[]>(
    () => {
      var filteredRows = rowData;
      var cleanFilter = filter.trim();

      if (cleanFilter.length >= 3) {
        filteredRows = rowData.filter((row) => {
          return row.nombre.includes(cleanFilter);
        })
      }
      return filteredRows;
    },
    [rowData, filter]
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

  const addPost = () => {

    if (!name) return;

    axios.post(`${import.meta.env.VITE_BACKEND_HOST}/posts`, {
      nombre: name,
      descripcion: desc
    })
      .then((res) => {
        setName("");
        setDesc("");

        const newRow = res.data;
        const newRowData = [...rowData, newRow];
        setRowData(newRowData);
      })
      .catch((err) => {
        console.error(err);
      })
  }

  const deletePost = (postIdx: number) => {
    axios.delete(`${import.meta.env.VITE_BACKEND_HOST}/posts/${postIdx}`)
      .then((res) => {
        const newRowData = rowData.filter((row) => {
          return row.id !== postIdx;
        });
        setRowData(newRowData);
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
        <button> Buscar </button>
      </div>
      <table className='content-table'>
        <thead>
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
          {filteredRowData.map((row: IRow, idx: number) => {
            return <tr key={`table-${idx}`}>
              <td>{row.nombre}</td>
              <td>{row.descripcion}</td>
              <td
                className='row-delete-action'
                onClick={() => { deletePost(row.id) }}
              >
                Borrar
              </td>
            </tr>
          })}
        </tbody>
      </table>
      <div className='create-post-container'>
        <input value={name} onChange={handleNameChange} placeholder='Nombre' />
        <input value={desc} onChange={handleDescChange} placeholder='Descripción' />
        <button onClick={addPost}>Crear</button>
      </div>
    </div>
  )
}

export default App
