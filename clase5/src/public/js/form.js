const enviarForm = async () => {
    const resultado = document.getElementById("resultado");

    try {
        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;
        const contrasena = document.getElementById("contrasena").value;
    
        const response = await fetch("/usuarios", {
            method:"POST",
            headers:{'Content-type':'application/json; charset=UTF-8'},
            body:JSON.stringify({nombre, correo, contrasena})
        });
        const data = await response.json();
        resultado.innerHTML = `<div class="alert alert-success" role="alert">${data.message}</div>`;
    } catch (error) {
        resultado.innerHTML = `<div class="alert alert-danger" role="alert">Error en la carga del Usuario!</div>`;
    }
}