import {useState} from "react";
import logo from "../img/logo.png";

export default function FormularioLogin({onLogin}) {
        const [Codigo, setCodigo] = useState("");
        const [Usuario, setUsuario] = useState("");
        const [Contrasena, setContrasena] = useState("");

        function handleClick() {
            if (onLogin) {
                onLogin({Codigo, Usuario, Contrasena});
            }
        }
        return (
            <div className="login-container">
                    <img src = {logo} alt={"logo url"}></img>
                    <br />
                    <label htmlFor="Codigo" className={"login-title"}>Código del cliente: </label>
                    <input type="text" className={"login-input"} id="Codigo" name="Codigo" onChange={(e) => setCodigo(e.target.value)} />
                    <br />
                    <label htmlFor="Usuario" className={"login-title"}>Usuario: </label>
                    <input type="text" className={"login-input"} id="Usuario" name="Usuario" onChange={(e) => setUsuario(e.target.value)} />
                    <br />
                    <label htmlFor="Contrasena" className={"login-title"}>Contraseña: </label>
                    <input type="password" className={"login-input"} id="Contrasena" name="Contrasena" onChange={(e) => setContrasena(e.target.value)} />
                    <br />
                    <button className={"login-button"}
                        disabled={
                            !Codigo.trim() ||
                            !Usuario.trim() ||
                            !(Contrasena.trim())
                        }
                        onClick={handleClick}
                    >
                    Iniciar Sesión
                </button>
            </div>
        );

}