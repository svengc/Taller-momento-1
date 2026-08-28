import homeIcon from "../assets/icons/Home.svg";
import infoIcon from "../assets/icons/info.svg";
import serviceIcon from "../assets/icons/services.svg";
import shoppingBagIcon from "../assets/icons/Shopping_bag.svg";
import userIcon from "../assets/icons/user.svg";


function NavLateral() {
    return (
        <aside className="w-70 min-w-70 h-screen bg-[#e5eeff] flex flex-col items-center overflow-hidden border-r border-[#bcc9c6]">
            <div className="w-full h-16 flex items-center gap-2 px-6">
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDta-FgTtZ7HcdQM4RH50cNgpp0EB0qPXpzPlDVGLbL5ZwhssBQrlxv_2A9v9FD8QIhE_s1_qP6ZHIdq8ZxnWfdwymVcdbfPch_9ppFUaaFl0piSEGlgaJnU1OFvb4ICO-DbvA52_floRm8nGRbzTB-86UKKJMDhq5uXiEKiHlzdbc4_YjtJjboYACnuf-rEF-3npefMsg8NwZ1APxs_4WJkLjmMRre_Mn28BWZGEL7xu8AmF165Dh8"
                    alt="CorpPortal"
                    className="w-8 h-8 object-contain shrink-0"
                />

                <span className="text-md text-[#01685f] truncate">
                    CorpPortal
                </span>
            </div>
            <div className="w-full py-8 px-4 flex-1">
                <nav className="flex flex-col gap-2">
                    <a
                        href="#"
                        className="flex items-center gap-4 px-4 py-3 rounded-sm bg-[#01685f]  text-white text-base"
                    >
                        <img src={homeIcon} alt="Icono home" />
                        Inicio
                    </a>
                    <a
                        href="#"
                        className="flex items-center gap-4 px-4 py-3 rounded-sm hover:text-[#3D4947] hover:bg-[#D7E3FD] text-black text-base"
                    >
                        <img src={shoppingBagIcon} alt="Icono home" />
                        Productos
                    </a>
                    <a
                        href="#"
                        className="flex items-center gap-4 px-4 py-3 rounded-sm hover:text-[#3D4947] hover:bg-[#D7E3FD] text-black text-base"
                    >
                        <img src={serviceIcon} alt="Icono home" />
                        Servicios
                    </a>
                    <a
                        href="#"
                        className="flex items-center gap-4 px-4 py-3 rounded-sm hover:text-[#3D4947] hover:bg-[#D7E3FD]  text-black text-base"
                    >
                        <img src={infoIcon} alt="Icono home" />
                        Información
                    </a>
                </nav>
            </div>
            <div className="w-full h-21  flex items-center px-5 border-t border-[#bcc9c6]">
                <div className="w-full flex items-center gap-4 px-4">
                    <img
                        src={userIcon}
                        alt="Icono de usuario"
                        className="w-8 h-8 shrink-0 object-contain bg-[#01685f] p-1 rounded-xl"
                    />

                    <div className="flex flex-col">
                        <p className="font-semibold text-sm">
                            Admin User
                        </p>

                        <span className="text-xs font-medium text-[#0b1c30] tracking-wide">
                            Standard Plan
                        </span>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default NavLateral;