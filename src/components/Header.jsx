import seacrhIcon from '../assets/icons/search.svg'
import notificationsIcon from '../assets/icons/notifications.svg'
import settingsIcon from '../assets/icons/settings.svg'
function Header() {
    return (
        <div>
            <header className="h-16 border-b bg-[#f9f9ff] border-[#bcc9c6] px-8 flex items-center justify-between">
                <div className='flex items-center gap-2 border border-[#bcc9c6] rounded-xl px-2 h-8'>
                    <div className='flex items-center gap-2 px-1 h-8'>   
                        <img src={seacrhIcon} alt="" className='h-5 w-5' />
                        <input
                            type="text"
                            placeholder="Buscar..."
                            className="w-48 text-sm rounded-md "
                        />
                    </div>
                </div>
                <div className='flex justify-center items-center gap-3'>
                    <button className='w-10 h-10 flex justify-center items-center hover:bg-[#D7E3FD] rounded-xl'>
                    <img src={notificationsIcon} alt="icono de notificaciones" />
                    </button>
                    <button className='w-10 h-10 flex justify-center items-center hover:bg-[#D7E3FD] rounded-xl'>
                    <img src={settingsIcon} alt="icono de ajustes" />
                    </button>
                    </div>
            </header>
        </div>
    )
}

export default Header
