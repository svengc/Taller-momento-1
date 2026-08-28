
import speedIcon from '../assets/icons/speed.svg';
import securityIcon from '../assets/icons/security.svg';
import syncIcon from '../assets/icons/sync.svg';

function CardsNew() {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col min-h-38.5 p-4 bg-[#f8f9ff] hover:bg-[#D7E3FD] hover:text-[#3B685F] rounded-lg overflow-hidden">
        <div className="flex flex-row items-center justify-between shrink-0">
          <p className="text-[#01685f] bg-[#cee1e4] px-2 py-1 font-bold rounded-sm text-sm">Compañía</p>
          <p className="text-sm">Hace 2h</p>
        </div>
        <h2 className="text-xl font-semibold line-clamp-1 mt-2">
          Actualización de Políticas Q3
        </h2>
        <p className="line-clamp-2 text-md text-black/50 flex-1 min-h-0 mt-1">
          Revisión trimestral de políticas de trabajo remoto y beneficios adicionales para empleados.
        </p>
      </div>

      <div className="flex flex-col min-h-38.5 p-4 bg-[#f8f9ff] hover:bg-[#D7E3FD] hover:text-[#3B685F] rounded-lg overflow-hidden">
        <div className="flex flex-row items-center justify-between shrink-0">
          <p className="text-[#565e74] bg-[#eff2ff] px-2 py-1 font-bold rounded-sm text-sm">Eventos</p>
          <p className="text-sm">Ayer</p>
        </div>
        <h2 className="text-xl font-semibold line-clamp-1 mt-2">
          Townhall Mensual
        </h2>
        <p className="line-clamp-2 text-md text-black/50 flex-1 min-h-0 mt-1">
          Únete a la sesión de este viernes donde revisaremos los objetivos alcanzados este mes
        </p>
      </div>

      <div className="flex flex-col min-h-38.5 p-4 bg-[#f8f9ff] hover:bg-[#D7E3FD] hover:text-[#3B685F] rounded-lg overflow-hidden">
        <div className="flex flex-row items-center justify-between shrink-0">
          <p className="text-[#595c5e] bg-[#dcdfe4] px-2 py-1 font-bold rounded-sm text-sm">IT</p>
          <p className="text-sm">Mar 14</p>
        </div>
        <h2 className="text-xl font-semibold line-clamp-1 mt-2">
          Mantenimiento Programado
        </h2>
        <p className="line-clamp-2 text-md text-black/50 flex-1 min-h-0 mt-1">
          Los sistemas centrales estarán fuera de línea este fin de semana para
          actualizaciones importantes de seguridad.
        </p>
      </div>
    </div>
  )
}

function Cardsinfo() {
  return (
    <div className="grid grid-cols-3 h-48 gap-4">
      <div className="flex flex-col justify-between min-h-38.5 p-4 bg-[#eff4ff] rounded-xl overflow-hidden">
        <div className='w-12 h-12 bg-[#028378] flex justify-center items-center rounded-lg'>
          <img src={speedIcon} alt="" className='object-cover' />
        </div>
        <div className='flex flex-col'>
          <h2 className="text-xl font-semibold mt-2">
            Accesos Rápidos
          </h2>
          <p className="line-clamp-2 text-md text-black/50 flex-1 min-h-0 mt-1">
            Los sistemas centrales estarán fuera de línea este fin de semana para
            actualizaciones importantes de seguridad.
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-between min-h-38.5 p-4 bg-[#eff4ff] rounded-xl overflow-hidden">
        <div className='w-12 h-12 bg-[#dae2fd] flex justify-center items-center rounded-lg'>
          <img src={securityIcon} alt="" className='object-cover' />
        </div>
        <div className='flex flex-col'>
          <h2 className="text-xl font-semibold mt-2">
          Entorno Seguro
          </h2>
          <p className="line-clamp-2 text-md text-black/50 flex-1 min-h-0 mt-1">
          Tus datos
          y documentos protegidos bajo los más altos estándares corporativos.
          </p>
        </div>
      </div>
      <div className="flex flex-col justify-between min-h-38.5 p-4 bg-[#eff4ff] rounded-xl overflow-hidden">
        <div className='w-12 h-12 bg-[#727577] flex justify-center items-center rounded-lg'>
          <img src={syncIcon} alt="" className='object-cover' />
        </div>
        <div className='flex flex-col'>
          <h2 className="text-xl font-semibold mt-2">
          Sincronización Total
          </h2>
          <p className="line-clamp-2 text-md text-black/50 flex-1 min-h-0 mt-1">
          Mantén tus
          flujos de trabajo actualizados en tiempo real en todos tus dispositivos.
          </p>
        </div>
      </div>

    </div>
  )
}

export { CardsNew, Cardsinfo }
