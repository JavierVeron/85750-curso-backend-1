const { log } = require("console");
const crypto = require("crypto");

class UserManager {
    static usuarios = [];

    generarId = () => {
        return UserManager.usuarios.length + 1;
    }

    encriptarContrasena256 = (contrasena) => {
        const hash = crypto.createHash("sha256");
        hash.update(contrasena);
        
        return hash.digest("hex");
    }

    encriptarContrasena512 = (contrasena) => {
        const hash = crypto.createHash("sha512");
        hash.update(contrasena);
        
        return hash.digest("hex");
    }

    encriptarContrasenaMD5 = (contrasena) => {
        const hash = crypto.createHash("md5");
        hash.update(contrasena);
        
        return hash.digest("hex");
    }

    crearUsuario(usuario) {
        //const nuevoUsuario = {id:this.generarId(), ...usuario};
        const nuevoUsuario = {id:this.generarId(), ...usuario, contrasena256:this.encriptarContrasena256(usuario.contrasena), contrasena512:this.encriptarContrasena512(usuario.contrasena), contrasenaMD5:this.encriptarContrasenaMD5(usuario.contrasena)};
        console.log(nuevoUsuario);
        UserManager.usuarios.push(nuevoUsuario);
        console.log("El usuario se ha agregado correctamente!");
    }

    mostrarUsuarios() {
        return UserManager.usuarios;
    }

    validarUsuario(user, pass) {
        const usuario = UserManager.usuarios.find(item => item.nombreUsuario.toUpperCase() == user.toUpperCase());

        if (usuario) {
            const passEncriptada = this.encriptarContrasena256(pass);

            if (usuario.contrasena256 == passEncriptada) {
                console.log("Usuario logueado!");
            } else {
                console.log("No coincide la contraseña ingresada!");
            }
        } else {
            console.log("No existe el Usuario ingresado!");
        }
    }
}

const UM = new UserManager();
const usuario1 = {nombre:"Lucas", apellido:"Olivera", nombreUsuario:"LucasO", contrasena:"Soyun10"};
const usuario2 = {nombre:"Facundo", apellido:"Riccio", nombreUsuario:"FacuR", contrasena:"soyun9"};
const usuario3 = {nombre:"Maria", apellido:"Damiani", nombreUsuario:"MariaD", contrasena:"soyun10"};
UM.crearUsuario(usuario1);
UM.crearUsuario(usuario2);
UM.crearUsuario(usuario3);
console.log(UM.mostrarUsuarios());
UM.validarUsuario("lucaso", "soyun10");