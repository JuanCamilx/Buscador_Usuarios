export default function Card({ usuario, onClick }) {
  return (
    <div
      className="p-4 bg-white shadow-md rounded hover:scale-105 transition-transform duration-300 cursor-pointer"
      onClick={onClick}
    >
      <img
        src={usuario.foto}
        className="w-16 h-16 rounded-full mx-auto"
        alt={usuario.nombre}
      />
      <h3 className="text-center font-bold mt-2">{usuario.nombre}</h3>
      <p className="text-center text-xs text-gray-600">{usuario.perfil}</p>
      <p className="text-center text-xs text-gray-600">{usuario.intereses}</p>
      <p className="text-center text-xs text-gray-600">{usuario.email}</p>
    </div>
  )
}