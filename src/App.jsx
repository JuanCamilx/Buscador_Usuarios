import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
import SearchInput from './components/Searchinput'

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:4000/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const filtrarUsuarios = useCallback((query) => {
    setIsLoading(true)

    setTimeout(() => {
      const q = query.trim().toLowerCase()
      const resultados = usuarios.filter(usuario =>
        [usuario.nombre, usuario.perfil, usuario.intereses, usuario.email].some((campo) =>
          String(campo).toLowerCase().includes(q)
        )
      )
      setFiltrados(resultados)
      setIsLoading(false)
    }, 1000)
  }, [usuarios])

  const Modal = ({ usuario, onClose }) => {
    if (!usuario) return null

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-md w-full max-w-md relative">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl font-bold"
          >
            &times;
          </button>
          <img src={usuario.foto} alt={usuario.nombre} className="w-24 h-24 rounded-full mx-auto mb-4" />
          <h2 className="text-xl font-bold text-center">{usuario.nombre}</h2>
          <p className="text-center text-gray-600">{usuario.perfil}</p>
          <p className="text-center text-gray-600">{usuario.intereses}</p>
          <p className="text-center text-gray-600">{usuario.email}</p>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <h1 className='text-3xl font-bold text-center mb-4'>BUSCADOR DE USUARIOS</h1>
      <SearchInput onSearch={filtrarUsuarios} />

      {isLoading ? (
        <p className="text-center mt-8 text-lg font-semibold">Cargando usuarios...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {filtrados.map(usuario => (
            <Card
              key={usuario.id}
              usuario={usuario}
              onClick={() => setSelectedUser(usuario)}
            />
          ))}
        </div>
      )}

      <Modal usuario={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  )
}