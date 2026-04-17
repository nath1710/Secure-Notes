function Navbar() {
    return (
        <nav className="fixed top-0 flex bg-[var(--color-background)] justify-around w-full m-7 items-center ">
            <div className="flex gap-4 w-64"    >
                <img src="/Icon_Navbar.png" alt="Icon_logo" className="w-10" />
                <h1 className="font-bold text-2xl">Secure Notes</h1>
            </div>
            <div className="gap-7 flex text-base text-[var(--on-surface)] font-bold">
                <a href="">TABLERO</a>
                <a href="">POLITICAS</a>
                <a href="">MIS NOTAS</a>
            </div>
            <div className="text-base rounded-full border-3 px-4 py-2.5 border-[var(--primary)]">
                <button className="text-[var(--on-surface)]">
                    <a href="">Ingresar</a>
                </button>
            </div>
        </nav>
    );
}
export default Navbar;