import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Register() {
    return (
         <section className=" bg-[var(--color-background)] h-screen" >
            <div className="flex py-6 px-6 flex px-32 justify-center items-center gap-14 h-screen">
                <div>
                    <div>
                        <img src="/board.jpg" alt="Notes_Login_Banner" className="w-3xl rounded-2xl" />
                    </div>
                </div>
                <div className="flex flex-col gap-2 ">
                    <div className="mb-5">
                        <h2 className=" text-5xl font-bold italic text-[var(--second-color-text)] mb-3">SECURE NOTES</h2>
                        <p>Desbloquea tu lienzo digital personal y comienza a gestionar tu proceso creativo hoy mismo.</p>
                    </div>
                    <label htmlFor="" className="text-xs  text-[var(--on-surface)]  
                    w-70 py-2 px-1 tracking-(--tracking-1)  font-bold justify-center">USER NAME</label>
                    <input type="text" placeholder="Hector Laboe" className="text-[var(--color-text)] rounded-lg border px-4 py-2.5 
                    border-[var(--primary)] bg-[var(--input-container-bg)] opacity-25" />
                    <label htmlFor="" className="text-xs text-[var(--on-surface)]  
                    w-70 py-2 px-1 tracking-(--tracking-1) font-bold justify-center" >EMAIL</label>
                    <input type="email" placeholder="hector@gmail.com" className="text-[var(--color-text)] rounded-lg border px-4 py-2.5 
                    border-[var(--primary)] bg-[var(--input-container-bg)] opacity-25" />
                    <label htmlFor="" className="text-xs text-[var(--on-surface)] 
                    w-70 py-2 px-1 tracking-(--tracking-1)  font-bold justify-center">CONTRASEÑA</label>
                    <input type="password" placeholder="***********" className="text-[var(--color-text)] rounded-lg border px-4 py-2.5 
                    border-[var(--primary)] bg-[var(--input-container-bg)] opacity-25" />
                    <label htmlFor="" className="text-xs text-[var(--on-surface)]
                    w-70 py-2 px-1 tracking-(--tracking-1)  font-bold justify-center">CONFIRMAR CONTRASEÑA</label>
                    <input type="password" placeholder="***********" className="text-[var(--color-text)] rounded-lg border px-4 py-2.5 
                    border-[var(--primary)] bg-[var(--input-container-bg)] opacity-25" />
                    <label>
                        <input type="checkbox" id="cbox1" value="first_checkbox" /> Acepto
                        <a href="" className="text-[var(--second-color-text)] font-bold"> Terminos </a>
                        y condiciones de Secure Notes
                    </label>
                    <div className="flex w-full justify-center mt-4">
                        <button className="flex gap-4 items-center px-5 py-4 rounded-full bg-gradient-to-br from-primary to-primary-container
                         text-white font-bold text-lg shadow-lg shadow-primary/20 hover:scale-105 transition-transform 
                         duration-200 w-90 justify-center">CREAR CUENTA <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" /></button>
                    </div>
                    <div className="w-full h-1 bg-[var(--surface-container)] mt-3 "></div>
                    <div className="flex justify-center items-center flex-col">
                        <p>¿Ya eres miembro? <a href="/login" className="text-[var(--second-color-text)] font-bold"> Inicia sesión </a> </p>
                        <div className="flex gap-4 mt-4">
                            <button>Gmail</button>
                            <button>Github</button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
export default Register