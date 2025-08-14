import FormularioLogin from "../components/FormularioLogin.jsx";
import { render, screen, fireEvent } from "@testing-library/react";
test("verificar que el boton este deshabilitado al cargar el formulario", () => {
    render(<FormularioLogin />);
    const boton = screen.getByRole("button", {name: /iniciar sesión/i});
    expect(boton).toBeDisabled();
});

test("verificar que el boton se habilite al ingresar un usuario y una contraseña", () => {
   render(<FormularioLogin />);
    const inputUsuario = screen.getByLabelText(/usuario/i);
    const inputContrasena = screen.getByLabelText(/contraseña/i);
    const inputCodigo = screen.getByLabelText(/código/i);
    const boton = screen.getByRole("button", {name: /iniciar sesión/i});
    fireEvent.change(inputUsuario, {target: {value: "usuario"}});
    fireEvent.change(inputContrasena, {target: {value: "contrasena"}});
    fireEvent.change(inputCodigo, {target: {value: "1234"}});
    expect(boton).toBeEnabled();
});

test("verificar que el botón llame a la función login al hacer clic", () => {
    const mockLogin = jest.fn();
    render(<FormularioLogin onLogin={mockLogin} />);
    const inputUsuario = screen.getByLabelText(/usuario/i);
    const inputContrasena = screen.getByLabelText(/contraseña/i);
    const inputCodigo = screen.getByLabelText(/código/i);
    const boton2 = screen.getByRole("button", {name: /iniciar sesión/i});

    fireEvent.change(inputUsuario, {target: {value: "usuario"}});
    fireEvent.change(inputContrasena, {target: {value: "contrasena"}});
    fireEvent.change(inputCodigo, {target: {value: "1234"}});

    fireEvent.click(boton2);


    expect(mockLogin).toHaveBeenCalled();
})