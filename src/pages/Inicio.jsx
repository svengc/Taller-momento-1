import Header from "../components/Header";
import NavLateral from "../components/NavLateral";
import moreHorizIcon from '../assets/icons/more_horiz.svg';
import bannerbg from '../assets/unnamed.jpg';
import arrowIcon from '../assets/icons/arrow.svg';
import arrowWIcon from '../assets/icons/arrowW.svg';
import { CardsNew, Cardsinfo } from "../components/Cards";

function Inicio() {
    return (
        <div className="flex w-full h-screen overflow-hidden">
            <NavLateral />
            <div className="border-box flex flex-col flex-1 min-w-0">
                <Header />
                <main className="flex-1 min-w-0 p-6 flex overflow-auto gap-6 bg-[#f9f9ff]">
                    <section className="flex-1 min-w-0 flex flex-col gap-10">
                        <div className="group relative rounded-3xl overflow-hidden p-8 flex flex-col justify-center min-h-104">
                            <img
                                src={bannerbg}
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-b from-white/20 via-white/20 to-white/90 z-10" />
                            <div className="relative z-20">
                                <span className="inline-flex items-center w-fit bg-white/40 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide mb-4">
                                    <span className="w-2 h-2 rounded-full bg-[#01685f]" />
                                    BIENVENIDO AL NUEVO PORTAL
                                </span>

                                <h1 className="text-5xl font-extrabold text-[#0f172a] leading-tight max-w-2xl mb-4">
                                    Conecta, Colabora y Crece en un Solo Espacio.
                                </h1>

                                <p className="text-lg tracking-wide text-black/60 max-w-xl mb-6">
                                    Accede a todas las herramientas, recursos y noticias de la empresa en una plataforma centralizada y optimizada para tu productividad diaria.
                                </p>

                                <button
                                    type="button"
                                    className="w-fit flex items-center gap-2 bg-[#01685f] hover:bg-[#014f48] text-white text-lg tracking-wide font-bold px-6 py-3.5 rounded-lg transition-colors"
                                >
                                    Explorar Herramientas
                                    <img src={arrowWIcon} alt="" className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                        <Cardsinfo />
                    </section>

                    <section className="w-[320px] h-full flex flex-col rounded-3xl p-4 bg-[#e5eeff] gap-4">
                        <div className="flex flex-row items-center justify-between">
                            <h2 className="text-2xl font-semibold">
                                Últimas Noticias
                            </h2>
                            <button type="button" className="p-1">
                                <img src={moreHorizIcon} alt="Más opciones" className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="h-full">
                            <CardsNew />
                        </div>
                        <div className="flex border-t border-[#bcc9c6] pt-2">
                            <button className="py-2 flex justify-center text-center items-center w-full text-[#01685f] text-xl font-semibold hover:bg-[#DEE6F6]">
                                Ver Todo
                                <img src={arrowIcon} alt="" className="h-5 w-5 ml-3 " />
                            </button>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}

export default Inicio;