import { useMemo, useState } from 'react'
import type { IRow } from './types';
import './App.css'

function App() {

  const [filter, setFilter] = useState("");
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [rowData, setRowData] = useState<IRow[]>([]);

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
    const fakeRow: IRow = {
      "nombre": "fake",
      "descripcion": "row"
    }

    const newRowData = [...rowData, fakeRow];
    setRowData(newRowData)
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
              <td>Borrar</td>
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
