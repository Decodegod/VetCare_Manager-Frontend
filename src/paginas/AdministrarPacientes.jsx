import { useState } from "react";
import Formulario from "../components/Formulario";
import Listadopacientes from "../components/Listadopacientes";

const AdministrarPacientes = () => {

  const [mostrarFormulario, setMostrarFormulario] = useState(false);


  return (
    <div className="flex flex-col md:flex-row">
      <button type="button" 
      className="bg-indigo-600 text-white p-3 rounded-md uppercase font-bold mx-10 mb-10 md:hidden"
      onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? 'Ocultar Formulario' : 'Mostrar Formulario'}</button>


      <div className={`${mostrarFormulario ? 'block' : 'hidden'} md:block md:w-1/2 lg:w-2/5`}>
        <Formulario />
      </div>
      <div className="md:w-1/2 lg:w-3/5">
        <Listadopacientes />
      </div>
    </div>
  )
}

export default AdministrarPacientes;