function Navbar() {
    return (
        <nav className="fixed top-0 flex bg-[var(--color-background)] justify-around w-full mt-7 items-center ">
            <div className="flex gap-4 w-64"    >
                <img src="/Note_icon_primary_container.png" alt="Icon_logo" className="w-10" />
                <a href="/"><h1 className="font-bold text-2xl">Secure Notes</h1></a>
            </div>
            <div className="gap-7 flex text-base text-[var(--on-surface)] font-bold">
                <a href="">TABLERO</a>
                <a href="">POLITICAS</a>
                <a href="">MIS NOTAS</a>
            </div>
            <div className="px-8 py-2 rounded-full bg-gradient-to-br from-primary to-primary-container
                         text-white font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform 
                         duration-200 ">
                <button className="text-white">
                    <a href="/login">Ingresar</a>
                </button>
            </div>
        </nav>
    );
}
export default Navbar;