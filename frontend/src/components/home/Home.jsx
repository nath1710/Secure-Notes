function Home() {
    return (
        <section className=" bg-[var(--color-background)]">
            <div className="flex px-32 justify-center items-center gap-14 h-screen ">
                <div className="flex flex-col gap-[32px]">
                    <p className="text-xs text-[var(--on-secondary-container)] bg-[var(--secondary-container)] 
                    w-55 py-2 px-3 tracking-(--tracking-1) rounded-full font-bold justify-center">
                        REDEFINE LAS NOTAS</p>
                    <h1 className="text-8xl text-[var(--color-text)] font-bold italic">EL LIENZO PARA
                        <span className="text-[var(--second-color-text)]"> <br />TUS PENSAMIENTOS</span>
                    </h1>
                    <p className="text-xl w-4xl">Tus pensamientos merecen un lugar seguro.
                        Con Secure Notes, cada nota está protegida, organizada y siempre a
                        tu alcance, sin comprometer tu privacidad.</p>
                    <div className="flex gap-[16px]">
                        <button className="px-10 py-4 rounded-full bg-gradient-to-br from-primary to-primary-container
                         text-white font-bold text-lg shadow-lg shadow-primary/20 hover:scale-105 transition-transform 
                         duration-200">Empieza a escribir</button>
                        <button className="px-10 py-4 rounded-full bg-surface-container-low text-on-surface font-bold 
                        text-lg hover:bg-surface-container-high transition-colors">Ver politicas</button>
                    </div>
                </div>
                <div>
                    <img src="/Pic_Notes2_Home.jpg" alt="Notes_Home_Banner" className="w-3xl rounded-2xl" />
                    <div>
                        <p></p>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Home;