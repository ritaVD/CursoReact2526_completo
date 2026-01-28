import React, { use, useState } from 'react'
import { useFamily } from '../hooks/useFamily';

const Nieto = () => {
    const { mensaje, setMensaje } = useFamily();

    const [newMensaje, setNewMensaje] = useState(mensaje);

  return (
    <div className='p-4 max-w-2xl mx-auto'>
        <div className='border-4 border-yellow-500 rounded-lg p-4 bg-yellow-50'>
            <h1>Nieto</h1>
            <p>
                Mensaje del bisabuelo: 
                <br />
                <strong>{mensaje}</strong>
            </p>
            <div className='flex gap-2 my-4'>
                <input type="text" 
                className='border-2 border-gray-300 rounded-lg px-2 py-1'
                value={'Escribe un nuevo mensaje'}
                onChange={(e) => setMensaje(e.target.value)}
                />
            </div>
            <button className='px-4 py-2 rounded-2xl bg-blue-600 text-white hover:bg-gray-700 transition-all'
            onClick={() => setMensaje("Mensaje actualizado desde el nieto")}> Resetear mensaje</button>


        </div>
    </div>
  )
}



export default Nieto